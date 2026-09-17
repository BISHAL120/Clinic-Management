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
  doctors,
  invoices,
  fmtCurrency,
} from "@/lib/mock-data"

// Mock doctor-specific payout data
const mockPayouts = [
  { id: "PAY-001", period: "June 2025", gross: 28500, commission: 60, doctorShare: 17100, clinicShare: 11400, status: "paid", paidDate: "2025-07-05" },
  { id: "PAY-002", period: "May 2025", gross: 22000, commission: 60, doctorShare: 13200, clinicShare: 8800, status: "paid", paidDate: "2025-06-05" },
  { id: "PAY-003", period: "April 2025", gross: 19800, commission: 60, doctorShare: 11880, clinicShare: 7920, status: "paid", paidDate: "2025-05-05" },
]

export default function DoctorEarningsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const doctor = doctors.find((d) => d.id === slug)

  const docInvs = invoices.filter((i) => i.doctorId === slug)
  const totalGross = docInvs.reduce((s, i) => s + i.total, 0)
  const totalCollected = docInvs.reduce((s, i) => s + i.paid, 0)

  const commissionRate = doctor?.commissionPercent ?? 60
  const doctorEarnings = Math.round(totalCollected * (commissionRate / 100))
  const clinicEarnings = totalCollected - doctorEarnings

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            My Earnings
          </h1>
          <p className="text-sm text-muted-foreground">
            Commission: {commissionRate}% &middot; Per-visit fee: {doctor ? fmtCurrency(doctor.consultationFee) : "—"}
          </p>
        </div>
        <Button variant="outline">
          <DownloadSimple className="size-4" />
          Download Statement
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Gross Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading"><AnimatedNumber value={fmtCurrency(totalGross)} /></div>
            <p className="text-xs text-muted-foreground">Total billings</p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Collected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading"><AnimatedNumber value={fmtCurrency(totalCollected)} /></div>
            <p className="text-xs text-muted-foreground">Actually received</p>
          </CardContent>
        </Card>
        <Card size="sm" className="border-primary/30">
          <CardHeader>
            <CardTitle className="text-xs text-primary font-semibold">Your Share ({commissionRate}%)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading text-primary"><AnimatedNumber value={fmtCurrency(doctorEarnings)} /></div>
            <p className="text-xs text-muted-foreground">After commission split</p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Clinic Share</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading"><AnimatedNumber value={fmtCurrency(clinicEarnings)} /></div>
            <p className="text-xs text-muted-foreground">{100 - commissionRate}% of collected</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="breakdown">
        <TabsList>
          <TabsTrigger value="breakdown">Revenue Breakdown</TabsTrigger>
          <TabsTrigger value="payouts">Payout History</TabsTrigger>
        </TabsList>

        <TabsContent value="breakdown" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Per-Patient Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Fee</TableHead>
                    <TableHead>Your Earnings</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {docInvs
                    .filter((i) => i.status !== "due")
                    .map((inv) => (
                      <TableRow key={inv.id}>
                        <TableCell className="text-xs">{inv.date}</TableCell>
                        <TableCell className="font-medium">{inv.patientName}</TableCell>
                        <TableCell className="text-muted-foreground text-xs">
                          {inv.items.map((i) => i.name).join(", ")}
                        </TableCell>
                        <TableCell>{fmtCurrency(inv.total)}</TableCell>
                        <TableCell className="text-primary font-medium">
                          {fmtCurrency(Math.round(inv.paid * (commissionRate / 100)))}
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payouts" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Payouts</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Period</TableHead>
                    <TableHead>Gross</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Doctor Share</TableHead>
                    <TableHead>Clinic Share</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Paid Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPayouts.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.period}</TableCell>
                      <TableCell>{fmtCurrency(p.gross)}</TableCell>
                      <TableCell>{p.commission}%</TableCell>
                      <TableCell className="text-primary font-medium">
                        {fmtCurrency(p.doctorShare)}
                      </TableCell>
                      <TableCell>{fmtCurrency(p.clinicShare)}</TableCell>
                      <TableCell>
                        <Badge variant={p.status === "paid" ? "default" : "destructive"}>
                          {p.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">{p.paidDate}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
