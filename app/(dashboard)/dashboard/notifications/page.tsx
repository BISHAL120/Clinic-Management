"use client"

import { useState } from "react"
import {
  ChatText,
  CalendarCheck,
  FirstAid,
  CurrencyCircleDollar,
  UserCircle,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardAction,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { notifications, type Notification } from "@/lib/mock-data"

const typeConfig: Record<
  Notification["type"],
  { label: string; icon: typeof ChatText; variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  appointment: { label: "Appointment", icon: CalendarCheck, variant: "default" },
  stock: { label: "Stock Alert", icon: FirstAid, variant: "destructive" },
  payment: { label: "Payment", icon: CurrencyCircleDollar, variant: "secondary" },
  leave: { label: "Leave", icon: UserCircle, variant: "outline" },
  general: { label: "General", icon: ChatText, variant: "secondary" },
}

export default function NotificationsPage() {
  const [typeFilter, setTypeFilter] = useState("all")
  const [notifList, setNotifList] = useState(notifications)

  const filtered = typeFilter === "all"
    ? notifList
    : notifList.filter((n) => n.type === typeFilter)

  const unreadCount = notifList.filter((n) => !n.isRead).length

  const markAllRead = () => {
    setNotifList((prev) => prev.map((n) => ({ ...n, isRead: true })))
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Notifications
          </h1>
          <p className="text-sm text-muted-foreground">
            Stay updated on appointments, stock, and payments.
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
        <Select value={typeFilter} onValueChange={(v) => v && setTypeFilter(v)}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="appointment">Appointment</SelectItem>
            <SelectItem value="payment">Payment</SelectItem>
            <SelectItem value="stock">Stock Alert</SelectItem>
            <SelectItem value="leave">Leave</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <ChatText className="size-8" />
                <p className="text-sm">No notifications yet.</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          filtered.map((notif) => {
            const config = typeConfig[notif.type]
            const Icon = config.icon
            const timeAgo = getTimeAgo(notif.createdAt)
            return (
              <Card
                key={notif.id}
                size="sm"
                className={!notif.isRead ? "border-l-2 border-l-primary" : ""}
              >
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex size-8 shrink-0 items-center justify-center bg-muted ${
                        !notif.isRead ? "bg-primary/10" : ""
                      }`}
                    >
                      <Icon
                        className={`size-4 ${
                          !notif.isRead ? "text-primary" : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm flex items-center gap-2">
                          {notif.title}
                          {!notif.isRead && (
                            <span className="size-1.5 rounded-full bg-primary inline-block" />
                          )}
                        </CardTitle>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {timeAgo}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {notif.message}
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

function getTimeAgo(dateStr: string): string {
  const now = new Date()
  const date = new Date(dateStr)
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return "Just now"
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return date.toLocaleDateString("en-BD", { month: "short", day: "numeric" })
}
