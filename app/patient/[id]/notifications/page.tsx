"use client"

import { use, useState } from "react"
import {
  CalendarCheck,
  Warning,
  ChatText,
  Bell,
  CurrencyCircleDollar,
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

interface PatientNotification {
  id: string
  title: string
  message: string
  type: "appointment" | "follow-up" | "report" | "payment"
  isRead: boolean
  createdAt: string
}

const patientNotifications: PatientNotification[] = [
  {
    id: "PAT-NOT-001",
    title: "Appointment Reminder",
    message: "You have a Dental Checkup with Dr. Kamal Hossain tomorrow at 10:00 AM.",
    type: "appointment",
    isRead: false,
    createdAt: "2025-07-14T09:00:00",
  },
  {
    id: "PAT-NOT-002",
    title: "Follow-up Due",
    message: "It's been 6 months since your last checkup. Time to schedule a new one!",
    type: "follow-up",
    isRead: false,
    createdAt: "2025-07-13T10:00:00",
  },
  {
    id: "PAT-NOT-003",
    title: "New Report Available",
    message: "Your OPG X-ray report from July 14 is now available. You can view it in your visit history.",
    type: "report",
    isRead: true,
    createdAt: "2025-07-12T14:00:00",
  },
  {
    id: "PAT-NOT-004",
    title: "Payment Receipt",
    message: "Your payment of Tk. 700 via bKash has been confirmed. Receipt attached.",
    type: "payment",
    isRead: true,
    createdAt: "2025-07-10T12:00:00",
  },
  {
    id: "PAT-NOT-005",
    title: "Appointment Reminder",
    message: "Reminder: Your Root Canal Treatment with Dr. Fatima Begum is tomorrow at 11:00 AM.",
    type: "appointment",
    isRead: false,
    createdAt: "2025-07-09T09:00:00",
  },
  {
    id: "PAT-NOT-006",
    title: "Prescription Available",
    message: "Dr. Sarah Rahman has issued a new prescription. View it in your visit history.",
    type: "report",
    isRead: true,
    createdAt: "2025-07-08T16:00:00",
  },
]

const typeConfig: Record<
  string,
  { label: string; icon: typeof ChatText; color: string }
> = {
  appointment: { label: "Appointment", icon: CalendarCheck, color: "text-primary" },
  "follow-up": { label: "Follow-up", icon: Warning, color: "text-destructive" },
  report: { label: "Report", icon: Bell, color: "text-foreground" },
  payment: { label: "Payment", icon: CurrencyCircleDollar, color: "text-emerald-500" },
}

export default function PatientNotificationsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [typeFilter, setTypeFilter] = useState("all")
  const [notifs, setNotifs] = useState(patientNotifications)

  const filtered =
    typeFilter === "all"
      ? notifs
      : notifs.filter((n) => n.type === typeFilter)

  const unreadCount = notifs.filter((n) => !n.isRead).length

  const markAllRead = () =>
    setNotifs((prev) => prev.map((n) => ({ ...n, isRead: true })))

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
            Appointment reminders, reports, and updates.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Badge variant="default">{unreadCount} unread</Badge>
          )}
          <Button variant="outline" size="sm" onClick={markAllRead}>
            Mark All Read
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Select
          value={typeFilter}
          onValueChange={(v) => v && setTypeFilter(v)}
        >
          <SelectTrigger className="w-44">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="appointment">Appointment</SelectItem>
            <SelectItem value="follow-up">Follow-up</SelectItem>
            <SelectItem value="report">Report</SelectItem>
            <SelectItem value="payment">Payment</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <Bell className="size-8 mx-auto mb-2" />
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
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {n.message}
                      </p>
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
