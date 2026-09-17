"use client"

import { use } from "react"
import {
  ChartBar,
  CalendarCheck,
  Users,
  CurrencyCircleDollar,
  Prohibit,
  CheckCircle,
} from "@phosphor-icons/react"
import { AnimatedNumber } from "@/components/animated-number"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  appointments,
  invoices,
  patients,
  doctors,
  queueEntries,
  staff,
  activityLogs,
  fmtCurrency,
} from "@/lib/mock-data"

const today = "2025-07-15"

export default function ReceptionistReportsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const member = staff.find((s) => s.id === slug)

  const todayAppts = appointments.filter((a) => a.date === today)
  const walkIns = todayAppts.filter((a) => a.type === "walk-in")
  const booked = todayAppts.filter((a) => a.type === "online")
  const noShows = todayAppts.filter((a) => a.status === "no-show")
  const todayInvs = invoices.filter((i) => i.date === today)
  const totalCollected = todayInvs.reduce((s, i) => s + i.paid, 0)
  const todayPatients = patients.filter((p) => p.registeredDate === today)
  const todayLogs = activityLogs.filter((l) =>
    l.timestamp.startsWith(today)
  )

  const docNoShowRate = doctors
    .filter((d) => d.isActive)
    .map((doc) => {
      const docAppts = todayAppts.filter((a) => a.doctorId === doc.id)
      const docNoShows = docAppts.filter((a) => a.status === "no-show")
      return {
        id: doc.id,
        name: doc.name,
        total: docAppts.length,
        noShows: docNoShows.length,
        rate: docAppts.length > 0
          ? Math.round((docNoShows.length / docAppts.length) * 100)
          : 0,
      }
    })

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          Reception Reports
        </h1>
        <p className="text-sm text-muted-foreground">
          Daily footfall, collections, and no-show rates
        </p>
      </div>

      <Tabs defaultValue="daily">
        <TabsList>
          <TabsTrigger value="daily">Daily Footfall</TabsTrigger>
          <TabsTrigger value="collections">Collections</TabsTrigger>
          <TabsTrigger value="no-show">No-Show Rate</TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="pt-4 space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card size="sm">
              <CardHeader>
                <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
                  <CalendarCheck className="size-3" />
                  Total Appointments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-heading"><AnimatedNumber value={todayAppts.length} /></div>
              </CardContent>
            </Card>
            <Card size="sm">
              <CardHeader>
                <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
                  <Users className="size-3" />
                  Walk-In
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-heading"><AnimatedNumber value={walkIns.length} /></div>
              </CardContent>
            </Card>
            <Card size="sm">
              <CardHeader>
                <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
                  <Users className="size-3" />
                  Pre-Booked
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-heading"><AnimatedNumber value={booked.length} /></div>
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
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Activity Log</CardTitle>
              <CardDescription>
                All front-desk actions recorded today
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {todayLogs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No activity today.</p>
                ) : (
                  todayLogs.map((log) => (
                    <div
                      key={log.id}
                      className="flex items-start gap-3 py-2 border-b border-border last:border-0"
                    >
                      <div className="flex size-7 items-center justify-center bg-muted text-muted-foreground shrink-0 mt-0.5">
                        {log.action === "patient_checked_in" ? (
                          <CheckCircle className="size-3.5" />
                        ) : log.action === "payment_collected" ? (
                          <CurrencyCircleDollar className="size-3.5" />
                        ) : log.action === "patient_registered" ? (
                          <Users className="size-3.5" />
                        ) : (
                          <CalendarCheck className="size-3.5" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm">{log.description}</p>
                          <span className="text-[10px] text-muted-foreground shrink-0">
                            {new Date(log.timestamp).toLocaleTimeString("en-BD", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <p className="text-[10px] text-muted-foreground">
                          by {log.receptionistName}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="collections" className="pt-4 space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Card size="sm">
              <CardHeader>
                <CardTitle className="text-xs text-muted-foreground">
                  Collected Today
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-heading text-primary">
                  <AnimatedNumber value={fmtCurrency(totalCollected)} />
                </div>
                <p className="text-xs text-muted-foreground">
                  <AnimatedNumber value={todayInvs.filter((i) => i.status === "paid" || i.status === "partial").length} /> payments
                </p>
              </CardContent>
            </Card>
            <Card size="sm">
              <CardHeader>
                <CardTitle className="text-xs text-muted-foreground">
                  Pending Dues
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-heading text-destructive">
                  <AnimatedNumber value={fmtCurrency(
                    invoices
                      .filter((i) => i.status === "due" || i.status === "partial")
                      .reduce((s, i) => s + i.due, 0)
                  )} />
                </div>
              </CardContent>
            </Card>
            <Card size="sm">
              <CardHeader>
                <CardTitle className="text-xs text-muted-foreground">
                  Avg. per Invoice
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-heading">
                  <AnimatedNumber value={todayInvs.length > 0
                    ? fmtCurrency(Math.round(totalCollected / todayInvs.length))
                    : "Tk. 0"} />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Today&apos;s Payment Methods</CardTitle>
            </CardHeader>
            <CardContent>
              {todayInvs.filter(
                (i) => i.status === "paid" || i.status === "partial"
              ).length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No payments recorded today.
                </p>
              ) : (
                <div className="space-y-2">
                  {["bKash", "Nagad", "Cash", "Rocket", "Card"].map(
                    (method) => {
                      const methodInvs = todayInvs.filter(
                        (i) => i.paymentMethod === method
                      )
                      if (methodInvs.length === 0) return null
                      const methodTotal = methodInvs.reduce(
                        (s, i) => s + i.paid,
                        0
                      )
                      return (
                        <div
                          key={method}
                          className="flex items-center justify-between py-2 border-b border-border last:border-0"
                        >
                          <span className="text-sm font-medium">{method}</span>
                          <div className="text-right">
                            <span className="text-sm font-bold">
                              {fmtCurrency(methodTotal)}
                            </span>
                            <span className="text-xs text-muted-foreground ml-2">
                              ({methodInvs.length} txns)
                            </span>
                          </div>
                        </div>
                      )
                    }
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="no-show" className="pt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card size="sm">
              <CardHeader>
                <CardTitle className="text-xs text-muted-foreground flex items-center gap-2">
                  <Prohibit className="size-3" />
                  Total No-Shows Today
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-heading text-destructive">
                  <AnimatedNumber value={noShows.length} />
                </div>
                <p className="text-xs text-muted-foreground">
                  out of <AnimatedNumber value={todayAppts.length} /> appointments (
                  <AnimatedNumber value={todayAppts.length > 0
                    ? Math.round((noShows.length / todayAppts.length) * 100)
                    : 0} />
                  %)
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">No-Show Rate per Doctor</CardTitle>
              <CardDescription>
                Today&apos;s missed appointments by doctor
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {docNoShowRate.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 items-center justify-center bg-muted text-xs font-bold font-heading">
                        {doc.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {doc.total} appointments today
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-sm font-bold font-heading ${
                          doc.rate > 20
                            ? "text-destructive"
                            : doc.rate > 10
                              ? "text-amber-500"
                              : "text-muted-foreground"
                        }`}
                      >
                        {doc.rate}%
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {doc.noShows} no-show(s)
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
