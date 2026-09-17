"use client"

import { useState } from "react"
import Link from "next/link"
import { Tooth, Phone, Envelope } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { patients } from "@/lib/mock-data"

export default function PatientLoginPage() {
  const [method, setMethod] = useState<"phone" | "email">("phone")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [otp, setOtp] = useState("")
  const [step, setStep] = useState<"input" | "otp">("input")
  const [error, setError] = useState("")

  const handleSendOtp = () => {
    const identifier = method === "phone" ? phone : email
    if (!identifier) {
      setError("Please enter your credentials.")
      return
    }
    setError("")
    setStep("otp")
  }

  const handleVerifyOtp = () => {
    if (otp.length < 4) {
      setError("Invalid OTP.")
      return
    }
    // Find patient by phone or email
    const patient =
      method === "phone"
        ? patients.find((p) => p.phone.includes(phone))
        : patients.find((p) => p.email === email)

    if (patient) {
      setError("")
      window.location.href = `/patient/${patient.id}`
    } else {
      setError("No account found. Please contact reception.")
    }
  }

  return (
    <div className="min-h-svh flex items-center justify-center p-6 bg-muted/30">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-2">
            <div className="flex size-14 items-center justify-center bg-primary text-primary-foreground">
              <Tooth className="size-6" weight="bold" />
            </div>
          </div>
          <CardTitle>Patient Portal</CardTitle>
          <CardDescription>
            Sign in to view your records, book appointments, and more.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === "input" ? (
            <div className="space-y-4">
              <Tabs
                value={method}
                onValueChange={(v) => setMethod(v as "phone" | "email")}
              >
                <TabsList className="w-full">
                  <TabsTrigger value="phone" className="flex-1">
                    <Phone className="size-3.5" />
                    Phone
                  </TabsTrigger>
                  <TabsTrigger value="email" className="flex-1">
                    <Envelope className="size-3.5" />
                    Email
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="phone" className="pt-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Phone Number
                    </label>
                    <Input
                      placeholder="+880 17XX-XXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="email" className="pt-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      placeholder="patient@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </TabsContent>
              </Tabs>

              {error && (
                <p className="text-xs text-destructive font-medium">{error}</p>
              )}

              <Button className="w-full" onClick={handleSendOtp}>
                Send OTP
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Demo: Use <strong>{patients[0].phone}</strong> or{" "}
                <strong>{patients[0].email}</strong>
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Enter the 6-digit OTP sent to
                </p>
                <p className="text-sm font-medium">
                  {method === "phone" ? phone : email}
                </p>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                  OTP Code
                </label>
                <Input
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  className="text-center text-lg font-mono tracking-widest"
                />
              </div>

              {error && (
                <p className="text-xs text-destructive font-medium">{error}</p>
              )}

              <Button className="w-full" onClick={handleVerifyOtp}>
                Verify & Sign In
              </Button>

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setStep("input")}
                  className="text-primary hover:underline"
                >
                  Change number
                </button>
                <button
                  type="button"
                  className="text-muted-foreground hover:underline"
                >
                  Resend OTP
                </button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
