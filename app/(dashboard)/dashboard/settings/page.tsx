"use client"

import { useState } from "react"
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
import { clinicSettings } from "@/lib/mock-data"
import { FloppyDisk, Tooth } from "@phosphor-icons/react"

export default function SettingsPage() {
  const [showSaved, setShowSaved] = useState(false)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          Configure clinic profile, working hours, and system preferences.
        </p>
      </div>

      <Tabs defaultValue="clinic">
        <TabsList>
          <TabsTrigger value="clinic">Clinic Profile</TabsTrigger>
          <TabsTrigger value="working-hours">Working Hours</TabsTrigger>
          <TabsTrigger value="billing">Billing & Tax</TabsTrigger>
          <TabsTrigger value="backup">Backup & Export</TabsTrigger>
        </TabsList>

        <TabsContent value="clinic" className="pt-4">
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>Clinic Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                <div className="flex items-center gap-4 pb-4 border-b border-border">
                  <div className="flex size-16 items-center justify-center bg-primary/10">
                    <Tooth className="size-8 text-primary" weight="bold" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{clinicSettings.name}</p>
                    <p className="text-xs text-muted-foreground">Click to upload logo</p>
                  </div>
                  <Button variant="outline" size="sm" className="ml-auto">
                    Change Logo
                  </Button>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Clinic Name
                  </label>
                  <Input defaultValue={clinicSettings.name} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Phone
                    </label>
                    <Input defaultValue={clinicSettings.phone} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Email
                    </label>
                    <Input defaultValue={clinicSettings.email} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Address
                  </label>
                  <Textarea defaultValue={clinicSettings.address} rows={2} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Website
                  </label>
                  <Input defaultValue={clinicSettings.website} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Letterhead / Footer Text
                  </label>
                  <Textarea defaultValue={clinicSettings.letterhead} rows={2} />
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

        <TabsContent value="working-hours" className="pt-4">
          <Card className="max-w-xl">
            <CardHeader>
              <CardTitle>Working Days & Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Working Days
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => {
                      const isWorking = clinicSettings.workingDays.includes(day)
                      return (
                        <Button
                          key={day}
                          variant={isWorking ? "default" : "outline"}
                          size="sm"
                        >
                          {day}
                        </Button>
                      )
                    })}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Opening Time
                    </label>
                    <Input type="time" defaultValue={clinicSettings.workingHours.start} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Closing Time
                    </label>
                    <Input type="time" defaultValue={clinicSettings.workingHours.end} />
                  </div>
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

        <TabsContent value="billing" className="pt-4">
          <Card className="max-w-xl">
            <CardHeader>
              <CardTitle>Billing Configuration</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Tax / VAT Rate (%)
                    </label>
                    <Input type="number" defaultValue={clinicSettings.taxRate} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Currency
                    </label>
                    <Select defaultValue={clinicSettings.currency}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="BDT">BDT (Tk.)</SelectItem>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="INR">INR (₹)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Accepted Payment Methods
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Cash", "Card", "bKash", "Nagad", "Rocket"].map((method) => (
                      <Button key={method} variant="default" size="sm">
                        {method}
                      </Button>
                    ))}
                  </div>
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

        <TabsContent value="backup" className="pt-4">
          <Card className="max-w-xl">
            <CardHeader>
              <CardTitle>Backup & Export</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Export your clinic data for backup or external reporting.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="justify-start">
                  Export Patients (Excel)
                </Button>
                <Button variant="outline" className="justify-start">
                  Export Invoices (Excel)
                </Button>
                <Button variant="outline" className="justify-start">
                  Export Appointments (PDF)
                </Button>
                <Button variant="outline" className="justify-start">
                  Full Data Backup
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showSaved} onOpenChange={setShowSaved}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Settings Saved</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Your configuration has been updated successfully.
          </p>
          <DialogFooter>
            <Button onClick={() => setShowSaved(false)}>
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
