import "server-only"

import { authedFetch } from "@/lib/data/auth"
import type { DashboardOverview } from "@/lib/data/dashboard-types"

export function getDashboardOverview() {
  return authedFetch<DashboardOverview>("/api/v1/dashboard/overview")
}
