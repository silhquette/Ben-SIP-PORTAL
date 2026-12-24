export type ParentalHypertension = 0 | 1 | 2
export type FraminghamHypertensionInput = { age: number | null; sex: string | null | undefined; systolic: number | null; diastolic: number | null; bmi: number | null; smoker: boolean | null; parentalHypertension: ParentalHypertension | null }
export type FraminghamHypertensionRisk = { oneYear: number; twoYear: number; fourYear: number }

const isValidSex = (sex: string | null | undefined) => {
  const normalized = sex?.toLowerCase()
  return normalized === "perempuan" || normalized === "female" || normalized === "f" || normalized === "laki-laki" || normalized === "laki laki" || normalized === "male" || normalized === "m"
}

export function getFraminghamHypertensionMissingFields(input: FraminghamHypertensionInput): string[] {
  const missingFields: string[] = []

  if (input.age === null || !Number.isFinite(input.age) || input.age < 20 || input.age > 69) missingFields.push("Usia (20–69 tahun)")
  if (!isValidSex(input.sex)) missingFields.push("Jenis kelamin")
  if (input.systolic === null || !Number.isFinite(input.systolic)) missingFields.push("Tekanan darah sistolik")
  if (input.diastolic === null || !Number.isFinite(input.diastolic)) missingFields.push("Tekanan darah diastolik")
  if (input.bmi === null || !Number.isFinite(input.bmi)) missingFields.push("BMI")
  if (input.smoker === null) missingFields.push("Status merokok")
  if (input.parentalHypertension === null) missingFields.push("Riwayat hipertensi orang tua")

  return missingFields
}
const SCALE = 0.87692
const INTERCEPT = 22.94954

export function calculateFraminghamHypertensionRisk(input: FraminghamHypertensionInput): FraminghamHypertensionRisk | null {
  const { age, sex, systolic, diastolic, bmi, smoker, parentalHypertension } = input
  if (age === null || age < 20 || age > 69 || systolic === null || diastolic === null || bmi === null || smoker === null || parentalHypertension === null) return null
  const normalized = sex?.toLowerCase()
  const female = normalized === "perempuan" || normalized === "female" || normalized === "f"
  const male = normalized === "laki-laki" || normalized === "laki laki" || normalized === "male" || normalized === "m"
  if (!female && !male) return null
  const predictor = age * -0.15641 + (female ? 1 : 0) * -0.20293 + systolic * -0.05933 + diastolic * -0.12847 + (smoker ? 1 : 0) * -0.19073 + parentalHypertension * -0.16612 + bmi * -0.03388 + age * diastolic * 0.00162
  const risk = (years: number) => (1 - Math.exp(-Math.exp((Math.log(years) - (INTERCEPT + predictor)) / SCALE))) * 100
  return { oneYear: risk(1), twoYear: risk(2), fourYear: risk(4) }
}
