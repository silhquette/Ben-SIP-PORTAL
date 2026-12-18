"use client"

import { useCallback, useEffect, useState } from "react"
import type { FormEvent } from "react"
import { EllipsisVertical, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { ScreeningRecord, ScreeningType } from "@/lib/data/screening-types"
import { createPatientScreening, deletePatientScreening, getPatientScreenings, updatePatientScreening } from "@/app/actions/screening"

const simpleQuestions = [
  ["q_01", "Apakah rutin melakukan aktivitas fisik minimal 30 menit setiap hari?", ["Ya", "Tidak"]],
  ["q_02", "Apakah konsumsi sayur atau buah setiap hari?", ["Ya", "Tidak"]],
  ["q_03", "Apakah terdapat riwayat penggunaan obat antihipertensi?", ["Ya", "Tidak"]],
  ["q_04", "Apakah terdapat riwayat hipertensi pada orang tua?", ["Ya", "Tidak"]],
  ["q_05", "Apakah terdapat kebiasaan merokok?", ["Ya", "Tidak"]],
  ["q_06", "Apakah terdapat riwayat gula darah tinggi sebelumnya?", ["Ya", "Tidak"]],
  ["q_07", "Apakah terdapat riwayat DM dalam keluarga?", ["Tidak ada", "Keluarga lain", "Keluarga inti"]],
] as const

type ScreeningFormProps = {
  profileId: string
  type: ScreeningType
}

type FormValues = Record<string, string>

const emptyAngkaku: FormValues = {
  dtmDate: "",
  szSys: "",
  szDia: "",
  szBg: "",
  szBgType: "GDP",
  szLp: "",
  szBb: "",
  szTb: "",
  szNote: "",
}

function valuesFromRecord(record: ScreeningRecord | null): FormValues {
  if (!record) return {}
  return Object.fromEntries(Object.entries(record.jsAnswer).map(([key, value]) => [key, String(value ?? "")]))
}

function formatDate(value: unknown) {
  if (!value) return "-"
  return new Date(String(value)).toLocaleDateString("id-ID")
}

export default function ScreeningTabContent({ profileId, type }: ScreeningFormProps) {
  const [records, setRecords] = useState<ScreeningRecord[]>([])
  const [selected, setSelected] = useState<ScreeningRecord | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      setRecords(await getPatientScreenings(profileId, type))
      setError(null)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Data screening gagal dimuat.")
    } finally {
      setLoading(false)
    }
  }, [profileId, type])

  useEffect(() => {
    void load()
  }, [load])

  async function save(values: FormValues) {
    const jsAnswer = type === "SCREENING SINGKAT"
      ? Object.fromEntries(simpleQuestions.map(([id]) => [id, values[id]]))
      : {
          ...values,
          decImt: values.szBb && values.szTb ? Number(values.szBb) / (Number(values.szTb) / 100) ** 2 : null,
          dtmSavedAt: new Date().toISOString(),
        }

    const result = selected
      ? await updatePatientScreening(selected, jsAnswer)
      : await createPatientScreening(profileId, type, jsAnswer)

    if (!result.success) {
      setError(result.message ?? "Screening gagal disimpan.")
      return
    }

    setFormOpen(false)
    setSelected(null)
    await load()
  }

  async function remove(record: ScreeningRecord) {
    if (!window.confirm("Hapus data screening ini?")) return
    const result = await deletePatientScreening(record)
    if (!result.success) {
      setError(result.message ?? "Screening gagal dihapus.")
      return
    }
    await load()
  }

  const title = type === "SCREENING SINGKAT" ? "Screening Singkat" : "Pantau Angkaku"

  return (
    <Card className="mt-4">
      <CardHeader className="flex-row items-center justify-between gap-4">
        <CardTitle>{title}</CardTitle>
        <Button onClick={() => { setSelected(null); setError(null); setFormOpen(true) }}><Plus /> Tambah</Button>
      </CardHeader>
      <CardContent>
        {error && <p className="mb-4 text-sm text-destructive">{error}</p>}
        {loading ? <p className="text-sm text-muted-foreground">Memuat data...</p> : records.length === 0 ? <p className="text-sm text-muted-foreground">Belum ada data {title}.</p> : (
          <div className="space-y-3">
            {records.map((record) => (
              <div key={record.szScreeningId} className="rounded-lg border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    {type === "SCREENING SINGKAT" ? (
                      <div className="grid gap-2 sm:grid-cols-2">
                        {simpleQuestions.map(([id, question]) => <p key={id} className="text-sm"><span className="font-medium">{question}</span><br />{String(record.jsAnswer[id] ?? "-")}</p>)}
                      </div>
                    ) : (
                      <div className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
                        <p><span className="font-medium">Tanggal</span><br />{formatDate(record.jsAnswer.dtmDate)}</p>
                        <p><span className="font-medium">Tekanan darah</span><br />{String(record.jsAnswer.szSys ?? "-")}/{String(record.jsAnswer.szDia ?? "-")} mmHg</p>
                        <p><span className="font-medium">Gula darah</span><br />{String(record.jsAnswer.szBg ?? "-")} ({String(record.jsAnswer.szBgType ?? "-")})</p>
                        <p><span className="font-medium">BB / TB / LP</span><br />{String(record.jsAnswer.szBb ?? "-")} / {String(record.jsAnswer.szTb ?? "-")} / {String(record.jsAnswer.szLp ?? "-")}</p>
                        {Boolean(record.jsAnswer.szNote) && <p className="sm:col-span-2 lg:col-span-4"><span className="font-medium">Catatan</span><br />{String(record.jsAnswer.szNote)}</p>}
                      </div>
                    )}
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button variant="outline" size="sm" onClick={() => { setSelected(record); setError(null); setFormOpen(true) }}>Edit</Button>
                    <Button variant="destructive" size="sm" onClick={() => void remove(record)}><EllipsisVertical className="hidden" /> Hapus</Button>
                  </div>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">Dibuat {formatDate(record.created_at)}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
      <ScreeningFormDialog
        key={`${formOpen}-${selected?.szScreeningId ?? "new"}`}
        open={formOpen}
        type={type}
        record={selected}
        onOpenChange={setFormOpen}
        onSubmit={save}
      />
    </Card>
  )
}

function ScreeningFormDialog({ open, type, record, onOpenChange, onSubmit }: {
  open: boolean
  type: ScreeningType
  record: ScreeningRecord | null
  onOpenChange: (open: boolean) => void
  onSubmit: (values: FormValues) => void
}) {
  const [values, setValues] = useState<FormValues>(type === "SCREENING SINGKAT" ? {} : emptyAngkaku)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setValues(record ? valuesFromRecord(record) : type === "SCREENING SINGKAT" ? {} : emptyAngkaku)
  }, [record, type, open])

  function update(key: string, value: string) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const required = type === "SCREENING SINGKAT" ? simpleQuestions.map(([id]) => id) : ["dtmDate", "szSys", "szDia", "szBg", "szBgType", "szLp", "szBb", "szTb"]
    if (required.some((key) => !values[key]?.trim())) return
    setSaving(true)
    await onSubmit(values)
    setSaving(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{record ? "Edit" : "Tambah"} {type === "SCREENING SINGKAT" ? "Screening Singkat" : "Pantau Angkaku"}</DialogTitle>
          <DialogDescription>Lengkapi data screening pasien.</DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={submit}>
          {type === "SCREENING SINGKAT" ? simpleQuestions.map(([id, question, options], index) => (
            <fieldset key={id} className="grid gap-2">
              <Label>{index + 1}. {question}</Label>
              <div className="flex gap-2">
                {options.map((option) => <label key={option} className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm"><input type="radio" name={id} value={option} checked={values[id] === option} onChange={(event) => update(id, event.target.value)} required />{option}</label>)}
              </div>
            </fieldset>
          )) : <>
            <div className="grid gap-2"><Label htmlFor="screening-date">Tanggal pemeriksaan</Label><Input id="screening-date" type="date" value={values.dtmDate ?? ""} onChange={(event) => update("dtmDate", event.target.value)} required /></div>
            <div className="grid grid-cols-2 gap-3"><div className="grid gap-2"><Label htmlFor="screening-sys">Sistolik</Label><Input id="screening-sys" type="number" value={values.szSys ?? ""} onChange={(event) => update("szSys", event.target.value)} required /></div><div className="grid gap-2"><Label htmlFor="screening-dia">Diastolik</Label><Input id="screening-dia" type="number" value={values.szDia ?? ""} onChange={(event) => update("szDia", event.target.value)} required /></div></div>
            <div className="grid grid-cols-2 gap-3"><div className="grid gap-2"><Label htmlFor="screening-bg">Gula darah</Label><Input id="screening-bg" type="number" value={values.szBg ?? ""} onChange={(event) => update("szBg", event.target.value)} required /></div><div className="grid gap-2"><Label htmlFor="screening-bg-type">Jenis gula darah</Label><select id="screening-bg-type" className="h-9 rounded-md border bg-background px-3 text-sm" value={values.szBgType ?? "GDP"} onChange={(event) => update("szBgType", event.target.value)}><option value="GDP">GDP</option><option value="GDS">GDS</option><option value="GD2PP">GD2PP</option></select></div></div>
            <div className="grid grid-cols-3 gap-3"><div className="grid gap-2"><Label htmlFor="screening-lp">Lingkar perut</Label><Input id="screening-lp" type="number" value={values.szLp ?? ""} onChange={(event) => update("szLp", event.target.value)} required /></div><div className="grid gap-2"><Label htmlFor="screening-bb">Berat badan</Label><Input id="screening-bb" type="number" value={values.szBb ?? ""} onChange={(event) => update("szBb", event.target.value)} required /></div><div className="grid gap-2"><Label htmlFor="screening-tb">Tinggi badan</Label><Input id="screening-tb" type="number" value={values.szTb ?? ""} onChange={(event) => update("szTb", event.target.value)} required /></div></div>
            <div className="grid gap-2"><Label htmlFor="screening-note">Catatan <span className="text-muted-foreground">(Opsional)</span></Label><textarea id="screening-note" className="min-h-20 rounded-md border bg-background px-3 py-2 text-sm" value={values.szNote ?? ""} onChange={(event) => update("szNote", event.target.value)} /></div>
          </>}
          <DialogFooter><DialogClose render={<Button type="button" variant="outline" />}>Batal</DialogClose><Button type="submit" disabled={saving}>{saving ? "Menyimpan..." : "Simpan"}</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
