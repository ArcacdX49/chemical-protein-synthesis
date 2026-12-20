import { GET, POST, DELETE } from "./qa";

export default {
  async fetch(request: Request) {
    if (new URL(request.url).pathname !== "/api/qa") return new Response(null, { status: 404 });
    switch (request.method) {
      case "GET": return GET(request);
      case "POST": return POST(request);
      case "DELETE": return DELETE(request);
      default: return new Response(null, { status: 405, headers: { Allow: "GET, POST, DELETE" } });
    }
  },
};
