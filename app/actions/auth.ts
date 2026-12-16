"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { ApiError } from "@/lib/api/client";
import { login, registerEmployee } from "@/lib/repository/auth";
import { createSession, deleteSession, readSession } from "@/lib/session";

export type AuthState = { message?: string; fields?: Record<string, string[]> };

const LoginSchema = z.object({
  szUsername: z.string().trim().min(1, "Username wajib diisi."),
  szPassword: z.string().min(1, "Password wajib diisi."),
});

const RegisterSchema = z.object({
  szName: z.string().trim().min(2, "Nama lengkap wajib diisi."),
  szNIK: z.string().trim().min(1, "NIK wajib diisi."),
  szUsername: z.string().trim().min(1, "Username wajib diisi."),
  szPhone: z.string().trim().min(1, "Nomor HP wajib diisi."),
  szPassword: z.string().min(8, "Password minimal 8 karakter."),
  szPassword_confirmation: z.string().min(1, "Konfirmasi password wajib diisi."),
}).refine((data) => data.szPassword === data.szPassword_confirmation, {
  path: ["szPassword_confirmation"],
  message: "Konfirmasi password tidak sama.",
});

export async function loginAction(_previous: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = LoginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fields: parsed.error.flatten().fieldErrors };

  try {
    const result = await login(parsed.data.szUsername, parsed.data.szPassword);
    await createSession({ token: result.token, userId: result.user.szUserId, roles: result.user.roles ?? [] });
  } catch (error) {
    if (error instanceof ApiError && (error.status === 401 || error.status === 422)) return { message: "Username atau password salah." };
    if (error instanceof ApiError && error.status === 429) return { message: "Terlalu banyak percobaan. Coba lagi nanti." };
    return { message: "Tidak dapat terhubung ke server. Coba lagi." };
  }
  redirect("/dashboard");
}

export async function registerAction(_previous: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = RegisterSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fields: parsed.error.flatten().fieldErrors };

  try {
    const result = await registerEmployee(parsed.data);
    await createSession({ token: result.token, userId: result.user.szUserId, roles: result.user.roles ?? [] });
  } catch (error) {
    if (error instanceof ApiError) return { fields: error.fields, message: error.message };
    return { message: "Tidak dapat membuat akun. Coba lagi." };
  }
  redirect("/dashboard");
}

export async function logoutAction() {
  const session = await readSession();
  if (session) await (async () => { try { const { logout } = await import("@/lib/repository/auth"); await logout(session.token); } catch {} })();
  await deleteSession();
  redirect("/login");
}
