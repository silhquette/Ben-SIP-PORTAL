import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { ScreeningRecord } from "@/lib/data/screening-types"

export default function SimpleDeleteDialog({ open, record, onOpenChange, onConfirm }: {
  open: boolean
  record: ScreeningRecord | null
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}) {
  const date = record?.created_at ? new Date(record.created_at).toLocaleString("id-ID", { dateStyle: "long", timeStyle: "short" }) : "ini"

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Hapus screening ini?</DialogTitle>
          <DialogDescription>Seluruh jawaban pada pemeriksaan {date} akan dihapus dan tidak dapat dikembalikan.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Batal</DialogClose>
          <Button variant="destructive" onClick={onConfirm}>Hapus screening</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
