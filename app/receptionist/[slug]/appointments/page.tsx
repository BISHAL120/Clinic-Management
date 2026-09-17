"use client"

import { use, useState } from "react"
import {
  Funnel,
  CheckCircle,
  Prohibit,
  Clock,
  Warning,
  Users,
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
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  appointments,
  doctors,
  queueEntries,
  staff,
  fmtCurrency,
} from "@/lib/mock-data"

const today = "2025-07-15"

export default function ReceptionistAppointmentsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const [doctorFilter, setDoctorFilter] = useState("all")
  const [priorityReason, setPriorityReason] = useState("")

  const member = staff.find((s) => s.id === slug)
  const activeDoctors = doctors.filter((d) => d.isActive)

  const todayAppts = appointments.filter((a) => a.date === today)
  const filteredAppts =
    doctorFilter === "all"
      ? todayAppts
      : todayAppts.filter((a) => a.doctorId === doctorFilter)

  const todayQueue = queueEntries.filter((q) =>
    q.arrivedAt.startsWith(today)
  )
  const filteredQueue =
    doctorFilter === "all"
      ? todayQueue
      : todayQueue.filter((q) => q.doctorId === doctorFilter)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          Appointments &amp; Queue Management
        </h1>
        <p className="text-sm text-muted-foreground">
          Check in patients, manage queue order, and handle scheduling.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Select
          value={doctorFilter}
          onValueChange={(v) => v && setDoctorFilter(v)}
        >
          <SelectTrigger className="w-48">
            <Funnel className="size-3.5" />
            <SelectValue placeholder="All Doctors" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Doctors</SelectItem>
            {activeDoctors.map((doc) => (
              <SelectItem key={doc.id} value={doc.id}>
                {doc.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="live-queue">
        <TabsList>
          <TabsTrigger value="live-queue">Live Queue</TabsTrigger>
          <TabsTrigger value="check-in">Check-In</TabsTrigger>
          <TabsTrigger value="all-appointments">All Today</TabsTrigger>
        </TabsList>

        {/* Live Queue */}
        <TabsContent value="live-queue" className="pt-4 space-y-4">
          {filteredQueue.length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <p className="text-center text-muted-foreground">No patients in queue.</p>
              </CardContent>
            </Card>
          ) : (
            filteredQueue
              .sort((a, b) => a.tokenNumber - b.tokenNumber)
              .map((entry, idx) => {
                const doctor = doctors.find((d) => d.id === entry.doctorId)
                const statusColor =
                  entry.status === "in-progress"
                    ? "border-l-primary"
                    : entry.isPriority
                      ? "border-l-amber-500"
                      : "border-l-border"

                return (
                  <Card key={entry.id} className={`border-l-4 ${statusColor}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex size-10 items-center justify-center bg-muted font-bold font-heading text-lg">
                            {entry.tokenNumber}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <CardTitle className="text-sm">
                                {entry.patientName}
                              </CardTitle>
                              {entry.isPriority && (
                                <Badge variant="destructive" size="sm">
                                  <Warning className="size-2.5" weight="fill" />
                                  Priority
                                </Badge>
                              )}
                            </div>
                            <CardDescription>
                              {entry.service} &middot; {entry.type} &middot;{" "}
                              {doctor?.name ?? entry.doctorName} &middot;{" "}
                              {doctor?.roomAssignment ?? ""}
                            </CardDescription>
                          </div>
                        </div>
                        <Badge
                          variant={
                            entry.status === "in-progress"
                              ? "default"
                              : entry.status === "waiting"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {entry.status === "in-progress"
                            ? "With Doctor"
                            : entry.status === "waiting"
                              ? idx === 0
                                ? "Next"
                                : "Waiting"
                              : entry.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">
                          Arrived:{" "}
                          {new Date(entry.arrivedAt).toLocaleTimeString("en-BD", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                          {entry.isPriority && ` — Reason: ${entry.priorityReason}`}
                        </p>
                        <div className="flex items-center gap-1">
                          {idx > 0 && entry.status === "waiting" && (
                            <Dialog>
                              <DialogTrigger render={<Button size="xs" variant="ghost"><CheckCircle className="size-3" /> Move Up</Button>} />
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Move Up in Queue</DialogTitle>
                                  <DialogDescription>
                                    Move {entry.patientName} ahead of{" "}
                                    {filteredQueue[idx - 1].patientName}?
                                    {!entry.isPriority && (
                                      <>
                                        {" "}If this is an emergency, provide a reason:
                                      </>
                                    )}
                                  </DialogDescription>
                                </DialogHeader>
                                {!entry.isPriority && (
                                  <div className="space-y-1.5">
                                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                                      Reason
                                    </label>
                                    <Input
                                      placeholder="e.g., Emergency, elderly patient..."
                                      value={priorityReason}
                                      onChange={(e) =>
                                        setPriorityReason(e.target.value)
                                      }
                                    />
                                  </div>
                                )}
                                <DialogFooter>
                                  <Button size="sm">Confirm Move</Button>
                                </DialogFooter>
                              </DialogContent>
                            </Dialog>
                          )}
                          {entry.status === "waiting" && (
                            <Button size="xs" variant="default">
                              <CheckCircle className="size-3" />
                              Send to Doctor
                            </Button>
                          )}
                          <Button size="xs" variant="ghost" className="text-destructive">
                            <Prohibit className="size-3" />
                            No-Show
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })
          )}
        </TabsContent>

        {/* Check-In */}
        <TabsContent value="check-in" className="pt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Today's booked appointments not yet checked in */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Booked — Not Arrived</CardTitle>
                <CardDescription>
                  Online bookings waiting to check in
                </CardDescription>
              </CardHeader>
              <CardContent>
                {filteredAppts.filter(
                  (a) =>
                    a.type === "online" &&
                    a.status === "scheduled" &&
                    !todayQueue.find(
                      (q) => q.appointmentId === a.id
                    )
                ).length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No pending arrivals.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {filteredAppts
                      .filter(
                        (a) =>
                          a.type === "online" &&
                          a.status === "scheduled" &&
                          !todayQueue.find(
                            (q) => q.appointmentId === a.id
                          )
                      )
                      .sort((a, b) => a.time.localeCompare(b.time))
                      .map((apt) => (
                        <div
                          key={apt.id}
                          className="flex items-center justify-between py-2 border-b border-border last:border-0"
                        >
                          <div>
                            <p className="text-sm font-medium">{apt.patientName}</p>
                            <p className="text-xs text-muted-foreground">
                              {apt.time} &middot; {apt.service} &middot;{" "}
                              {apt.doctorName}
                            </p>
                          </div>
                          <Button size="xs">
                            <CheckCircle className="size-3" />
                            Check In
                          </Button>
                        </div>
                      ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Walk-in quick add */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Walk-In Registration</CardTitle>
                <CardDescription>
                  Register a new walk-in patient
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Walk-in patients can be registered and assigned a token on the
                  spot.
                </p>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Select Doctor
                  </label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose doctor..." />
                    </SelectTrigger>
                    <SelectContent>
                      {activeDoctors.map((doc) => (
                        <SelectItem key={doc.id} value={doc.id}>
                          {doc.name} — {doc.roomAssignment}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full">
                  <Users className="size-4" />
                  Quick Register Walk-In
                </Button>
              </CardContent>
            </Card>

            {/* Reschedule / Cancel */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Reschedule / Cancel</CardTitle>
                <CardDescription>
                  Handle changes on patient&apos;s behalf
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Reschedule or cancel appointments when patients call in.
                </p>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Find by Patient Name or Phone
                  </label>
                  <Input placeholder="Search..." />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <Clock className="size-3" />
                    Reschedule
                  </Button>
                  <Button variant="ghost" className="flex-1 text-destructive">
                    <Prohibit className="size-3" />
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* All Today */}
        <TabsContent value="all-appointments" className="pt-4 space-y-2">
          {filteredAppts.length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <p className="text-center text-muted-foreground">No appointments today.</p>
              </CardContent>
            </Card>
          ) : (
            filteredAppts
              .sort((a, b) => a.time.localeCompare(b.time))
              .map((apt) => {
                const inQueue = todayQueue.find(
                  (q) => q.appointmentId === apt.id
                )
                return (
                  <Card key={apt.id} size="sm">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex size-8 items-center justify-center bg-muted text-xs font-bold font-heading">
                            {apt.tokenNumber}
                          </div>
                          <div>
                            <CardTitle className="text-sm">
                              {apt.patientName}
                            </CardTitle>
                            <CardDescription>
                              {apt.time} &middot; {apt.service} &middot;{" "}
                              {apt.doctorName} &middot; {apt.type}
                            </CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {inQueue ? (
                            <Badge variant="default">Checked In</Badge>
                          ) : (
                            <Badge
                              variant={
                                apt.status === "scheduled"
                                  ? "secondary"
                                  : apt.status === "completed"
                                    ? "default"
                                    : "destructive"
                              }
                            >
                              {apt.status}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                )
              })
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
