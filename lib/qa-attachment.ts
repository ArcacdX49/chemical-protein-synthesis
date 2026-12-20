import { Buffer } from "node:buffer";

const MAX_FILE_SIZE = 8 * 1024 * 1024;
const MAX_PDF_PAGES = 30;
const TEXT_BUDGET = 40000;
const textDecoder = new TextDecoder();

export class QaInputError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

export type AttachmentContext =
  | { kind: "image"; observations: string }
  | { kind: "text"; text: string; truncated: boolean }
  | { kind: "pdf"; pages: { page: number; text: string }[]; unreadPages: number; truncated: boolean };

export async function readQaRequest(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  const multipart = /^multipart\/form-data(?:;|$)/i.test(contentType);
  const limit = multipart ? MAX_FILE_SIZE + 64 * 1024 : 16 * 1024;
  const tooLarge = new QaInputError(multipart ? "单个附件最多 8 MB。" : "请求内容过长。", 413);
  if (Number(request.headers.get("content-length")) > limit) throw tooLarge;
  if (!request.body) throw new QaInputError("请求格式有误。");
  let size = 0;
  const stream = request.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      size += chunk.byteLength;
      if (size > limit) throw tooLarge;
      controller.enqueue(chunk);
    },
  }));
  const bounded = new Response(stream, { headers: { "content-type": contentType } });
  if (!multipart) return { body: await bounded.json(), file: null };
  const form = await bounded.formData();
  const file = form.get("attachment");
  if (!(file instanceof File) || form.getAll("attachment").length !== 1) {
    throw new QaInputError("请选择一个附件。");
  }
  if (!file.size || file.size > MAX_FILE_SIZE) throw new QaInputError("附件须有内容，且大小最多为 8 MB。", 413);
  return { body: { question: form.get("question") ?? "", conversationId: form.get("conversationId") }, file };
}

export async function readAttachment(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const startsWith = (text: string, offset = 0) => textDecoder.decode(bytes.subarray(offset, offset + text.length)) === text;
  const imageType = bytes[0] === 0x89 && startsWith("PNG\r\n\x1a\n", 1) ? "image/png"
    : bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff ? "image/jpeg"
    : startsWith("GIF87a") || startsWith("GIF89a") ? "image/gif"
    : startsWith("RIFF") && startsWith("WEBP", 8) ? "image/webp"
    : null;
  if (imageType) {
    return { imageUrl: `data:${imageType};base64,${Buffer.from(bytes).toString("base64")}` };
  }
  if (startsWith("%PDF-")) return { context: await readPdf(bytes) };
  if (/\.txt$/i.test(file.name)) {
    let text: string;
    try {
      text = new TextDecoder("utf-8", { fatal: true }).decode(bytes).trim();
    } catch {
      throw new QaInputError("TXT 需要使用 UTF-8 编码。", 422);
    }
    if (!text || text.includes("\0")) throw new QaInputError("TXT 中没有可读文字。", 422);
    const context: AttachmentContext = { kind: "text", text: text.slice(0, TEXT_BUDGET), truncated: text.length > TEXT_BUDGET };
    return { context };
  }
  throw new QaInputError("无法识别附件格式，请选择 PNG、JPEG、WebP、GIF、PDF 或 TXT。", 422);
}

async function readPdf(bytes: Uint8Array): Promise<AttachmentContext> {
  try {
    const { getDocumentProxy, extractText } = await import("unpdf");
    const pdf = await getDocumentProxy(bytes, { isEvalSupported: false, maxImageSize: 16000000 });
    try {
      if (pdf.numPages > MAX_PDF_PAGES) {
        throw new QaInputError(`PDF 最多 ${MAX_PDF_PAGES} 页，请截取相关页面后上传。`, 422);
      }
      const { text } = await extractText(pdf, { mergePages: false });
      const readable = text.map((value, index) => ({ page: index + 1, text: value.trim() })).filter(page => page.text);
      if (!readable.length) throw new QaInputError("这个 PDF 没有可提取的文字。请将相关页面截图后上传。", 422);
      const pageBudget = Math.floor(TEXT_BUDGET / readable.length);
      return {
        kind: "pdf",
        pages: readable.map(page => ({ page: page.page, text: page.text.slice(0, pageBudget) })),
        unreadPages: pdf.numPages - readable.length,
        truncated: readable.some(page => page.text.length > pageBudget),
      };
    } finally {
      await pdf.destroy();
    }
  } catch (error) {
    if (error instanceof QaInputError) throw error;
    throw new QaInputError("无法读取这个 PDF。请检查文件是否损坏或加密，或上传相关页面的截图。", 422);
  }
}
