"use server"

import { ApiError } from "@/lib/api/client"
import { authedFetch } from "@/lib/data/auth"
import type { Role } from "@/lib/data/roles"

export type RoleValues = {
  name: string
  permissions: string[]
}

export async function createRole(values: RoleValues) {
  try {
    return { success: true as const, role: await authedFetch<Role>("/api/v1/roles", { method: "POST", body: values }) }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Role gagal disimpan." }
  }
}

export async function updateRole(roleId: number, values: RoleValues) {
  try {
    return { success: true as const, role: await authedFetch<Role>(`/api/v1/roles/${roleId}`, { method: "PUT", body: values }) }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Role gagal diperbarui." }
  }
}

export async function deleteRole(roleId: number) {
  try {
    await authedFetch(`/api/v1/roles/${roleId}`, { method: "DELETE" })
    return { success: true as const }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Role gagal dihapus." }
  }
}
