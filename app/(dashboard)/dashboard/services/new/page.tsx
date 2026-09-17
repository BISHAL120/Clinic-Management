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

export default function NewServicePage() {
  const [showSuccess, setShowSuccess] = useState(false)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon-sm" render={<Link href="/services" />}>
          <ArrowLeft className="size-4" />
        </Button>
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Add New Service
          </h1>
          <p className="text-sm text-muted-foreground">
            Add a new treatment or procedure to the service catalog.
          </p>
        </div>
      </div>

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Service Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                Service Name
              </label>
              <Input placeholder="e.g., Teeth Scaling" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Category
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="consultation">Consultation</SelectItem>
                    <SelectItem value="dental">Dental Procedure</SelectItem>
                    <SelectItem value="radiology">Radiology</SelectItem>
                    <SelectItem value="lab">Lab Test</SelectItem>
                    <SelectItem value="cosmetic">Cosmetic</SelectItem>
                    <SelectItem value="preventive">Preventive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Price (Tk.)
                </label>
                <Input type="number" placeholder="500" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Duration (minutes)
                </label>
                <Input type="number" placeholder="30" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  Doctor Price Override (Optional)
                </label>
                <Input type="number" placeholder="Leave blank for default" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                Description
              </label>
              <Textarea placeholder="Brief description of the service..." rows={3} />
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline" render={<Link href="/services" />}>
            Cancel
          </Button>
          <Button onClick={() => setShowSuccess(true)}>
            Save Service
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Service Added Successfully</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            The service is now available for appointments and billing.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSuccess(false)}>
              Continue
            </Button>
            <Button render={<Link href="/services" />}>
              View All Services
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
