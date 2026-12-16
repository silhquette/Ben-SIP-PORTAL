import "server-only";

import { apiFetch } from "@/lib/api/client";

export type ApiUser = {
  szUserId: string;
  szName: string;
  szNIK: string;
  szUsername: string;
  szPhone: string | null;
  phone_verified_at: string | null;
  roles: string[];
};

type AuthResult = { user: ApiUser; token: string };

export function login(szIdentity: string, szPassword: string) {
  return apiFetch<AuthResult>("/api/v1/auth/login", {
    method: "POST",
    body: { szIdentity, szIdentityType: "USERNAME", szPassword },
  });
}

export type RegisterEmployeeInput = {
  szName: string;
  szNIK: string;
  szUsername: string;
  szPhone: string;
  szPassword: string;
  szPassword_confirmation: string;
};

export function registerEmployee(input: RegisterEmployeeInput) {
  return apiFetch<AuthResult>("/api/v1/auth/register-employee", { method: "POST", body: input });
}

export function logout(token: string) {
  return apiFetch<[]>("/api/v1/auth/logout", { method: "POST", token });
}

export function me(token: string) {
  return apiFetch<ApiUser>("/api/v1/auth/me", { token });
}
