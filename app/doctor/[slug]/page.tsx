"use client"

import { use } from "react"
import Link from "next/link"
import {
  CalendarCheck,
  Users,
  CurrencyCircleDollar,
  Warning,
  ArrowRight,
  Clock,
  Note,
} from "@phosphor-icons/react"
import { AnimatedNumber } from "@/components/animated-number"
import { StaggerGrid, Section } from "@/components/fade-in"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardAction,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  appointments,
  doctors,
  patients,
  invoices,
  prescriptions,
  fmtCurrency,
} from "@/lib/mock-data"

const criticalPatientIds = ["PAT-001", "PAT-003"]

export default function DoctorDashboardPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const doctor = doctors.find((d) => d.id === slug)

  if (!doctor) {
    return (
      <div className="p-6">
        <p className="text-muted-foreground">Doctor not found.</p>
      </div>
    )
  }

  const today = "2025-07-15"
  const todayAppts = appointments.filter(
    (a) => a.doctorId === slug && a.date === today
  )
  const todayPending = todayAppts.filter((a) => a.status === "scheduled")
  const nextPatient = todayPending.sort((a, b) => a.time.localeCompare(b.time))[0]

  const weekAppts = appointments.filter(
    (a) =>
      a.doctorId === slug &&
      a.date >= "2025-07-14" &&
      a.date <= "2025-07-15"
  )
  const weekCompleted = weekAppts.filter((a) => a.status === "completed").length

  const monthInvs = invoices.filter(
    (i) => i.doctorId === slug && i.date >= "2025-07-01"
  )
  const monthEarnings = monthInvs.reduce((s, i) => s + i.paid, 0)

  const doctorPatients = [
    ...new Set(
      appointments
        .filter((a) => a.doctorId === slug)
        .map((a) => a.patientId)
    ),
  ]
  const flaggedPatients = patients.filter(
    (p) => doctorPatients.includes(p.id) && criticalPatientIds.includes(p.id)
  )

  const pendingFollowUps = prescriptions.filter(
    (p) => p.doctorId === slug && p.followUpDate >= today
  )

  return (
    <div className="p-6 space-y-6">
      <Section index={0}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Welcome, {doctor.name.split(" ")[0]}
          </h1>
          <p className="text-sm text-muted-foreground">
            {doctor.specialties.join(" • ")} — {doctor.roomAssignment}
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
            <p className="text-xs text-muted-foreground"><AnimatedNumber value={todayPending.length} /> pending</p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
              <Users className="size-3" />
              Patients This Week
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading"><AnimatedNumber value={weekCompleted} /></div>
            <p className="text-xs text-muted-foreground">completed visits</p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
              <CurrencyCircleDollar className="size-3" />
              Month Earnings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading text-primary">
              <AnimatedNumber value={fmtCurrency(monthEarnings)} />
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round(monthEarnings * (doctor.commissionPercent / 100))}% commission
            </p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
              <Clock className="size-3" />
              Pending Follow-ups
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading"><AnimatedNumber value={pendingFollowUps.length} /></div>
            <p className="text-xs text-muted-foreground">need attention</p>
          </CardContent>
        </Card>
      </StaggerGrid>
      </Section>

      <Section index={2}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Next Patient + Today's Queue */}
        <div className="lg:col-span-2 space-y-4">
          {nextPatient && (
            <Card className="ring-2 ring-primary">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <span className="size-2 rounded-full bg-primary animate-pulse" />
                    Next Patient
                  </CardTitle>
                  <Badge variant="default">Token #{nextPatient.tokenNumber}</Badge>
                </div>
                <CardDescription>
                  {nextPatient.time} &middot; {nextPatient.service}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-lg font-bold font-heading">{nextPatient.patientName}</p>
                    <p className="text-xs text-muted-foreground">{nextPatient.patientPhone}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" render={<Link href={`/doctor/${slug}/visit`} />}>
                      <Note className="size-3" />
                      Start Visit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Today&apos;s Queue</CardTitle>
              <CardDescription><AnimatedNumber value={todayAppts.length} /> appointments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {todayAppts.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No appointments today.</p>
                ) : (
                  todayAppts
                    .sort((a, b) => a.time.localeCompare(b.time))
                    .map((apt) => (
                      <div
                        key={apt.id}
                        className="flex items-center justify-between py-2 border-b border-border last:border-0"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex size-8 items-center justify-center text-xs font-bold font-heading ${
                              apt.status === "scheduled"
                                ? "bg-primary/10 text-primary"
                                : apt.status === "completed"
                                  ? "bg-muted text-muted-foreground"
                                  : "bg-destructive/10 text-destructive"
                            }`}
                          >
                            {apt.tokenNumber}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{apt.patientName}</p>
                            <p className="text-xs text-muted-foreground">
                              {apt.time} &middot; {apt.service} &middot; {apt.type}
                            </p>
                          </div>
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
                          {apt.status === "scheduled"
                            ? apt === nextPatient
                              ? "Waiting"
                              : "Scheduled"
                            : apt.status}
                        </Badge>
                      </div>
                    ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Flagged/Critical Patients */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Warning className="size-3 text-destructive" weight="fill" />
                Flagged Patients
              </CardTitle>
              <CardDescription><AnimatedNumber value={flaggedPatients.length} /> need attention</CardDescription>
            </CardHeader>
            <CardContent>
              {flaggedPatients.length === 0 ? (
                <p className="text-sm text-muted-foreground">No flagged patients.</p>
              ) : (
                <div className="space-y-2">
                  {flaggedPatients.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <div>
                        <p className="text-sm font-medium">{p.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {p.chronicConditions.join(", ") || "Flagged"}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        render={
                          <Link href={`/doctor/${slug}/patients`} />
                        }
                      >
                        <ArrowRight className="size-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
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
                render={<Link href={`/doctor/${slug}/appointments`} />}
              >
                <CalendarCheck className="size-4" />
                View Full Schedule
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                render={<Link href={`/doctor/${slug}/patients`} />}
              >
                <Users className="size-4" />
                Patient List
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                render={<Link href={`/doctor/${slug}/earnings`} />}
              >
                <CurrencyCircleDollar className="size-4" />
                View Earnings
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                render={<Link href={`/doctor/${slug}/leave`} />}
              >
                <Clock className="size-4" />
                Manage Leave
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      </Section>
    </div>
  )
}
