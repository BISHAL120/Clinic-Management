"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  CalendarCheck,
  ChartBar,
  ChatText,
  ClockCounterClockwise,
  CurrencyCircleDollar,
  FileText,
  SignOut,
  Tooth,
  User,
  UsersThree,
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
import { patients } from "@/lib/mock-data"

const patientNav = [
  { label: "Dashboard", href: "", icon: ChartBar },
  { label: "Book Appointment", href: "/appointments", icon: CalendarCheck },
  { label: "Visit History", href: "/visits", icon: ClockCounterClockwise },
  { label: "Treatment Plan", href: "/treatment", icon: FileText },
  { label: "Billing & Payments", href: "/billing", icon: CurrencyCircleDollar },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Notifications", href: "/notifications", icon: ChatText },
]

export function PatientSidebar({ patientId }: { patientId: string }) {
  const pathname = usePathname()
  const patient = patients.find((p) => p.id === patientId)

  if (!patient) return null

  const basePath = `/patient/${patientId}`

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
              {patient.name}
            </span>
            <span className="text-[10px] text-sidebar-foreground/60 tracking-widest uppercase truncate max-w-32">
              MRN: {patient.patientId}
            </span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {patientNav.map((item) => {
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
              render={<Link href="/patient" />}
              tooltip="Sign Out"
            >
              <SignOut className="size-4" />
              <span>Sign Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
