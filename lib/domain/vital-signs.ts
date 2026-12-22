export function getBloodPressureStatus(sys: number | null, dia: number | null): string | null {
  if (sys === null || dia === null) return null
  if (sys > 180 || dia > 120) return "Sangat tinggi"
  if (sys >= 140 || dia >= 90) return "Hipertensi tahap 2"
  if (sys >= 130 || dia >= 80) return "Hipertensi tahap 1"
  if (sys >= 120 && dia < 80) return "Meningkat"
  if (sys < 120 && dia < 80) return "Normal"
  return null
}

export function getBloodSugarStatus(value: number | null, type: "GDP" | "GDS" | "GD2PP"): string | null {
  if (value === null) return null
  if (type === "GDP") return value >= 126 ? "Tinggi" : value >= 100 ? "Prediabetes" : value >= 70 ? "Normal" : "Rendah"
  if (type === "GD2PP") return value >= 200 ? "Tinggi" : value >= 140 ? "Prediabetes" : value >= 70 ? "Normal" : "Rendah"
  return value >= 200 ? "Tinggi" : value >= 70 ? "Dalam batas skrining" : "Rendah"
}
