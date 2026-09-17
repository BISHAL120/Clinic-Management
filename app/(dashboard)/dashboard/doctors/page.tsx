"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Plus,
  MagnifyingGlass,
  Funnel,
  DotsThreeVertical,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { doctors, type Doctor, fmtCurrency } from "@/lib/mock-data"

export default function DoctorsPage() {
  const [search, setSearch] = useState("")
  const [specialtyFilter, setSpecialtyFilter] = useState("all")
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)

  const filtered = doctors.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.id.toLowerCase().includes(search.toLowerCase())
    const matchesSpecialty =
      specialtyFilter === "all" || d.specialties.includes(specialtyFilter)
    return matchesSearch && matchesSpecialty
  })

  const allSpecialties = [...new Set(doctors.flatMap((d) => d.specialties))]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Doctors
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage doctors, schedules, and commissions.
          </p>
        </div>
        <Button render={<Link href="/doctors/new" />}>
          <Plus className="size-4" />
          Add Doctor
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <MagnifyingGlass className="absolute left-0 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or ID..."
            className="pl-6"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={specialtyFilter} onValueChange={(v) => v && setSpecialtyFilter(v)}>
          <SelectTrigger className="w-44">
            <Funnel className="size-3.5" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Specialties</SelectItem>
            {allSpecialties.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Doctors ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Specialties</TableHead>
                <TableHead>Fee</TableHead>
                <TableHead>Commission</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Schedule</TableHead>
                <TableHead>Status</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell className="font-mono text-xs">{doc.id}</TableCell>
                  <TableCell className="font-medium">{doc.name}</TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap">
                      {doc.specialties.map((s) => (
                        <Badge key={s} variant="secondary">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>{fmtCurrency(doc.consultationFee)}</TableCell>
                  <TableCell>{doc.commissionPercent}%</TableCell>
                  <TableCell>{doc.roomAssignment}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {doc.workingHours.length} days/week
                  </TableCell>
                  <TableCell>
                    <Badge variant={doc.isActive ? "default" : "destructive"}>
                      {doc.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger
                        render={
                          <Button variant="ghost" size="icon-sm" onClick={() => setSelectedDoctor(doc)}>
                            <DotsThreeVertical className="size-4" />
                          </Button>
                        }
                      />
                      <DialogContent className="max-w-2xl">
                        {selectedDoctor && (
                          <>
                            <DialogHeader>
                              <DialogTitle>{selectedDoctor.name}</DialogTitle>
                              <DialogDescription>
                                {selectedDoctor.id} &middot; {selectedDoctor.roomAssignment}
                              </DialogDescription>
                            </DialogHeader>
                            <Tabs defaultValue="details">
                              <TabsList>
                                <TabsTrigger value="details">Details</TabsTrigger>
                                <TabsTrigger value="schedule">Schedule</TabsTrigger>
                                <TabsTrigger value="commission">Commission</TabsTrigger>
                              </TabsList>
                              <TabsContent value="details" className="space-y-3 pt-4">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <span className="text-muted-foreground block text-xs">Email</span>
                                    <span>{selectedDoctor.email}</span>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground block text-xs">Phone</span>
                                    <span>{selectedDoctor.phone}</span>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground block text-xs">Specialties</span>
                                    <div className="flex gap-1 mt-1">
                                      {selectedDoctor.specialties.map((s) => (
                                        <Badge key={s} variant="secondary">{s}</Badge>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground block text-xs">Consultation Fee</span>
                                    <span>{fmtCurrency(selectedDoctor.consultationFee)}</span>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground block text-xs">Room</span>
                                    <span>{selectedDoctor.roomAssignment}</span>
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground block text-xs">Joining Date</span>
                                    <span>{selectedDoctor.joiningDate}</span>
                                  </div>
                                </div>
                                <div>
                                  <span className="text-muted-foreground block text-xs">Bio</span>
                                  <p className="text-sm mt-1">{selectedDoctor.bio}</p>
                                </div>
                              </TabsContent>
                              <TabsContent value="schedule" className="pt-4">
                                <div className="space-y-2">
                                  {selectedDoctor.workingHours.map((wh) => (
                                    <div
                                      key={wh.day}
                                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                                    >
                                      <span className="font-medium text-sm w-12">{wh.day}</span>
                                      <span className="text-sm text-muted-foreground">
                                        {wh.start} - {wh.end}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </TabsContent>
                              <TabsContent value="commission" className="pt-4">
                                <div className="space-y-3">
                                  <div className="flex justify-between items-center py-2 border-b border-border">
                                    <span className="text-sm">Commission Rate</span>
                                    <span className="text-sm font-bold">{selectedDoctor.commissionPercent}%</span>
                                  </div>
                                  <div className="flex justify-between items-center py-2 border-b border-border">
                                    <span className="text-sm">Per Visit Earning (Doctor)</span>
                                    <span className="text-sm font-bold">
                                      {fmtCurrency(Math.round(selectedDoctor.consultationFee * selectedDoctor.commissionPercent / 100))}
                                    </span>
                                  </div>
                                  <div className="flex justify-between items-center py-2">
                                    <span className="text-sm">Per Visit Earning (Clinic)</span>
                                    <span className="text-sm font-bold text-primary">
                                      {fmtCurrency(Math.round(selectedDoctor.consultationFee * (100 - selectedDoctor.commissionPercent) / 100))}
                                    </span>
                                  </div>
                                </div>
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
