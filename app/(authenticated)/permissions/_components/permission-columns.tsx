"use client"

import { createColumnHelper } from "@tanstack/react-table"

import type { Permission } from "@/lib/data/permissions"
import { PermissionRowActionsMenu } from "./permission-row-actions"
import { PermissionTableColumnHeader } from "./permission-table-column-header"
import { type PermissionTableFeatures } from "./permission-table-features"
import { Checkbox } from "@/components/ui/checkbox"

const columnHelper = createColumnHelper<PermissionTableFeatures, Permission>()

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
        aria-label="Select all permissions on this page"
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
      <PermissionTableColumnHeader column={column} title="Name" />
    ),
    cell: ({ row }) => (
      <div className="max-w-100 truncate">{row.original.name}</div>
    ),
    sortFn: "text",
  }),
  columnHelper.display({
    id: "actions",
    header: () => <div className="text-center">Action</div>,
    cell: ({ row }) => <PermissionRowActionsMenu permission={row.original} />,
    enableSorting: false,
  }),
])
