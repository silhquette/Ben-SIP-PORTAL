import { getNumberValue } from "@/lib/utils"

export function calculateBmi(weight: unknown, height: unknown): number | null {
  const bb = getNumberValue(weight)
  const tb = getNumberValue(height)
  if (bb === null || tb === null || bb <= 0 || tb <= 0) return null
  return bb / (tb / 100) ** 2
}

export function getBmiStatus(value: number | null): string | null {
  if (value === null) return null
  if (value < 18.5) return "Berat badan kurang"
  if (value < 23) return "Normal"
  if (value < 25) return "Berat badan lebih"
  if (value < 30) return "Obesitas tingkat I"
  return "Obesitas tingkat II"
}

export function formatBmi(value: number | null): string {
  return value === null ? "" : value.toFixed(1)
}
