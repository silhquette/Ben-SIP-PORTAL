"use server"

import { ApiError } from "@/lib/api/client"
import { authedFetch } from "@/lib/data/auth"

export type PatientPermissions = {
  medicine: boolean
  control: boolean
}

export async function updatePatientPermissions(
  profileId: string,
  permissions: PatientPermissions,
) {
  try {
    const data = await authedFetch<PatientPermissions>(
      `/api/v1/patients/${profileId}/permissions`,
      { method: "PATCH", body: permissions },
    )

    return { success: true as const, permissions: data }
  } catch (error) {
    return {
      success: false as const,
      message: error instanceof ApiError ? error.message : "Permission gagal diperbarui.",
    }
  }
}
