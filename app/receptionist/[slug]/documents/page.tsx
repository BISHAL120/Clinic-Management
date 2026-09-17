"use client"

import { use, useState } from "react"
import {
  FileText,
  CheckCircle,
  Warning,
  MagnifyingGlass,
  Plus,
} from "@phosphor-icons/react"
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
  DialogDescription,
  DialogFooter,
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
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  patientDocuments,
  visitChecklists,
  queueEntries,
  doctors,
  staff,
} from "@/lib/mock-data"

export default function ReceptionistDocumentsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const [search, setSearch] = useState("")

  const member = staff.find((s) => s.id === slug)

  const today = "2025-07-15"
  const todayQueue = queueEntries.filter((q) =>
    q.arrivedAt.startsWith(today)
  )

  const activeChecks = visitChecklists.filter(
    (c) =>
      todayQueue.find((q) => q.patientId === c.patientId)
  )

  const filteredDocs = patientDocuments.filter(
    (d) =>
      !search ||
      d.patientName.toLowerCase().includes(search.toLowerCase()) ||
      d.fileName.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          Documents &amp; Pre-Visit Prep
        </h1>
        <p className="text-sm text-muted-foreground">
          Upload patient documents and manage pre-visit checklists
        </p>
      </div>

      <Tabs defaultValue="checklist">
        <TabsList>
          <TabsTrigger value="checklist">Pre-Visit Checklist</TabsTrigger>
          <TabsTrigger value="documents">Uploaded Documents</TabsTrigger>
          <TabsTrigger value="upload">Upload New</TabsTrigger>
        </TabsList>

        <TabsContent value="checklist" className="pt-4 space-y-3">
          {activeChecks.length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <p className="text-center text-muted-foreground">
                  No patients checked in yet today.
                </p>
              </CardContent>
            </Card>
          ) : (
            activeChecks.map((check) => {
              const doctor = doctors.find((d) => d.id === check.doctorId)
              const readiness =
                check.documentsCollected &&
                check.vitalsTaken &&
                check.filePulled &&
                check.missingItems.length === 0

              return (
                <Card
                  key={check.id}
                  className={`border-l-4 ${
                    readiness
                      ? "border-l-emerald-500"
                      : check.missingItems.length > 0
                        ? "border-l-amber-500"
                        : "border-l-muted-foreground"
                  }`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-sm">
                            {check.patientName}
                          </CardTitle>
                          {readiness ? (
                            <Badge variant="default" size="sm">
                              <CheckCircle className="size-2.5" weight="fill" />
                              Ready
                            </Badge>
                          ) : (
                            <Badge variant="destructive" size="sm">
                              <Warning className="size-2.5" weight="fill" />
                              {check.missingItems.length} issue(s)
                            </Badge>
                          )}
                        </div>
                        <CardDescription>
                          {doctor?.name ?? check.doctorId} &middot;{" "}
                          {doctor?.roomAssignment ?? ""}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="flex items-center gap-2">
                        {check.documentsCollected ? (
                          <CheckCircle
                            className="size-4 text-emerald-500"
                            weight="fill"
                          />
                        ) : (
                          <Plus
                            className="size-4 text-destructive"
                            weight="bold"
                          />
                        )}
                        <span className="text-xs">Documents</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {check.vitalsTaken ? (
                          <CheckCircle
                            className="size-4 text-emerald-500"
                            weight="fill"
                          />
                        ) : (
                          <Plus
                            className="size-4 text-destructive"
                            weight="bold"
                          />
                        )}
                        <span className="text-xs">Vitals Taken</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {check.filePulled ? (
                          <CheckCircle
                            className="size-4 text-emerald-500"
                            weight="fill"
                          />
                        ) : (
                          <Plus
                            className="size-4 text-destructive"
                            weight="bold"
                          />
                        )}
                        <span className="text-xs">File Pulled</span>
                      </div>
                    </div>
                    {check.missingItems.length > 0 && (
                      <div className="mt-3 p-2 bg-amber-500/10 border border-amber-500/20 text-xs text-amber-600 flex items-start gap-2">
                        <Warning className="size-3 mt-0.5 shrink-0" weight="fill" />
                        <span>{check.missingItems.join(", ")}</span>
                      </div>
                    )}
                    <div className="flex gap-2 mt-3">
                      <Button size="xs" variant="outline">
                        <Plus className="size-3" />
                        Upload Document
                      </Button>
                      <Button size="xs" variant="outline">
                        Record Vitals
                      </Button>
                      {!readiness && (
                        <Button size="xs" variant="default">
                          Mark as Ready
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })
          )}
        </TabsContent>

        <TabsContent value="documents" className="pt-4 space-y-4">
          <div className="relative max-w-sm">
            <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          {filteredDocs.length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <p className="text-center text-muted-foreground">
                  No documents found.
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredDocs.map((doc) => (
              <Card key={doc.id} size="sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center bg-muted">
                        <FileText className="size-4 text-muted-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-sm">{doc.fileName}</CardTitle>
                        <CardDescription>
                          {doc.patientName} &middot; {doc.fileSize} &middot;{" "}
                          {new Date(doc.uploadedAt).toLocaleString("en-BD")}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant="secondary" size="sm">
                      {doc.documentType}
                    </Badge>
                  </div>
                  {doc.notes && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {doc.notes}
                    </p>
                  )}
                </CardHeader>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="upload" className="pt-4">
          <Card className="max-w-lg">
            <CardHeader>
              <CardTitle className="text-sm">Upload New Document</CardTitle>
              <CardDescription>
                Attach a document to a patient&apos;s file before their visit
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Patient
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select patient..." />
                  </SelectTrigger>
                  <SelectContent>
                    {todayQueue.map((q) => (
                      <SelectItem key={q.patientId} value={q.patientId}>
                        {q.patientName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Document Type
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="prescription">Old Prescription</SelectItem>
                    <SelectItem value="referral">Referral Letter</SelectItem>
                    <SelectItem value="lab-report">Lab Report</SelectItem>
                    <SelectItem value="id">ID Document</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  File
                </label>
                <div className="border-2 border-dashed border-border rounded-md p-8 text-center">
                  <FileText className="size-6 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Drop file here or click to browse
                  </p>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Notes (optional)
                </label>
                <Input placeholder="e.g., Scanned copy of referral" />
              </div>
              <Button className="w-full">
                <FileText className="size-4" />
                Upload Document
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
