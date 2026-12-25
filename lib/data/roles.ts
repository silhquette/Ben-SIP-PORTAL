import "server-only"

import { authedFetch } from "@/lib/data/auth"
import type { Permission } from "@/lib/data/permissions"

export type Role = {
  id: number
  name: string
  guard_name?: string
  permissions: Permission[]
  created_at?: string
  updated_at?: string
}

export function getRoles() {
  return authedFetch<Role[]>("/api/v1/roles")
}
