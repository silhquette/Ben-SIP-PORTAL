import { authedFetch } from "@/lib/data/auth"
import type { ScreeningRecord } from "@/lib/data/screening-types"
import SimpleScreeningContent from "./simple-screening-content"

export default async function SimpleScreeningTabContent({ profileId }: { profileId: string }) {
  const records = await authedFetch<ScreeningRecord[]>(`/api/v1/screening/simple/${profileId}`)

  return <SimpleScreeningContent profileId={profileId} initialRecords={records} />
}
