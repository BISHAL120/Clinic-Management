"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  CalendarCheck,
  ChartBar,
  ChatText,
  Clock,
  Coin,
  Note,
  ProhibitInset,
  SignOut,
  Tooth,
  User,
  Users,
} from "@phosphor-icons/react"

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
import { doctors } from "@/lib/mock-data"

const doctorNav = [
  { label: "Dashboard", href: "", icon: ChartBar },
  { label: "Appointments", href: "/appointments", icon: CalendarCheck },
  { label: "Patients", href: "/patients", icon: Users },
  { label: "Visit Entry", href: "/visit", icon: Note },
  { label: "Reports", href: "/reports", icon: Clock },
  { label: "Earnings", href: "/earnings", icon: Coin },
  { label: "Leave & Availability", href: "/leave", icon: ProhibitInset },
  { label: "Notifications", href: "/notifications", icon: ChatText },
  { label: "Settings", href: "/settings", icon: User },
]

export function DoctorSidebar({ doctorId }: { doctorId: string }) {
  const pathname = usePathname()
  const doctor = doctors.find((d) => d.id === doctorId)

  if (!doctor) return null

  const basePath = `/doctor/${doctorId}`

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader>
        <Link
          href={basePath}
          className="flex items-center gap-2 px-3 py-2"
        >
          <div className="flex size-8 items-center justify-center bg-primary text-primary-foreground">
            <Tooth className="size-4" weight="bold" />
          </div>
          <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold tracking-wider uppercase truncate max-w-32">
              {doctor.name}
            </span>
            <span className="text-[10px] text-sidebar-foreground/60 tracking-widest uppercase truncate max-w-32">
              {doctor.specialties[0]}
            </span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {doctorNav.map((item) => {
                const href = item.href === "" ? basePath : `${basePath}${item.href}`
                const isActive =
                  item.href === ""
                    ? pathname === basePath
                    : pathname.startsWith(href)
                return (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton
                      render={<Link href={href} />}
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
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/doctor" />}
              tooltip="Switch Doctor"
            >
              <SignOut className="size-4" />
              <span>Switch Doctor</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
