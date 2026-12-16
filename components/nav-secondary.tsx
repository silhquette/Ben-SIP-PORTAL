"use client"

import { usePathname } from "next/navigation"
import { Settings } from "lucide-react"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

type NavItem = {
  title: string
  url: string
  icon: string
  isActive?: boolean
}

const icons = { Settings }

export function NavSecondary({
  items,
  ...props
}: {
  items: NavItem[]
} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
  const pathname = usePathname()

  const isPathActive = (url: string) =>
    url !== "#" && (pathname === url || pathname.startsWith(`${url}/`))

  return (
    <SidebarGroup {...props}>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                render={<a href={item.url} />}
                isActive={item.isActive ?? isPathActive(item.url)}
              >
                {(() => {
                  const Icon = icons[item.icon as keyof typeof icons]
                  return Icon ? <Icon /> : null
                })()}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
