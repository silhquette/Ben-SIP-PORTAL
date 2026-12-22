export const simpleScreeningQuestions = [
  ["q_01", "Apakah rutin melakukan aktivitas fisik minimal 30 menit setiap hari?", ["Ya", "Tidak"]],
  ["q_02", "Apakah konsumsi sayur atau buah setiap hari?", ["Ya", "Tidak"]],
  ["q_03", "Apakah terdapat riwayat penggunaan obat antihipertensi?", ["Ya", "Tidak"]],
  ["q_04", "Apakah terdapat riwayat hipertensi pada orang tua?", ["Ya", "Tidak"]],
  ["q_05", "Apakah terdapat kebiasaan merokok?", ["Ya", "Tidak"]],
  ["q_06", "Apakah terdapat riwayat gula darah tinggi sebelumnya?", ["Ya", "Tidak"]],
  ["q_07", "Apakah terdapat riwayat DM dalam keluarga?", ["Tidak ada", "Keluarga lain", "Keluarga inti"]],
] as const

export type SimpleScreeningValues = Record<string, string>

export const emptySimpleScreeningValues: SimpleScreeningValues = Object.fromEntries(
  simpleScreeningQuestions.map(([id]) => [id, ""]),
)
