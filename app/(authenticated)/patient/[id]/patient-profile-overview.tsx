import {
  BriefcaseBusiness,
  CalendarDays,
  ClipboardEdit,
  ClipboardList,
  Fingerprint,
  IdCard,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import type { PatientProfile } from "../_data/patient-types"
import { getInitials, maskString } from "@/lib/utils"

function displayValue(value?: string | number | null) {
  if (value === undefined || value === null || value === "") return "Belum tersedia"
  return String(value)
}

function ProfileDetail({
  icon: Icon,
  label,
  value,
  className
}: {
  icon: typeof UserRound
  label: string
  value: string
  className?: string
}) {
  return (
    <div className={`flex min-w-0 items-center gap-3 ` + className}>
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <p className="mt-1 truncate text-sm font-medium" title={value}>
          {value}
        </p>
      </div>
    </div>
  )
}

export default function PatientProfileOverview({ patient }: { patient: PatientProfile }) {
  const name = displayValue(patient.user?.szName)
  const address = [patient.szAddress1, patient.szAddress2, patient.szAddress3]
    .filter(Boolean)
    .join(", ")
  const fullAddress = address
    ? `${address}, Kabupaten Gresik, Provinsi Jawa Timur`
    : "Kabupaten Gresik, Provinsi Jawa Timur"

  return (
    <Card className="overflow-hidden border-primary/15 pt-0!">
      <CardHeader className="gap-0 bg-primary/6 px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <Avatar size="default" className="size-12 border-2 border-background bg-primary/15 text-primary">
              <AvatarFallback className="bg-primary/10 text-xl font-semibold text-primary">
                {getInitials(name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate text-xl font-semibold tracking-tight sm:text-2xl">{name}</h1>
                <Badge variant="secondary" className="gap-1.5 font-medium">
                  <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                  Profil aktif
                </Badge>
              </div>
              <p className="mt-1 flex items-end gap-1.5 text-sm text-muted-foreground">
                <IdCard aria-hidden="true" size={20} />
                {displayValue(maskString(patient.szPatientProfileId, 16, 4, 4, '*'))}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start rounded-lg border border-primary/15 bg-background/70 px-3 py-2 text-sm text-muted-foreground sm:self-center">
            <ClipboardEdit aria-hidden="true" />
            Diagnosa Pasien
          </div>
        </div>
      </CardHeader>

      <CardContent className="">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <ProfileDetail icon={CalendarDays} label="Usia" value={`${displayValue(patient.iAge)} tahun`} />
          <ProfileDetail icon={UserRound} label="Jenis kelamin" value={displayValue(patient.szSex)} />
          <ProfileDetail icon={BriefcaseBusiness} label="Pekerjaan" value={displayValue(patient.szJob)} />
          <ProfileDetail icon={Phone} label="Nomor telepon" value={displayValue(patient.user?.szPhone)} />
          <ProfileDetail icon={Fingerprint} label="NIK" value={displayValue(patient.user?.szNIK)} />
          <ProfileDetail icon={ClipboardList} label="Diagnosis" value={displayValue(patient.diagnose?.szDiagnose)} />
          <ProfileDetail icon={MapPin} label="Alamat" value={fullAddress} className="col-span-2" />
        </div>
      </CardContent>
    </Card>
  )
}
