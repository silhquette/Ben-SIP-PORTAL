export const medicineCategories = ["Hipertensi", "Diabetes", "Vitamin/Lainnya"] as const
export const medicineDoses = ["1x1 (1 kali sehari)", "2x1 (2 kali sehari)", "3x1 (3 kali sehari)", "Lainnya"] as const
export const medicineRules = ["sebelum makan", "sesudah makan", "sebelum tidur", "sesudah tidur", "pagi hari", "malam hari"] as const

export type MedicineCategory = (typeof medicineCategories)[number]
export type MedicineDose = (typeof medicineDoses)[number]
export type MedicineRule = (typeof medicineRules)[number]

export interface Medicine {
  szMedicineId: string
  szPatientProfileId: string
  szMedName: string
  szMedCategory: MedicineCategory
  szDose: MedicineDose
  szSpecialDose: string
  szRules: MedicineRule
  dtmConsume: string
  created_at: string
  updated_at: string
  deleted_at: string | null
}
