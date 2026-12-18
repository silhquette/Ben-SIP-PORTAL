"use server"

import { ApiError } from "@/lib/api/client"
import { authedFetch } from "@/lib/data/auth"
import type { ScreeningRecord, ScreeningType } from "@/lib/data/screening-types"

type ActionResult = {
  success: boolean
  message?: string
  record?: ScreeningRecord
}

export async function getPatientScreenings(profileId: string, type: ScreeningType) {
  const path = type === "PANTAU ANGKAKU"
    ? `/api/v1/screening/angkaku/${profileId}`
    : `/api/v1/screening/simple/${profileId}`

  return authedFetch<ScreeningRecord[]>(path)
}

export async function createPatientScreening(
  profileId: string,
  type: ScreeningType,
  jsAnswer: Record<string, unknown>,
): Promise<ActionResult> {
  try {
    const path = type === "PANTAU ANGKAKU"
      ? `/api/v1/screening/angkaku/${profileId}`
      : `/api/v1/screening/simple/${profileId}`

    const record = await authedFetch<ScreeningRecord>(path, {
      method: "POST",
      body: { jsAnswer },
    })

    return { success: true, record }
  } catch (error) {
    return { success: false, message: error instanceof ApiError ? error.message : "Screening gagal disimpan." }
  }
}

export async function updatePatientScreening(
  record: ScreeningRecord,
  jsAnswer: Record<string, unknown>,
): Promise<ActionResult> {
  try {
    const path = record.szScreeningType === "PANTAU ANGKAKU"
      ? `/api/v1/screening/angkaku/${record.szScreeningId}`
      : `/api/v1/screening/simple/${record.szScreeningId}`

    const updated = await authedFetch<ScreeningRecord>(path, {
      method: "PUT",
      body: { jsAnswer },
    })

    return { success: true, record: updated }
  } catch (error) {
    return { success: false, message: error instanceof ApiError ? error.message : "Screening gagal diperbarui." }
  }
}

export async function deletePatientScreening(record: ScreeningRecord): Promise<ActionResult> {
  try {
    const path = record.szScreeningType === "PANTAU ANGKAKU"
      ? `/api/v1/screening/angkaku/${record.szScreeningId}`
      : `/api/v1/screening/simple/${record.szScreeningId}`

    await authedFetch(path, { method: "DELETE" })
    return { success: true }
  } catch (error) {
    return { success: false, message: error instanceof ApiError ? error.message : "Screening gagal dihapus." }
  }
}
