"use client"

import { useState } from "react"
import Link from "next/link"
import { Tooth, Eye, EyeSlash, User } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { staff } from "@/lib/mock-data"

export default function ReceptionistLoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loggedIn, setLoggedIn] = useState(false)
  const [error, setError] = useState("")
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null)

  const handleLogin = () => {
    const member = staff.find(
      (s) => s.email === email && s.role === "Receptionist" && s.isActive
    )
    if (member && password.length >= 4) {
      setSelectedStaff(member.id)
      setLoggedIn(true)
      setError("")
    } else {
      setError("Invalid credentials or account inactive.")
    }
  }

  if (loggedIn && selectedStaff) {
    const receptionists = staff.filter(
      (s) => s.role === "Receptionist" && s.isActive
    )

    return (
      <div className="min-h-svh flex items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-4">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex size-14 items-center justify-center bg-primary text-primary-foreground">
              <Tooth className="size-6" weight="bold" />
            </div>
            <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
              Select Reception Staff
            </h1>
            <p className="text-sm text-muted-foreground">
              Choose your profile to access the front desk panel.
            </p>
          </div>
          <div className="space-y-2">
            {receptionists.map((member) => (
              <Link key={member.id} href={`/receptionist/${member.id}`}>
                <Card
                  size="sm"
                  className="hover:ring-2 hover:ring-primary transition-all cursor-pointer"
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center bg-primary/10 text-primary font-bold font-heading text-sm">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <CardTitle className="text-sm">{member.name}</CardTitle>
                        <CardDescription>
                          {member.role} &middot; {member.shift}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
          <Button
            variant="ghost"
            className="w-full"
            onClick={() => {
              setLoggedIn(false)
              setSelectedStaff(null)
              setEmail("")
              setPassword("")
            }}
          >
            Back to Login
          </Button>
        </div>
      </div>
    )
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
          <CardTitle>Receptionist Login</CardTitle>
          <CardDescription>
            Sign in with your staff credentials to access the front desk panel.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                Email
              </label>
              <Input
                type="email"
                placeholder="receptionist@clinic.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-8"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeSlash className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>
            {error && (
              <p className="text-xs text-destructive font-medium">{error}</p>
            )}
            <Button className="w-full" onClick={handleLogin}>
              <User className="size-4" />
              Sign In
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              Demo: Use <strong>shamima@clinic.com</strong> or{" "}
              <strong>momena@clinic.com</strong> with any 4+ char password.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
