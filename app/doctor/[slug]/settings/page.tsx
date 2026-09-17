"use client"

import { use, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card"
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FloppyDisk } from "@phosphor-icons/react"
import { doctors } from "@/lib/mock-data"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function DoctorSettingsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const [showSaved, setShowSaved] = useState(false)
  const doctor = doctors.find((d) => d.id === slug)

  if (!doctor) {
    return (
      <div className="p-6">
        <p className="text-muted-foreground">Doctor not found.</p>
      </div>
    )
  }

  const initials = doctor.name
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
          Manage your personal information and preferences.
        </p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="pt-4">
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
                    <p className="text-sm font-medium">{doctor.name}</p>
                    <p className="text-xs text-muted-foreground">{doctor.specialties.join(", ")}</p>
                  </div>
                  <Button variant="outline" size="sm" className="ml-auto">
                    Change Photo
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Name
                    </label>
                    <Input defaultValue={doctor.name} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Email
                    </label>
                    <Input defaultValue={doctor.email} type="email" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Phone
                    </label>
                    <Input defaultValue={doctor.phone} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Room Assignment
                    </label>
                    <Input defaultValue={doctor.roomAssignment} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Bio
                  </label>
                  <Textarea defaultValue={doctor.bio} rows={3} />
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

        <TabsContent value="account" className="pt-4">
          <Card className="max-w-xl">
            <CardHeader>
              <CardTitle>Account Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Current Password
                </label>
                <Input type="password" placeholder="Enter current password" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    New Password
                  </label>
                  <Input type="password" placeholder="New password" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Confirm Password
                  </label>
                  <Input type="password" placeholder="Confirm new password" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="justify-end">
              <Button onClick={() => setShowSaved(true)}>Update Password</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="pt-4">
          <Card className="max-w-xl">
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                "New appointment bookings",
                "Patient cancellations",
                "Critical patient follow-up reminders",
                "Admin announcements",
                "Leave approval updates",
              ].map((pref) => (
                <div key={pref} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm">{pref}</span>
                  <input type="checkbox" className="accent-primary" defaultChecked />
                </div>
              ))}
            </CardContent>
            <CardFooter className="justify-end">
              <Button onClick={() => setShowSaved(true)}>
                <FloppyDisk className="size-4" />
                Save Preferences
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showSaved} onOpenChange={setShowSaved}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Settings Saved</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Your changes have been updated successfully.
          </p>
          <DialogFooter>
            <Button onClick={() => setShowSaved(false)}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
