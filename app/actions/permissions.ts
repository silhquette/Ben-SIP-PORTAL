"use server"

import { ApiError } from "@/lib/api/client"
import { authedFetch } from "@/lib/data/auth"
import type { Permission } from "@/lib/data/permissions"

export type PermissionValues = {
  name: string
}

export async function createPermission(values: PermissionValues) {
  try {
    return { success: true as const, permission: await authedFetch<Permission>("/api/v1/permissions", { method: "POST", body: values }) }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Permission gagal disimpan." }
  }
}

export async function updatePermission(permissionId: number, values: PermissionValues) {
  try {
    return { success: true as const, permission: await authedFetch<Permission>(`/api/v1/permissions/${permissionId}`, { method: "PUT", body: values }) }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Permission gagal diperbarui." }
  }
}

export async function deletePermission(permissionId: number) {
  try {
    await authedFetch(`/api/v1/permissions/${permissionId}`, { method: "DELETE" })
    return { success: true as const }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Permission gagal dihapus." }
  }
}
