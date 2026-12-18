"use server"

import { ApiError } from "@/lib/api/client"
import { authedFetch } from "@/lib/data/auth"
import type { Medicine } from "@/app/(authenticated)/patient/[id]/medicine/medicine-types"

export type MedicineValues = Omit<Medicine, "szMedicineId" | "szPatientProfileId" | "created_at" | "updated_at" | "deleted_at">

export async function getPatientMedicines(profileId: string) {
  return authedFetch<Medicine[]>(`/api/v1/patient-medicine/patients/${profileId}`)
}

export async function createPatientMedicine(profileId: string, values: MedicineValues) {
  try {
    return { success: true, medicine: await authedFetch<Medicine>(`/api/v1/patient-medicine/patients/${profileId}`, { method: "POST", body: values }) }
  } catch (error) {
    return { success: false, message: error instanceof ApiError ? error.message : "Obat gagal disimpan." }
  }
}

export async function updatePatientMedicine(medicine: Medicine, values: MedicineValues) {
  try {
    return { success: true, medicine: await authedFetch<Medicine>(`/api/v1/patient-medicine/${medicine.szMedicineId}`, { method: "PUT", body: values }) }
  } catch (error) {
    return { success: false, message: error instanceof ApiError ? error.message : "Obat gagal diperbarui." }
  }
}

export async function deletePatientMedicine(medicine: Medicine) {
  try {
    await authedFetch(`/api/v1/patient-medicine/${medicine.szMedicineId}`, { method: "DELETE" })
    return { success: true }
  } catch (error) {
    return { success: false, message: error instanceof ApiError ? error.message : "Obat gagal dihapus." }
  }
}
