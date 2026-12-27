import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { DashboardFollowUpPatient } from "@/lib/data/dashboard-types"

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
})

function formatDate(value: string | null, fallback = "-") {
  if (!value) return fallback
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return fallback
  return dateFormatter.format(date)
}

export function DataTable({
  data,
  total,
}: {
  data: DashboardFollowUpPatient[]
  total: number
}) {
  return (
    <div className="flex flex-col gap-4 px-4 lg:px-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-base font-semibold">
            Pasien Perlu Ditindaklanjuti
          </h2>
          <p className="text-sm text-muted-foreground">
            Tidak aktif lebih dari 14 hari dan belum pernah mengisi Pantau
            Angkaku.
          </p>
        </div>
        <Badge variant="outline">{total} pasien</Badge>
      </div>

      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead>Pasien</TableHead>
              <TableHead>No. Telepon</TableHead>
              <TableHead>Login Terakhir</TableHead>
              <TableHead>Terdaftar Sejak</TableHead>
              <TableHead>Tidak Aktif</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length ? (
              data.map((patient) => (
                <TableRow key={patient.szPatientProfileId}>
                  <TableCell className="font-medium">
                    {patient.name || "-"}
                  </TableCell>
                  <TableCell>
                    {patient.phone ? (
                      <a
                        href={`tel:${patient.phone}`}
                        className="hover:underline"
                      >
                        {patient.phone}
                      </a>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell>
                    {formatDate(patient.last_login_at, "Belum pernah")}
                  </TableCell>
                  <TableCell>
                    {formatDate(patient.account_created_at)}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {patient.inactivity_days} hari
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Link
                      href={`/patient/${patient.szPatientProfileId}`}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      Lihat pasien
                    </Link>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-24 text-center text-muted-foreground"
                >
                  Tidak ada pasien yang perlu ditindaklanjuti.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {total > data.length ? (
        <p className="text-xs text-muted-foreground">
          Menampilkan {data.length} dari {total} pasien, diurutkan berdasarkan
          lama tidak aktif.
        </p>
      ) : null}
    </div>
  )
}
