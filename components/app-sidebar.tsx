import * as React from "react"
import Image from "next/image"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import { getCurrentUser } from "@/lib/data/auth"

const data = {
  navMain: [
    {
      icon: "LayoutDashboard",
      title: "Dashboard",
      url: "/dashboard",
    },
    {
      icon: "UsersRound",
      title: "Pasien",
      url: "/patient",
    },
    {
      icon: "ShieldCheck",
      title: "Administrator",
      url: "#",
      items: [
        {
          icon: "UserRound",
          title: "User",
          url: "/user",
        },
        {
          icon: "ShieldCheck",
          title: "Role",
          url: "/role",
        },
        {
          icon: "KeyRound",
          title: "Permissions",
          url: "/permissions",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "#",
      icon: "Settings",
    }
  ],
}

export async function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const user = await getCurrentUser()
  const isAdmin = user.roles.some((role) => ["admin", "super-admin"].includes(role.toLowerCase()))
  const navMain = isAdmin
    ? data.navMain
    : data.navMain.filter((item) => item.title !== "Administrator")

  return (
    <Sidebar variant="floating" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<a href="/dashboard" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <Image
                  src="/Lambang_Puskesmas.webp"
                  alt="Lambang Puskesmas"
                  width={32}
                  height={32}
                  className="size-8 object-contain"
                />
              </div>
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="font-medium">Ben-SIP</span>
                <span className="text-xs">Puskesmas Gresik</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarRail />
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  )
}
