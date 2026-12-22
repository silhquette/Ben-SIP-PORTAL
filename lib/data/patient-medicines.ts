import "server-only"

import { authedFetch } from "@/lib/data/auth"
import type { Medicine } from "@/app/(authenticated)/patient/[id]/medicine/medicine-types"

export function getPatientMedicines(profileId: string) {
  return authedFetch<Medicine[]>(`/api/v1/patient-medicine/patients/${profileId}`)
}
