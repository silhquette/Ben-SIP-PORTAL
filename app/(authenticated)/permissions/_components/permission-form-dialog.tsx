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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function PermissionFormDialog({
  open,
  permission,
  onOpenChange,
  onSubmit,
}: {
  open: boolean
  permission: Permission | null
  onOpenChange: (open: boolean) => void
  onSubmit: (values: FormData) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {permission ? "Update Permission" : "Tambah Permission"}
          </DialogTitle>
          <DialogDescription>Lengkapi informasi permission.</DialogDescription>
        </DialogHeader>
        <form
          id="permission-form"
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit(new FormData(event.currentTarget))
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="permission-name">Name</Label>
            <Input
              id="permission-name"
              name="name"
              defaultValue={permission?.name}
              required
            />
          </div>
        </form>
        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" />}>Batal</DialogClose>
          <Button type="submit" form="permission-form">Simpan</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
