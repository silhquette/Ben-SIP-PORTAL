import {
  ClipboardCheck,
  Gauge,
  PhoneCall,
  UserCheck,
  UsersRound,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { DashboardOverview } from "@/lib/data/dashboard-types"

// Placeholder sampai definisi kelengkapan pengisian disepakati.
const DUMMY_COMPLETENESS_PERCENTAGE = 72

const numberFormat = new Intl.NumberFormat("id-ID")

const percentageFormat = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 1,
})

export function DashboardCards({
  summary,
  monitoring,
}: {
  summary: DashboardOverview["summary"]
  monitoring: DashboardOverview["monitoring"]
}) {
  const activePercentage =
    summary.registered_patients > 0
      ? (summary.active_patients / summary.registered_patients) * 100
      : 0

  const completeness =
    summary.completeness_percentage ?? DUMMY_COMPLETENESS_PERCENTAGE
  const isCompletenessDummy = summary.completeness_percentage === null

  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @4xl/main:grid-cols-6 dark:*:data-[slot=card]:bg-card">
      <Card className="@container/card @4xl/main:col-span-2">
        <CardHeader>
          <CardDescription>Pasien Terdaftar</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {numberFormat.format(summary.registered_patients)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <UsersRound />
              Total akun
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 font-medium">
            Seluruh pasien terdaftar
          </div>
          <div className="text-muted-foreground">
            Akun pasien yang masih aktif
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card @4xl/main:col-span-2">
        <CardHeader>
          <CardDescription>Pasien Aktif</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {numberFormat.format(summary.active_patients)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <UserCheck />
              {percentageFormat.format(activePercentage)}%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 font-medium">
            {numberFormat.format(summary.active_with_control)} punya control ·{" "}
            {numberFormat.format(summary.active_with_medicine)} punya obat
          </div>
          <div className="text-muted-foreground">
            {numberFormat.format(summary.active_with_both)} pasien memiliki
            keduanya
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card @4xl/main:col-span-2">
        <CardHeader>
          <CardDescription>Pasien Rutin</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {numberFormat.format(summary.routine_patients)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <ClipboardCheck />
              ≥{monitoring.min_entries_for_routine} Pengisian /{" "}
              {monitoring.period_days} hari
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 font-medium">
            Pantau Angkaku tercatat
          </div>
          <div className="text-muted-foreground">
            Rata-rata{" "}
            {percentageFormat.format(
              summary.average_entries_per_patient
            )}x per pasien
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card @4xl/main:col-span-3">
        <CardHeader>
          <CardDescription>Kelengkapan Pengisian</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {percentageFormat.format(completeness)}%
          </CardTitle>
          <CardAction>
            <Badge variant={isCompletenessDummy ? "secondary" : "outline"}>
              <Gauge />
              {isCompletenessDummy ? "Contoh data" : "Terisi"}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 font-medium">
            {isCompletenessDummy
              ? "Angka sementara"
              : "Data pengisian pasien"}
          </div>
          <div className="text-muted-foreground">
            {isCompletenessDummy
              ? "Definisi kelengkapan belum final"
              : "Persentase data yang lengkap"}
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card @xl/main:col-span-2 @4xl/main:col-span-3">
        <CardHeader>
          <CardDescription>Perlu Ditindaklanjuti</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {numberFormat.format(summary.follow_up_patients)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <PhoneCall />
              lebih dari 14 hari
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 font-medium">
            Perlu dihubungi kembali
          </div>
          <div className="text-muted-foreground">
            Tidak aktif dan belum pernah Pantau Angkaku
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
