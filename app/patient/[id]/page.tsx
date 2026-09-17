"use client"

import { use } from "react"
import Link from "next/link"
import {
  CalendarCheck,
  ClockCounterClockwise,
  CurrencyCircleDollar,
  Bell,
  User,
  UsersThree,
  ArrowRight,
} from "@phosphor-icons/react"
import { AnimatedNumber } from "@/components/animated-number"
import { StaggerGrid, Section } from "@/components/fade-in"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  appointments,
  patients,
  invoices,
  prescriptions,
} from "@/lib/mock-data"

const familyMap: Record<string, string[]> = {
  "FAM-001": ["PAT-001", "PAT-002"],
  "FAM-002": ["PAT-003", "PAT-005"],
}

export default function PatientDashboardPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const patient = patients.find((p) => p.id === id)

  if (!patient) {
    return (
      <div className="p-6">
        <p className="text-muted-foreground">Patient not found.</p>
      </div>
    )
  }

  const upcomingAppts = appointments
    .filter((a) => a.patientId === id && a.date >= "2025-07-15")
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))

  const pastVisits = appointments.filter(
    (a) => a.patientId === id && a.date < "2025-07-15" && a.status === "completed"
  ).length

  const totalInvoices = invoices.filter((i) => i.patientId === id)
  const totalDue = totalInvoices.reduce((s, i) => s + i.due, 0)
  const totalPaid = totalInvoices.reduce((s, i) => s + i.paid, 0)

  const pendingFollowUps = prescriptions.filter(
    (p) => p.patientId === id && p.followUpDate >= "2025-07-15"
  )

  // Family members
  const familyIds = familyMap[patient.familyCode] || []
  const familyMembers = patients.filter(
    (p) => familyIds.includes(p.id) && p.id !== id
  )

  return (
    <div className="p-6 space-y-6">
      <Section index={0}>
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Welcome, {patient.name.split(" ")[0]}
          </h1>
          <p className="text-sm text-muted-foreground">
            {patient.patientId} &middot; {patient.bloodGroup}
          </p>
        </div>
      </Section>

      {/* Stats */}
      <Section index={1}>
        <StaggerGrid className="grid grid-cols-2 md:grid-cols-4 gap-4" cols={4}>
          <Card size="sm">
            <CardHeader>
              <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
                <CalendarCheck className="size-3" />
                Upcoming
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-heading"><AnimatedNumber value={upcomingAppts.length} /></div>
            </CardContent>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
                <ClockCounterClockwise className="size-3" />
                Past Visits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-heading"><AnimatedNumber value={pastVisits} /></div>
            </CardContent>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
                <CurrencyCircleDollar className="size-3" />
                Total Paid
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-heading text-primary">
                Tk. <AnimatedNumber value={totalPaid.toLocaleString()} />
              </div>
            </CardContent>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
                <Bell className="size-3" />
                Follow-ups
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-heading">
                <AnimatedNumber value={pendingFollowUps.length} />
              </div>
            </CardContent>
          </Card>
        </StaggerGrid>
      </Section>

      <Section index={2}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Upcoming Appointments */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Upcoming Appointments</CardTitle>
                <Button
                  variant="outline"
                  size="xs"
                  render={<Link href={`/patient/${id}/appointments`} />}
                >
                  Book New
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {upcomingAppts.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-sm text-muted-foreground">No upcoming appointments.</p>
                  <Button
                    size="sm"
                    className="mt-2"
                    render={<Link href={`/patient/${id}/appointments`} />}
                  >
                    Book an Appointment
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {upcomingAppts.map((apt) => (
                    <div
                      key={apt.id}
                      className="flex items-center justify-between py-3 border-b border-border last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center bg-primary/10 text-primary font-bold font-heading">
                          {apt.tokenNumber}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{apt.doctorName}</p>
                          <p className="text-xs text-muted-foreground">
                            {apt.date} at {apt.time} &middot; {apt.service}
                          </p>
                        </div>
                      </div>
                      <Badge>{apt.status}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Visit Summary */}
          {pastVisits > 0 && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">Recent Visit Summary</CardTitle>
                  <Button
                    variant="ghost"
                    size="xs"
                    render={<Link href={`/patient/${id}/visits`} />}
                  >
                    View All <ArrowRight className="size-3 ml-1" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {appointments
                    .filter(
                      (a) =>
                        a.patientId === id &&
                        a.date < "2025-07-15" &&
                        a.status === "completed"
                    )
                    .slice(0, 2)
                    .map((apt) => (
                      <div
                        key={apt.id}
                        className="flex items-center justify-between py-2 border-b border-border last:border-0"
                      >
                        <div>
                          <p className="text-sm font-medium">{apt.doctorName}</p>
                          <p className="text-xs text-muted-foreground">
                            {apt.date} &middot; {apt.service}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          render={<Link href={`/patient/${id}/visits`} />}
                        >
                          <ArrowRight className="size-3" />
                        </Button>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Family Members */}
          {familyMembers.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <UsersThree className="size-3" />
                  Family Members
                </CardTitle>
                <CardDescription>Linked to your account</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {familyMembers.map((fm) => (
                  <div
                    key={fm.id}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <div>
                      <p className="text-sm font-medium">{fm.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Family member &middot; {fm.bloodGroup}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      render={<Link href={`/patient/${fm.id}`} />}
                    >
                      <ArrowRight className="size-3" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start"
                render={<Link href={`/patient/${id}/appointments`} />}
              >
                <CalendarCheck className="size-4" />
                Book Appointment
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                render={<Link href={`/patient/${id}/billing`} />}
              >
                <CurrencyCircleDollar className="size-4" />
                {totalDue > 0
                  ? `Pay Due (Tk. ${totalDue.toLocaleString()})`
                  : "View Bills"}
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                render={<Link href={`/patient/${id}/profile`} />}
              >
                <User className="size-4" />
                Update Profile
              </Button>
            </CardContent>
          </Card>

          {/* Balance Card */}
          {totalDue > 0 && (
            <Card size="sm" className="border-destructive/30">
              <CardHeader>
                <CardTitle className="text-xs text-destructive flex items-center gap-2">
                  <CurrencyCircleDollar className="size-3" />
                  Outstanding Balance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold font-heading text-destructive">
                  Tk. <AnimatedNumber value={totalDue.toLocaleString()} />
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-2"
                  render={<Link href={`/patient/${id}/billing`} />}
                >
                  Pay Now
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      </Section>
    </div>
  )
}
