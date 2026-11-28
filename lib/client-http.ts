export class HttpError extends Error {
  constructor(message: string, public status: number, public retryAfter?: number) {
    super(message);
  }
}

export async function postJson<T>(path: string, payload: unknown): Promise<T> {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({})) as T & { error?: string };
  if (!response.ok) {
    const retry = Number(response.headers.get("Retry-After"));
    throw new HttpError(data.error ?? "Something went wrong. Please try again.", response.status, retry > 0 ? retry : undefined);
  }
  return data;
}

export function message(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}
