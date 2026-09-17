"use client"

import { use } from "react"
import Link from "next/link"
import {
  CalendarCheck,
  Users,
  CurrencyCircleDollar,
  Warning,
  ArrowRight,
  CheckCircle,
  Clock,
} from "@phosphor-icons/react"
import { AnimatedNumber } from "@/components/animated-number"
import { StaggerGrid, Section } from "@/components/fade-in"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  appointments,
  patients,
  invoices,
  queueEntries,
  doctors,
  staff,
  fmtCurrency,
  activityLogs,
} from "@/lib/mock-data"

const today = "2025-07-15"

export default function ReceptionistDashboardPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const member = staff.find((s) => s.id === slug)

  if (!member) {
    return (
      <div className="p-6">
        <p className="text-muted-foreground">Staff member not found.</p>
      </div>
    )
  }

  const todayAppts = appointments.filter((a) => a.date === today)
  const todayCheckedIn = queueEntries.filter(
    (q) => q.arrivedAt.startsWith(today)
  )
  const todayPatients = patients.filter(
    (p) => p.registeredDate === today
  )
  const pendingInvoices = invoices.filter(
    (i) => i.status === "due" || i.status === "partial"
  )
  const totalPending = pendingInvoices.reduce((s, i) => s + i.due, 0)

  const activeDoctors = doctors.filter((d) => d.isActive)
  const todayLogs = activityLogs.filter((l) =>
    l.timestamp.startsWith(today)
  )

  return (
    <div className="p-6 space-y-6">
      <Section index={0}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Front Desk Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            {member.name} &middot; {member.shift}
          </p>
        </div>
      </div>
      </Section>

      {/* Stats */}
      <Section index={1}>
      <StaggerGrid className="grid grid-cols-2 md:grid-cols-4 gap-4" cols={4}>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
              <CalendarCheck className="size-3" />
              Today&apos;s Appointments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading"><AnimatedNumber value={todayAppts.length} /></div>
            <p className="text-xs text-muted-foreground">
              <AnimatedNumber value={todayCheckedIn.length} /> checked in
            </p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
              <Users className="size-3" />
              New Registrations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading"><AnimatedNumber value={todayPatients.length} /></div>
            <p className="text-xs text-muted-foreground">patients today</p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
              <CurrencyCircleDollar className="size-3" />
              Pending Dues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading text-destructive">
              <AnimatedNumber value={fmtCurrency(totalPending)} />
            </div>
            <p className="text-xs text-muted-foreground">
              <AnimatedNumber value={pendingInvoices.length} /> invoices
            </p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
              <Clock className="size-3" />
              Activity Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading"><AnimatedNumber value={todayLogs.length} /></div>
            <p className="text-xs text-muted-foreground">recorded actions</p>
          </CardContent>
        </Card>
      </StaggerGrid>
      </Section>

      <Section index={2}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Doctor Queue Status */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Doctor Queue Status</CardTitle>
                <CardAction>
                  <Button
                    variant="ghost"
                    size="xs"
                    render={<Link href={`/receptionist/${slug}/appointments`} />}
                  >
                    <ArrowRight className="size-3" />
                    Manage Queue
                  </Button>
                </CardAction>
              </div>
              <CardDescription>
                Live queue overview across all doctors
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activeDoctors.map((doc) => {
                  const docQueue = queueEntries.filter(
                    (q) => q.doctorId === doc.id && q.status === "waiting"
                  )
                  const currentPatient = queueEntries.find(
                    (q) => q.doctorId === doc.id && q.status === "in-progress"
                  )
                  const todayDocAppts = todayAppts.filter(
                    (a) => a.doctorId === doc.id
                  )

                  return (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex size-9 items-center justify-center text-xs font-bold font-heading ${
                            doc.isActive
                              ? "bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {doc.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium">{doc.name}</p>
                            <div
                              className={`size-2 rounded-full ${
                                doc.isActive
                                  ? "bg-emerald-500"
                                  : "bg-muted-foreground"
                              }`}
                            />
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {doc.roomAssignment} &middot; {todayDocAppts.length} today
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        {currentPatient ? (
                          <div>
                            <p className="text-xs font-medium">
                              In: {currentPatient.patientName}
                            </p>
                            <Badge variant="default" className="mt-1">
                              {docQueue.length} waiting
                            </Badge>
                          </div>
                        ) : docQueue.length > 0 ? (
                          <div>
                            <p className="text-xs text-muted-foreground">
                              Next: {docQueue[0].patientName}
                            </p>
                            <Badge variant="secondary" className="mt-1">
                              {docQueue.length} in queue
                            </Badge>
                          </div>
                        ) : (
                          <Badge variant="outline" className="mt-1">
                            No patients
                          </Badge>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Recent Activity</CardTitle>
              <CardDescription>Latest front desk actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {todayLogs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No activity today.</p>
                ) : (
                  todayLogs.slice(0, 5).map((log) => (
                    <div
                      key={log.id}
                      className="flex items-start gap-3 py-2 border-b border-border last:border-0"
                    >
                      <div className="flex size-7 items-center justify-center bg-primary/10 text-primary shrink-0 mt-0.5">
                        {log.action === "patient_checked_in" ? (
                          <CheckCircle className="size-3.5" />
                        ) : log.action === "payment_collected" ? (
                          <CurrencyCircleDollar className="size-3.5" />
                        ) : (
                          <Users className="size-3.5" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm">{log.description}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {log.receptionistName} &middot;{" "}
                          {new Date(log.timestamp).toLocaleTimeString("en-BD", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Pending Collections */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <CurrencyCircleDollar className="size-3" weight="fill" />
                Pending Collections
              </CardTitle>
              <CardDescription>
                {pendingInvoices.length} invoices need follow-up
              </CardDescription>
            </CardHeader>
            <CardContent>
              {pendingInvoices.length === 0 ? (
                <p className="text-sm text-muted-foreground">No pending dues.</p>
              ) : (
                <div className="space-y-2">
                  {pendingInvoices.slice(0, 4).map((inv) => (
                    <div
                      key={inv.id}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <div>
                        <p className="text-sm font-medium">{inv.patientName}</p>
                        <p className="text-xs text-muted-foreground">
                          Due: {fmtCurrency(inv.due)}
                        </p>
                      </div>
                      <Badge
                        variant={inv.status === "due" ? "destructive" : "secondary"}
                      >
                        {inv.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-3"
                render={<Link href={`/receptionist/${slug}/billing`} />}
              >
                <CurrencyCircleDollar className="size-3" />
                Go to Billing
              </Button>
            </CardContent>
          </Card>

          {/* Critical Flags / Checklist Reminders */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Warning className="size-3 text-amber-500" weight="fill" />
                Checklist Reminders
              </CardTitle>
              <CardDescription>Items needing attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between py-2 border-b border-border">
                <div className="flex items-center gap-2">
                  <Warning className="size-3 text-amber-500" />
                  <p className="text-sm">Vitals not recorded</p>
                </div>
                <span className="text-xs text-muted-foreground">2 patients</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border">
                <div className="flex items-center gap-2">
                  <Warning className="size-3 text-destructive" />
                  <p className="text-sm">Missing X-ray upload</p>
                </div>
                <span className="text-xs text-muted-foreground">1 patient</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-2"
                render={<Link href={`/receptionist/${slug}/documents`} />}
              >
                <ArrowRight className="size-3" />
                View All Checklists
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start"
                render={<Link href={`/receptionist/${slug}/appointments`} />}
              >
                <CalendarCheck className="size-4" />
                Manage Queue
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                render={<Link href={`/receptionist/${slug}/patients/new`} />}
              >
                <Users className="size-4" />
                Register New Patient
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                render={<Link href={`/receptionist/${slug}/billing`} />}
              >
                <CurrencyCircleDollar className="size-4" />
                Collect Payment
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      </Section>
    </div>
  )
}
