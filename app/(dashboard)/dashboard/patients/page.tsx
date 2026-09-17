"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Plus,
  MagnifyingGlass,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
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
  patients,
  appointments,
  invoices,
  prescriptions,
  treatmentPlans,
  type Patient,
  fmtCurrency,
  statusVariant,
} from "@/lib/mock-data"

export default function PatientsPage() {
  const [search, setSearch] = useState("")
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)

  const filtered = patients.filter((p) => {
    const q = search.toLowerCase()
    return (
      p.name.toLowerCase().includes(q) ||
      p.phone.includes(q) ||
      p.patientId.toLowerCase().includes(q) ||
      p.nid.includes(q)
    )
  })

  const patientApts = (pid: string) => appointments.filter((a) => a.patientId === pid)
  const patientInvs = (pid: string) => invoices.filter((i) => i.patientId === pid)
  const patientScripts = (pid: string) => prescriptions.filter((p) => p.patientId === pid)
  const patientPlans = (pid: string) => treatmentPlans.filter((t) => t.patientId === pid)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Patients
          </h1>
          <p className="text-sm text-muted-foreground">
            Register and manage patient records.
          </p>
        </div>
        <Button render={<Link href="/patients/new" />}>
          <Plus className="size-4" />
          Register Patient
        </Button>
      </div>

      <div className="relative max-w-sm">
        <MagnifyingGlass className="absolute left-0 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          placeholder="Search by name, phone, ID, or NID..."
          className="pl-6"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Patients ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>MRN</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Blood Group</TableHead>
                <TableHead>Family Code</TableHead>
                <TableHead>Allergies</TableHead>
                <TableHead>Registered</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((pat) => (
                <TableRow key={pat.id}>
                  <TableCell className="font-mono text-xs">{pat.patientId}</TableCell>
                  <TableCell className="font-medium">{pat.name}</TableCell>
                  <TableCell className="text-muted-foreground">{pat.phone}</TableCell>
                  <TableCell>{pat.bloodGroup}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{pat.familyCode}</Badge>
                  </TableCell>
                  <TableCell>
                    {pat.allergies.length > 0 ? (
                      <div className="flex gap-1">
                        {pat.allergies.map((a) => (
                          <Badge key={a} variant="destructive">{a}</Badge>
                        ))}
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-xs">None</span>
                    )}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {pat.registeredDate}
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger
                        render={<Button variant="ghost" size="xs" onClick={() => setSelectedPatient(pat)}>View</Button>}
                      />
                      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                        {selectedPatient && (
                          <>
                            <DialogHeader>
                              <DialogTitle>{selectedPatient.name}</DialogTitle>
                              <DialogDescription>
                                {selectedPatient.patientId} &middot; {selectedPatient.phone} &middot; {selectedPatient.gender} &middot; {selectedPatient.bloodGroup}
                              </DialogDescription>
                            </DialogHeader>
                            <Tabs defaultValue="profile">
                              <TabsList>
                                <TabsTrigger value="profile">Profile</TabsTrigger>
                                <TabsTrigger value="appointments">Appointments</TabsTrigger>
                                <TabsTrigger value="billing">Billing</TabsTrigger>
                                <TabsTrigger value="records">Records</TabsTrigger>
                                <TabsTrigger value="treatment">Treatment Plan</TabsTrigger>
                              </TabsList>

                              <TabsContent value="profile" className="space-y-3 pt-4">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <span className="text-muted-foreground block text-xs">Date of Birth</span>
                                    <span>{selectedPatient.dateOfBirth}</span>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground block text-xs">NID</span>
                                    <span className="font-mono">{selectedPatient.nid}</span>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground block text-xs">Address</span>
                                    <span>{selectedPatient.address}</span>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground block text-xs">Guardian</span>
                                    <span>{selectedPatient.guardianName || "—"}</span>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground block text-xs">Family Code</span>
                                    <Badge variant="secondary">{selectedPatient.familyCode}</Badge>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground block text-xs">Email</span>
                                    <span>{selectedPatient.email}</span>
                                  </div>
                                </div>
                                <div>
                                  <span className="text-muted-foreground block text-xs mb-1">Allergies</span>
                                  <div className="flex gap-1">
                                    {selectedPatient.allergies.length > 0
                                      ? selectedPatient.allergies.map((a) => <Badge key={a} variant="destructive">{a}</Badge>)
                                      : <span className="text-sm">None reported</span>}
                                  </div>
                                </div>
                                <div>
                                  <span className="text-muted-foreground block text-xs mb-1">Chronic Conditions</span>
                                  <div className="flex gap-1 flex-wrap">
                                    {selectedPatient.chronicConditions.length > 0
                                      ? selectedPatient.chronicConditions.map((c) => <Badge key={c} variant="secondary">{c}</Badge>)
                                      : <span className="text-sm">None reported</span>}
                                  </div>
                                </div>
                              </TabsContent>

                              <TabsContent value="appointments" className="pt-4">
                                {patientApts(selectedPatient.id).length === 0 ? (
                                  <p className="text-sm text-muted-foreground">No appointments found.</p>
                                ) : (
                                  <Table>
                                    <TableHeader>
                                      <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Doctor</TableHead>
                                        <TableHead>Service</TableHead>
                                        <TableHead>Time</TableHead>
                                        <TableHead>Status</TableHead>
                                      </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                      {patientApts(selectedPatient.id).map((apt) => (
                                        <TableRow key={apt.id}>
                                          <TableCell>{apt.date}</TableCell>
                                          <TableCell>{apt.doctorName}</TableCell>
                                          <TableCell>{apt.service}</TableCell>
                                          <TableCell>{apt.time}</TableCell>
                                          <TableCell>
                                            <Badge variant={statusVariant(apt.status)}>{apt.status}</Badge>
                                          </TableCell>
                                        </TableRow>
                                      ))}
                                    </TableBody>
                                  </Table>
                                )}
                              </TabsContent>

                              <TabsContent value="billing" className="pt-4">
                                {patientInvs(selectedPatient.id).length === 0 ? (
                                  <p className="text-sm text-muted-foreground">No invoices found.</p>
                                ) : (
                                  <Table>
                                    <TableHeader>
                                      <TableRow>
                                        <TableHead>Invoice</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Total</TableHead>
                                        <TableHead>Paid</TableHead>
                                        <TableHead>Due</TableHead>
                                        <TableHead>Status</TableHead>
                                      </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                      {patientInvs(selectedPatient.id).map((inv) => (
                                        <TableRow key={inv.id}>
                                          <TableCell className="font-mono text-xs">{inv.id}</TableCell>
                                          <TableCell>{inv.date}</TableCell>
                                          <TableCell>{fmtCurrency(inv.total)}</TableCell>
                                          <TableCell>{fmtCurrency(inv.paid)}</TableCell>
                                          <TableCell className={inv.due > 0 ? "text-destructive font-medium" : ""}>
                                            {fmtCurrency(inv.due)}
                                          </TableCell>
                                          <TableCell>
                                            <Badge variant={statusVariant(inv.status)}>{inv.status}</Badge>
                                          </TableCell>
                                        </TableRow>
                                      ))}
                                    </TableBody>
                                  </Table>
                                )}
                              </TabsContent>

                              <TabsContent value="records" className="pt-4">
                                {patientScripts(selectedPatient.id).length === 0 ? (
                                  <p className="text-sm text-muted-foreground">No prescriptions found.</p>
                                ) : (
                                  <div className="space-y-3">
                                    {patientScripts(selectedPatient.id).map((prs) => (
                                      <Card key={prs.id} size="sm">
                                        <CardHeader>
                                          <CardTitle className="text-sm">{prs.date} — {prs.diagnosis}</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-2">
                                          <div>
                                            <span className="text-xs text-muted-foreground">Medicines</span>
                                            <ul className="text-sm list-disc list-inside">
                                              {prs.medicines.map((m, i) => (
                                                <li key={i}>{m.name} — {m.dosage}, {m.timing}, {m.duration}</li>
                                              ))}
                                            </ul>
                                          </div>
                                          <div>
                                            <span className="text-xs text-muted-foreground">Follow-up</span>
                                            <p className="text-sm">{prs.followUpDate}</p>
                                          </div>
                                        </CardContent>
                                      </Card>
                                    ))}
                                  </div>
                                )}
                              </TabsContent>

                              <TabsContent value="treatment" className="pt-4">
                                {patientPlans(selectedPatient.id).length === 0 ? (
                                  <p className="text-sm text-muted-foreground">No active treatment plans.</p>
                                ) : (
                                  <div className="space-y-3">
                                    {patientPlans(selectedPatient.id).map((tp) => (
                                      <Card key={tp.id} size="sm">
                                        <CardHeader>
                                          <div className="flex items-center justify-between">
                                            <CardTitle className="text-sm">{tp.title}</CardTitle>
                                            <Badge variant={tp.status === "active" ? "default" : "secondary"}>
                                              {tp.status}
                                            </Badge>
                                          </div>
                                        </CardHeader>
                                        <CardContent className="space-y-2">
                                          <p className="text-sm text-muted-foreground">{tp.description}</p>
                                          <div className="flex items-center gap-4 text-sm">
                                            <span>Progress: {tp.completedSittings}/{tp.totalSittings} sittings</span>
                                            <span className="text-muted-foreground">Tooth #{tp.toothNumbers.join(", #")}</span>
                                          </div>
                                          <div className="w-full bg-muted h-2">
                                            <div
                                              className="bg-primary h-2 transition-all"
                                              style={{
                                                width: `${(tp.completedSittings / tp.totalSittings) * 100}%`,
                                              }}
                                            />
                                          </div>
                                        </CardContent>
                                      </Card>
                                    ))}
                                  </div>
                                )}
                              </TabsContent>
                            </Tabs>
                          </>
                        )}
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
