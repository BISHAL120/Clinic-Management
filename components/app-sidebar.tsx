"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  CalendarCheck,
  ChatText,
  ClipboardText,
  CurrencyCircleDollar,
  FileText,
  FirstAid,
  Gear,
  Graph,
  Package,
  ShieldCheck,
  Tooth,
  Users,
  UsersThree,
} from "@phosphor-icons/react"

import { cn } from "@/lib/utils"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"

const mainNav = [
  { label: "Dashboard", href: "/dashboard", icon: Graph },
  { label: "Appointments", href: "/dashboard/appointments", icon: CalendarCheck },
  { label: "Doctors", href: "/dashboard/doctors", icon: Users },
  { label: "Patients", href: "/dashboard/patients", icon: UsersThree },
  { label: "Services", href: "/dashboard/services", icon: Package },
  { label: "Billing", href: "/dashboard/billing", icon: CurrencyCircleDollar },
  { label: "Prescriptions", href: "/dashboard/prescriptions", icon: ClipboardText },
  { label: "Inventory", href: "/dashboard/inventory", icon: FirstAid },
  { label: "Staff", href: "/dashboard/staff", icon: ShieldCheck },
  { label: "Reports", href: "/dashboard/reports", icon: FileText },
  { label: "Notifications", href: "/dashboard/notifications", icon: ChatText },
  { label: "Settings", href: "/dashboard/settings", icon: Gear },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2 px-3 py-2">
          <div className="flex size-8 items-center justify-center bg-primary text-primary-foreground">
            <Tooth className="size-4" weight="bold" />
          </div>
          <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold tracking-wider uppercase">
              CityCare
            </span>
            <span className="text-[10px] text-sidebar-foreground/60 tracking-widest uppercase">
              Medical & Dental
            </span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => {
                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href)
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={isActive}
                      tooltip={item.label}
                    >
                      <item.icon className="size-4" weight={isActive ? "fill" : "regular"} />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-2">
        <div className="flex items-center gap-2 px-2 py-1 group-data-[collapsible=icon]:hidden">
          <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center">
            <Tooth className="size-3 text-primary" weight="bold" />
          </div>
          <div className="flex flex-col text-[10px] leading-tight">
            <span className="font-semibold tracking-wider uppercase text-sidebar-foreground/80">
              v1.0.0
            </span>
            <span className="text-sidebar-foreground/40">Clinic Management</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
