import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const runtime = "nodejs";

const handler = toNextJsHandler(auth);

export async function GET(request) {
  return handler.GET(request);
}

export async function POST(request) {
  try {
    const response = await handler.POST(request);
    if (response.status >= 500) {
      const cloned = await response.clone().text().catch(() => "");
      console.error("BetterAuth POST 500:", request.url, cloned);
    }
    return response;
  } catch (error) {
    console.error("BetterAuth POST exception:", error);
    return Response.json(
      { message: error?.message || "Authentication server error" },
      { status: 500 }
    );
  }
}
