"use client"

import { useState } from "react"
import {
  Plus,
  MagnifyingGlass,
  Funnel,
  WarningCircle,
} from "@phosphor-icons/react"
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
import { inventory, fmtCurrency } from "@/lib/mock-data"

export default function InventoryPage() {
  const [search, setSearch] = useState("")
  const [catFilter, setCatFilter] = useState("all")

  const categories = [...new Set(inventory.map((i) => i.category))]

  const filtered = inventory.filter((item) => {
    const q = search.toLowerCase()
    const matchesSearch = item.name.toLowerCase().includes(q)
    const matchesCat = catFilter === "all" || item.category === catFilter
    return matchesSearch && matchesCat
  })

  const lowStockItems = inventory.filter((i) => i.quantity <= i.minStock)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Inventory
          </h1>
          <p className="text-sm text-muted-foreground">
            Track consumables, medicines, and supplies with stock alerts.
          </p>
        </div>
        <Button>
          <Plus className="size-4" />
          Add Item
        </Button>
      </div>

      {lowStockItems.length > 0 && (
        <Card size="sm" className="border-destructive/30">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-destructive mb-2">
              <WarningCircle className="size-4" weight="fill" />
              <span className="text-sm font-semibold tracking-wider uppercase">
                Low Stock Alert — {lowStockItems.length} items need reorder
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {lowStockItems.map((item) => (
                <Badge key={item.id} variant="destructive">
                  {item.name} ({item.quantity} {item.unit})
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <MagnifyingGlass className="absolute left-0 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search inventory..."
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
        <CardHeader>
          <CardTitle>Stock Items ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Min. Stock</TableHead>
                <TableHead>Unit</TableHead>
                <TableHead>Unit Price</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Last Restocked</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((item) => {
                const isLow = item.quantity <= item.minStock
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{item.category}</Badge>
                    </TableCell>
                    <TableCell
                      className={`font-mono text-sm font-medium ${isLow ? "text-destructive" : ""}`}
                    >
                      {item.quantity}
                    </TableCell>
                    <TableCell className="text-muted-foreground font-mono text-xs">
                      {item.minStock}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{item.unit}</TableCell>
                    <TableCell className="font-mono text-xs">{fmtCurrency(item.unitPrice)}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{item.supplier}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{item.lastRestocked}</TableCell>
                    <TableCell>
                      {isLow ? (
                        <Badge variant="destructive">Low Stock</Badge>
                      ) : (
                        <Badge variant="default">In Stock</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
