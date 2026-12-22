import { SCREENING_QUESTIONS } from "@/lib/constants"

export const simpleScreeningQuestions = SCREENING_QUESTIONS

export type SimpleScreeningValues = Record<string, string>

export const emptySimpleScreeningValues: SimpleScreeningValues = Object.fromEntries(
  simpleScreeningQuestions.map(([id]) => [id, ""]),
)
