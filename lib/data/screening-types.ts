export const SCREENING_TYPES = {
  SIMPLE: "SCREENING SINGKAT",
  ANGKAKU: "PANTAU ANGKAKU",
} as const

export type ScreeningType = (typeof SCREENING_TYPES)[keyof typeof SCREENING_TYPES]

export type ScreeningRecord = {
  szScreeningId: string
  szScreeningType: ScreeningType
  szPatientProfileId: string
  jsAnswer: Record<string, unknown>
  created_at: string
  updated_at: string
}
