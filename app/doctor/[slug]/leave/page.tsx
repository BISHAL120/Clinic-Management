"use client"

import { use, useState } from "react"
import { Plus } from "@phosphor-icons/react"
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
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { doctors } from "@/lib/mock-data"

const mockLeaveRequests = [
  { id: "LV-001", from: "2025-07-20", to: "2025-07-22", reason: "Personal leave", status: "pending", type: "leave" },
  { id: "LV-002", from: "2025-08-05", to: "2025-08-05", reason: "Conference - BD Dental Summit", status: "approved", type: "conference" },
  { id: "LV-003", from: "2025-06-10", to: "2025-06-11", reason: "Sick leave", status: "approved", type: "sick" },
]

export default function DoctorLeavePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const [showRequest, setShowRequest] = useState(false)
  const doctor = doctors.find((d) => d.id === slug)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Leave & Availability
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your schedule, request leave, and block unavailable slots.
          </p>
        </div>
        <Button onClick={() => setShowRequest(true)}>
          <Plus className="size-4" />
          Request Leave
        </Button>
      </div>

      <Tabs defaultValue="upcoming">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming Leave</TabsTrigger>
          <TabsTrigger value="history">Leave History</TabsTrigger>
          <TabsTrigger value="availability">Weekly Availability</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="pt-4 space-y-3">
          {mockLeaveRequests.filter((l) => l.status === "pending" || l.from >= "2025-07-15").length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <p className="text-center text-muted-foreground">No upcoming leave requests.</p>
              </CardContent>
            </Card>
          ) : (
            mockLeaveRequests
              .filter((l) => l.status === "pending" || l.from >= "2025-07-15")
              .map((lr) => (
                <Card key={lr.id} size="sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-sm capitalize">{lr.type} — {lr.reason}</CardTitle>
                        <CardDescription>
                          {lr.from} to {lr.to}
                        </CardDescription>
                      </div>
                      <Badge
                        variant={
                          lr.status === "approved"
                            ? "default"
                            : lr.status === "pending"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {lr.status}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))
          )}
        </TabsContent>

        <TabsContent value="history" className="pt-4">
          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>From</TableHead>
                    <TableHead>To</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockLeaveRequests.map((lr) => (
                    <TableRow key={lr.id}>
                      <TableCell className="capitalize">{lr.type}</TableCell>
                      <TableCell>{lr.reason}</TableCell>
                      <TableCell className="text-xs">{lr.from}</TableCell>
                      <TableCell className="text-xs">{lr.to}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            lr.status === "approved"
                              ? "default"
                              : lr.status === "pending"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {lr.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="availability" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Working Hours</CardTitle>
              <CardDescription>
                Set your recurring weekly schedule. Days not listed will be treated as off.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {doctor?.workingHours.map((wh) => (
                  <div
                    key={wh.day}
                    className="flex items-center gap-4 py-3 border-b border-border last:border-0"
                  >
                    <span className="w-12 text-sm font-bold">{wh.day}</span>
                    <Input
                      type="time"
                      defaultValue={wh.start}
                      className="w-28"
                    />
                    <span className="text-xs text-muted-foreground">to</span>
                    <Input
                      type="time"
                      defaultValue={wh.end}
                      className="w-28"
                    />
                    <Button variant="ghost" size="xs" className="ml-auto text-destructive">
                      Remove
                    </Button>
                  </div>
                ))}
                <Button variant="outline" size="sm">
                  + Add Day
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showRequest} onOpenChange={setShowRequest}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Leave</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  From Date
                </label>
                <Input type="date" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  To Date
                </label>
                <Input type="date" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                Type
              </label>
              <select className="w-full h-10 border-b border-border bg-transparent text-sm outline-none">
                <option>Leave</option>
                <option>Sick Leave</option>
                <option>Conference</option>
                <option>Personal</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                Reason
              </label>
              <Textarea placeholder="Reason for leave..." rows={2} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRequest(false)}>
              Cancel
            </Button>
            <Button onClick={() => setShowRequest(false)}>Submit Request</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
