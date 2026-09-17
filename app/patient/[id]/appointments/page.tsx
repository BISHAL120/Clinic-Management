"use client"

import { use, useState } from "react"
import Link from "next/link"
import {
  CalendarCheck,
  MagnifyingGlass,
  ProhibitInset,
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
  DialogDescription,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { appointments, doctors, services, patients } from "@/lib/mock-data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function PatientAppointmentsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const patient = patients.find((p) => p.id === id)
  const [showBooking, setShowBooking] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [searchDoctor, setSearchDoctor] = useState("")

  const patientAppts = appointments.filter((a) => a.patientId === id)
  const upcoming = patientAppts
    .filter((a) => a.date >= "2025-07-15")
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
  const past = patientAppts
    .filter((a) => a.date < "2025-07-15")
    .sort((a, b) => b.date.localeCompare(a.date))

  const activeDoctors = doctors.filter((d) => d.isActive)
  const filteredDoctors = activeDoctors.filter(
    (d) =>
      d.name.toLowerCase().includes(searchDoctor.toLowerCase()) ||
      d.specialties.some((s) => s.toLowerCase().includes(searchDoctor.toLowerCase()))
  )

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Appointments
          </h1>
          <p className="text-sm text-muted-foreground">
            Book, reschedule, or view your appointments.
          </p>
        </div>
        <Button onClick={() => setShowBooking(true)}>
          <CalendarCheck className="size-4" />
          Book New
        </Button>
      </div>

      <Tabs defaultValue="upcoming">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="pt-4 space-y-3">
          {upcoming.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-sm text-muted-foreground">No upcoming appointments.</p>
                <Button className="mt-2" onClick={() => setShowBooking(true)}>
                  Book an Appointment
                </Button>
              </CardContent>
            </Card>
          ) : (
            upcoming.map((apt) => (
              <Card key={apt.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center bg-primary/10 text-primary font-bold font-heading">
                        {apt.tokenNumber}
                      </div>
                      <div>
                        <CardTitle className="text-sm">{apt.doctorName}</CardTitle>
                        <CardDescription>
                          {apt.date} at {apt.time} &middot; {apt.service}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge>{apt.status}</Badge>
                  </div>
                </CardHeader>
                <CardFooter className="gap-2">
                  <Button variant="outline" size="xs">
                    Reschedule
                  </Button>
                  <Button variant="ghost" size="xs" className="text-destructive">
                    <ProhibitInset className="size-3" />
                    Cancel
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="past" className="pt-4 space-y-2">
          {past.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-sm text-muted-foreground">No past appointments.</p>
              </CardContent>
            </Card>
          ) : (
            past.map((apt) => (
              <Card key={apt.id} size="sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm">{apt.doctorName}</CardTitle>
                      <CardDescription>
                        {apt.date} at {apt.time} &middot; {apt.service}
                      </CardDescription>
                    </div>
                    <Badge variant="secondary">{apt.status}</Badge>
                  </div>
                </CardHeader>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>

      {/* Booking Dialog */}
      <Dialog open={showBooking} onOpenChange={setShowBooking}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Book an Appointment</DialogTitle>
            <DialogDescription>
              Choose a doctor or let us suggest based on your needs.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="relative">
              <MagnifyingGlass className="absolute left-0 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search doctor by name or specialty..."
                className="pl-6"
                value={searchDoctor}
                onChange={(e) => setSearchDoctor(e.target.value)}
              />
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto">
              {filteredDoctors.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-3 border border-border hover:border-primary cursor-pointer transition-colors"
                  onClick={() => {
                    setShowBooking(false)
                    setShowConfirm(true)
                  }}
                >
                  <div className="flex items-center gap-3">
                    <Avatar size="sm">
                      <AvatarFallback>
                        {doc.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {doc.specialties.join(" • ")} &middot; Fee: Tk. {doc.consultationFee}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {doc.roomAssignment} &middot; Next available: Today
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary">{doc.workingHours.length} days</Badge>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground mb-2">Or book by service:</p>
              <div className="flex flex-wrap gap-2">
                {["General Checkup", "Dental Checkup", "Teeth Scaling", "Root Canal", "Tooth Extraction"].map(
                  (s) => (
                    <Badge
                      key={s}
                      variant="secondary"
                      className="cursor-pointer hover:bg-primary/20"
                      onClick={() => {
                        setShowBooking(false)
                        setShowConfirm(true)
                      }}
                    >
                      {s}
                    </Badge>
                  )
                )}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBooking(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirm Dialog */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Appointment</DialogTitle>
            <DialogDescription>
              Review the details before booking.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-xs text-muted-foreground block">Doctor</span>
                <span className="font-medium">Dr. Kamal Hossain</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Service</span>
                <span className="font-medium">Dental Checkup</span>
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Date</span>
                <Input type="date" className="mt-1" />
              </div>
              <div>
                <span className="text-xs text-muted-foreground block">Time</span>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select slot" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="09:00">09:00</SelectItem>
                    <SelectItem value="09:30">09:30</SelectItem>
                    <SelectItem value="10:00">10:00</SelectItem>
                    <SelectItem value="10:30">10:30</SelectItem>
                    <SelectItem value="11:00">11:00</SelectItem>
                    <SelectItem value="14:00">14:00</SelectItem>
                    <SelectItem value="14:30">14:30</SelectItem>
                    <SelectItem value="15:00">15:00</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-border">
              <span className="text-sm text-muted-foreground">Consultation Fee</span>
              <span className="text-sm font-bold">Tk. 600</span>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirm(false)}>
              Back
            </Button>
            <Button
              onClick={() => {
                setShowConfirm(false)
                setShowBooking(false)
              }}
            >
              Confirm Booking
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
