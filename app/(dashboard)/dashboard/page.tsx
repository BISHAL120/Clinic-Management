"use client"

import {
  CalendarCheck,
  CurrencyCircleDollar,
  FirstAid,
  Package,
  Users,
  UsersThree,
} from "@phosphor-icons/react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { AnimatedNumber } from "@/components/animated-number"
import { StaggerGrid, Section } from "@/components/fade-in"
import { appointments, doctors, patients, invoices, inventory } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const stats = [
  {
    label: "Total Doctors",
    value: doctors.filter((d) => d.isActive).length,
    icon: Users,
    change: "+2 this month",
  },
  {
    label: "Total Patients",
    value: patients.length,
    icon: UsersThree,
    change: "+6 this month",
  },
  {
    label: "Today's Appointments",
    value: appointments.filter((a) => a.date === "2025-07-15").length,
    icon: CalendarCheck,
    change: "4 scheduled",
  },
  {
    label: "Pending Bills",
    value: invoices.filter((i) => i.status !== "paid").length,
    icon: CurrencyCircleDollar,
    change: "Tk. 4,000 due",
  },
  {
    label: "Services",
    value: 15,
    icon: Package,
    change: "2 categories",
  },
  {
    label: "Low Stock Items",
    value: inventory.filter((i) => i.quantity <= i.minStock).length,
    icon: FirstAid,
    change: "Reorder soon",
  },
]

const todayAppts = appointments.filter((a) => a.date === "2025-07-15")

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <Section index={0}>
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Welcome back! Here&apos;s your clinic at a glance.
          </p>
        </div>
      </Section>

      <Section index={1}>
        <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} size="sm">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <stat.icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-heading">
                  <AnimatedNumber value={stat.value} />
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </StaggerGrid>
      </Section>

      <Section index={2}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Today&apos;s Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              {todayAppts.length === 0 ? (
                <p className="text-sm text-muted-foreground">No appointments today.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Token</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Doctor</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {todayAppts.map((apt) => (
                      <TableRow key={apt.id}>
                        <TableCell className="font-mono text-xs">
                          #{apt.tokenNumber}
                        </TableCell>
                        <TableCell className="font-medium">{apt.patientName}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {apt.doctorName}
                        </TableCell>
                        <TableCell>{apt.time}</TableCell>
                        <TableCell>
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
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Today&apos;s Collection</span>
                  <span className="text-lg font-bold font-heading">
                    Tk. <AnimatedNumber value={invoices
                      .filter((i) => i.date === "2025-07-14")
                      .reduce((sum, i) => sum + i.paid, 0)
                      .toLocaleString()} />
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Outstanding</span>
                  <span className="text-lg font-bold font-heading text-destructive">
                    Tk. <AnimatedNumber value={invoices
                      .reduce((sum, i) => sum + i.due, 0)
                      .toLocaleString()} />
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Collected (All Time)</span>
                  <span className="text-lg font-bold font-heading text-primary">
                    Tk. <AnimatedNumber value={invoices
                      .reduce((sum, i) => sum + i.paid, 0)
                      .toLocaleString()} />
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>
    </div>
  )
}
