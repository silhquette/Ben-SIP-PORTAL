"use client"

import { useState } from "react"
import type { PatientControl } from "./control-types"
import type { ControlValues } from "@/app/actions/control"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const emptyValues: ControlValues = { dtmControl: "", dtmControlTime: "08:00", szLocation: "", szDescription: "" }

function getInitialValues(control: PatientControl | null): ControlValues {
  if (!control) return emptyValues

  return {
    dtmControl: control.dtmControl,
    dtmControlTime: control.dtmControlTime,
    szLocation: control.szLocation,
    szDescription: control.szDescription,
  }
}

export function ControlFormDialog({ open, control, onOpenChange, onSubmit }: { open: boolean; control: PatientControl | null; onOpenChange: (open: boolean) => void; onSubmit: (values: ControlValues) => void }) {
  const [values, setValues] = useState<ControlValues>(() => getInitialValues(control))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>{control ? "Edit Jadwal Kontrol" : "Tambah Jadwal Kontrol"}</DialogTitle><DialogDescription>Lengkapi jadwal kontrol pasien.</DialogDescription></DialogHeader>
        <form className="grid gap-4" onSubmit={(event) => { event.preventDefault(); onSubmit(values) }}>
          <div className="grid gap-2"><Label htmlFor="control-date">Tanggal kontrol</Label><Input id="control-date" type="date" value={values.dtmControl} onChange={(event) => setValues({ ...values, dtmControl: event.target.value })} required /></div>
          <div className="grid gap-2"><Label htmlFor="control-time">Jam kontrol</Label><Input id="control-time" type="time" value={values.dtmControlTime} onChange={(event) => setValues({ ...values, dtmControlTime: event.target.value })} required /></div>
          <div className="grid gap-2"><Label htmlFor="control-location">Nama lokasi</Label><Input id="control-location" value={values.szLocation} onChange={(event) => setValues({ ...values, szLocation: event.target.value })} required /></div>
          <div className="grid gap-2"><Label htmlFor="control-description">Catatan <span className="text-muted-foreground">(Opsional)</span></Label><Input id="control-description" value={values.szDescription} onChange={(event) => setValues({ ...values, szDescription: event.target.value })} /></div>
          <DialogFooter><DialogClose render={<Button type="button" variant="outline" />}>Batal</DialogClose><Button type="submit">Simpan</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
