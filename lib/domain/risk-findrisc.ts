import type { ScreeningSimpleAnswer } from "@/lib/data/screening-types"

export type FindriscResult = { score: number | null; label: string; level: "low" | "increased" | "medium" | "high" | "very-high" | null }

export function calculateFindrisc(input: { age: number | null; sex: string | null | undefined; bmi: number | null; waist: number | null; answers: Partial<ScreeningSimpleAnswer> | undefined }): FindriscResult {
  const { age, sex, bmi, waist, answers } = input
  const complete = answers && ["q_01", "q_02", "q_03", "q_04", "q_05", "q_06", "q_07"].every((key) => typeof answers[key as keyof ScreeningSimpleAnswer] === "string")
  if (age === null || !sex || bmi === null || waist === null || !complete) return { score: null, label: "Data belum lengkap", level: null }
  let score = age >= 65 ? 4 : age >= 55 ? 3 : age >= 45 ? 2 : 0
  score += bmi >= 30 ? 3 : bmi >= 25 ? 1 : 0
  const female = sex.toLowerCase() === "perempuan"
  score += female ? waist >= 88 ? 4 : waist >= 80 ? 3 : 0 : waist >= 102 ? 4 : waist >= 94 ? 3 : 0
  score += answers.q_01 === "Tidak" ? 2 : 0
  score += answers.q_02 === "Tidak" ? 1 : 0
  score += answers.q_03 === "Ya" ? 2 : 0
  score += answers.q_06 === "Ya" ? 5 : 0
  score += answers.q_07 === "Keluarga inti" ? 5 : answers.q_07 === "Keluarga lain" ? 3 : 0
  return { score, level: score >= 21 ? "very-high" : score >= 15 ? "high" : score >= 12 ? "medium" : score >= 7 ? "increased" : "low", label: score >= 21 ? "Risiko sangat tinggi" : score >= 15 ? "Risiko tinggi" : score >= 12 ? "Risiko sedang" : score >= 7 ? "Risiko sedikit meningkat" : "Risiko rendah" }
}
