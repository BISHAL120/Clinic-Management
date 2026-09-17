"use client"

import { use } from "react"
import { DownloadSimple } from "@phosphor-icons/react"
import { AnimatedNumber } from "@/components/animated-number"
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  appointments,
  doctors,
  patients,
  services,
  invoices,
} from "@/lib/mock-data"

export default function DoctorReportsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const doctor = doctors.find((d) => d.id === slug)

  const docAppts = appointments.filter((a) => a.doctorId === slug)
  const completedAppts = docAppts.filter((a) => a.status === "completed")
  const docPatients = [...new Set(docAppts.map((a) => a.patientId))]

  // New vs returning (simplified: first visit = new)
  const patientFirstVisit: Record<string, string> = {}
  docAppts.forEach((a) => {
    if (!patientFirstVisit[a.patientId]) {
      patientFirstVisit[a.patientId] = a.date
    }
  })
  const newPatients = docAppts.filter(
    (a) => patientFirstVisit[a.patientId] === a.date && a.status === "completed"
  ).length
  const returningPatients = completedAppts.length - newPatients

  // Most common services
  const serviceCount: Record<string, number> = {}
  docAppts.forEach((a) => {
    serviceCount[a.service] = (serviceCount[a.service] || 0) + 1
  })
  const topServices = Object.entries(serviceCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  // Follow-up compliance — patients who came back
  const patientsWithFollowUp = new Set(
    docAppts
      .filter((a) => {
        const patientAppts = docAppts
          .filter((pa) => pa.patientId === a.patientId)
          .sort((x, y) => x.date.localeCompare(y.date))
        return patientAppts.length > 1
      })
      .map((a) => a.patientId)
  ).size

  const monthInvs = invoices.filter(
    (i) => i.doctorId === slug && i.date >= "2025-07-01"
  )
  const monthRevenue = monthInvs.reduce((s, i) => s + i.paid, 0)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            My Reports
          </h1>
          <p className="text-sm text-muted-foreground">
            Track your performance, patients, and trends.
          </p>
        </div>
        <Button variant="outline">
          <DownloadSimple className="size-4" />
          Export
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Total Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading"><AnimatedNumber value={docPatients.length} /></div>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Completed Visits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading"><AnimatedNumber value={completedAppts.length} /></div>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">This Month Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading text-primary">
              Tk. <AnimatedNumber value={monthRevenue.toLocaleString()} />
            </div>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Follow-up Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading">
              {docPatients.length > 0
                ? Math.round((patientsWithFollowUp / docPatients.length) * 100)
                : 0}
              %
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="patients">
        <TabsList>
          <TabsTrigger value="patients">Patient Breakdown</TabsTrigger>
          <TabsTrigger value="services">Top Services</TabsTrigger>
          <TabsTrigger value="compliance">Follow-up Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="patients" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>New vs Returning Patients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold font-heading text-primary">{newPatients}</div>
                  <p className="text-sm text-muted-foreground mt-1">New Patients</p>
                  <div className="w-full bg-muted h-2 mt-2">
                    <div
                      className="bg-primary h-2"
                      style={{
                        width: `${completedAppts.length > 0 ? (newPatients / completedAppts.length) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold font-heading">{returningPatients}</div>
                  <p className="text-sm text-muted-foreground mt-1">Returning Patients</p>
                  <div className="w-full bg-muted h-2 mt-2">
                    <div
                      className="bg-foreground/40 h-2"
                      style={{
                        width: `${completedAppts.length > 0 ? (returningPatients / completedAppts.length) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="services" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Most Common Services</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Patients</TableHead>
                    <TableHead>Share</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topServices.map(([service, count]) => (
                    <TableRow key={service}>
                      <TableCell className="font-medium">{service}</TableCell>
                      <TableCell>{count}</TableCell>
                      <TableCell>
                        {Math.round((count / docAppts.length) * 100)}%
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Follow-up Compliance</CardTitle>
              <CardDescription>
                {patientsWithFollowUp} of {docPatients.length} patients returned for follow-up
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="w-full bg-muted h-4">
                <div
                  className="bg-primary h-4"
                  style={{
                    width: `${docPatients.length > 0 ? (patientsWithFollowUp / docPatients.length) * 100 : 0}%`,
                  }}
                />
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-muted-foreground">
                  {patientsWithFollowUp} returned
                </span>
                <span className="text-muted-foreground">
                  {docPatients.length - patientsWithFollowUp} did not return
                </span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
