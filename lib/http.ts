import "server-only";
import { NextResponse } from "next/server";

export class RequestError extends Error {
  constructor(message: string, public readonly status = 400, public readonly retryAfter?: number) {
    super(message);
  }
}

export function json(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return NextResponse.json(data, { status, headers: { ...headers, "Cache-Control": "private, no-store" } });
}

export function errorResponse(error: unknown) {
  if (error instanceof RequestError) {
    return json({ error: error.message }, error.status, error.retryAfter ? { "Retry-After": String(error.retryAfter) } : {});
  }
  return json({ error: "Something went wrong. Please try again." }, 500);
}

function requestOrigin(request: Request) {
  const internal = new URL(request.url);
  const host = request.headers.get("host");
  if (!host || !/^[a-z0-9.:[\]-]+$/i.test(host)) return internal.origin;
  const scheme = process.env.VERCEL === "1" && request.headers.get("x-forwarded-proto") === "https" ? "https:" : internal.protocol;
  try { return new URL(`${scheme}//${host}`).origin; }
  catch { return internal.origin; }
}

export function origin(request: Request) {
  return process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).origin : requestOrigin(request);
}

export async function readJson(request: Request, maxBytes: number): Promise<Record<string, unknown>> {
  const caller = request.headers.get("origin");
  if (caller !== requestOrigin(request) && caller !== origin(request)) throw new RequestError("This request must come from BerryPrep.", 403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    throw new RequestError("Expected a JSON request.", 415);
  }
  if (Number(request.headers.get("content-length")) > maxBytes) throw new RequestError("The request is too large.", 413);

  const reader = request.body?.getReader();
  if (!reader) throw new RequestError("Expected a JSON request.");
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        throw new RequestError("The request is too large.", 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    const result: unknown = JSON.parse(text + decoder.decode());
    if (typeof result !== "object" || result === null || Array.isArray(result)) throw new Error("object required");
    return result as Record<string, unknown>;
  } catch (error) {
    if (error instanceof RequestError) throw error;
    throw new RequestError("Invalid JSON request.");
  } finally {
    reader.releaseLock();
  }
}

export function safeNext(input: unknown) {
  return input === "/account" || input === "/admin" || input === "/admin/import" || input === "/dashboard" || input === "/question-bank" || input === "/practice" || input === "/practice?mode=mock" ? input : "/dashboard";
}

const windows = new Map<string, { count: number; expires: number }>();
const minute = 60_000;

export function limit(key: string, maximum: number) {
  const now = Date.now();
  if (windows.size >= 4096) {
    for (const [bucket, value] of windows) if (value.expires <= now) windows.delete(bucket);
    if (windows.size >= 4096 && !windows.has(key)) throw new RequestError("Too many requests. Try again in a minute.", 429, 60);
  }
  const current = windows.get(key);
  if (!current || current.expires <= now) {
    windows.set(key, { count: 1, expires: now + minute });
  } else if (current.count >= maximum) {
    throw new RequestError("Too many requests. Try again in a minute.", 429, Math.ceil((current.expires - now) / 1000));
  } else {
    current.count++;
  }
}

export function requester(request: Request) {
  // Vercel controls this header. Other hosts share a bounded fallback bucket.
  return (process.env.VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim().slice(0, 64) : null) || "shared";
}
