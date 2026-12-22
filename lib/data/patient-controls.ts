import "server-only"

import { authedFetch } from "@/lib/data/auth"
import type { PatientControl } from "@/app/(authenticated)/patient/[id]/control/control-types"

export function getPatientControls(profileId: string) {
  return authedFetch<PatientControl[]>(`/api/v1/patient-control/patients/${profileId}`)
}
