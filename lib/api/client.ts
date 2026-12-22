import "server-only";

const BASE_URL = process.env.API_BASE_URL;

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly fields: Record<string, string[]> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string;
};

export async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  if (!BASE_URL) throw new Error("API_BASE_URL belum diisi di .env.local");

  const response = await fetch(new URL(path, BASE_URL), {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    signal: AbortSignal.timeout(30_000),
    cache: "no-store",
  });

  const json = await response.json().catch(() => null);
  if (!response.ok || !json?.success) {
    throw new ApiError(response.status, json?.message ?? "Layanan sedang tidak tersedia.", json?.errors ?? {});
  }

  return json.data as T;
}
