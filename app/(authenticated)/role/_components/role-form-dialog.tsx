"use client"

import { useState } from "react"

import type { Permission } from "@/lib/data/permissions"
import type { Role } from "@/lib/data/roles"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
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

export type RoleFormValues = {
  name: string
  permissions: string[]
}

export function RoleFormDialog({
  open,
  role,
  permissions,
  onOpenChange,
  onSubmit,
}: {
  open: boolean
  role: Role | null
  permissions: Permission[]
  onOpenChange: (open: boolean) => void
  onSubmit: (values: RoleFormValues) => void
}) {
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>(
    () => role?.permissions?.map((permission) => permission.name) ?? [],
  )

  function togglePermission(name: string, checked: boolean) {
    setSelectedPermissions((current) =>
      checked ? [...current, name] : current.filter((item) => item !== name),
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{role ? "Update Role" : "Tambah Role"}</DialogTitle>
          <DialogDescription>Lengkapi informasi role dan permission.</DialogDescription>
        </DialogHeader>
        <form
          id="role-form"
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            const values = new FormData(event.currentTarget)
            onSubmit({
              name: String(values.get("name") ?? ""),
              permissions: selectedPermissions,
            })
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="role-name">Name</Label>
            <Input id="role-name" name="name" defaultValue={role?.name} required />
          </div>
          <div className="grid gap-2">
            <Label>Permissions</Label>
            <div className="grid max-h-60 gap-2 overflow-y-auto rounded-lg border p-3">
              {permissions.length ? (
                permissions.map((permission) => (
                  <div key={permission.id} className="flex items-center gap-2">
                    <Checkbox
                      id={`role-permission-${permission.id}`}
                      checked={selectedPermissions.includes(permission.name)}
                      onCheckedChange={(checked) =>
                        togglePermission(permission.name, checked === true)
                      }
                    />
                    <Label
                      htmlFor={`role-permission-${permission.id}`}
                      className="font-normal"
                    >
                      {permission.name}
                    </Label>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  Belum ada permission.
                </p>
              )}
            </div>
          </div>
        </form>
        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" />}>Batal</DialogClose>
          <Button type="submit" form="role-form">Simpan</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
