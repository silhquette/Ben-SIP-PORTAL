"use client"

import { useState } from "react"
import type { Medicine } from "./medicine-types"
import { medicineCategories, medicineDoses, medicineRules } from "./medicine-types"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type MedicineValues = Omit<Medicine, "szMedicineId" | "szPatientProfileId" | "created_at" | "updated_at" | "deleted_at">
const emptyValues: MedicineValues = { szMedName: "", szMedCategory: "Hipertensi", szDose: "1x1 (1 kali sehari)", szSpecialDose: "", szRules: "sebelum makan", dtmConsume: "08:00" }

function getInitialValues(medicine: Medicine | null): MedicineValues {
  if (!medicine) return emptyValues

  return {
    szMedName: medicine.szMedName,
    szMedCategory: medicine.szMedCategory,
    szDose: medicine.szDose,
    szSpecialDose: medicine.szSpecialDose,
    szRules: medicine.szRules,
    dtmConsume: medicine.dtmConsume,
  }
}

export function MedicineFormDialog({ open, medicine, onOpenChange, onSubmit }: { open: boolean; medicine: Medicine | null; onOpenChange: (open: boolean) => void; onSubmit: (values: MedicineValues) => void }) {
  const [values, setValues] = useState<MedicineValues>(() => getInitialValues(medicine))

  const update = <K extends keyof MedicineValues>(key: K, value: MedicineValues[K]) => setValues((current) => ({ ...current, [key]: value }))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>{medicine ? "Edit Obat" : "Tambah Obat"}</DialogTitle><DialogDescription>Lengkapi informasi obat pasien.</DialogDescription></DialogHeader>
        <form className="grid gap-4" onSubmit={(event) => { event.preventDefault(); onSubmit({ ...values, szSpecialDose: values.szDose === "Lainnya" ? values.szSpecialDose : "" }) }}>
          <div className="grid gap-2"><Label htmlFor="med-name">Nama obat</Label><Input id="med-name" value={values.szMedName} onChange={(e) => update("szMedName", e.target.value)} required /></div>
          <div className="grid gap-2"><Label>Kategori</Label><Select value={values.szMedCategory} onValueChange={(v) => update("szMedCategory", v as MedicineValues["szMedCategory"])}><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent>{medicineCategories.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select></div>
          <div className="grid gap-2"><Label>Dosis</Label><Select value={values.szDose} onValueChange={(v) => update("szDose", v as MedicineValues["szDose"])}><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent>{medicineDoses.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select></div>
          {values.szDose === "Lainnya" && <div className="grid gap-2"><Label htmlFor="special-dose">Dosis lainnya</Label><Input id="special-dose" value={values.szSpecialDose} onChange={(e) => update("szSpecialDose", e.target.value)} required /></div>}
          <div className="grid gap-2"><Label>Aturan minum</Label><Select value={values.szRules} onValueChange={(v) => update("szRules", v as MedicineValues["szRules"])}><SelectTrigger className="w-full"><SelectValue /></SelectTrigger><SelectContent>{medicineRules.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select></div>
          <div className="grid gap-2"><Label htmlFor="consume-time">Jam pengingat minum</Label><Input id="consume-time" type="time" value={values.dtmConsume} onChange={(e) => update("dtmConsume", e.target.value)} required /></div>
          <DialogFooter><DialogClose render={<Button type="button" variant="outline" />}>Batal</DialogClose><Button type="submit">Simpan</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
