"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import {
  type PaginationState,
  type RowSelectionState,
  type SortingState,
  useTable,
} from "@tanstack/react-table"

import type { Role } from "@/lib/data/roles"
import type { User } from "@/lib/data/users"
import {
  assignUserRoles,
  createUser,
  deleteUser,
  resetUserPassword,
  updateUser,
} from "@/app/actions/users"
import { columns } from "./user-columns"
import { UserDeleteDialog } from "./user-delete-dialog"
import { UserFormDialog } from "./user-form-dialog"
import { UserPasswordDialog } from "./user-password-dialog"
import { UserRoleDialog } from "./user-role-dialog"
import { UserRowActionsProvider } from "./user-row-actions"
import { features } from "./user-table-features"
import { UserTablePagination } from "./user-table-pagination"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function UserDataTable({
  data: initialData,
  roles,
}: {
  data: User[]
  roles: Role[]
}) {
  const [data, setData] = useState(initialData)
  const [sorting, setSorting] = useState<SortingState>([
    { id: "name", desc: false },
  ])
  const [globalFilter, setGlobalFilter] = useState("")
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const [selected, setSelected] = useState<User | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [roleOpen, setRoleOpen] = useState(false)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const table = useTable({
    features,
    data,
    columns,
    getRowId: (row) => row.szUserId,
    enableRowSelection: true,
    state: {
      sorting,
      globalFilter,
      pagination,
      rowSelection,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
  })

  async function save(values: FormData) {
    const payload = {
      szName: String(values.get("name") ?? ""),
      szUsername: String(values.get("username") ?? ""),
      szNIK: String(values.get("nik") ?? ""),
    }
    const result = selected
      ? await updateUser(selected.szUserId, payload)
      : await createUser(payload)
    if (!result.success) {
      setError(result.message)
      return
    }
    setData((current) =>
      selected
        ? current.map((item) =>
            item.szUserId === selected.szUserId ? result.user : item,
          )
        : [...current, result.user],
    )
    setFormOpen(false)
    setSelected(null)
  }

  async function assignRole(roles: string[]) {
    if (!selected) return
    const result = await assignUserRoles(selected.szUserId, roles)
    if (!result.success) {
      setError(result.message)
      return
    }
    setData((current) =>
      current.map((item) =>
        item.szUserId === selected.szUserId ? result.user : item,
      ),
    )
    setRoleOpen(false)
    setSelected(null)
  }

  async function resetPassword(values: FormData) {
    if (!selected) return
    const result = await resetUserPassword(
      selected.szUserId,
      String(values.get("password") ?? ""),
      String(values.get("password_confirmation") ?? ""),
    )
    if (!result.success) {
      setError(result.message)
      return
    }
    setPasswordOpen(false)
    setSelected(null)
  }

  async function remove() {
    if (!selected) return
    const result = await deleteUser(selected.szUserId)
    if (!result.success) {
      setError(result.message)
      return
    }
    setData((current) =>
      current.filter((item) => item.szUserId !== selected.szUserId),
    )
    setDeleteOpen(false)
    setSelected(null)
  }

  return (
    <UserRowActionsProvider
      value={{
        onUpdate: (user) => {
          setError(null)
          setSelected(user)
          setFormOpen(true)
        },
        onAssignRole: (user) => {
          setError(null)
          setSelected(user)
          setRoleOpen(true)
        },
        onResetPassword: (user) => {
          setError(null)
          setSelected(user)
          setPasswordOpen(true)
        },
        onDelete: (user) => {
          setError(null)
          setSelected(user)
          setDeleteOpen(true)
        },
      }}
    >
      <div className="flex w-full flex-col gap-4 px-4 lg:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-2">
            <Label htmlFor="user-search" className="sr-only">
              Search users
            </Label>
            <Input
              id="user-search"
              value={globalFilter}
              onChange={(event) => table.setGlobalFilter(event.target.value)}
              placeholder="Search users..."
              className="max-w-md"
            />
          </div>
          <Button
            onClick={() => {
              setError(null)
              setSelected(null)
              setFormOpen(true)
            }}
          >
            <Plus />
            Tambah User
          </Button>
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <div className="overflow-hidden rounded-lg border">
          <Table className="min-w-225">
            <TableHeader className="bg-muted">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : (
                        <table.FlexRender header={header} />
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        <table.FlexRender cell={cell} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center"
                  >
                    Tidak ada data user.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <UserTablePagination table={table} />
      </div>

      <UserFormDialog
        key={`form-${formOpen}-${selected?.szUserId ?? "new"}`}
        open={formOpen}
        user={selected}
        onOpenChange={setFormOpen}
        onSubmit={save}
      />
      <UserRoleDialog
        key={`role-${roleOpen}-${selected?.szUserId ?? "new"}`}
        open={roleOpen}
        user={selected}
        roles={roles}
        error={error}
        onOpenChange={(open) => {
          setRoleOpen(open)
          if (!open) setError(null)
        }}
        onSubmit={assignRole}
      />
      <UserPasswordDialog
        key={`password-${passwordOpen}-${selected?.szUserId ?? "new"}`}
        open={passwordOpen}
        user={selected}
        onOpenChange={setPasswordOpen}
        onSubmit={resetPassword}
      />
      <UserDeleteDialog
        key={`delete-${deleteOpen}-${selected?.szUserId ?? "new"}`}
        open={deleteOpen}
        user={selected}
        onOpenChange={setDeleteOpen}
        onConfirm={() => void remove()}
      />
    </UserRowActionsProvider>
  )
}
