"use server"

import { ApiError } from "@/lib/api/client"
import { authedFetch } from "@/lib/data/auth"
import type { User } from "@/lib/data/users"

type UserValues = {
  szName: string
  szUsername: string
  szNIK: string
}

export async function createUser(values: UserValues) {
  try {
    return { success: true as const, user: await authedFetch<User>("/api/v1/users", { method: "POST", body: values }) }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "User gagal disimpan." }
  }
}

export async function updateUser(userId: string, values: UserValues) {
  try {
    return { success: true as const, user: await authedFetch<User>(`/api/v1/users/${userId}`, { method: "PUT", body: values }) }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "User gagal diperbarui." }
  }
}

export async function assignUserRoles(userId: string, roles: string[]) {
  try {
    return { success: true as const, user: await authedFetch<User>(`/api/v1/users/${userId}/roles`, { method: "PUT", body: { roles } }) }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Role user gagal diassign." }
  }
}

export async function resetUserPassword(userId: string, password: string, passwordConfirmation: string) {
  try {
    await authedFetch(`/api/v1/users/${userId}/password`, { method: "PUT", body: { password, password_confirmation: passwordConfirmation } })
    return { success: true as const }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Password gagal direset." }
  }
}

export async function deleteUser(userId: string) {
  try {
    await authedFetch(`/api/v1/users/${userId}`, { method: "DELETE" })
    return { success: true as const }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "User gagal dihapus." }
  }
}
