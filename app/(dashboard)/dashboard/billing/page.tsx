"use client"

import { useState } from "react"
import {
  Plus,
  MagnifyingGlass,
  DownloadSimple,
} from "@phosphor-icons/react"
import { AnimatedNumber } from "@/components/animated-number"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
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
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { invoices, fmtCurrency, statusVariant } from "@/lib/mock-data"

export default function BillingPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filtered = invoices.filter((inv) => {
    const q = search.toLowerCase()
    const matchesSearch =
      inv.patientName.toLowerCase().includes(q) ||
      inv.id.toLowerCase().includes(q)
    const matchesStatus = statusFilter === "all" || inv.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalCollected = invoices.reduce((s, i) => s + i.paid, 0)
  const totalDue = invoices.reduce((s, i) => s + i.due, 0)
  const totalDiscount = invoices.reduce((s, i) => s + i.discountAmount, 0)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Billing & Invoices
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage invoices, payments, and due tracking.
          </p>
        </div>
        <Button>
          <Plus className="size-4" />
          New Invoice
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Total Collected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-heading text-primary"><AnimatedNumber value={fmtCurrency(totalCollected)} /></div>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Outstanding</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-heading text-destructive"><AnimatedNumber value={fmtCurrency(totalDue)} /></div>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Discounts Given</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-heading"><AnimatedNumber value={fmtCurrency(totalDiscount)} /></div>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Total Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold font-heading"><AnimatedNumber value={invoices.length} /></div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <MagnifyingGlass className="absolute left-0 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search by invoice or patient..."
            className="pl-6"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="partial">Partial</SelectItem>
            <SelectItem value="due">Due</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Paid</TableHead>
                <TableHead>Due</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-mono text-xs">{inv.id}</TableCell>
                  <TableCell className="text-xs">{inv.date}</TableCell>
                  <TableCell className="font-medium">{inv.patientName}</TableCell>
                  <TableCell className="text-muted-foreground">{inv.doctorName}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{inv.items.length}</TableCell>
                  <TableCell className="font-medium">{fmtCurrency(inv.total)}</TableCell>
                  <TableCell>{fmtCurrency(inv.paid)}</TableCell>
                  <TableCell className={inv.due > 0 ? "text-destructive font-medium" : ""}>
                    {fmtCurrency(inv.due)}
                  </TableCell>
                  <TableCell>
                    {inv.paymentMethod ? (
                      <Badge variant="secondary">{inv.paymentMethod}</Badge>
                    ) : (
                      <span className="text-muted-foreground text-xs">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusVariant(inv.status)}>{inv.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger
                        render={<Button variant="ghost" size="icon-sm">
                          <DownloadSimple className="size-4" />
                        </Button>}
                      />
                      <DialogContent className="max-w-lg">
                        <DialogHeader>
                          <DialogTitle>Invoice {inv.id}</DialogTitle>
                          <DialogDescription>
                            {inv.date} &middot; {inv.patientName} &middot; {inv.doctorName}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-3">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Item</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Amount</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {inv.items.map((item, i) => (
                                <TableRow key={i}>
                                  <TableCell>{item.name}</TableCell>
                                  <TableCell>
                                    <Badge variant="secondary">{item.type}</Badge>
                                  </TableCell>
                                  <TableCell>{fmtCurrency(item.price)}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                          <div className="border-t border-border pt-3 space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Subtotal</span>
                              <span>{fmtCurrency(inv.subtotal)}</span>
                            </div>
                            {inv.discountAmount > 0 && (
                              <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">
                                  Discount ({inv.discountPercent}%) — {inv.discountReason}
                                </span>
                                <span className="text-destructive">-{fmtCurrency(inv.discountAmount)}</span>
                              </div>
                            )}
                            <div className="flex justify-between text-sm font-bold">
                              <span>Total</span>
                              <span>{fmtCurrency(inv.total)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Paid</span>
                              <span className="text-primary">{fmtCurrency(inv.paid)}</span>
                            </div>
                            {inv.due > 0 && (
                              <div className="flex justify-between text-sm font-bold">
                                <span className="text-destructive">Due</span>
                                <span className="text-destructive">{fmtCurrency(inv.due)}</span>
                              </div>
                            )}
                          </div>
                        </div>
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
