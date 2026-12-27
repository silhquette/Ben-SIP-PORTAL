"use client"

import { createContext, useContext, type ReactNode } from "react"
import { EllipsisVertical, KeyRound, Pencil, Trash2, UserCog } from "lucide-react"

import type { User } from "@/lib/data/users"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type UserRowActions = {
  onUpdate: (user: User) => void
  onAssignRole: (user: User) => void
  onResetPassword: (user: User) => void
  onDelete: (user: User) => void
}

const UserRowActionsContext = createContext<UserRowActions | null>(null)

export function UserRowActionsProvider({
  value,
  children,
}: {
  value: UserRowActions
  children: ReactNode
}) {
  return (
    <UserRowActionsContext.Provider value={value}>
      {children}
    </UserRowActionsContext.Provider>
  )
}

export function UserRowActionsMenu({ user }: { user: User }) {
  const actions = useContext(UserRowActionsContext)

  if (!actions) return null

  return (
    <div className="flex justify-center">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Action ${user.szName}`}
            />
          }
        >
          <EllipsisVertical />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => actions.onUpdate(user)}>
            <Pencil />
            Update
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => actions.onAssignRole(user)}>
            <UserCog />
            Assign Role
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => actions.onResetPassword(user)}>
            <KeyRound />
            Reset Password
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onClick={() => actions.onDelete(user)}
          >
            <Trash2 />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
