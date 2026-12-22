export const SCREENING_TYPES = {
  SIMPLE: "SCREENING SINGKAT",
  ANGKAKU: "PANTAU ANGKAKU",
} as const

export type ScreeningType = (typeof SCREENING_TYPES)[keyof typeof SCREENING_TYPES]

export type ScreeningSimpleAnswer = {
  q_01: "Ya" | "Tidak"
  q_02: "Ya" | "Tidak"
  q_03: "Ya" | "Tidak"
  q_04: "Tidak ada" | "Satu orang tua" | "Kedua orang tua"
  q_05: "Ya" | "Tidak"
  q_06: "Ya" | "Tidak"
  q_07: "Tidak ada" | "Keluarga lain" | "Keluarga inti"
}

export type BloodSugarType = "GDP" | "GDS" | "GD2PP"

export type ScreeningAngkakuAnswer = {
  dtmDate: string
  szSys: string
  szDia: string
  szBg: string
  szBgType: BloodSugarType
  szLp: string
  szBb: string
  szTb: string
  szNote: string
  decImt: number | null
  dtmSavedAt: string
}

export type ScreeningRecord = {
  szScreeningId: string
  szScreeningType: ScreeningType
  szPatientProfileId: string
  jsAnswer: Record<string, unknown>
  created_at: string
  updated_at: string
}

export type ScreeningSimpleRecord = ScreeningRecord & {
  szScreeningType: typeof SCREENING_TYPES.SIMPLE
  jsAnswer: ScreeningSimpleAnswer
}

export type ScreeningAngkakuRecord = ScreeningRecord & {
  szScreeningType: typeof SCREENING_TYPES.ANGKAKU
  jsAnswer: ScreeningAngkakuAnswer
}
