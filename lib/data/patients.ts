import "server-only"

import { authedFetch } from "@/lib/data/auth"
import type { PatientProfile } from "@/app/(authenticated)/patient/_data/patient-types"

export function getPatients() {
  return authedFetch<PatientProfile[]>("/api/v1/patients")
}

export function getPatient(patientProfileId: string) {
  return authedFetch<PatientProfile>(`/api/v1/patients/${patientProfileId}`)
}
