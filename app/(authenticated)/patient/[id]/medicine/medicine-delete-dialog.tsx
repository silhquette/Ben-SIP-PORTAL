"use client"

import type { Medicine } from "./medicine-types"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export function MedicineDeleteDialog({ open, medicine, onOpenChange, onConfirm }: { open: boolean; medicine: Medicine | null; onOpenChange: (open: boolean) => void; onConfirm: () => void }) {
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><DialogHeader><DialogTitle>Hapus obat?</DialogTitle><DialogDescription>Apakah Anda yakin ingin menghapus {medicine?.szMedName ?? "obat ini"}?</DialogDescription></DialogHeader><DialogFooter><DialogClose render={<Button variant="outline" />}>Batal</DialogClose><Button variant="destructive" onClick={onConfirm}>Hapus</Button></DialogFooter></DialogContent></Dialog>
}
