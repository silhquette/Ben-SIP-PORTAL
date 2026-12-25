import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react"
import { type Column, type RowData } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { type UserTableFeatures } from "./user-table-features"

interface UserTableColumnHeaderProps<TData extends RowData, TValue> {
  column: Column<UserTableFeatures, TData, TValue>
  title: string
  className?: string
}

export function UserTableColumnHeader<TData extends RowData, TValue>({
  column,
  title,
  className,
}: UserTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return <div className={cn(className)}>{title}</div>
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={cn("-mx-3 h-8", className)}
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    >
      {title}
      {column.getIsSorted() === "desc" ? (
        <ArrowDown data-icon="inline-end" />
      ) : column.getIsSorted() === "asc" ? (
        <ArrowUp data-icon="inline-end" />
      ) : (
        <ChevronsUpDown data-icon="inline-end" />
      )}
    </Button>
  )
}
