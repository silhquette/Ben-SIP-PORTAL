"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import type { DashboardOverview } from "@/lib/data/dashboard-types"

const chartConfig = {
  patients: {
    label: "Pasien",
    color: "var(--primary)",
  },
} satisfies ChartConfig

export function DashboardCharts({
  monitoring,
}: {
  monitoring: DashboardOverview["monitoring"]
}) {
  const average = new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 1,
  }).format(monitoring.average_entries_per_patient)

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Sebaran Frekuensi Pantau Angkaku</CardTitle>
        <CardDescription>
          {monitoring.period_days} hari terakhir ·{" "}
          {monitoring.patients_with_entries} pasien mengisi ·{" "}
          {monitoring.total_entries} entri
        </CardDescription>
        <CardAction>
          <Badge variant="outline">Rata-rata {average}x / pasien</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        {monitoring.total_entries === 0 ? (
          <div className="flex h-62.5 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
            Belum ada pengisian Pantau Angkaku dalam{" "}
            {monitoring.period_days} hari terakhir.
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-62.5 w-full"
          >
            <BarChart
              accessibilityLayer
              data={monitoring.distribution}
              margin={{ left: 0, right: 12 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={32}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar
                dataKey="patients"
                fill="var(--color-patients)"
                radius={[8, 8, 0, 0]}
                maxBarSize={88}
              />
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  )
}
