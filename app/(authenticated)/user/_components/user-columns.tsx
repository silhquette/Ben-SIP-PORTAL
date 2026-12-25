"use client"

import { createColumnHelper } from "@tanstack/react-table"

import type { User } from "@/lib/data/users"
import { UserRowActionsMenu } from "./user-row-actions"
import { UserTableColumnHeader } from "./user-table-column-header"
import { type UserTableFeatures } from "./user-table-features"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { maskString } from "@/lib/utils"

const columnHelper = createColumnHelper<UserTableFeatures, User>()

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
        aria-label="Select all users on this page"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label={`Select ${row.original.szName}`}
      />
    ),
    enableSorting: false,
  }),
  columnHelper.accessor("szName", {
    id: "name",
    header: ({ column }) => (
      <UserTableColumnHeader column={column} title="Nama" />
    ),
    cell: ({ row }) => (
      <div className="max-w-60 truncate">{row.original.szName}</div>
    ),
    sortFn: "text",
  }),
  columnHelper.accessor("szUsername", {
    id: "username",
    header: ({ column }) => (
      <UserTableColumnHeader column={column} title="Username" />
    ),
    sortFn: "text",
  }),
  columnHelper.accessor("szNIK", {
    id: "nik",
    header: ({ column }) => (
      <UserTableColumnHeader column={column} title="NIK" />
    ),
    cell: ({ row }) => maskString(row.original.szNIK, 10, 2, 4),
    sortFn: "alphanumeric",
  }),
  columnHelper.display({
    id: "roles",
    header: "Role",
    cell: ({ row }) => (
      <div className="flex flex-wrap gap-1">
        {row.original.roles?.length
          ? row.original.roles.map((role) => (
              <Badge key={`${row.original.szUserId}:role:${role}`} variant="secondary">
                {role}
              </Badge>
            ))
          : "-"}
      </div>
    ),
    enableSorting: false,
  }),
  columnHelper.display({
    id: "actions",
    header: () => <div className="text-center">Action</div>,
    cell: ({ row }) => <UserRowActionsMenu user={row.original} />,
    enableSorting: false,
  }),
])
