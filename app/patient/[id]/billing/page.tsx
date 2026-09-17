"use client"

import { use, useState } from "react"
import { DownloadSimple } from "@phosphor-icons/react"
import { AnimatedNumber } from "@/components/animated-number"
import { Button } from "@/components/ui/button"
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
  DialogDescription,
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
import { invoices, patients, fmtCurrency } from "@/lib/mock-data"

export default function PatientBillingPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const patient = patients.find((p) => p.id === id)
  const [showPay, setShowPay] = useState(false)
  const [selectedMethod, setSelectedMethod] = useState("")
  const [showReceipt, setShowReceipt] = useState(false)

  const patientInvs = invoices
    .filter((i) => i.patientId === id)
    .sort((a, b) => b.date.localeCompare(a.date))

  const totalBilled = patientInvs.reduce((s, i) => s + i.total, 0)
  const totalPaid = patientInvs.reduce((s, i) => s + i.paid, 0)
  const totalDue = patientInvs.reduce((s, i) => s + i.due, 0)
  const outstandingInvs = patientInvs.filter((i) => i.due > 0)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          Billing & Payments
        </h1>
        <p className="text-sm text-muted-foreground">
          View invoices, pay dues, and download receipts.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Total Billed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading"><AnimatedNumber value={fmtCurrency(totalBilled)} /></div>
          </CardContent>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">Total Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-heading text-primary">
              <AnimatedNumber value={fmtCurrency(totalPaid)} />
            </div>
          </CardContent>
        </Card>
        <Card
          size="sm"
          className={totalDue > 0 ? "border-destructive/30" : ""}
        >
          <CardHeader>
            <CardTitle className="text-xs text-muted-foreground">
              {totalDue > 0 ? "Outstanding" : "Clear"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold font-heading ${
                totalDue > 0 ? "text-destructive" : ""
              }`}
            >
              <AnimatedNumber value={fmtCurrency(totalDue)} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="invoices">
        <TabsList>
          <TabsTrigger value="invoices">All Invoices</TabsTrigger>
          <TabsTrigger value="outstanding">
            Outstanding
            {outstandingInvs.length > 0 && (
              <Badge variant="destructive" className="ml-2">
                {outstandingInvs.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="invoices" className="pt-4">
          <Card>
            <CardContent className="pt-6">
              {patientInvs.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No invoices yet.
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Doctor</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Paid</TableHead>
                      <TableHead>Due</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {patientInvs.map((inv) => (
                      <TableRow key={inv.id}>
                        <TableCell className="font-mono text-xs">{inv.id}</TableCell>
                        <TableCell className="text-xs">{inv.date}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {inv.doctorName}
                        </TableCell>
                        <TableCell>{fmtCurrency(inv.total)}</TableCell>
                        <TableCell>{fmtCurrency(inv.paid)}</TableCell>
                        <TableCell
                          className={
                            inv.due > 0 ? "text-destructive font-medium" : ""
                          }
                        >
                          {fmtCurrency(inv.due)}
                        </TableCell>
                        <TableCell>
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
                        </TableCell>
                        <TableCell>
                          <Dialog>
                            <DialogTrigger
                              render={
                                <Button variant="ghost" size="icon-xs">
                                  <DownloadSimple className="size-3" />
                                </Button>
                              }
                            />
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Invoice {inv.id}</DialogTitle>
                                <DialogDescription>
                                  {inv.date} &middot; {inv.doctorName}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-2 text-sm">
                                {inv.items.map((item, i) => (
                                  <div
                                    key={i}
                                    className="flex justify-between py-1 border-b border-border"
                                  >
                                    <span>{item.name}</span>
                                    <span className="font-medium">
                                      {fmtCurrency(item.price)}
                                    </span>
                                  </div>
                                ))}
                                {inv.discountAmount > 0 && (
                                  <div className="flex justify-between py-1 text-destructive">
                                    <span>
                                      Discount ({inv.discountPercent}%) —{" "}
                                      {inv.discountReason}
                                    </span>
                                    <span>-{fmtCurrency(inv.discountAmount)}</span>
                                  </div>
                                )}
                                <div className="flex justify-between py-1 font-bold">
                                  <span>Total</span>
                                  <span>{fmtCurrency(inv.total)}</span>
                                </div>
                                <div className="flex justify-between py-1 text-primary">
                                  <span>Paid</span>
                                  <span>{fmtCurrency(inv.paid)}</span>
                                </div>
                                {inv.due > 0 && (
                                  <div className="flex justify-between py-1 text-destructive font-medium">
                                    <span>Due</span>
                                    <span>{fmtCurrency(inv.due)}</span>
                                  </div>
                                )}
                              </div>
                              <DialogFooter>
                                <Button variant="outline" size="sm">
                                  <DownloadSimple className="size-3" />
                                  Download Receipt
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="outstanding" className="pt-4 space-y-3">
          {outstandingInvs.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-sm text-muted-foreground">
                  No outstanding dues. You&apos;re all clear!
                </p>
              </CardContent>
            </Card>
          ) : (
            outstandingInvs.map((inv) => (
              <Card key={inv.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm">{inv.id}</CardTitle>
                      <CardDescription>
                        {inv.date} &middot; {inv.doctorName} &middot;{" "}
                        {inv.items.length} item(s)
                      </CardDescription>
                    </div>
                    <Badge variant="destructive">Due: {fmtCurrency(inv.due)}</Badge>
                  </div>
                </CardHeader>
                <CardFooter>
                  <Button onClick={() => setShowPay(true)}>
                    Pay Tk. {inv.due.toLocaleString()}
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>

      {/* Pay Dialog */}
      <Dialog open={showPay} onOpenChange={setShowPay}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Make Payment</DialogTitle>
            <DialogDescription>
              Choose your payment method.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Amount Due</span>
              <span className="text-lg font-bold font-heading">
                {fmtCurrency(totalDue)}
              </span>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                Payment Method
              </label>
              <Select value={selectedMethod} onValueChange={(v) => v && setSelectedMethod(v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bKash">bKash</SelectItem>
                  <SelectItem value="Nagad">Nagad</SelectItem>
                  <SelectItem value="Rocket">Rocket</SelectItem>
                  <SelectItem value="card">Credit/Debit Card</SelectItem>
                  <SelectItem value="cash">Cash (at clinic)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {selectedMethod === "bKash" && (
              <div className="p-3 bg-muted/50 text-sm">
                <p className="text-muted-foreground">
                  Send payment to <strong>01XXXXXXXXX</strong> (bKash Merchant)
                  and enter the transaction ID below.
                </p>
                <input
                  type="text"
                  placeholder="Transaction ID"
                  className="w-full mt-2 border-b border-border bg-transparent py-1 text-sm outline-none"
                />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPay(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setShowPay(false)
                setShowReceipt(true)
              }}
            >
              Pay Now
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Receipt Dialog */}
      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Payment Successful</DialogTitle>
          </DialogHeader>
          <div className="text-center space-y-2">
            <div className="flex justify-center">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
                <svg className="size-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Your payment of <strong>{fmtCurrency(totalDue)}</strong> has been processed.
            </p>
            <p className="text-xs text-muted-foreground">
              Receipt will be sent to your email/phone.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline">
              <DownloadSimple className="size-4" />
              Download Receipt
            </Button>
            <Button onClick={() => setShowReceipt(false)}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
