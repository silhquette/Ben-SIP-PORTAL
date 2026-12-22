"use client"

import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { ScreeningRecord } from "@/lib/data/screening-types"
import type { ScreeningFormValues } from "@/lib/data/screening-form-types"
import { BLOOD_SUGAR_TYPES } from "@/lib/constants"
import { calculateBmi, formatBmi, getBmiStatus } from "@/lib/domain/anthropometry"
import { getBloodPressureStatus, getBloodSugarStatus } from "@/lib/domain/vital-signs"
import { getNumberValue } from "@/lib/utils"
import { formatDateTimeLocal } from "@/lib/utils"

function formValues(record: ScreeningRecord | null): ScreeningFormValues {
  if (!record) return emptyValues
  return Object.fromEntries(Object.entries(record.jsAnswer).map(([key, value]) => [key, key === "dtmDate" ? formatDateTimeLocal(value) : String(value ?? "")]))
}

const emptyValues: ScreeningFormValues = { dtmDate: "", szSys: "", szDia: "", szBg: "", szBgType: "GDP", szLp: "", szBb: "", szTb: "", szNote: "" }

export default function AngkakuFormDialog({ open, record, onOpenChange, onSubmit }: {
  open: boolean
  record: ScreeningRecord | null
  onOpenChange: (open: boolean) => void
  onSubmit: (values: ScreeningFormValues) => void | Promise<void>
}) {
  const [values, setValues] = useState<ScreeningFormValues>(() => formValues(record))
  const [saving, setSaving] = useState(false)

  useEffect(() => setValues(record ? formValues(record) : emptyValues), [record, open])

  function update(key: string, value: string) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const required = ["dtmDate", "szSys", "szDia", "szBg", "szBgType", "szLp", "szBb", "szTb"]
    if (required.some((key) => !values[key]?.trim())) return
    setSaving(true)
    await onSubmit(values)
    setSaving(false)
  }

  const currentImt = calculateBmi(values.szBb, values.szTb)
  const bloodPressureStatus = getBloodPressureStatus(getNumberValue(values.szSys), getNumberValue(values.szDia))
  const bloodSugarStatus = getBloodSugarStatus(getNumberValue(values.szBg), values.szBgType as "GDP" | "GDS" | "GD2PP")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{record ? "Edit" : "Tambah"} Pantau Angkaku</DialogTitle>
          <DialogDescription>Lengkapi hasil pemeriksaan pasien. IMT akan dihitung otomatis.</DialogDescription>
        </DialogHeader>
        <form className="grid gap-5" onSubmit={submit}>
          <div className="rounded-xl border bg-muted/20 p-4 sm:p-5">
            <div className="mb-4"><h3 className="text-sm font-semibold">Hasil pemeriksaan</h3><p className="mt-1 text-xs text-muted-foreground">Masukkan hasil pemeriksaan sesuai catatan pengukuran.</p></div>
            <FieldGroup className="gap-4">
               <div className="mb-4 grid grid-cols-2 gap-3">
                 <div className="rounded-lg border bg-background p-3 text-sm"><p className="text-xs text-muted-foreground">Tekanan Darah</p><p className="mt-1 font-semibold">{values.szSys || "-"} / {values.szDia || "-"} mmHg</p>{bloodPressureStatus && <p className="text-xs text-muted-foreground">{bloodPressureStatus}</p>}</div>
                 <div className="rounded-lg border bg-background p-3 text-sm"><p className="text-xs text-muted-foreground">Gula Darah</p><p className="mt-1 font-semibold">{values.szBg || "-"} mg/dL</p>{bloodSugarStatus && <p className="text-xs text-muted-foreground">{bloodSugarStatus}</p>}</div>
               </div>
               <div className="grid gap-4 md:grid-cols-2">
                <Field><FieldLabel htmlFor="angkaku-date">Tanggal &amp; Jam Cek</FieldLabel><Input id="angkaku-date" type="datetime-local" value={values.dtmDate} onChange={(event) => update("dtmDate", event.target.value)} required /></Field>
                <Field><FieldLabel htmlFor="angkaku-bg">Kadar Gula Darah (mg/dL)</FieldLabel><Input id="angkaku-bg" type="number" min="0" inputMode="decimal" value={values.szBg} onChange={(event) => update("szBg", event.target.value)} required /></Field>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Field><FieldLabel htmlFor="angkaku-sys">Tekanan Darah Sistolik (Atas)</FieldLabel><Input id="angkaku-sys" type="number" min="0" inputMode="numeric" value={values.szSys} onChange={(event) => update("szSys", event.target.value)} required /></Field>
                <Field><FieldLabel htmlFor="angkaku-dia">Tekanan Darah Diastolik (Bawah)</FieldLabel><Input id="angkaku-dia" type="number" min="0" inputMode="numeric" value={values.szDia} onChange={(event) => update("szDia", event.target.value)} required /></Field>
              </div>
               <Field><FieldLabel htmlFor="angkaku-bg-type">Jenis Pemeriksaan Gula Darah</FieldLabel><Select value={values.szBgType} onValueChange={(value) => { if (value) update("szBgType", value) }}><SelectTrigger id="angkaku-bg-type" className="w-full"><SelectValue /></SelectTrigger><SelectContent>{BLOOD_SUGAR_TYPES.map((item) => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}</SelectContent></Select></Field>
            </FieldGroup>
          </div>
          <div className="rounded-xl border bg-muted/20 p-4 sm:p-5">
            <div className="mb-4"><h3 className="text-sm font-semibold">Pengukuran tubuh</h3><p className="mt-1 text-xs text-muted-foreground">IMT dihitung otomatis dari berat dan tinggi badan.</p></div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field><FieldLabel htmlFor="angkaku-lp">Lingkar Perut (cm)</FieldLabel><Input id="angkaku-lp" type="number" min="0" step="0.1" inputMode="decimal" value={values.szLp} onChange={(event) => update("szLp", event.target.value)} required /></Field>
              <Field><FieldLabel htmlFor="angkaku-bb">Berat Badan (kg)</FieldLabel><Input id="angkaku-bb" type="number" min="0" step="0.1" inputMode="decimal" value={values.szBb} onChange={(event) => update("szBb", event.target.value)} required /></Field>
              <Field><FieldLabel htmlFor="angkaku-tb">Tinggi Badan (cm)</FieldLabel><Input id="angkaku-tb" type="number" min="0" step="0.1" inputMode="decimal" value={values.szTb} onChange={(event) => update("szTb", event.target.value)} required /></Field>
               <Field><FieldLabel htmlFor="angkaku-imt">Indeks Massa Tubuh / IMT (Otomatis)</FieldLabel><Input id="angkaku-imt" value={formatBmi(currentImt)} readOnly className="bg-muted font-semibold" /><FieldDescription>{currentImt === null ? "kg/m² · dihitung dari berat dan tinggi badan" : `Kategori: ${getBmiStatus(currentImt)}`}</FieldDescription></Field>
            </div>
          </div>
          <Field><FieldLabel htmlFor="angkaku-note">Catatan (Opsional)</FieldLabel><textarea id="angkaku-note" rows={3} className="min-h-24 w-full rounded-xl border border-input bg-input/30 px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50" placeholder="Sebaiknya diisi tempat pemeriksaan (Posyandu, Prolanis, dsb.)" value={values.szNote} onChange={(event) => update("szNote", event.target.value)} /></Field>
          <DialogFooter><DialogClose render={<Button type="button" variant="outline" />}>Batal</DialogClose><Button type="submit" disabled={saving}>{saving ? "Menyimpan..." : "Simpan"}</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
