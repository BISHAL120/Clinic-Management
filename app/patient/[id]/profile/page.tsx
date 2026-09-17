"use client"

import { use, useState } from "react"
import Link from "next/link"
import { FloppyDisk, ArrowRight, UsersThree } from "@phosphor-icons/react"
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
import { patients } from "@/lib/mock-data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const familyMap: Record<string, string[]> = {
  "FAM-001": ["PAT-001", "PAT-002"],
  "FAM-002": ["PAT-003", "PAT-005"],
}

export default function PatientProfilePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [showSaved, setShowSaved] = useState(false)
  const patient = patients.find((p) => p.id === id)

  if (!patient) {
    return (
      <div className="p-6">
        <p className="text-muted-foreground">Patient not found.</p>
      </div>
    )
  }

  const familyIds = familyMap[patient.familyCode] || []
  const familyMembers = patients.filter(
    (p) => familyIds.includes(p.id) && p.id !== id
  )

  const initials = patient.name
    .split(" ")
    .map((n) => n[0])
    .join("")

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          My Profile
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your personal information and linked family members.
        </p>
      </div>

      <Tabs defaultValue="personal">
        <TabsList>
          <TabsTrigger value="personal">Personal Info</TabsTrigger>
          <TabsTrigger value="medical">Medical History</TabsTrigger>
          <TabsTrigger value="family">Family Members</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="pt-4">
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                <div className="flex items-center gap-4 pb-4 border-b border-border">
                  <Avatar size="lg">
                    <AvatarFallback className="text-lg">{initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{patient.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {patient.patientId} &middot; {patient.bloodGroup}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="ml-auto">
                    Change Photo
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Full Name
                    </label>
                    <Input defaultValue={patient.name} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Phone
                    </label>
                    <Input defaultValue={patient.phone} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Email
                    </label>
                    <Input defaultValue={patient.email} type="email" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Date of Birth
                    </label>
                    <Input defaultValue={patient.dateOfBirth} type="date" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Blood Group
                    </label>
                    <Select defaultValue={patient.bloodGroup}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                          (bg) => (
                            <SelectItem key={bg} value={bg}>
                              {bg}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Gender
                    </label>
                    <Select defaultValue={patient.gender}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Address
                  </label>
                  <Textarea defaultValue={patient.address} rows={2} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Guardian Name
                  </label>
                  <Input defaultValue={patient.guardianName || ""} placeholder="Father/Spouse name" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="justify-end">
              <Button onClick={() => setShowSaved(true)}>
                <FloppyDisk className="size-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="medical" className="pt-4">
          <Card className="max-w-xl">
            <CardHeader>
              <CardTitle>Medical History</CardTitle>
              <CardDescription>
                Allergies and chronic conditions you&apos;ve reported. Note:
                significant changes may require doctor verification.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground block mb-2">
                  Known Allergies
                </span>
                <div className="flex flex-wrap gap-2">
                  {patient.allergies.length > 0 ? (
                    patient.allergies.map((a) => (
                      <Badge key={a} variant="destructive">
                        {a}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-sm text-muted-foreground">None reported</span>
                  )}
                  <Badge variant="secondary" className="cursor-pointer">
                    + Add
                  </Badge>
                </div>
              </div>
              <div>
                <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground block mb-2">
                  Chronic Conditions
                </span>
                <div className="flex flex-wrap gap-2">
                  {patient.chronicConditions.length > 0 ? (
                    patient.chronicConditions.map((c) => (
                      <Badge key={c} variant="secondary">
                        {c}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-sm text-muted-foreground">None reported</span>
                  )}
                  <Badge variant="secondary" className="cursor-pointer">
                    + Add
                  </Badge>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                These will be reviewed by your doctor during your next visit.
              </p>
            </CardContent>
            <CardFooter className="justify-end">
              <Button onClick={() => setShowSaved(true)}>
                <FloppyDisk className="size-4" />
                Update
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="family" className="pt-4">
          <Card className="max-w-xl">
            <CardHeader>
              <CardTitle>Linked Family Members</CardTitle>
              <CardDescription>
                You can view and manage appointments for linked family members.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {familyMembers.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No family members linked. Ask reception to link your family.
                </p>
              ) : (
                familyMembers.map((fm) => (
                  <div
                    key={fm.id}
                    className="flex items-center justify-between py-3 border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar size="sm">
                        <AvatarFallback>
                          {fm.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{fm.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {fm.patientId} &middot; {fm.bloodGroup} &middot;{" "}
                          {fm.phone}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      render={<Link href={`/patient/${fm.id}`} />}
                    >
                      <ArrowRight className="size-3" />
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showSaved} onOpenChange={setShowSaved}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Profile Updated</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Your changes have been saved successfully.
          </p>
          <DialogFooter>
            <Button onClick={() => setShowSaved(false)}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
