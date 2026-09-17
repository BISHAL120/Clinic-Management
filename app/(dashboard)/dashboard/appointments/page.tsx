"use client"

import { useState } from "react"
import {
  CalendarCheck,
  List,
  Queue,
  Funnel,
  DotsThreeVertical,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { appointments, doctors, patients, fmtCurrency, statusVariant } from "@/lib/mock-data"

const appointmentStatuses = ["all", "scheduled", "completed", "cancelled", "no-show"] as const

export default function AppointmentsPage() {
  const [statusFilter, setStatusFilter] = useState("all")
  const [doctorFilter, setDoctorFilter] = useState("all")
  const [viewMode, setViewMode] = useState<"list" | "queue">("list")

  const filtered = appointments.filter((a) => {
    const matchesStatus = statusFilter === "all" || a.status === statusFilter
    const matchesDoctor = doctorFilter === "all" || a.doctorId === doctorFilter
    return matchesStatus && matchesDoctor
  })

  const todayQueue = appointments
    .filter((a) => a.date === "2025-07-15")
    .sort((a, b) => a.tokenNumber - b.tokenNumber)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Appointments
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage scheduling, walk-ins, and queue.
          </p>
        </div>
        <div className="flex gap-1 bg-muted p-1">
          <Button
            variant={viewMode === "list" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("list")}
          >
            <List className="size-4" />
            List
          </Button>
          <Button
            variant={viewMode === "queue" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("queue")}
          >
            <Queue className="size-4" />
            Queue
          </Button>
        </div>
      </div>

      {viewMode === "queue" ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <CalendarCheck className="size-5 text-primary" />
            <h2 className="text-sm font-semibold tracking-wider uppercase">
              Today&apos;s Queue — July 15, 2025
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {todayQueue.map((apt, idx) => (
              <Card
                key={apt.id}
                size="sm"
                className={
                  apt.status === "scheduled"
                    ? idx === 0
                      ? "ring-2 ring-primary"
                      : ""
                    : "opacity-60"
                }
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center bg-primary/10 text-primary font-bold font-heading text-lg">
                        {apt.tokenNumber}
                      </div>
                      <div>
                        <CardTitle className="text-sm">{apt.patientName}</CardTitle>
                        <CardDescription>{apt.doctorName}</CardDescription>
                      </div>
                    </div>
                    <Badge variant={statusVariant(apt.status)}>{apt.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{apt.time}</span>
                    <span className="text-muted-foreground">{apt.service}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-3">
            <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v!)}>
              <SelectTrigger className="w-40">
                <Funnel className="size-3.5" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {appointmentStatuses.filter((s) => s !== "all").map((s) => (
                  <SelectItem key={s} value={s}>
                    {s === "no-show" ? "No Show" : s.charAt(0).toUpperCase() + s.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={doctorFilter} onValueChange={(v) => v && setDoctorFilter(v)}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Doctors" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Doctors</SelectItem>
                {doctors.map((d) => (
                  <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Appointments ({filtered.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Token</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((apt) => (
                    <TableRow key={apt.id}>
                      <TableCell className="font-mono text-xs">#{apt.tokenNumber}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">{apt.patientName}</span>
                          <span className="text-xs text-muted-foreground">{apt.patientPhone}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{apt.doctorName}</TableCell>
                      <TableCell>{apt.service}</TableCell>
                      <TableCell className="text-xs">{apt.date}</TableCell>
                      <TableCell>{apt.time}</TableCell>
                      <TableCell>
                        <Badge variant={apt.type === "online" ? "default" : "secondary"}>
                          {apt.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusVariant(apt.status)}>
                          {apt.status === "no-show" ? "No Show" : apt.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
