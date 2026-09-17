"use client"

import { use, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  CheckCircle,
  Phone,
  MagnifyingGlass,
  Users,
  Warning,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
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
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { patients, doctors, staff } from "@/lib/mock-data"

export default function RegisterNewPatientPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const member = staff.find((s) => s.id === slug)

  const [phone, setPhone] = useState("")
  const [name, setName] = useState("")
  const [nid, setNid] = useState("")
  const [address, setAddress] = useState("")
  const [guardian, setGuardian] = useState("")
  const [gender, setGender] = useState("")
  const [dateOfBirth, setDateOfBirth] = useState("")
  const [doctorId, setDoctorId] = useState("")
  const [service, setService] = useState("")
  const [familyCode, setFamilyCode] = useState("")
  const [showDuplicate, setShowDuplicate] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const activeDoctors = doctors.filter((d) => d.isActive)
  const selectedDoctor = doctors.find((d) => d.id === doctorId)

  const handlePhoneBlur = () => {
    const duplicate = patients.find((p) => p.phone.includes(phone))
    if (duplicate) {
      setShowDuplicate(true)
    }
  }

  const handleRegister = () => {
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="p-6 max-w-lg mx-auto">
        <Card>
          <CardContent className="py-12 text-center space-y-3">
            <div className="flex justify-center">
              <div className="flex size-14 items-center justify-center bg-emerald-500/10 text-emerald-500">
                <CheckCircle className="size-7" weight="fill" />
              </div>
            </div>
            <CardTitle>Patient Registered Successfully</CardTitle>
            <CardDescription>
              <strong>{name}</strong> has been registered and assigned to{" "}
              {selectedDoctor?.name ?? "a doctor"}.
              <br />
              Portal login credentials have been sent via SMS to {phone}.
            </CardDescription>
            <div className="pt-4 flex gap-3 justify-center">
              <Button render={<Link href={`/receptionist/${slug}/patients`} />}>
                View Patient List
              </Button>
              <Button
                variant="outline"
                render={<Link href={`/receptionist/${slug}`} />}
              >
                Back to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          render={<Link href={`/receptionist/${slug}/patients`} />}
        >
          <ArrowLeft className="size-4" />
        </Button>
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Register New Patient
          </h1>
          <p className="text-sm text-muted-foreground">
            Quick-add a patient and assign to a doctor
          </p>
        </div>
      </div>

      {/* Duplicate Check Dialog */}
      <Dialog open={showDuplicate} onOpenChange={setShowDuplicate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Warning className="size-4 text-amber-500" weight="fill" />
              Possible Duplicate Found
            </DialogTitle>
            <DialogDescription>
              A patient with this phone number already exists in the system.
              Please verify before creating a new record.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            {patients
              .filter((p) => p.phone.includes(phone))
              .map((p) => (
                <Card key={p.id} size="sm">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center bg-primary/10 text-primary font-bold text-xs font-heading">
                        {p.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <CardTitle className="text-sm">{p.name}</CardTitle>
                        <CardDescription>
                          {p.patientId} &middot; {p.phone} &middot;{" "}
                          {p.gender}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setShowDuplicate(false)}>
              Register Anyway
            </Button>
            <Button onClick={() => setShowDuplicate(false)}>
              Use Existing Record
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            Full Name <span className="text-destructive">*</span>
          </label>
          <Input
            placeholder="Patient's full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            Phone Number <span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="+880 17XX-XXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onBlur={handlePhoneBlur}
              className="pl-9"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            NID / Birth Certificate
          </label>
          <Input
            placeholder="National ID or BC number"
            value={nid}
            onChange={(e) => setNid(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            Gender
          </label>
          <Select value={gender} onValueChange={(v) => v && setGender(v)}>
            <SelectTrigger>
              <SelectValue placeholder="Select..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            Date of Birth
          </label>
          <Input
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            Guardian Name (if minor)
          </label>
          <Input
            placeholder="Father/Mother/Guardian name"
            value={guardian}
            onChange={(e) => setGuardian(e.target.value)}
          />
        </div>
        <div className="space-y-1.5 md:col-span-2">
          <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            Address
          </label>
          <Input
            placeholder="Full address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            Assign to Doctor <span className="text-destructive">*</span>
          </label>
          <Select value={doctorId} onValueChange={(v) => v && setDoctorId(v)}>
            <SelectTrigger>
              <SelectValue placeholder="Choose doctor..." />
            </SelectTrigger>
            <SelectContent>
              {activeDoctors.map((doc) => (
                <SelectItem key={doc.id} value={doc.id}>
                  {doc.name} — {doc.roomAssignment}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            Service
          </label>
          <Select value={service} onValueChange={(v) => v && setService(v)}>
            <SelectTrigger>
              <SelectValue placeholder="Select service..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="General Checkup">General Checkup</SelectItem>
              <SelectItem value="Dental Checkup">Dental Checkup</SelectItem>
              <SelectItem value="Teeth Scaling">Teeth Scaling</SelectItem>
              <SelectItem value="Consultation">Consultation</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            Family Code (optional)
          </label>
          <Input
            placeholder="e.g., FAM-001"
            value={familyCode}
            onChange={(e) => setFamilyCode(e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button
          variant="outline"
          render={<Link href={`/receptionist/${slug}/patients`} />}
        >
          Cancel
        </Button>
        <Button onClick={handleRegister}>
          <Users className="size-4" />
          Register &amp; Assign
        </Button>
      </div>
    </div>
  )
}
