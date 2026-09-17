"use client"

import { use, useState } from "react"
import {
  MagnifyingGlass,
  Warning,
  Flag,
  Funnel,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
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
  patients,
  prescriptions,
  invoices,
  doctors,
} from "@/lib/mock-data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const criticalPatientIds = ["PAT-001", "PAT-003"]

export default function DoctorPatientsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const [search, setSearch] = useState("")
  const [showCritical, setShowCritical] = useState(false)

  const doctor = doctors.find((d) => d.id === slug)
  const myPatientIds = [
    ...new Set(
      appointments
        .filter((a) => a.doctorId === slug)
        .map((a) => a.patientId)
    ),
  ]
  const myPatients = patients.filter((p) => myPatientIds.includes(p.id))
  const criticalPatients = myPatients.filter((p) =>
    criticalPatientIds.includes(p.id)
  )

  const displayList = showCritical ? criticalPatients : myPatients
  const filtered = displayList.filter((p) => {
    const q = search.toLowerCase()
    return (
      p.name.toLowerCase().includes(q) ||
      p.phone.includes(q) ||
      p.patientId.toLowerCase().includes(q)
    )
  })

  const initials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)

  const patientAppointments = (pid: string) =>
    appointments.filter((a) => a.patientId === pid && a.doctorId === slug)
  const patientPrescriptions = (pid: string) =>
    prescriptions.filter((p) => p.patientId === pid && p.doctorId === slug)
  const patientInvoices = (pid: string) =>
    invoices.filter((i) => i.patientId === pid && i.doctorId === slug)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          My Patients
        </h1>
        <p className="text-sm text-muted-foreground">
          {myPatients.length} total patients &middot; {criticalPatients.length} flagged
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <MagnifyingGlass className="absolute left-0 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search your patients..."
            className="pl-6"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button
          variant={showCritical ? "default" : "outline"}
          size="sm"
          onClick={() => setShowCritical(!showCritical)}
        >
          <Flag className="size-3.5" />
          Flagged Only
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>MRN</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Blood</TableHead>
                <TableHead>Visits</TableHead>
                <TableHead>Flag</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                    No patients found.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((p) => {
                  const isFlagged = criticalPatientIds.includes(p.id)
                  const visits = patientAppointments(p.id)
                  return (
                    <TableRow key={p.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar size="sm">
                            <AvatarFallback>{initials(p.name)}</AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{p.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{p.patientId}</TableCell>
                      <TableCell className="text-muted-foreground">{p.phone}</TableCell>
                      <TableCell>{p.bloodGroup}</TableCell>
                      <TableCell>{visits.length}</TableCell>
                      <TableCell>
                        {isFlagged ? (
                          <Badge variant="destructive" className="flex items-center gap-1">
                            <Warning className="size-2.5" weight="fill" />
                            Critical
                          </Badge>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger render={<Button variant="ghost" size="xs">View</Button>} />
                          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>{p.name}</DialogTitle>
                              <DialogDescription>
                                {p.patientId} &middot; {p.phone} &middot; {p.bloodGroup} &middot; {p.gender}
                              </DialogDescription>
                            </DialogHeader>
                            <Tabs defaultValue="visits">
                              <TabsList>
                                <TabsTrigger value="visits">Visit History</TabsTrigger>
                                <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
                                <TabsTrigger value="billing">Billing</TabsTrigger>
                                <TabsTrigger value="notes">Notes</TabsTrigger>
                              </TabsList>

                              <TabsContent value="visits" className="pt-4 space-y-2">
                                {visits.length === 0 ? (
                                  <p className="text-sm text-muted-foreground">No visits yet.</p>
                                ) : (
                                  visits.map((v) => (
                                    <Card key={v.id} size="sm">
                                      <CardHeader>
                                        <div className="flex justify-between">
                                          <CardTitle className="text-xs">{v.date} at {v.time}</CardTitle>
                                          <Badge variant={v.status === "completed" ? "secondary" : "default"}>
                                            {v.status}
                                          </Badge>
                                        </div>
                                        <CardDescription>{v.service}</CardDescription>
                                      </CardHeader>
                                    </Card>
                                  ))
                                )}
                              </TabsContent>

                              <TabsContent value="prescriptions" className="pt-4 space-y-2">
                                {patientPrescriptions(p.id).length === 0 ? (
                                  <p className="text-sm text-muted-foreground">No prescriptions.</p>
                                ) : (
                                  patientPrescriptions(p.id).map((prs) => (
                                    <Card key={prs.id} size="sm">
                                      <CardHeader>
                                        <CardTitle className="text-xs">{prs.date}</CardTitle>
                                        <CardDescription>{prs.diagnosis}</CardDescription>
                                      </CardHeader>
                                      <CardContent>
                                        <ul className="text-xs space-y-0.5 text-muted-foreground">
                                          {prs.medicines.map((m, i) => (
                                            <li key={i}>
                                              {m.name} — {m.dosage}, {m.timing}
                                            </li>
                                          ))}
                                        </ul>
                                      </CardContent>
                                    </Card>
                                  ))
                                )}
                              </TabsContent>

                              <TabsContent value="billing" className="pt-4 space-y-2">
                                {patientInvoices(p.id).length === 0 ? (
                                  <p className="text-sm text-muted-foreground">No billing records.</p>
                                ) : (
                                  patientInvoices(p.id).map((inv) => (
                                    <Card key={inv.id} size="sm">
                                      <CardHeader>
                                        <div className="flex justify-between">
                                          <CardTitle className="text-xs">{inv.id}</CardTitle>
                                          <Badge variant={inv.status === "paid" ? "secondary" : "default"}>
                                            {inv.status}
                                          </Badge>
                                        </div>
                                        <CardDescription>{inv.date}</CardDescription>
                                      </CardHeader>
                                    </Card>
                                  ))
                                )}
                              </TabsContent>

                              <TabsContent value="notes" className="pt-4">
                                <div className="space-y-3">
                                  <div>
                                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                                      Internal Notes (Staff Only)
                                    </label>
                                    <textarea
                                      className="w-full mt-1 border border-border bg-transparent p-3 text-sm"
                                      rows={4}
                                      placeholder="Add clinical notes about this patient..."
                                      defaultValue={
                                        isFlagged
                                          ? "CRITICAL: Monitor diabetes and hypertension closely. Follow-up every 2 weeks."
                                          : ""
                                      }
                                    />
                                  </div>
                                  <div className="flex gap-2">
                                    {isFlagged ? (
                                      <Button variant="destructive" size="sm">
                                        <Warning className="size-3" />
                                        Remove Critical Flag
                                      </Button>
                                    ) : (
                                      <Button variant="outline" size="sm">
                                        <Flag className="size-3" />
                                        Flag as Critical
                                      </Button>
                                    )}
                                  </div>
                                </div>
                              </TabsContent>
                            </Tabs>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
