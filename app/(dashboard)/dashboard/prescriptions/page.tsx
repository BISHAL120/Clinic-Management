"use client"

import { useState } from "react"
import { MagnifyingGlass } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs"
import {
  prescriptions,
  treatmentPlans,
  fmtCurrency,
  statusVariant,
} from "@/lib/mock-data"

const toothLayout = [
  { numbers: [18, 17, 16, 15, 14, 13, 12, 11], label: "Upper Right" },
  { numbers: [21, 22, 23, 24, 25, 26, 27, 28], label: "Upper Left" },
  { numbers: [48, 47, 46, 45, 44, 43, 42, 41], label: "Lower Right" },
  { numbers: [31, 32, 33, 34, 35, 36, 37, 38], label: "Lower Left" },
]

const treatedTeeth = [16, 36]

const quadrantColors = [
  "border-blue-400 text-blue-600 dark:text-blue-400",
  "border-emerald-400 text-emerald-600 dark:text-emerald-400",
  "border-amber-400 text-amber-600 dark:text-amber-400",
  "border-rose-400 text-rose-600 dark:text-rose-400",
]

function ToothChart({ highlightedTeeth = treatedTeeth }: { highlightedTeeth?: number[] }) {
  return (
    <div className="space-y-4">
      {toothLayout.map((quadrant, qi) => (
        <div key={qi}>
          <div className="text-xs text-muted-foreground mb-1.5">{quadrant.label}</div>
          <div className="flex gap-1.5">
            {quadrant.numbers.map((num) => {
              const isTreated = highlightedTeeth.includes(num)
              return (
                <div
                  key={num}
                  className={`flex size-8 items-center justify-center border text-xs font-mono font-bold cursor-pointer transition-colors
                    ${isTreated
                      ? "bg-primary/20 text-primary border-primary"
                      : "bg-card text-muted-foreground border-border hover:border-foreground/30"
                    }
                    ${quadrantColors[qi]}
                  `}
                  title={`Tooth #${num}`}
                >
                  {num}
                </div>
              )
            })}
          </div>
        </div>
      ))}
      <div className="flex items-center gap-3 text-xs text-muted-foreground pt-2 border-t border-border">
        <div className="flex items-center gap-1">
          <div className="size-3 border border-primary bg-primary/20" />
          <span>Treated/Planned</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="size-3 border border-border" />
          <span>Untreated</span>
        </div>
      </div>
    </div>
  )
}

export default function PrescriptionsPage() {
  const [search, setSearch] = useState("")

  const filtered = prescriptions.filter((p) => {
    const q = search.toLowerCase()
    return (
      p.patientName.toLowerCase().includes(q) ||
      p.doctorName.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q)
    )
  })

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
            Prescriptions & Records
          </h1>
          <p className="text-sm text-muted-foreground">
            Digital prescriptions, treatment plans, and tooth chart.
          </p>
        </div>
        <Button>New Prescription</Button>
      </div>

      <Tabs defaultValue="prescriptions">
        <TabsList>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="treatment-plans">Treatment Plans</TabsTrigger>
          <TabsTrigger value="tooth-chart">Tooth Chart</TabsTrigger>
        </TabsList>

        <TabsContent value="prescriptions" className="space-y-4 pt-4">
          <div className="relative max-w-sm">
            <MagnifyingGlass className="absolute left-0 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search prescriptions..."
              className="pl-6"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 gap-4">
            {filtered.map((prs) => (
              <Card key={prs.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm">{prs.patientName}</CardTitle>
                      <CardDescription>
                        {prs.date} &middot; Dr. {prs.doctorName}
                      </CardDescription>
                    </div>
                    <Badge variant="secondary">{prs.id}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <span className="text-xs text-muted-foreground block mb-1">Diagnosis</span>
                      <p className="text-sm">{prs.diagnosis}</p>
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground block mb-1">Medicines</span>
                      <ul className="text-sm space-y-0.5">
                        {prs.medicines.map((m, i) => (
                          <li key={i} className="text-muted-foreground">
                            {m.name} — {m.dosage}, {m.timing}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground block mb-1">Follow-up</span>
                      <p className="text-sm">{prs.followUpDate}</p>
                      {prs.labTests.length > 0 && (
                        <>
                          <span className="text-xs text-muted-foreground block mt-2 mb-1">Lab Tests</span>
                          <div className="flex flex-wrap gap-1">
                            {prs.labTests.map((lt) => (
                              <Badge key={lt} variant="secondary">{lt}</Badge>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="treatment-plans" className="pt-4 space-y-4">
          {treatmentPlans.map((tp) => (
            <Card key={tp.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-sm">{tp.title}</CardTitle>
                    <CardDescription>
                      {tp.patientName} &middot; {tp.doctorName} &middot; Tooth #{tp.toothNumbers.join(", #")}
                    </CardDescription>
                  </div>
                  <Badge variant={tp.status === "active" ? "default" : "secondary"}>
                    {tp.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">{tp.description}</p>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground">
                    Progress: {tp.completedSittings} of {tp.totalSittings} sittings completed
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {tp.startDate} — {tp.estimatedEndDate}
                  </span>
                </div>
                <div className="w-full bg-muted h-2">
                  <div
                    className="bg-primary h-2 transition-all"
                    style={{
                      width: `${(tp.completedSittings / tp.totalSittings) * 100}%`,
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="tooth-chart" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Interactive Tooth Chart (FDI Notation)</CardTitle>
              <CardDescription>
                Click on teeth to mark treated/planned. Highlighted teeth indicate active treatment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ToothChart />
              <div className="mt-6 pt-4 border-t border-border">
                <h3 className="text-sm font-semibold tracking-wider uppercase mb-3">Legend</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="size-4 border-2 border-blue-400 rounded-full" />
                    <span>Upper Right (1x)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="size-4 border-2 border-emerald-400 rounded-full" />
                    <span>Upper Left (2x)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="size-4 border-2 border-amber-400 rounded-full" />
                    <span>Lower Right (4x)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="size-4 border-2 border-rose-400 rounded-full" />
                    <span>Lower Left (3x)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
