"use client"

import { usePathname } from "next/navigation"
import {
  KeyRound,
  LayoutDashboard,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"

export type NavItem = {
  title: string
  url: string
  icon?: string
  isActive?: boolean
  items?: NavItem[]
}

const icons = {
  KeyRound,
  LayoutDashboard,
  ShieldCheck,
  UserRound,
  UsersRound,
}

export function NavMain({ items }: { items: NavItem[] }) {
  const pathname = usePathname()

  const isPathActive = (url: string) =>
    url !== "#" && (pathname === url || pathname.startsWith(`${url}/`))

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                tooltip={item.title}
                render={<a href={item.url} />}
                isActive={item.isActive ?? isPathActive(item.url)}
              >
                {item.icon && (() => {
                  const Icon = icons[item.icon as keyof typeof icons]
                  return Icon ? <Icon /> : null
                })()}
                <span>{item.title}</span>
              </SidebarMenuButton>
              {item.items?.length ? (
                <SidebarMenuSub>
                  {item.items.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.title}>
                      <SidebarMenuSubButton
                        render={<a href={subItem.url} />}
                        isActive={subItem.isActive ?? isPathActive(subItem.url)}
                      >
                        {subItem.icon && (() => {
                          const Icon = icons[subItem.icon as keyof typeof icons]
                          return Icon ? <Icon /> : null
                        })()}
                        <span>{subItem.title}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              ) : null}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
