"use server"

import { ApiError } from "@/lib/api/client"
import { authedFetch } from "@/lib/data/auth"
import type { PatientControl } from "@/app/(authenticated)/patient/[id]/control/control-types"

export type ControlValues = Pick<PatientControl, "dtmControl" | "dtmControlTime" | "szLocation" | "szDescription">

export async function createPatientControl(profileId: string, values: ControlValues) {
  try {
    return {
      success: true as const,
      control: await authedFetch<PatientControl>(`/api/v1/patient-control/patients/${profileId}`, {
        method: "POST",
        body: values,
      }),
    }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Jadwal kontrol gagal disimpan." }
  }
}

export async function updatePatientControl(control: PatientControl, values: ControlValues) {
  try {
    return {
      success: true as const,
      control: await authedFetch<PatientControl>(`/api/v1/patient-control/${control.szControlId}`, {
        method: "PUT",
        body: values,
      }),
    }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Jadwal kontrol gagal diperbarui." }
  }
}

export async function deletePatientControl(control: PatientControl) {
  try {
    await authedFetch(`/api/v1/patient-control/${control.szControlId}`, { method: "DELETE" })
    return { success: true as const }
  } catch (error) {
    return { success: false as const, message: error instanceof ApiError ? error.message : "Jadwal kontrol gagal dihapus." }
  }
}
