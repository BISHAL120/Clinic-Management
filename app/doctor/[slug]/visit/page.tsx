"use client"

import { use, useState } from "react"
import { FloppyDisk, DownloadSimple } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { appointments, doctors } from "@/lib/mock-data"

function ToothChart() {
  const quadrants = [
    { teeth: [18, 17, 16, 15, 14, 13, 12, 11], label: "Upper Right", color: "border-blue-400" },
    { teeth: [21, 22, 23, 24, 25, 26, 27, 28], label: "Upper Left", color: "border-emerald-400" },
    { teeth: [48, 47, 46, 45, 44, 43, 42, 41], label: "Lower Right", color: "border-amber-400" },
    { teeth: [31, 32, 33, 34, 35, 36, 37, 38], label: "Lower Left", color: "border-rose-400" },
  ]
  const [selected, setSelected] = useState<number[]>([])

  const toggleTooth = (n: number) => {
    setSelected((prev) =>
      prev.includes(n) ? prev.filter((t) => t !== n) : [...prev, n]
    )
  }

  return (
    <div className="space-y-4">
      {quadrants.map((q) => (
        <div key={q.label}>
          <span className="text-xs text-muted-foreground mb-1 block">{q.label}</span>
          <div className="flex gap-1.5">
            {q.teeth.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => toggleTooth(n)}
                className={`flex size-8 items-center justify-center border text-xs font-mono font-bold transition-colors
                  ${selected.includes(n) ? "bg-primary/20 text-primary border-primary" : "bg-card text-muted-foreground border-border hover:border-foreground/30"}
                `}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="flex gap-2 pt-2 border-t border-border">
        <span className="text-xs text-muted-foreground">
          {selected.length > 0
            ? `Selected: ${selected.join(", ")}`
            : "Click teeth to mark treated/affected"}
        </span>
      </div>
    </div>
  )
}

export default function DoctorVisitPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const [showSaved, setShowSaved] = useState(false)
  const doctor = doctors.find((d) => d.id === slug)
  const todayAppts = appointments.filter(
    (a) => a.doctorId === slug && a.date === "2025-07-15" && a.status === "scheduled"
  )

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          Visit Entry
        </h1>
        <p className="text-sm text-muted-foreground">
          New consultation form for today&apos;s patients.
        </p>
      </div>

      <Tabs defaultValue="new" className="space-y-4">
        <TabsList>
          <TabsTrigger value="new">New Visit</TabsTrigger>
          <TabsTrigger value="treatment">Treatment Plan</TabsTrigger>
        </TabsList>

        <TabsContent value="new" className="space-y-4">
          {/* Patient Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Select Patient</CardTitle>
            </CardHeader>
            <CardContent>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a patient..." />
                </SelectTrigger>
                <SelectContent>
                  {todayAppts.map((apt) => (
                    <SelectItem key={apt.id} value={apt.patientId}>
                      {apt.patientName} — {apt.service} ({apt.time})
                    </SelectItem>
                  ))}
                  <SelectItem value="walk-in">Walk-in Patient</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Consultation Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Diagnosis & Plan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Symptoms
                    </label>
                    <Textarea placeholder="Patient-reported symptoms..." rows={2} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Diagnosis
                    </label>
                    <Textarea placeholder="Clinical diagnosis..." rows={2} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Advice / Suggestions (Patient-facing)
                    </label>
                    <Textarea placeholder="Advice that patient can see..." rows={2} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Internal Notes (Staff Only)
                    </label>
                    <Textarea
                      placeholder="Private notes visible only to staff..."
                      rows={2}
                      className="border-destructive/30"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Prescription</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="grid grid-cols-3 gap-2">
                      <Input placeholder="Medicine name" />
                      <Input placeholder="Dosage" />
                      <Input placeholder="Duration" />
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="mt-2">
                    + Add Medicine
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Attachments & Reports</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="border border-dashed border-border p-6 text-center">
                    <p className="text-sm text-muted-foreground">
                      Drop X-rays, lab reports, or images here
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">or click to browse</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">OPG X-ray (uploading)</Badge>
                    <Badge variant="secondary">Blood Report (uploading)</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Tooth Chart</CardTitle>
                  <CardDescription>Mark treated/affected teeth (FDI)</CardDescription>
                </CardHeader>
                <CardContent>
                  <ToothChart />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Follow-up</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Follow-up Date
                    </label>
                    <Input type="date" />
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="auto-schedule" className="accent-primary" />
                    <label htmlFor="auto-schedule" className="text-sm text-muted-foreground">
                      Auto-create follow-up appointment
                    </label>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <CardFooter className="justify-end gap-2 px-0">
            <Button variant="outline">Save as Draft</Button>
            <Button onClick={() => setShowSaved(true)}>
              <FloppyDisk className="size-4" />
              Complete Visit
            </Button>
          </CardFooter>
        </TabsContent>

        <TabsContent value="treatment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Multi-Visit Treatment Plan</CardTitle>
              <CardDescription>Track progress across sittings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Plan Title
                  </label>
                  <Input placeholder="e.g., Root Canal #16" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Total Sittings
                  </label>
                  <Input type="number" placeholder="3" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Description
                </label>
                <Textarea placeholder="Treatment plan details..." rows={2} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Sitting Progress
                </label>
                {[1, 2, 3].map((sitting) => (
                  <div key={sitting} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                    <input type="checkbox" className="accent-primary" checked={sitting === 1} readOnly />
                    <span className="text-sm flex-1">Sitting {sitting}</span>
                    <span className="text-xs text-muted-foreground">
                      {sitting === 1 ? "Completed" : sitting === 2 ? "Scheduled" : "Pending"}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="justify-end">
              <Button>Save Treatment Plan</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showSaved} onOpenChange={setShowSaved}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Visit Completed</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            The consultation record has been saved. Prescription is ready to print.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSaved(false)}>
              <DownloadSimple className="size-4" />
              Print Prescription
            </Button>
            <Button onClick={() => setShowSaved(false)}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
