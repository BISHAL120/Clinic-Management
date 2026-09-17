"use client"

import { useState } from "react"
import { DownloadSimple } from "@phosphor-icons/react"
import { AnimatedNumber } from "@/components/animated-number"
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
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  appointments,
  doctors,
  invoices,
  patients,
  fmtCurrency,
} from "@/lib/mock-data"

// Doctor performance
const doctorPerformance = doctors.map((doc) => {
  const docAppts = appointments.filter((a) => a.doctorId === doc.id)
  const docInvs = invoices.filter((i) => i.doctorId === doc.id)
  const completedAppts = docAppts.filter((a) => a.status === "completed")
  const revenue = docInvs.reduce((sum, i) => sum + i.paid, 0)
  const commission = Math.round(revenue * doc.commissionPercent / 100)
  return {
    name: doc.name,
    id: doc.id,
    patientsSeen: completedAppts.length,
    totalAppointments: docAppts.length,
    revenue,
    commission,
    clinicEarning: revenue - commission,
  }
})

export default function ReportsPage() {
  const [period, setPeriod] = useState("all")

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Reports & Analytics
          </h1>
          <p className="text-sm text-muted-foreground">
            Revenue trends, doctor performance, and patient insights.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={period} onValueChange={(v) => v && setPeriod(v)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <DownloadSimple className="size-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading text-primary">
              <AnimatedNumber value={fmtCurrency(doctorPerformance.reduce((s, d) => s + d.revenue, 0))} />
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">Across all doctors</p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Clinic Earnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading">
              <AnimatedNumber value={fmtCurrency(doctorPerformance.reduce((s, d) => s + d.clinicEarning, 0))} />
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">After commission</p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Patients Seen</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading">
              <AnimatedNumber value={doctorPerformance.reduce((s, d) => s + d.patientsSeen, 0)} />
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">Completed appointments</p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Outstanding</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading text-destructive">
              <AnimatedNumber value={fmtCurrency(invoices.reduce((s, i) => s + i.due, 0))} />
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">Due payments</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="revenue">
        <TabsList>
          <TabsTrigger value="revenue">Revenue by Doctor</TabsTrigger>
          <TabsTrigger value="performance">Doctor Performance</TabsTrigger>
          <TabsTrigger value="trends">Visit Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="pt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Breakdown by Doctor</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Doctor</TableHead>
                    <TableHead>Patients Seen</TableHead>
                    <TableHead>Gross Revenue</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Clinic Share</TableHead>
                    <TableHead>Share %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {doctorPerformance.map((dp) => (
                    <TableRow key={dp.id}>
                      <TableCell className="font-medium">{dp.name}</TableCell>
                      <TableCell>{dp.patientsSeen}</TableCell>
                      <TableCell>{fmtCurrency(dp.revenue)}</TableCell>
                      <TableCell>{fmtCurrency(dp.commission)}</TableCell>
                      <TableCell className="text-primary font-medium">
                        {fmtCurrency(dp.clinicEarning)}
                      </TableCell>
                      <TableCell>
                        {dp.revenue > 0
                          ? `${Math.round((dp.clinicEarning / dp.revenue) * 100)}%`
                          : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {doctorPerformance
              .sort((a, b) => b.patientsSeen - a.patientsSeen)
              .map((dp) => (
                <Card key={dp.id} size="sm">
                  <CardHeader>
                    <CardTitle className="text-sm">{dp.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Appointments</span>
                      <span className="font-medium">{dp.totalAppointments}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Completed</span>
                      <span className="font-medium">{dp.patientsSeen}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Revenue</span>
                      <span className="font-medium">{fmtCurrency(dp.revenue)}</span>
                    </div>
                    <div className="w-full bg-muted h-1.5 mt-2">
                      <div
                        className="bg-primary h-1.5"
                        style={{
                          width: `${dp.totalAppointments > 0
                            ? (dp.patientsSeen / dp.totalAppointments) * 100
                            : 0}%`,
                        }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground text-center">
                      Completion rate: {dp.totalAppointments > 0
                        ? Math.round((dp.patientsSeen / dp.totalAppointments) * 100)
                        : 0}%
                    </p>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="trends" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Patient Visit Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <span className="text-xs text-muted-foreground block">Total Patients</span>
                  <span className="text-3xl font-bold font-heading"><AnimatedNumber value={patients.length} /></span>
                </div>
                <div className="space-y-2">
                  <span className="text-xs text-muted-foreground block">Total Appointments</span>
                  <span className="text-3xl font-bold font-heading"><AnimatedNumber value={appointments.length} /></span>
                </div>
                <div className="space-y-2">
                  <span className="text-xs text-muted-foreground block">Avg. Per Patient</span>
                  <span className="text-3xl font-bold font-heading">
                    <AnimatedNumber value={(appointments.length / patients.length).toFixed(1)} />
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
