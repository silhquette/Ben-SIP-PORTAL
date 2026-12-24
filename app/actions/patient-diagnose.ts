"use server"

import { ApiError } from "@/lib/api/client"
import { authedFetch } from "@/lib/data/auth"

export type PatientDiagnose = { szDiagnose: string }

export type DiagnoseValues = { szPatientProfileId: string; szDiagnose: string }

export async function createPatientDiagnose(values: DiagnoseValues) {
  try {
    return { success: true as const, diagnose: await authedFetch<PatientDiagnose>("/api/v1/patient-diagnose", { method: "POST", body: values }) }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Diagnosis gagal disimpan." }
  }
}

export async function deletePatientDiagnose(profileId: string) {
  try {
    await authedFetch(`/api/v1/patient-diagnose/patient/${profileId}`, { method: "DELETE" })
    return { success: true as const }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Diagnosis gagal dihapus." }
  }
}
