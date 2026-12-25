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
import {
  createPermission,
  deletePermission,
  updatePermission,
} from "@/app/actions/permissions"
import { columns } from "./permission-columns"
import { PermissionDeleteDialog } from "./permission-delete-dialog"
import { PermissionFormDialog } from "./permission-form-dialog"
import { PermissionRowActionsProvider } from "./permission-row-actions"
import { features } from "./permission-table-features"
import { PermissionTablePagination } from "./permission-table-pagination"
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

export function PermissionDataTable({
  data: initialData,
}: {
  data: Permission[]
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
  const [selected, setSelected] = useState<Permission | null>(null)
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

  async function save(values: FormData) {
    const payload = { name: String(values.get("name") ?? "") }
    const result = selected
      ? await updatePermission(selected.id, payload)
      : await createPermission(payload)
    if (!result.success) {
      setError(result.message)
      return
    }
    setData((current) =>
      selected
        ? current.map((item) =>
            item.id === selected.id ? result.permission : item,
          )
        : [...current, result.permission],
    )
    setFormOpen(false)
    setSelected(null)
  }

  async function remove() {
    if (!selected) return
    const result = await deletePermission(selected.id)
    if (!result.success) {
      setError(result.message)
      return
    }
    setData((current) => current.filter((item) => item.id !== selected.id))
    setDeleteOpen(false)
    setSelected(null)
  }

  return (
    <PermissionRowActionsProvider
      value={{
        onUpdate: (permission) => {
          setError(null)
          setSelected(permission)
          setFormOpen(true)
        },
        onDelete: (permission) => {
          setError(null)
          setSelected(permission)
          setDeleteOpen(true)
        },
      }}
    >
      <div className="flex w-full flex-col gap-4 px-4 lg:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-2">
            <Label htmlFor="permission-search" className="sr-only">
              Search permissions
            </Label>
            <Input
              id="permission-search"
              value={globalFilter}
              onChange={(event) => table.setGlobalFilter(event.target.value)}
              placeholder="Search permissions..."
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
            Tambah Permission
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
                    Tidak ada data permission.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <PermissionTablePagination table={table} />
      </div>

      <PermissionFormDialog
        key={`permission-form-${formOpen}-${selected?.id ?? "new"}`}
        open={formOpen}
        permission={selected}
        onOpenChange={setFormOpen}
        onSubmit={save}
      />
      <PermissionDeleteDialog
        key={`permission-delete-${deleteOpen}-${selected?.id ?? "new"}`}
        open={deleteOpen}
        permission={selected}
        onOpenChange={setDeleteOpen}
        onConfirm={() => void remove()}
      />
    </PermissionRowActionsProvider>
  )
}
