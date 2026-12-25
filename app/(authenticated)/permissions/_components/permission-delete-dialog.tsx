"use client"

import type { Permission } from "@/lib/data/permissions"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function PermissionDeleteDialog({
  open,
  permission,
  onOpenChange,
  onConfirm,
}: {
  open: boolean
  permission: Permission | null
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Hapus permission?</DialogTitle>
          <DialogDescription>
            Apakah Anda yakin ingin menghapus permission {permission?.name ?? "ini"}?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Batal</DialogClose>
          <Button variant="destructive" onClick={onConfirm}>Hapus</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
