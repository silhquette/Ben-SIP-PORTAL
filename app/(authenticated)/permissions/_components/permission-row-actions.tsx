"use client"

import { createContext, useContext, type ReactNode } from "react"
import { EllipsisVertical } from "lucide-react"

import type { Permission } from "@/lib/data/permissions"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type PermissionRowActions = {
  onUpdate: (permission: Permission) => void
  onDelete: (permission: Permission) => void
}

const PermissionRowActionsContext =
  createContext<PermissionRowActions | null>(null)

export function PermissionRowActionsProvider({
  value,
  children,
}: {
  value: PermissionRowActions
  children: ReactNode
}) {
  return (
    <PermissionRowActionsContext.Provider value={value}>
      {children}
    </PermissionRowActionsContext.Provider>
  )
}

export function PermissionRowActionsMenu({
  permission,
}: {
  permission: Permission
}) {
  const actions = useContext(PermissionRowActionsContext)

  if (!actions) return null

  return (
    <div className="flex justify-center">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Action ${permission.name}`}
            />
          }
        >
          <EllipsisVertical />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => actions.onUpdate(permission)}>
            Update
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onClick={() => actions.onDelete(permission)}
          >
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
