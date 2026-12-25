"use client"

import { createContext, useContext, type ReactNode } from "react"
import { EllipsisVertical } from "lucide-react"

import type { Role } from "@/lib/data/roles"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type RoleRowActions = {
  onUpdate: (role: Role) => void
  onDelete: (role: Role) => void
}

const RoleRowActionsContext = createContext<RoleRowActions | null>(null)

export function RoleRowActionsProvider({
  value,
  children,
}: {
  value: RoleRowActions
  children: ReactNode
}) {
  return (
    <RoleRowActionsContext.Provider value={value}>
      {children}
    </RoleRowActionsContext.Provider>
  )
}

export function RoleRowActionsMenu({ role }: { role: Role }) {
  const actions = useContext(RoleRowActionsContext)

  if (!actions) return null

  return (
    <div className="flex justify-center">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Action ${role.name}`}
            />
          }
        >
          <EllipsisVertical />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => actions.onUpdate(role)}>
            Update
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onClick={() => actions.onDelete(role)}
          >
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
