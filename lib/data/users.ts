import "server-only"

import { authedFetch } from "@/lib/data/auth"

export type User = {
  szUserId: string
  szName: string
  szNIK: string
  szUsername: string
  szPhone: string | null
  roles: string[]
}

export function getUsers() {
  return authedFetch<User[]>("/api/v1/users")
}
