export const SITE_IMAGE_TYPE = "application/x-qiuzuo-image";
export const MAX_ATTACHMENT_SIZE = 8 * 1024 * 1024;

const imageExtensions = new Map([
  ["image/png", "png"], ["image/jpeg", "jpg"], ["image/webp", "webp"], ["image/gif", "gif"],
]);

export function siteImageUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value, location.href);
    if (url.origin === location.origin && /^\/(assets|diagrams)\//.test(url.pathname) &&
        /\.(png|jpe?g|webp|gif|svg)$/i.test(url.pathname)) {
      return new URL(url.pathname, location.origin);
    }
  } catch {}
  return null;
}

async function readSiteImage(url) {
  const response = await fetch(url, { credentials: "same-origin", redirect: "error" });
  if (!response.ok) throw new Error("暂时无法读取这张站内图片。");
  const data = await response.blob();
  if (!data.size || !data.type.startsWith("image/")) throw new Error("无法识别这张站内图片。");
  return data;
}

async function toPng(blob) {
  if (blob.type === "image/png" && blob.size <= MAX_ATTACHMENT_SIZE) return blob;
  const objectUrl = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.src = objectUrl;
    await image.decode();
    const ratio = Math.min(1, 2400 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
    const paint = canvas.getContext("2d");
    if (!paint) throw new Error("无法转换这张图片。");
    paint.drawImage(image, 0, 0, canvas.width, canvas.height);
    const png = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    if (!png) throw new Error("无法转换这张图片。");
    return png;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function fetchSiteAttachment(url) {
  const blob = await readSiteImage(url);
  const basename = decodeURIComponent(url.pathname.split("/").at(-1));
  if (imageExtensions.has(blob.type) && blob.size <= MAX_ATTACHMENT_SIZE) {
    return new File([blob], basename, { type: blob.type });
  }
  const png = await toPng(blob);
  return new File([png], basename.replace(/\.[^.]+$/, ".png"), { type: "image/png" });
}

export async function fromClipboardImage(file) {
  const extension = imageExtensions.get(file.type);
  if (extension) return new File([file], `粘贴图片.${extension}`, { type: file.type });
  const png = await toPng(file);
  return new File([png], "粘贴图片.png", { type: "image/png" });
}

const copyButton = document.querySelector("#image-copy");
const copyStatus = document.querySelector("#image-copy-status");
const imageViewer = document.querySelector("#image-dialog");
copyButton?.addEventListener("click", async () => {
  const image = document.querySelector("#dialog-image");
  const url = siteImageUrl(image.currentSrc || image.getAttribute("src"));
  copyStatus.hidden = false;
  copyStatus.textContent = "正在准备图片…";
  try {
    if (!url || !navigator.clipboard?.write || !window.ClipboardItem) throw new Error();
    const png = readSiteImage(url).then(toPng);
    await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
    if (imageViewer.open) copyStatus.textContent = "已复制图片";
  } catch {
    if (imageViewer.open) copyStatus.textContent = "复制未完成，可用浏览器的图片菜单复制。";
  }
});
imageViewer?.addEventListener("close", () => {
  copyStatus.hidden = true;
  copyStatus.textContent = "";
});
