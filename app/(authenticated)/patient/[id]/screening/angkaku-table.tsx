"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { EllipsisVertical, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { ScreeningRecord } from "@/lib/data/screening-types"
import { createPatientScreening, deletePatientScreening, updatePatientScreening } from "@/app/actions/screening"
import AngkakuFormDialog from "./angkaku-form-dialog"
import { AngkakuDeleteDialog } from "./angkaku-delete-dialog"
import type { ScreeningFormValues } from "./screening-tab-content"

const pageSizes = [10, 20, 30, 50]
type SortKey = "dtmDate" | "bloodPressure" | "szBg" | "szBb" | "szNote"

function answer(record: ScreeningRecord, key: string) {
  return String(record.jsAnswer[key] ?? "-")
}

function formatDate(value: unknown) {
  if (!value) return "-"
  return new Date(String(value)).toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" })
}

function bloodPressure(record: ScreeningRecord) {
  return `${answer(record, "szSys")}/${answer(record, "szDia")} mmHg`
}

export default function AngkakuTable({ profileId, initialRecords }: { profileId: string; initialRecords: ScreeningRecord[] }) {
  const router = useRouter()
  const [records, setRecords] = useState(initialRecords)
  const [search, setSearch] = useState("")
  const [sortKey, setSortKey] = useState<SortKey>("dtmDate")
  const [descending, setDescending] = useState(false)
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [selected, setSelected] = useState<ScreeningRecord | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => setRecords(initialRecords), [initialRecords])

  const filtered = useMemo(() => records.filter((record) => Object.values(record.jsAnswer).some((value) => String(value ?? "").toLowerCase().includes(search.toLowerCase()))).sort((a, b) => {
    const left = sortValue(a, sortKey)
    const right = sortValue(b, sortKey)
    const result = left.localeCompare(right, "id", { numeric: true })
    return descending ? -result : result
  }), [records, search, sortKey, descending])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, pageCount - 1)
  const rows = filtered.slice(currentPage * pageSize, (currentPage + 1) * pageSize)

  async function save(values: ScreeningFormValues) {
    setLoading(true)
    const jsAnswer = {
      ...values,
      decImt: values.szBb && values.szTb ? Number(values.szBb) / (Number(values.szTb) / 100) ** 2 : null,
      dtmSavedAt: new Date().toISOString(),
    }
    const result = selected ? await updatePatientScreening(selected, jsAnswer) : await createPatientScreening(profileId, "PANTAU ANGKAKU", jsAnswer)
    setLoading(false)
    if (!result.success) {
      setError(result.message ?? "Screening gagal disimpan.")
      return
    }
    setFormOpen(false)
    setSelected(null)
    router.refresh()
  }

  async function remove() {
    if (!selected) return
    setLoading(true)
    const result = await deletePatientScreening(selected)
    setLoading(false)
    if (!result.success) {
      setError(result.message ?? "Screening gagal dihapus.")
      return
    }
    setDeleteOpen(false)
    setSelected(null)
    router.refresh()
  }

  const header = (label: string, key: SortKey) => <button type="button" className="font-medium hover:underline" onClick={() => { if (key === sortKey) setDescending((value) => !value); else { setSortKey(key); setDescending(false) } }}>{label}{sortKey === key ? (descending ? " ↓" : " ↑") : ""}</button>

  return <div className="mt-4 flex flex-col gap-4">
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 items-center gap-2"><Label htmlFor="angkaku-search" className="sr-only">Cari data Pantau Angkaku</Label><Input id="angkaku-search" placeholder="Cari data..." value={search} onChange={(event) => { setSearch(event.target.value); setPage(0) }} className="max-w-sm" /></div>
      <Button onClick={() => { setSelected(null); setError(null); setFormOpen(true) }}><Plus /> Tambah Data</Button>
    </div>
    {error && <p className="text-sm text-destructive">{error}</p>}
    <div className="rounded-lg border"><Table><TableHeader className="bg-muted"><TableRow><TableHead>{header("Tanggal", "dtmDate")}</TableHead><TableHead>{header("Tekanan Darah", "bloodPressure")}</TableHead><TableHead>{header("Gula Darah", "szBg")}</TableHead><TableHead>{header("BB / TB / LP", "szBb")}</TableHead><TableHead>{header("Catatan", "szNote")}</TableHead><TableHead className="w-12" /></TableRow></TableHeader><TableBody>
      {loading && rows.length === 0 ? <TableRow><TableCell colSpan={6} className="h-24 text-center">Memuat data...</TableCell></TableRow> : rows.length === 0 ? <TableRow><TableCell colSpan={6} className="h-24 text-center">Tidak ada data Pantau Angkaku.</TableCell></TableRow> : rows.map((record) => <TableRow key={record.szScreeningId}><TableCell>{formatDate(record.jsAnswer.dtmDate)}</TableCell><TableCell>{bloodPressure(record)}</TableCell><TableCell>{answer(record, "szBg")} ({answer(record, "szBgType")})</TableCell><TableCell>{answer(record, "szBb")} / {answer(record, "szTb")} / {answer(record, "szLp")}</TableCell><TableCell className="max-w-xs truncate">{answer(record, "szNote")}</TableCell><TableCell><DropdownMenu><DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Aksi data screening" />}><EllipsisVertical /></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem onClick={() => { setSelected(record); setError(null); setFormOpen(true) }}>Edit</DropdownMenuItem><DropdownMenuItem variant="destructive" onClick={() => { setSelected(record); setError(null); setDeleteOpen(true) }}>Delete</DropdownMenuItem></DropdownMenuContent></DropdownMenu></TableCell></TableRow>)}
    </TableBody></Table></div>
    <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between"><span className="text-muted-foreground">{filtered.length === 0 ? 0 : currentPage * pageSize + 1}-{Math.min((currentPage + 1) * pageSize, filtered.length)} dari {filtered.length}</span><div className="flex items-center gap-2"><Label htmlFor="angkaku-page-size">Baris</Label><Select value={`${pageSize}`} onValueChange={(value) => { setPageSize(Number(value)); setPage(0) }}><SelectTrigger id="angkaku-page-size" size="sm" className="w-20"><SelectValue /></SelectTrigger><SelectContent>{pageSizes.map((size) => <SelectItem key={size} value={`${size}`}>{size}</SelectItem>)}</SelectContent></Select><span>Halaman {currentPage + 1} dari {pageCount}</span><Button variant="outline" size="sm" onClick={() => setPage(Math.max(0, currentPage - 1))} disabled={currentPage === 0}>Sebelumnya</Button><Button variant="outline" size="sm" onClick={() => setPage(Math.min(pageCount - 1, currentPage + 1))} disabled={currentPage === pageCount - 1}>Berikutnya</Button></div></div>
    <AngkakuFormDialog key={`${formOpen}-${selected?.szScreeningId ?? "new"}`} open={formOpen} record={selected} onOpenChange={setFormOpen} onSubmit={save} />
    <AngkakuDeleteDialog open={deleteOpen} record={selected} onOpenChange={setDeleteOpen} onConfirm={() => void remove()} />
  </div>
}

function sortValue(record: ScreeningRecord, key: SortKey) {
  if (key === "dtmDate") return String(record.jsAnswer.dtmDate ?? "")
  if (key === "bloodPressure") return bloodPressure(record)
  return answer(record, key)
}
