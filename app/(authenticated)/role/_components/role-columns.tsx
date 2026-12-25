"use client"

import { createColumnHelper } from "@tanstack/react-table"

import type { Role } from "@/lib/data/roles"
import { RoleRowActionsMenu } from "./role-row-actions"
import { RoleTableColumnHeader } from "./role-table-column-header"
import { type RoleTableFeatures } from "./role-table-features"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"

const columnHelper = createColumnHelper<RoleTableFeatures, Role>()

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all roles on this page"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label={`Select ${row.original.name}`}
      />
    ),
    enableSorting: false,
  }),
  columnHelper.accessor("name", {
    id: "name",
    header: ({ column }) => (
      <RoleTableColumnHeader column={column} title="Name" />
    ),
    cell: ({ row }) => (
      <div className="max-w-60 truncate">{row.original.name}</div>
    ),
    sortFn: "text",
  }),
  columnHelper.accessor(
    (row) => row.permissions?.map((permission) => permission.name).join(", ") ?? "",
    {
      id: "permissions",
      header: ({ column }) => (
        <RoleTableColumnHeader column={column} title="Permissions" />
      ),
      cell: ({ row }) => (
        <div className="flex max-w-120 flex-wrap gap-1">
          {row.original.permissions?.length
            ? row.original.permissions.map((permission) => (
                <Badge key={`${row.original.id}:permission:${permission.id}`} variant="secondary">
                  {permission.name}
                </Badge>
              ))
            : "-"}
        </div>
      ),
      sortFn: "text",
    },
  ),
  columnHelper.display({
    id: "actions",
    header: () => <div className="text-center">Action</div>,
    cell: ({ row }) => <RoleRowActionsMenu role={row.original} />,
    enableSorting: false,
  }),
])
