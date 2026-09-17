"use client"

import { use, useState } from "react"
import { DownloadSimple } from "@phosphor-icons/react"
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { appointments, prescriptions, patients } from "@/lib/mock-data"

export default function PatientVisitsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const patient = patients.find((p) => p.id === id)

  const completedAppts = appointments
    .filter((a) => a.patientId === id && a.status === "completed")
    .sort((a, b) => b.date.localeCompare(a.date))

  const patientPrescriptions = prescriptions.filter((p) => p.patientId === id)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          Visit History
        </h1>
        <p className="text-sm text-muted-foreground">
          {completedAppts.length} completed visits
        </p>
      </div>

      {completedAppts.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <p className="text-sm">No visit records yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {completedAppts.map((apt) => {
            const prs = patientPrescriptions.find(
              (p) => p.date === apt.date && p.doctorId === apt.doctorId
            )
            return (
              <Card key={apt.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm">{apt.doctorName}</CardTitle>
                      <CardDescription>
                        {apt.date} &middot; {apt.service}
                      </CardDescription>
                    </div>
                    <Dialog>
                      <DialogTrigger
                        render={
                          <Button variant="outline" size="xs">
                            View Details
                          </Button>
                        }
                      />
                      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Visit Details</DialogTitle>
                          <DialogDescription>
                            {apt.date} &middot; {apt.doctorName} &middot; {apt.service}
                          </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-4">
                          {/* Doctor's Diagnosis & Advice */}
                          <div className="grid grid-cols-2 gap-4">
                            <div className="p-3 bg-muted/50">
                              <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                                Diagnosis
                              </span>
                              <p className="text-sm mt-1">
                                {prs?.diagnosis || "Regular checkup — no significant findings."}
                              </p>
                            </div>
                            <div className="p-3 bg-primary/5">
                              <span className="text-xs font-semibold tracking-wider uppercase text-primary">
                                Doctor&apos;s Advice
                              </span>
                              <p className="text-sm mt-1">
                                {prs?.notes || "Maintain regular oral hygiene. Brush twice daily. Follow up if symptoms persist."}
                              </p>
                            </div>
                          </div>

                          {/* Prescribed Medicines */}
                          <div>
                            <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground block mb-2">
                              Prescribed Medicines
                            </span>
                            {prs && prs.medicines.length > 0 ? (
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>Medicine</TableHead>
                                    <TableHead>Dosage</TableHead>
                                    <TableHead>Timing</TableHead>
                                    <TableHead>Duration</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {prs.medicines.map((m, i) => (
                                    <TableRow key={i}>
                                      <TableCell className="font-medium">{m.name}</TableCell>
                                      <TableCell>{m.dosage}</TableCell>
                                      <TableCell>{m.timing}</TableCell>
                                      <TableCell>{m.duration}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            ) : (
                              <p className="text-sm text-muted-foreground">No medicines prescribed.</p>
                            )}
                          </div>

                          {/* Lab Tests */}
                          {prs && prs.labTests.length > 0 && (
                            <div>
                              <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground block mb-2">
                                Lab Tests Ordered
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {prs.labTests.map((lt) => (
                                  <Badge key={lt} variant="secondary">
                                    {lt}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Attached Reports */}
                          <div>
                            <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground block mb-2">
                              Attached Reports
                            </span>
                            <div className="border border-dashed border-border p-4 text-center">
                              <p className="text-sm text-muted-foreground">
                                OPG X-ray
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">Uploaded on {apt.date}</p>
                            </div>
                          </div>

                          {/* Follow-up */}
                          {prs?.followUpDate && (
                            <div className="flex items-center justify-between p-3 bg-muted/50">
                              <span className="text-sm text-muted-foreground">Follow-up Date</span>
                              <Badge variant="default">{prs.followUpDate}</Badge>
                            </div>
                          )}
                        </div>

                        <div className="flex justify-end pt-2">
                          <Button variant="outline" size="sm">
                            <DownloadSimple className="size-4" />
                            Download Summary (PDF)
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
