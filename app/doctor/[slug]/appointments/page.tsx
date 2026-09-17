"use client"

import { use, useState } from "react"
import {
  Funnel,
  CheckCircle,
  Prohibit,
  Clock,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { appointments, doctors } from "@/lib/mock-data"
import Link from "next/link"

const statusActions = ["scheduled", "in-progress", "completed", "cancelled"]

export default function DoctorAppointmentsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const [statusFilter, setStatusFilter] = useState("all")
  const doctor = doctors.find((d) => d.id === slug)

  const docAppts = appointments.filter((a) => a.doctorId === slug)
  const filtered = docAppts.filter(
    (a) => statusFilter === "all" || a.status === statusFilter
  )

  const todayAppts = docAppts
    .filter((a) => a.date === "2025-07-15")
    .sort((a, b) => a.time.localeCompare(b.time))

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          My Appointments
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your daily schedule and appointment status.
        </p>
      </div>

      <Tabs defaultValue="today">
        <TabsList>
          <TabsTrigger value="today">Today&apos;s Timeline</TabsTrigger>
          <TabsTrigger value="all">All Appointments</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="pt-4 space-y-3">
          {todayAppts.length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <p className="text-center text-muted-foreground">No appointments today.</p>
              </CardContent>
            </Card>
          ) : (
            todayAppts.map((apt, idx) => {
              const statusColor =
                apt.status === "scheduled"
                  ? "border-l-primary"
                  : apt.status === "completed"
                    ? "border-l-muted-foreground"
                    : "border-l-destructive"
              return (
                <Card key={apt.id} className={`border-l-4 ${statusColor}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center bg-muted font-bold font-heading text-lg">
                          {apt.tokenNumber}
                        </div>
                        <div>
                          <CardTitle className="text-sm">{apt.patientName}</CardTitle>
                          <CardDescription>
                            {apt.time} &middot; {apt.service} &middot; {apt.type}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={
                            apt.status === "scheduled"
                              ? "default"
                              : apt.status === "completed"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {apt.status === "scheduled"
                            ? idx === 0
                              ? "Waiting"
                              : "Scheduled"
                            : apt.status}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      {apt.status === "scheduled" && (
                        <>
                          <Button size="xs">
                            <CheckCircle className="size-3" />
                            Start Visit
                          </Button>
                          <Button size="xs" variant="outline">
                            <Clock className="size-3" />
                            Mark In-Progress
                          </Button>
                        </>
                      )}
                      {apt.status === "completed" && (
                        <Button size="xs" variant="outline" render={<Link href={`/doctor/${slug}/visit`} />}>
                          View Visit Notes
                        </Button>
                      )}
                      {apt.status === "scheduled" && (
                        <Button size="xs" variant="ghost" className="text-destructive">
                          <Prohibit className="size-3" />
                          Cancel
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </TabsContent>

        <TabsContent value="all" className="pt-4 space-y-4">
          <div className="flex items-center gap-3">
            <Select
              value={statusFilter}
              onValueChange={(v) => v && setStatusFilter(v)}
            >
              <SelectTrigger className="w-40">
                <Funnel className="size-3.5" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="no-show">No Show</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            {filtered.length === 0 ? (
              <Card>
                <CardContent className="py-12">
                  <p className="text-center text-muted-foreground">No appointments found.</p>
                </CardContent>
              </Card>
            ) : (
              filtered.map((apt) => (
                <Card key={apt.id} size="sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-sm">{apt.patientName}</CardTitle>
                        <CardDescription>
                          {apt.date} &middot; {apt.time} &middot; {apt.service}
                        </CardDescription>
                      </div>
                      <Badge
                        variant={
                          apt.status === "scheduled"
                            ? "default"
                            : apt.status === "completed"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {apt.status}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
