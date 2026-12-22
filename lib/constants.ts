import type { BloodSugarType } from "@/lib/data/screening-types"

export const LOCALE = "id-ID"

export const SCREENING_QUESTIONS = [
  ["q_01", "Apakah rutin melakukan aktivitas fisik minimal 30 menit setiap hari?", ["Ya", "Tidak"]],
  ["q_02", "Apakah konsumsi sayur atau buah setiap hari?", ["Ya", "Tidak"]],
  ["q_03", "Apakah terdapat riwayat penggunaan obat antihipertensi?", ["Ya", "Tidak"]],
  ["q_04", "Apakah terdapat riwayat hipertensi pada orang tua?", ["Tidak ada", "Satu orang tua", "Kedua orang tua"]],
  ["q_05", "Apakah terdapat kebiasaan merokok?", ["Ya", "Tidak"]],
  ["q_06", "Apakah terdapat riwayat gula darah tinggi sebelumnya?", ["Ya", "Tidak"]],
  ["q_07", "Apakah terdapat riwayat DM dalam keluarga?", ["Tidak ada", "Keluarga lain", "Keluarga inti"]],
] as const

export const BLOOD_SUGAR_TYPES: Array<{ value: BloodSugarType; label: string }> = [
  { value: "GDP", label: "Gula Darah Puasa" },
  { value: "GDS", label: "Gula Darah Sewaktu" },
  { value: "GD2PP", label: "Gula Darah 2 Jam Setelah Makan" },
]

export const PAGE_SIZES = [10, 20, 30, 50] as const

export type LifestyleRiskEducation = { title: string; items: string[] }

export const FINDRISC_EDUCATION: Array<LifestyleRiskEducation & { minScore: number; maxScore: number }> = [
  { minScore: 0, maxScore: 6, title: "0–6 poin | Risiko rendah", items: ["Pertahankan pola makan teratur dengan ½ piring berisi sayur dan buah, serta ½ lainnya nasi dan lauk.", "Batasi minuman manis, seperti teh manis, sirup, dan minuman kemasan.", "Lakukan jalan kaki atau olahraga ringan minimal 30 menit sehari, 5 hari seminggu.", "Pertahankan berat badan sehat."] },
  { minScore: 7, maxScore: 11, title: "7–11 poin | Risiko sedikit meningkat", items: ["Kurangi minuman manis dan ganti dengan air putih.", "Atur porsi makan menggunakan prinsip ½ piring sayur dan buah, ¼ nasi, dan ¼ lauk berprotein.", "Batasi gorengan dan makanan tinggi gula.", "Jalan kaki minimal 30 menit sehari, 5 hari seminggu.", "Pantau berat badan dan lingkar perut secara berkala."] },
  { minScore: 12, maxScore: 14, title: "12–14 poin | Risiko sedang", items: ["Batasi minuman manis dan ganti dengan air putih.", "Isi ½ piring dengan sayur dan buah, ¼ nasi, dan ¼ lauk seperti ikan, telur, tahu, atau tempe.", "Kurangi gorengan dan makanan tinggi lemak.", "Jalan cepat atau bersepeda minimal 30 menit sehari, 5 hari seminggu.", "Periksa gula darah di Puskesmas."] },
  { minScore: 15, maxScore: 20, title: "15–20 poin | Risiko tinggi", items: ["Segera periksa gula darah puasa dan/atau HbA1c di Puskesmas.", "Hindari minuman manis dan batasi makanan tinggi gula.", "Atur porsi makan dengan ½ piring sayur dan buah, ¼ makanan pokok, dan ¼ lauk.", "Lakukan olahraga intensitas sedang minimal 150 menit seminggu.", "Bila berat badan berlebih, targetkan penurunan berat badan 5–7% secara bertahap."] },
  { minScore: 21, maxScore: 26, title: "21–26 poin | Risiko sangat tinggi", items: ["Segera konsultasi dan periksa gula darah di Puskesmas.", "Ganti minuman manis dengan air putih.", "Lakukan aktivitas fisik bertahap hingga mencapai 150 menit seminggu.", "Ikuti pendampingan tenaga kesehatan untuk mengatur pola makan dan berat badan."] },
]
