import { SCREENING_TYPES, type ScreeningAngkakuAnswer, type ScreeningRecord, type ScreeningSimpleAnswer } from "@/lib/data/screening-types"
import { SCREENING_QUESTIONS } from "@/lib/constants"
import { calculateBmi } from "@/lib/domain/anthropometry"

export function getLatestScreening<T extends ScreeningRecord>(records: T[], type: T["szScreeningType"]): T | undefined {
  return records.filter((record) => record.szScreeningType === type).toSorted((a, b) => {
    return new Date(b.updated_at || b.created_at).getTime() - new Date(a.updated_at || a.created_at).getTime()
  })[0]
}

export function isSimpleScreening(record: ScreeningRecord | undefined): record is ScreeningRecord & { szScreeningType: typeof SCREENING_TYPES.SIMPLE; jsAnswer: ScreeningSimpleAnswer } {
  return record?.szScreeningType === SCREENING_TYPES.SIMPLE
}

export function isAngkakuScreening(record: ScreeningRecord | undefined): record is ScreeningRecord & { szScreeningType: typeof SCREENING_TYPES.ANGKAKU; jsAnswer: ScreeningAngkakuAnswer } {
  return record?.szScreeningType === SCREENING_TYPES.ANGKAKU
}

export function countAnsweredQuestions(answer: Partial<ScreeningSimpleAnswer> | undefined): number {
  return answer ? SCREENING_QUESTIONS.filter(([id]) => Boolean(answer[id as keyof ScreeningSimpleAnswer])).length : 0
}

export function buildSimpleScreeningPayload(values: Record<string, string>): Partial<ScreeningSimpleAnswer> {
  return Object.fromEntries(SCREENING_QUESTIONS.map(([id]) => [id, values[id]]))
}

export function buildAngkakuScreeningPayload(values: Record<string, string>): ScreeningAngkakuAnswer {
  return {
    ...values,
    decImt: calculateBmi(values.szBb, values.szTb),
    dtmSavedAt: new Date().toISOString(),
  } as ScreeningAngkakuAnswer
}
