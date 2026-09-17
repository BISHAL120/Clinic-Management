"use client"

import { use, useState } from "react"
import {
  CalendarCheck,
  Warning,
  Megaphone,
  Prohibit,
  ChatText,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface DocNotification {
  id: string
  title: string
  message: string
  type: "appointment" | "critical" | "admin" | "leave"
  isRead: boolean
  createdAt: string
}

const doctorNotifications: DocNotification[] = [
  { id: "DOC-NOT-001", title: "New Appointment", message: "Md. Ariful Islam booked a Dental Checkup at 10:00 AM tomorrow.", type: "appointment", isRead: false, createdAt: "2025-07-14T09:30:00" },
  { id: "DOC-NOT-002", title: "Critical Follow-up Due", message: "Shahidul Haque (Hypertension) is due for follow-up — last visit was 2 weeks ago.", type: "critical", isRead: false, createdAt: "2025-07-14T08:00:00" },
  { id: "DOC-NOT-003", title: "Patient Cancelled", message: "Ratan Mia cancelled his 8:00 AM appointment for tomorrow.", type: "appointment", isRead: true, createdAt: "2025-07-14T07:30:00" },
  { id: "DOC-NOT-004", title: "Admin Notice", message: "Clinic will be closed on July 25 for annual maintenance.", type: "admin", isRead: false, createdAt: "2025-07-13T14:00:00" },
  { id: "DOC-NOT-005", title: "Leave Approved", message: "Your leave request for Aug 5 (BD Dental Summit) has been approved.", type: "leave", isRead: true, createdAt: "2025-07-12T11:00:00" },
  { id: "DOC-NOT-006", title: "New Appointment", message: "Tahmina Sultana booked a Dental Implant consultation for July 16.", type: "appointment", isRead: true, createdAt: "2025-07-12T10:00:00" },
]

const typeConfig: Record<string, { label: string; icon: typeof ChatText; color: string }> = {
  appointment: { label: "Appointment", icon: CalendarCheck, color: "text-primary" },
  critical: { label: "Critical", icon: Warning, color: "text-destructive" },
  admin: { label: "Admin", icon: Megaphone, color: "text-foreground" },
  leave: { label: "Leave", icon: Prohibit, color: "text-muted-foreground" },
}

export default function DoctorNotificationsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const [typeFilter, setTypeFilter] = useState("all")
  const [notifs, setNotifs] = useState(doctorNotifications)

  const filtered = typeFilter === "all"
    ? notifs
    : notifs.filter((n) => n.type === typeFilter)

  const unreadCount = notifs.filter((n) => !n.isRead).length

  const markAllRead = () => setNotifs((prev) => prev.map((n) => ({ ...n, isRead: true })))

  const getTimeAgo = (d: string) => {
    const diff = Date.now() - new Date(d).getTime()
    const mins = Math.floor(diff / 60000)
    if (mins < 1) return "Just now"
    if (mins < 60) return `${mins}m ago`
    const hours = Math.floor(mins / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Notifications
          </h1>
          <p className="text-sm text-muted-foreground">
            Appointment updates, patient alerts, and admin announcements.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && <Badge variant="default">{unreadCount} unread</Badge>}
          <Button variant="outline" size="sm" onClick={markAllRead}>
            Mark All Read
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Select value={typeFilter} onValueChange={(v) => v && setTypeFilter(v)}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="appointment">Appointment</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="leave">Leave</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <ChatText className="size-8 mx-auto mb-2" />
              <p className="text-sm">No notifications yet.</p>
            </CardContent>
          </Card>
        ) : (
          filtered.map((n) => {
            const config = typeConfig[n.type]
            const Icon = config.icon
            return (
              <Card
                key={n.id}
                size="sm"
                className={!n.isRead ? "border-l-2 border-l-primary" : ""}
              >
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex size-8 shrink-0 items-center justify-center bg-muted ${
                        !n.isRead ? "bg-primary/10" : ""
                      }`}
                    >
                      <Icon
                        className={`size-4 ${
                          !n.isRead ? config.color : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm flex items-center gap-2">
                          {n.title}
                          {!n.isRead && (
                            <span className="size-1.5 rounded-full bg-primary inline-block" />
                          )}
                        </CardTitle>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {getTimeAgo(n.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">{n.message}</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}
