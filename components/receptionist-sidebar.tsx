"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChartBar,
  CalendarCheck,
  Users,
  CurrencyCircleDollar,
  FileText,
  ChatText,
  Clock,
  SignOut,
  Tooth,
  User,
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
import { staff } from "@/lib/mock-data"

const receptionistNav = [
  { label: "Dashboard", href: "", icon: ChartBar },
  { label: "Appointments & Queue", href: "/appointments", icon: CalendarCheck },
  { label: "Patient Registration", href: "/patients", icon: Users },
  { label: "Billing", href: "/billing", icon: CurrencyCircleDollar },
  { label: "Documents", href: "/documents", icon: FileText },
  { label: "Communication", href: "/communication", icon: ChatText },
  { label: "Reports", href: "/reports", icon: Clock },
]

export function ReceptionistSidebar({ staffId }: { staffId: string }) {
  const pathname = usePathname()
  const member = staff.find((s) => s.id === staffId)

  if (!member) return null

  const basePath = `/receptionist/${staffId}`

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
              {member.name}
            </span>
            <span className="text-[10px] text-sidebar-foreground/60 tracking-widest uppercase truncate max-w-32">
              {member.role} &middot; {member.shift}
            </span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {receptionistNav.map((item) => {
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
              render={<Link href="/receptionist" />}
              tooltip="Switch Staff"
            >
              <SignOut className="size-4" />
              <span>Switch Staff</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
