"use client"

import { useState } from "react"
import Link from "next/link"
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

export default function NewPatientPage() {
  const [showSuccess, setShowSuccess] = useState(false)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon-sm" render={<Link href="/patients" />}>
          <ArrowLeft className="size-4" />
        </Button>
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Register New Patient
          </h1>
          <p className="text-sm text-muted-foreground">
            Create a new patient record in the system.
          </p>
        </div>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Patient Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Full Name
                </label>
                <Input placeholder="Patient's full name" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Phone
                </label>
                <Input placeholder="+880 17XX-XXXXXX" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Email
                </label>
                <Input type="email" placeholder="patient@email.com" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  NID / Birth Certificate
                </label>
                <Input placeholder="NID number" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Date of Birth
                </label>
                <Input type="date" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Gender
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Blood Group
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                      <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                Address
              </label>
              <Textarea placeholder="Full address..." rows={2} />
            </div>
            <div className="border-t border-border pt-4">
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-3">
                Family / Guardian Info
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Guardian Name
                  </label>
                  <Input placeholder="Father/Spouse name" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Family Code
                  </label>
                  <Input placeholder="Leave blank to auto-generate" />
                </div>
              </div>
            </div>
            <div className="border-t border-border pt-4">
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-3">
                Medical History
              </h3>
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Allergies
                  </label>
                  <Input placeholder="e.g., Penicillin, Sulfa, Latex (comma separated)" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Chronic Conditions
                  </label>
                  <Input placeholder="e.g., Diabetes, Hypertension, Asthma (comma separated)" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline" render={<Link href="/patients" />}>
            Cancel
          </Button>
          <Button onClick={() => setShowSuccess(true)}>
            Register Patient
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Patient Registered Successfully</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            The patient record has been created with a unique MRN.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSuccess(false)}>
              Continue
            </Button>
            <Button render={<Link href="/patients" />}>
              View All Patients
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
