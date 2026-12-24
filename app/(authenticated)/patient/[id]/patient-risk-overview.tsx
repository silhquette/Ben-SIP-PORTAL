import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { PatientProfile } from "../_data/patient-types"
import type { ScreeningRecord } from "@/lib/data/screening-types"
import { calculateBmi } from "@/lib/domain/anthropometry"
import { getLatestScreening, isAngkakuScreening, isSimpleScreening } from "@/lib/domain/screening"
import { calculateFindrisc } from "@/lib/domain/risk-findrisc"
import { calculateFraminghamHypertensionRisk, getFraminghamHypertensionMissingFields } from "@/lib/domain/risk-framingham-hypertension"
import type { ParentalHypertension } from "@/lib/domain/risk-framingham-hypertension"
import { getNumberValue } from "@/lib/utils"

function RiskValue({ children }: { children: React.ReactNode }) {
  return <div className="rounded-lg border bg-muted/20 p-4 text-sm">{children}</div>
}

export default function PatientRiskOverview({ patient, screenings }: { patient: PatientProfile; screenings: ScreeningRecord[] }) {
  const simple = getLatestScreening(screenings, "SCREENING SINGKAT")
  const angkaku = getLatestScreening(screenings, "PANTAU ANGKAKU")
  const simpleAnswer = isSimpleScreening(simple) ? simple.jsAnswer : undefined
  const angkakuAnswer = isAngkakuScreening(angkaku) ? angkaku.jsAnswer : undefined
  const bmi = calculateBmi(angkakuAnswer?.szBb, angkakuAnswer?.szTb)
  const findrisc = calculateFindrisc({
    age: getNumberValue(patient.iAge),
    sex: patient.szSex,
    bmi,
    waist: getNumberValue(angkakuAnswer?.szLp),
    answers: simpleAnswer,
  })
  const hypertensionInput = {
    age: getNumberValue(patient.iAge),
    sex: patient.szSex,
    systolic: getNumberValue(angkakuAnswer?.szSys),
    diastolic: getNumberValue(angkakuAnswer?.szDia),
    bmi,
    smoker: simpleAnswer ? simpleAnswer.q_05 === "Ya" : null,
    parentalHypertension: (simpleAnswer?.q_04 === "Tidak ada" ? 0 : simpleAnswer?.q_04 === "Satu orang tua" ? 1 : simpleAnswer?.q_04 === "Kedua orang tua" ? 2 : null) as ParentalHypertension | null,
  }
  const hypertension = calculateFraminghamHypertensionRisk(hypertensionInput)
  const hypertensionMissingFields = getFraminghamHypertensionMissingFields(hypertensionInput)
  const missingFieldsText = hypertensionMissingFields.length === 1
    ? hypertensionMissingFields[0]
    : `${hypertensionMissingFields.slice(0, -1).join(", ")}, dan ${hypertensionMissingFields.at(-1)}`

  return (
    <section className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Risiko FINDRISC</CardTitle>
          <CardDescription>Perkiraan risiko diabetes berdasarkan data screening terbaru.</CardDescription>
        </CardHeader>
        <CardContent>
          <RiskValue>
            {findrisc.score === null ? <span className="text-muted-foreground">Data belum lengkap</span> : <><strong className="text-xl">{findrisc.score} poin</strong><p className="mt-1">{findrisc.label}</p></>}
          </RiskValue>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Risiko Framingham Hypertension</CardTitle>
          <CardDescription>Perkiraan risiko kejadian hipertensi dalam beberapa periode.</CardDescription>
        </CardHeader>
        <CardContent>
          {hypertension === null ? <RiskValue><span className="text-muted-foreground">Data belum lengkap: {missingFieldsText}</span></RiskValue> : <div className="grid grid-cols-3 gap-2"><RiskValue><strong>{hypertension.oneYear.toFixed(1)}%</strong><p>1 tahun</p></RiskValue><RiskValue><strong>{hypertension.twoYear.toFixed(1)}%</strong><p>2 tahun</p></RiskValue><RiskValue><strong>{hypertension.fourYear.toFixed(1)}%</strong><p>4 tahun</p></RiskValue></div>}
        </CardContent>
      </Card>
    </section>
  )
}
