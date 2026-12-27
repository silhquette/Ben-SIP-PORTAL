"use client"

import { useMemo, useState } from "react"
import {
  CircleAlert,
  Crown,
  HeartPulse,
  Search,
  SearchX,
  Shield,
  ShieldCheck,
  Stethoscope,
  UserRound,
  type LucideIcon,
} from "lucide-react"
import { cn } from "cn"

import type { Role } from "@/lib/data/roles"
import type { User } from "@/lib/data/users"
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

const roleMeta: Record<string, { icon: LucideIcon; tone: string }> = {
  "super-admin": {
    icon: Crown,
    tone: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  admin: {
    icon: ShieldCheck,
    tone: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  },
  employee: {
    icon: Stethoscope,
    tone: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  patient: {
    icon: HeartPulse,
    tone: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
  user: {
    icon: UserRound,
    tone: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  },
}

const fallbackMeta = { icon: Shield, tone: "bg-primary/10 text-primary" }

export function UserRoleDialog({
  open,
  user,
  roles,
  error,
  onOpenChange,
  onSubmit,
}: {
  open: boolean
  user: User | null
  roles: Role[]
  error?: string | null
  onOpenChange: (open: boolean) => void
  onSubmit: (roles: string[]) => void
}) {
  const initialRoles = useMemo(() => user?.roles ?? [], [user?.roles])
  const [selectedRoles, setSelectedRoles] = useState<string[]>(
    () => user?.roles ?? [],
  )
  const [query, setQuery] = useState("")

  const normalizedQuery = query.trim().toLowerCase()
  const filteredRoles = normalizedQuery
    ? roles.filter((role) => role.name.toLowerCase().includes(normalizedQuery))
    : roles

  const effectivePermissions = useMemo(() => {
    const names = new Set<string>()
    for (const role of roles) {
      if (!selectedRoles.includes(role.name)) continue
      for (const permission of role.permissions ?? []) {
        names.add(permission.name)
      }
    }
    return names.size
  }, [roles, selectedRoles])

  const hasChanges = useMemo(
    () =>
      selectedRoles.length !== initialRoles.length ||
      selectedRoles.some((name) => !initialRoles.includes(name)),
    [initialRoles, selectedRoles],
  )

  function toggleRole(name: string, checked: boolean) {
    setSelectedRoles((current) =>
      checked ? [...current, name] : current.filter((item) => item !== name),
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Assign Role</DialogTitle>
          <DialogDescription>
            Atur akses {user?.szName ?? "user ini"} dengan memilih satu atau
            lebih role.
          </DialogDescription>
        </DialogHeader>
        <form
          id="user-role-form"
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit(selectedRoles)
          }}
        >
          <div className="flex items-center gap-3 rounded-2xl border border-primary/15 bg-primary/4 p-3.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ShieldCheck className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">
                {selectedRoles.length} role dipilih
              </p>
              <p className="text-xs text-muted-foreground">
                {selectedRoles.length > 0
                  ? `${effectivePermissions} permission berlaku untuk user ini`
                  : "Pilih minimal satu role untuk melanjutkan."}
              </p>
            </div>
            {hasChanges && (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-700 dark:text-amber-400">
                <span className="size-1.5 rounded-full bg-amber-500" />
                Belum disimpan
              </span>
            )}
          </div>

          <div className="grid gap-2">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">Roles</span>
              <span className="text-xs text-muted-foreground">
                {roles.length} role tersedia
              </span>
            </div>

            {roles.length > 5 && (
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Cari role..."
                  aria-label="Cari role"
                  className="pl-9"
                />
              </div>
            )}

            <div className="-mr-1 grid max-h-72 gap-2 overflow-y-auto pr-1">
              {filteredRoles.length ? (
                filteredRoles.map((role) => {
                  const isSelected = selectedRoles.includes(role.name)
                  const meta =
                    roleMeta[role.name.toLowerCase()] ?? fallbackMeta
                  const Icon = meta.icon
                  const permissionNames =
                    role.permissions?.map((permission) => permission.name) ?? []
                  const previewNames = permissionNames.slice(0, 2)
                  const remaining = permissionNames.length - previewNames.length
                  const permissionSummary = permissionNames.length
                    ? `${previewNames.join(", ")}${remaining > 0 ? `, +${remaining} lainnya` : ""}`
                    : "Belum ada permission"

                  return (
                    <label
                      key={role.id}
                      className={cn(
                        "group flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors focus-within:ring focus-within:ring-ring/40",
                        isSelected
                          ? "border-primary/40 bg-primary/4"
                          : "bg-card hover:border-border hover:bg-muted/40",
                      )}
                    >
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={(checked) =>
                          toggleRole(role.name, checked === true)
                        }
                        aria-label={`Role ${role.name}`}
                        className="mt-0.5"
                      />
                      <span
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-lg",
                          meta.tone,
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-medium">
                            {role.name}
                          </span>
                          <span className="shrink-0 rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground tabular-nums">
                            {permissionNames.length} permission
                          </span>
                        </span>
                        <span
                          className="mt-0.5 block truncate text-xs text-muted-foreground"
                          title={permissionNames.join(", ")}
                        >
                          {permissionSummary}
                        </span>
                      </span>
                    </label>
                  )
                })
              ) : (
                <div className="flex flex-col items-center gap-1 rounded-xl border border-dashed px-4 py-6 text-center">
                  <SearchX className="size-5 text-muted-foreground" />
                  <p className="text-sm font-medium">Role tidak ditemukan</p>
                  <p className="text-xs text-muted-foreground">
                    {roles.length
                      ? "Coba kata kunci lain."
                      : "Belum ada role yang dapat diassign."}
                  </p>
                </div>
              )}
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-destructive/25 bg-destructive/5 px-3 py-2.5 text-xs text-destructive"
            >
              <CircleAlert className="mt-0.5 size-4 shrink-0" />
              <p>{error}</p>
            </div>
          )}
        </form>
        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" />}>
            Batal
          </DialogClose>
          <Button
            type="submit"
            form="user-role-form"
            disabled={selectedRoles.length === 0}
          >
            Simpan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
