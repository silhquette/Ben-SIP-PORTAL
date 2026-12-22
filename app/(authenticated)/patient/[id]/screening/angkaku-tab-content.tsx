import { authedFetch } from "@/lib/data/auth"
import type { ScreeningRecord } from "@/lib/data/screening-types"
import AngkakuTable from "./angkaku-table"

export default async function AngkakuTabContent({ profileId }: { profileId: string }) {
  const records = await authedFetch<ScreeningRecord[]>(`/api/v1/screening/angkaku/${profileId}`)

  return <AngkakuTable profileId={profileId} initialRecords={records} />
}
