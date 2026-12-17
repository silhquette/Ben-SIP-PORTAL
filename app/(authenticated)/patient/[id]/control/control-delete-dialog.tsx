"use client"

import type { PatientControl } from "./control-types"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export function ControlDeleteDialog({ open, control, onOpenChange, onConfirm }: { open: boolean; control: PatientControl | null; onOpenChange: (open: boolean) => void; onConfirm: () => void }) {
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><DialogHeader><DialogTitle>Hapus jadwal kontrol?</DialogTitle><DialogDescription>Apakah Anda yakin ingin menghapus jadwal kontrol pada {control?.dtmControl ?? "tanggal ini"}?</DialogDescription></DialogHeader><DialogFooter><DialogClose render={<Button variant="outline" />}>Batal</DialogClose><Button variant="destructive" onClick={onConfirm}>Hapus</Button></DialogFooter></DialogContent></Dialog>
}
