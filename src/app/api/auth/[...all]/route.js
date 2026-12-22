import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const runtime = "nodejs";

const handler = toNextJsHandler(auth);

export async function GET(request) {
  return handler.GET(request);
}

export async function POST(request) {
  try {
    return await handler.POST(request);
  } catch (error) {
    return Response.json(
      { message: error?.message || "Authentication server error", stack: error?.stack },
      { status: 500 }
    );
  }
}
