"use client"

import { use, useState } from "react"
import Link from "next/link"
import {
  Funnel,
  MagnifyingGlass,
  Plus,
  User,
  Users,
  Phone,
} from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { patients, staff } from "@/lib/mock-data"

export default function ReceptionistPatientsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const [search, setSearch] = useState("")
  const [familyFilter, setFamilyFilter] = useState("all")

  const member = staff.find((s) => s.id === slug)

  const filtered = patients.filter((p) => {
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.phone.includes(search) ||
      p.patientId.toLowerCase().includes(search.toLowerCase())
    const matchesFamily =
      familyFilter === "all" || p.familyCode === familyFilter
    return matchesSearch && matchesFamily
  })

  const familyCodes = [...new Set(patients.map((p) => p.familyCode).filter(Boolean))]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Patient Directory
          </h1>
          <p className="text-sm text-muted-foreground">
            View, search, and manage patient profiles
          </p>
        </div>
        <Button render={<Link href={`/receptionist/${slug}/patients/new`} />}>
          <Plus className="size-4" />
          Register New
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, phone, or MRN..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={familyFilter}
          onValueChange={(v) => v && setFamilyFilter(v)}
        >
          <SelectTrigger className="w-40">
            <Users className="size-3.5" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Families</SelectItem>
            {familyCodes.map((code) => (
              <SelectItem key={code} value={code}>
                {code}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <p className="text-center text-muted-foreground">No patients found.</p>
            </CardContent>
          </Card>
        ) : (
          filtered.map((p) => (
            <Card key={p.id} size="sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center bg-primary/10 text-primary font-bold font-heading text-sm">
                      {p.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <CardTitle className="text-sm">{p.name}</CardTitle>
                      <CardDescription>
                        {p.patientId} &middot;{" "}
                        <span className="inline-flex items-center gap-1">
                          <Phone className="size-3" />
                          {p.phone}
                        </span>{" "}
                        &middot; {p.gender} &middot; {p.bloodGroup}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {p.familyCode && (
                      <Badge variant="secondary" size="sm">
                        <Users className="size-2.5" weight="fill" />
                        {p.familyCode}
                      </Badge>
                    )}
                    <Badge variant="outline" size="sm">
                      {new Date(p.registeredDate).toLocaleDateString("en-BD")}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
