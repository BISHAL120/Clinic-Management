"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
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
import { ArrowLeft } from "@phosphor-icons/react"
import Link from "next/link"
import { useState } from "react"

export default function NewDoctorPage() {
  const [showSuccess, setShowSuccess] = useState(false)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon-sm" render={<Link href="/doctors" />}>
          <ArrowLeft className="size-4" />
        </Button>
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Add New Doctor
          </h1>
          <p className="text-sm text-muted-foreground">
            Register a new doctor to the clinic.
          </p>
        </div>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Doctor Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Full Name
                </label>
                <Input placeholder="Dr. John Doe" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Email
                </label>
                <Input type="email" placeholder="doctor@clinic.com" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Phone
                </label>
                <Input placeholder="+880 17XX-XXXXXX" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Specialties
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select specialties" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dentist">Dentist</SelectItem>
                    <SelectItem value="orthodontist">Orthodontist</SelectItem>
                    <SelectItem value="endodontist">Endodontist</SelectItem>
                    <SelectItem value="general">General Physician</SelectItem>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                    <SelectItem value="dermatology">Dermatology</SelectItem>
                    <SelectItem value="pediatric">Pediatric Dentistry</SelectItem>
                    <SelectItem value="oral-surgeon">Oral Surgeon</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Consultation Fee (Tk.)
                </label>
                <Input type="number" placeholder="500" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Commission (%)
                </label>
                <Input type="number" placeholder="60" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Room Assignment
                </label>
                <Input placeholder="Room 201" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                Bio / Description
              </label>
              <Textarea placeholder="Brief professional background..." rows={3} />
            </div>
            <div className="pt-4 border-t border-border">
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-3">
                Working Hours
              </h3>
              {["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"].map((day) => (
                <div key={day} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                  <span className="w-10 text-sm font-medium">{day}</span>
                  <Select>
                    <SelectTrigger className="w-28">
                      <SelectValue placeholder="Start" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="09:00">09:00</SelectItem>
                      <SelectItem value="10:00">10:00</SelectItem>
                      <SelectItem value="11:00">11:00</SelectItem>
                      <SelectItem value="14:00">14:00</SelectItem>
                      <SelectItem value="15:00">15:00</SelectItem>
                    </SelectContent>
                  </Select>
                  <span className="text-muted-foreground text-xs">to</span>
                  <Select>
                    <SelectTrigger className="w-28">
                      <SelectValue placeholder="End" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="14:00">14:00</SelectItem>
                      <SelectItem value="16:00">16:00</SelectItem>
                      <SelectItem value="17:00">17:00</SelectItem>
                      <SelectItem value="18:00">18:00</SelectItem>
                      <SelectItem value="20:00">20:00</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-24">
                      <SelectValue placeholder="Off" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="off">Off</SelectItem>
                      <SelectItem value="working">Working</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline" render={<Link href="/doctors" />}>
            Cancel
          </Button>
          <Button onClick={() => setShowSuccess(true)}>
            Save Doctor
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Doctor Added Successfully</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            The doctor has been registered and is now visible in the system.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSuccess(false)}>
              Continue
            </Button>
            <Button render={<Link href="/doctors" />}>
              View All Doctors
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
