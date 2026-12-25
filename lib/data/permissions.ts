import "server-only"

import { authedFetch } from "@/lib/data/auth"

export type Permission = {
  id: number
  name: string
  guard_name?: string
  created_at?: string
  updated_at?: string
}

export function getPermissions() {
  return authedFetch<Permission[]>("/api/v1/permissions")
}
