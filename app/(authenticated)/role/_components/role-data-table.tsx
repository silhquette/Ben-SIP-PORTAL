"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import {
  type PaginationState,
  type RowSelectionState,
  type SortingState,
  useTable,
} from "@tanstack/react-table"

import type { Permission } from "@/lib/data/permissions"
import type { Role } from "@/lib/data/roles"
import { createRole, deleteRole, updateRole } from "@/app/actions/roles"
import { columns } from "./role-columns"
import { RoleDeleteDialog } from "./role-delete-dialog"
import { RoleFormDialog, type RoleFormValues } from "./role-form-dialog"
import { RoleRowActionsProvider } from "./role-row-actions"
import { features } from "./role-table-features"
import { RoleTablePagination } from "./role-table-pagination"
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

export function RoleDataTable({
  data: initialData,
  permissions,
}: {
  data: Role[]
  permissions: Permission[]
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
  const [selected, setSelected] = useState<Role | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const table = useTable({
    features,
    data,
    columns,
    getRowId: (row) => `${row.id}`,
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

  async function save(values: RoleFormValues) {
    const result = selected
      ? await updateRole(selected.id, values)
      : await createRole(values)
    if (!result.success) {
      setError(result.message)
      return
    }
    setData((current) =>
      selected
        ? current.map((item) => (item.id === selected.id ? result.role : item))
        : [...current, result.role],
    )
    setFormOpen(false)
    setSelected(null)
  }

  async function remove() {
    if (!selected) return
    const result = await deleteRole(selected.id)
    if (!result.success) {
      setError(result.message)
      return
    }
    setData((current) => current.filter((item) => item.id !== selected.id))
    setDeleteOpen(false)
    setSelected(null)
  }

  return (
    <RoleRowActionsProvider
      value={{
        onUpdate: (role) => {
          setError(null)
          setSelected(role)
          setFormOpen(true)
        },
        onDelete: (role) => {
          setError(null)
          setSelected(role)
          setDeleteOpen(true)
        },
      }}
    >
      <div className="flex w-full flex-col gap-4 px-4 lg:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-2">
            <Label htmlFor="role-search" className="sr-only">
              Search roles
            </Label>
            <Input
              id="role-search"
              value={globalFilter}
              onChange={(event) => table.setGlobalFilter(event.target.value)}
              placeholder="Search roles..."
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
            Tambah Role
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
                    Tidak ada data role.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <RoleTablePagination table={table} />
      </div>

      <RoleFormDialog
        key={`role-form-${formOpen}-${selected?.id ?? "new"}`}
        open={formOpen}
        role={selected}
        permissions={permissions}
        onOpenChange={setFormOpen}
        onSubmit={save}
      />
      <RoleDeleteDialog
        key={`role-delete-${deleteOpen}-${selected?.id ?? "new"}`}
        open={deleteOpen}
        role={selected}
        onOpenChange={setDeleteOpen}
        onConfirm={() => void remove()}
      />
    </RoleRowActionsProvider>
  )
}
