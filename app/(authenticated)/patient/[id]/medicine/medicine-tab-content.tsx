"use client"

import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, EllipsisVertical, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { MedicineDeleteDialog } from "./medicine-delete-dialog"
import { MedicineFormDialog } from "./medicine-form-dialog"
import type { Medicine } from "./medicine-types"

const initialMedicines: Medicine[] = [
  { szMedId: "MED-001", szMedName: "Amlodipine 10 mg", szMedCategory: "Hipertensi", szDose: "1x1 (1 kali sehari)", szSpecialDose: "", szRules: "sesudah makan", dtmConsume: "08:00" },
  { szMedId: "MED-002", szMedName: "Metformin 500 mg", szMedCategory: "Diabetes", szDose: "2x1 (2 kali sehari)", szSpecialDose: "", szRules: "sesudah makan", dtmConsume: "19:00" },
  { szMedId: "MED-003", szMedName: "Vitamin D3", szMedCategory: "Vitamin/Lainnya", szDose: "1x1 (1 kali sehari)", szSpecialDose: "", szRules: "pagi hari", dtmConsume: "07:00" },
]

const pageSizes = [10, 20, 30, 50]
type SortKey = "szMedName" | "szMedCategory" | "szDose" | "szRules" | "dtmConsume"

export default function MedicineTabContent() {
  const [medicines, setMedicines] = useState(initialMedicines)
  const [search, setSearch] = useState("")
  const [sortKey, setSortKey] = useState<SortKey>("szMedName")
  const [descending, setDescending] = useState(false)
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selected, setSelected] = useState<Medicine | null>(null)

  const filtered = useMemo(() => medicines.filter((medicine) => Object.values(medicine).some((value) => value.toLowerCase().includes(search.toLowerCase()))).sort((a, b) => {
    const result = a[sortKey].localeCompare(b[sortKey])
    return descending ? -result : result
  }), [medicines, search, sortKey, descending])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, pageCount - 1)
  const rows = filtered.slice(currentPage * pageSize, (currentPage + 1) * pageSize)

  function sortBy(key: SortKey) {
    if (key === sortKey) setDescending((value) => !value)
    else { setSortKey(key); setDescending(false) }
  }

  function save(values: Omit<Medicine, "szMedId">) {
    if (selected) setMedicines((items) => items.map((item) => item.szMedId === selected.szMedId ? { ...item, ...values } : item))
    else setMedicines((items) => [...items, { ...values, szMedId: `MED-${String(items.length + 1).padStart(3, "0")}` }])
    setFormOpen(false)
  }

  function remove() {
    if (selected) setMedicines((items) => items.filter((item) => item.szMedId !== selected.szMedId))
    setDeleteOpen(false)
    setSelected(null)
  }

  const header = (label: string, key: SortKey) => <button type="button" className="font-medium hover:underline" onClick={() => sortBy(key)}>{label}{sortKey === key ? (descending ? " ↓" : " ↑") : ""}</button>

  return <div className="flex flex-col gap-4 mt-4">
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 items-center gap-2"><Label htmlFor="medicine-search" className="sr-only">Cari obat</Label><Input id="medicine-search" placeholder="Cari obat..." value={search} onChange={(event) => { setSearch(event.target.value); setPage(0) }} className="max-w-sm" /></div>
      <Button onClick={() => { setSelected(null); setFormOpen(true) }}><Plus /> Tambah Obat</Button>
    </div>
    <div className="rounded-lg border"><Table><TableHeader className="bg-muted"><TableRow><TableHead>{header("Nama Obat", "szMedName")}</TableHead><TableHead>{header("Kategori", "szMedCategory")}</TableHead><TableHead>{header("Dosis", "szDose")}</TableHead><TableHead>{header("Aturan Minum", "szRules")}</TableHead><TableHead>{header("Jam Konsumsi", "dtmConsume")}</TableHead><TableHead className="w-12" /></TableRow></TableHeader><TableBody>
      {rows.length === 0 ? <TableRow><TableCell colSpan={6} className="h-24 text-center">Tidak ada data obat.</TableCell></TableRow> : rows.map((medicine) => <TableRow key={medicine.szMedId}><TableCell>{medicine.szMedName}</TableCell><TableCell>{medicine.szMedCategory}</TableCell><TableCell>{medicine.szDose === "Lainnya" ? medicine.szSpecialDose : medicine.szDose}</TableCell><TableCell>{medicine.szRules}</TableCell><TableCell>{medicine.dtmConsume}</TableCell><TableCell><DropdownMenu><DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Aksi ${medicine.szMedName}`} />}><EllipsisVertical /></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem onClick={() => { setSelected(medicine); setFormOpen(true) }}>Edit</DropdownMenuItem><DropdownMenuItem variant="destructive" onClick={() => { setSelected(medicine); setDeleteOpen(true) }}>Delete</DropdownMenuItem></DropdownMenuContent></DropdownMenu></TableCell></TableRow>)}
    </TableBody></Table></div>
    <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between"><span className="text-muted-foreground">{filtered.length === 0 ? 0 : currentPage * pageSize + 1}-{Math.min((currentPage + 1) * pageSize, filtered.length)} dari {filtered.length}</span><div className="flex items-center gap-2"><Label htmlFor="medicine-page-size">Baris</Label><Select value={`${pageSize}`} onValueChange={(value) => { setPageSize(Number(value)); setPage(0) }}><SelectTrigger id="medicine-page-size" size="sm" className="w-20"><SelectValue /></SelectTrigger><SelectContent>{pageSizes.map((size) => <SelectItem key={size} value={`${size}`}>{size}</SelectItem>)}</SelectContent></Select><span>Halaman {currentPage + 1} dari {pageCount}</span><Button variant="outline" size="icon-sm" onClick={() => setPage(0)} disabled={currentPage === 0}><ChevronsLeft /></Button><Button variant="outline" size="icon-sm" onClick={() => setPage((value) => Math.max(0, value - 1))} disabled={currentPage === 0}><ChevronLeft /></Button><Button variant="outline" size="icon-sm" onClick={() => setPage((value) => Math.min(pageCount - 1, value + 1))} disabled={currentPage === pageCount - 1}><ChevronRight /></Button><Button variant="outline" size="icon-sm" onClick={() => setPage(pageCount - 1)} disabled={currentPage === pageCount - 1}><ChevronsRight /></Button></div></div>
    <MedicineFormDialog key={`${formOpen}-${selected?.szMedId ?? "new"}`} open={formOpen} medicine={selected} onOpenChange={setFormOpen} onSubmit={save} /><MedicineDeleteDialog open={deleteOpen} medicine={selected} onOpenChange={setDeleteOpen} onConfirm={remove} />
  </div>
}
