"use client"

import { use, useState } from "react"
import {
  Funnel,
  CurrencyCircleDollar,
  CheckCircle,
  Phone,
  Warning,
} from "@phosphor-icons/react"
import { AnimatedNumber } from "@/components/animated-number"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  invoices,
  appointments,
  patients,
  staff,
  fmtCurrency,
} from "@/lib/mock-data"

const today = "2025-07-15"

const paymentMethods = ["Cash", "bKash", "Nagad", "Rocket", "Card"]

export default function ReceptionistBillingPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const [statusFilter, setStatusFilter] = useState("all")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [amount, setAmount] = useState("")
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null)
  const [showReceipt, setShowReceipt] = useState(false)

  const member = staff.find((s) => s.id === slug)

  const filtered = invoices.filter(
    (i) => statusFilter === "all" || i.status === statusFilter
  )

  const todayCollections = invoices.filter(
    (i) =>
      i.date === today && (i.status === "paid" || i.status === "partial")
  )
  const totalCollected = todayCollections.reduce((s, i) => s + i.paid, 0)
  const pendingDue = invoices
    .filter((i) => i.status === "due" || i.status === "partial")
    .reduce((s, i) => s + i.due, 0)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          Billing &amp; Payments
        </h1>
        <p className="text-sm text-muted-foreground">
          Collect payments, record dues, and generate receipts
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">
              Collected Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading text-primary">
              <AnimatedNumber value={fmtCurrency(totalCollected)} />
            </div>
            <p className="text-xs text-muted-foreground">
              <AnimatedNumber value={todayCollections.length} /> transactions
            </p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">
              Pending Dues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading text-destructive">
              <AnimatedNumber value={fmtCurrency(pendingDue)} />
            </div>
            <p className="text-xs text-muted-foreground">needs follow-up</p>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">
              Total Invoices
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading"><AnimatedNumber value={invoices.length} /></div>
            <p className="text-xs text-muted-foreground">all time</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="collect">
        <TabsList>
          <TabsTrigger value="collect">Collect Payment</TabsTrigger>
          <TabsTrigger value="all-invoices">All Invoices</TabsTrigger>
        </TabsList>

        <TabsContent value="collect" className="pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pay now */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Quick Payment Entry</CardTitle>
                <CardDescription>
                  Record payment for a service or invoice
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Find Patient
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input placeholder="Search by name or phone..." className="pl-9" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Amount
                  </label>
                  <Input
                    placeholder="Tk. 0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Payment Method
                  </label>
                  <Select
                    value={paymentMethod}
                    onValueChange={(v) => v && setPaymentMethod(v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select method..." />
                    </SelectTrigger>
                    <SelectContent>
                      {paymentMethods.map((m) => (
                        <SelectItem key={m} value={m}>
                          {m}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full">
                  <CurrencyCircleDollar className="size-4" />
                  Record Payment
                </Button>
              </CardContent>
            </Card>

            {/* Pending Dues */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Warning className="size-3 text-amber-500" weight="fill" />
                  Pending &amp; Partial Payments
                </CardTitle>
                <CardDescription>
                  Follow up on outstanding balances
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {invoices
                  .filter((i) => i.status === "due" || i.status === "partial")
                  .slice(0, 5)
                  .map((inv) => (
                    <div
                      key={inv.id}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <div>
                        <p className="text-sm font-medium">{inv.patientName}</p>
                        <p className="text-xs text-muted-foreground">
                          {inv.id} &middot; {inv.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-destructive">
                          {fmtCurrency(inv.due)}
                        </p>
                        <Badge
                          variant={inv.status === "due" ? "destructive" : "secondary"}
                          size="sm"
                        >
                          {inv.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="all-invoices" className="pt-4 space-y-4">
          <div className="flex items-center gap-3">
            <Select
              value={statusFilter}
              onValueChange={(v) => v && setStatusFilter(v)}
            >
              <SelectTrigger className="w-40">
                <Funnel className="size-3.5" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="partial">Partial</SelectItem>
                <SelectItem value="due">Due</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            {filtered.length === 0 ? (
              <Card>
                <CardContent className="py-12">
                  <p className="text-center text-muted-foreground">
                    No invoices found.
                  </p>
                </CardContent>
              </Card>
            ) : (
              filtered.map((inv) => {
                const patient = patients.find((p) => p.id === inv.patientId)
                return (
                  <Card key={inv.id} size="sm">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-sm">
                            {inv.patientName}
                          </CardTitle>
                          <CardDescription>
                            {inv.id} &middot; {inv.date} &middot;{" "}
                            {inv.doctorName} &middot; {inv.items.length} item(s)
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-3 text-right">
                          <div>
                            <p className="text-sm font-bold font-heading">
                              {fmtCurrency(inv.total)}
                            </p>
                            {inv.due > 0 && (
                              <p className="text-xs text-destructive">
                                Due: {fmtCurrency(inv.due)}
                              </p>
                            )}
                          </div>
                          <Badge
                            variant={
                              inv.status === "paid"
                                ? "default"
                                : inv.status === "partial"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {inv.status}
                          </Badge>
                          <div className="flex gap-1">
                            <Dialog>
                              <DialogTrigger render={<Button size="xs" variant="outline"><CurrencyCircleDollar className="size-3" />Pay</Button>} />
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Collect Payment</DialogTitle>
                                  <DialogDescription>
                                    {inv.patientName} &middot;{" "}
                                    {fmtCurrency(inv.due)} due
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-3">
                                  <div className="space-y-1.5">
                                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                                      Amount
                                    </label>
                                    <Input
                                      placeholder={fmtCurrency(inv.due)}
                                    />
                                  </div>
                                  <div className="space-y-1.5">
                                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                                      Payment Method
                                    </label>
                                    <Select>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select..." />
                                      </SelectTrigger>
                                      <SelectContent>
                                        {paymentMethods.map((m) => (
                                          <SelectItem key={m} value={m}>
                                            {m}
                                          </SelectItem>
                                        ))}
                                      </SelectContent>
                                    </Select>
                                  </div>
                                </div>
                                <DialogFooter>
                                  <Button onClick={() => setShowReceipt(true)}>
                                    <CurrencyCircleDollar className="size-3" />
                                    Confirm Payment
                                  </Button>
                                </DialogFooter>
                              </DialogContent>
                            </Dialog>
                            <Dialog>
                              <DialogTrigger render={<Button size="xs" variant="ghost"><CurrencyCircleDollar className="size-3" /></Button>} />
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Receipt</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-2 text-sm">
                                  <div className="text-center border-b border-border pb-3">
                                    <p className="font-bold font-heading">
                                      CityCare Medical &amp; Dental Center
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      Invoice: {inv.id}
                                    </p>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Patient</span>
                                    <span className="font-medium">{inv.patientName}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Doctor</span>
                                    <span>{inv.doctorName}</span>
                                  </div>
                                  <div className="border-t border-border pt-2 mt-2">
                                    {inv.items.map((item, idx) => (
                                      <div
                                        key={idx}
                                        className="flex justify-between text-xs"
                                      >
                                        <span>{item.name}</span>
                                        <span>{fmtCurrency(item.price)}</span>
                                      </div>
                                    ))}
                                  </div>
                                  <div className="border-t border-border pt-2 mt-2 flex justify-between font-bold font-heading">
                                    <span>Total</span>
                                    <span>{fmtCurrency(inv.total)}</span>
                                  </div>
                                  <div className="flex justify-between text-xs">
                                    <span>Paid</span>
                                    <span>{fmtCurrency(inv.paid)}</span>
                                  </div>
                                  {inv.due > 0 && (
                                    <div className="flex justify-between text-xs text-destructive">
                                      <span>Due</span>
                                      <span>{fmtCurrency(inv.due)}</span>
                                    </div>
                                  )}
                                  <p className="text-center text-[10px] text-muted-foreground pt-3">
                                    Thank you for choosing CityCare!
                                  </p>
                                </div>
                                <DialogFooter>
                                  <Button size="sm">
                                    <CurrencyCircleDollar className="size-3" />
                                    Print Receipt
                                  </Button>
                                </DialogFooter>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                )
              })
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
