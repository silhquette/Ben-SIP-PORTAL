import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { ApiError, apiFetch } from "@/lib/api/client";
import { deleteSession, readSession } from "@/lib/session";
import { me, type ApiUser } from "@/lib/repository/auth";

export const verifySession = cache(async () => {
  const session = await readSession();
  if (!session) redirect("/login");
  return session;
});

export const getCurrentUser = cache(async (): Promise<ApiUser> => {
  const session = await verifySession();
  return me(session.token);
});

export async function authedFetch<T>(path: string, options: { method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"; body?: unknown } = {}) {
  const session = await verifySession();
  try {
    return await apiFetch<T>(path, { ...options, token: session.token });
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error;
  }
  await deleteSession();
  redirect("/login");
}
