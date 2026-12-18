"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { EllipsisVertical, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MedicineDeleteDialog } from "./medicine-delete-dialog"
import { MedicineFormDialog } from "./medicine-form-dialog"
import type { Medicine } from "./medicine-types"
import type { MedicineValues } from "@/app/actions/medicine"
import { createPatientMedicine, deletePatientMedicine, getPatientMedicines, updatePatientMedicine } from "@/app/actions/medicine"

const pageSizes = [10, 20, 30, 50]
type SortKey = "szMedName" | "szMedCategory" | "szDose" | "szRules" | "dtmConsume"

export default function MedicineTabContent({ profileId }: { profileId: string }) {
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [search, setSearch] = useState("")
  const [sortKey, setSortKey] = useState<SortKey>("szMedName")
  const [descending, setDescending] = useState(false)
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selected, setSelected] = useState<Medicine | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      setMedicines(await getPatientMedicines(profileId))
      setError(null)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Data obat gagal dimuat.")
    } finally {
      setLoading(false)
    }
  }, [profileId])

  useEffect(() => { void load() }, [load])

  const filtered = useMemo(() => medicines.filter((medicine) => Object.values(medicine).some((value) => String(value ?? "").toLowerCase().includes(search.toLowerCase()))).sort((a, b) => {
    const result = a[sortKey].localeCompare(b[sortKey])
    return descending ? -result : result
  }), [medicines, search, sortKey, descending])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, pageCount - 1)
  const rows = filtered.slice(currentPage * pageSize, (currentPage + 1) * pageSize)

  async function save(values: MedicineValues) {
    const result = selected ? await updatePatientMedicine(selected, values) : await createPatientMedicine(profileId, values)
    if (!result.success) {
      setError(result.message ?? "Obat gagal disimpan.")
      return
    }
    setFormOpen(false)
    await load()
  }

  async function remove() {
    if (!selected) return
    const result = await deletePatientMedicine(selected)
    if (!result.success) {
      setError(result.message ?? "Obat gagal dihapus.")
      return
    }
    setDeleteOpen(false)
    setSelected(null)
    await load()
  }

  const header = (label: string, key: SortKey) => <button type="button" className="font-medium hover:underline" onClick={() => { if (key === sortKey) setDescending((value) => !value); else { setSortKey(key); setDescending(false) } }}>{label}{sortKey === key ? (descending ? " ↓" : " ↑") : ""}</button>

  return <div className="flex flex-col gap-4 mt-4">
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 items-center gap-2"><Label htmlFor="medicine-search" className="sr-only">Cari obat</Label><Input id="medicine-search" placeholder="Cari obat..." value={search} onChange={(event) => { setSearch(event.target.value); setPage(0) }} className="max-w-sm" /></div>
      <Button onClick={() => { setSelected(null); setError(null); setFormOpen(true) }}><Plus /> Tambah Obat</Button>
    </div>
    {error && <p className="text-sm text-destructive">{error}</p>}
    <div className="rounded-lg border"><Table><TableHeader className="bg-muted"><TableRow><TableHead>{header("Nama Obat", "szMedName")}</TableHead><TableHead>{header("Kategori", "szMedCategory")}</TableHead><TableHead>{header("Dosis", "szDose")}</TableHead><TableHead>{header("Aturan Minum", "szRules")}</TableHead><TableHead>{header("Jam Konsumsi", "dtmConsume")}</TableHead><TableHead className="w-12" /></TableRow></TableHeader><TableBody>
      {loading ? <TableRow><TableCell colSpan={6} className="h-24 text-center">Memuat data obat...</TableCell></TableRow> : rows.length === 0 ? <TableRow><TableCell colSpan={6} className="h-24 text-center">Tidak ada data obat.</TableCell></TableRow> : rows.map((medicine) => <TableRow key={medicine.szMedicineId}><TableCell>{medicine.szMedName}</TableCell><TableCell>{medicine.szMedCategory}</TableCell><TableCell>{medicine.szDose === "Lainnya" ? medicine.szSpecialDose : medicine.szDose}</TableCell><TableCell>{medicine.szRules}</TableCell><TableCell>{medicine.dtmConsume}</TableCell><TableCell><DropdownMenu><DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Aksi ${medicine.szMedName}`} />}><EllipsisVertical /></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem onClick={() => { setSelected(medicine); setError(null); setFormOpen(true) }}>Edit</DropdownMenuItem><DropdownMenuItem variant="destructive" onClick={() => { setSelected(medicine); setDeleteOpen(true) }}>Delete</DropdownMenuItem></DropdownMenuContent></DropdownMenu></TableCell></TableRow>)}
    </TableBody></Table></div>
    <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between"><span className="text-muted-foreground">{filtered.length === 0 ? 0 : currentPage * pageSize + 1}-{Math.min((currentPage + 1) * pageSize, filtered.length)} dari {filtered.length}</span><div className="flex items-center gap-2"><Label htmlFor="medicine-page-size">Baris</Label><Select value={`${pageSize}`} onValueChange={(value) => { setPageSize(Number(value)); setPage(0) }}><SelectTrigger id="medicine-page-size" size="sm" className="w-20"><SelectValue /></SelectTrigger><SelectContent>{pageSizes.map((size) => <SelectItem key={size} value={`${size}`}>{size}</SelectItem>)}</SelectContent></Select><span>Halaman {currentPage + 1} dari {pageCount}</span><Button variant="outline" size="sm" onClick={() => setPage(Math.max(0, page - 1))} disabled={currentPage === 0}>Sebelumnya</Button><Button variant="outline" size="sm" onClick={() => setPage(Math.min(pageCount - 1, page + 1))} disabled={currentPage === pageCount - 1}>Berikutnya</Button></div></div>
    <MedicineFormDialog key={`${formOpen}-${selected?.szMedicineId ?? "new"}`} open={formOpen} medicine={selected} onOpenChange={setFormOpen} onSubmit={save} /><MedicineDeleteDialog open={deleteOpen} medicine={selected} onOpenChange={setDeleteOpen} onConfirm={() => void remove()} />
  </div>
}
