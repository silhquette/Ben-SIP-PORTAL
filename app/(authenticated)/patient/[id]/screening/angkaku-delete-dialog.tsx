import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { ScreeningRecord } from "@/lib/data/screening-types"

export function AngkakuDeleteDialog({ open, record, onOpenChange, onConfirm }: {
  open: boolean
  record: ScreeningRecord | null
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}) {
  const date = record?.jsAnswer.dtmDate ? String(record.jsAnswer.dtmDate).replace("T", " ") : "data ini"

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Hapus data Pantau Angkaku?</DialogTitle>
          <DialogDescription>Data pemeriksaan pada {date} akan dihapus dan tidak dapat dikembalikan.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Batal</DialogClose>
          <Button variant="destructive" onClick={onConfirm}>Hapus data</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
