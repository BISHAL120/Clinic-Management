"use client"

import { useState } from "react"
import {
  Plus,
  MagnifyingGlass,
  Funnel,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { services, servicePackages, fmtCurrency } from "@/lib/mock-data"
import Link from "next/link"

const categories = [...new Set(services.map((s) => s.category))]

export default function ServicesPage() {
  const [search, setSearch] = useState("")
  const [catFilter, setCatFilter] = useState("all")

  const filtered = services.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase())
    const matchesCat = catFilter === "all" || s.category === catFilter
    return matchesSearch && matchesCat
  })

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Services
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage treatments, procedures, and packages.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" render={<Link href="/services/new" />}>
            <Plus className="size-4" />
            Add Service
          </Button>
        </div>
      </div>

      <Tabs defaultValue="services">
        <TabsList>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="packages">Packages</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
        </TabsList>

        <TabsContent value="services" className="space-y-4 pt-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <MagnifyingGlass className="absolute left-0 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search services..."
                className="pl-6"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={catFilter} onValueChange={(v) => v && setCatFilter(v)}>
              <SelectTrigger className="w-44">
                <Funnel className="size-3.5" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Service Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((srv) => (
                    <TableRow key={srv.id}>
                      <TableCell className="font-mono text-xs">{srv.id}</TableCell>
                      <TableCell className="font-medium">{srv.name}</TableCell>
                      <TableCell><Badge variant="secondary">{srv.category}</Badge></TableCell>
                      <TableCell>{fmtCurrency(srv.price)}</TableCell>
                      <TableCell>{srv.duration} min</TableCell>
                      <TableCell>
                        <Badge variant={srv.isActive ? "default" : "destructive"}>
                          {srv.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="packages" className="pt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {servicePackages.map((pkg) => (
              <Card key={pkg.id}>
                <CardHeader>
                  <CardTitle>{pkg.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Regular Price</span>
                    <span className="text-sm line-through text-muted-foreground">
                      {fmtCurrency(pkg.price)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Package Price</span>
                    <span className="text-lg font-bold font-heading text-primary">
                      {fmtCurrency(Math.round(pkg.price * (1 - pkg.discountPercent / 100)))}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">You Save</span>
                    <Badge variant="default">{pkg.discountPercent}% OFF</Badge>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <span className="text-xs text-muted-foreground block mb-2">Included Services:</span>
                    <div className="flex flex-wrap gap-1">
                      {pkg.services.map((s) => {
                        const service = services.find((sv) => sv.id === s)
                        return service ? (
                          <Badge key={s} variant="secondary">{service.name}</Badge>
                        ) : null
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="categories" className="pt-4">
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {categories.map((cat) => {
                  const catServices = services.filter((s) => s.category === cat)
                  return (
                    <Card key={cat} size="sm">
                      <CardHeader>
                        <CardTitle className="text-sm">{cat}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold font-heading"><AnimatedNumber value={catServices.length} /></p>
                        <p className="text-xs text-muted-foreground">
                          From {fmtCurrency(Math.min(...catServices.map((s) => s.price)))} 
                        </p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
