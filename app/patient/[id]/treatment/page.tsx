"use client"

import { use, useState } from "react"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { treatmentPlans, patients } from "@/lib/mock-data"

const toothLayout = [
  { numbers: [18, 17, 16, 15, 14, 13, 12, 11], label: "Upper Right" },
  { numbers: [21, 22, 23, 24, 25, 26, 27, 28], label: "Upper Left" },
  { numbers: [48, 47, 46, 45, 44, 43, 42, 41], label: "Lower Right" },
  { numbers: [31, 32, 33, 34, 35, 36, 37, 38], label: "Lower Left" },
]

function ToothChartView({ treatedTeeth }: { treatedTeeth: number[] }) {
  return (
    <div className="space-y-4">
      {toothLayout.map((quadrant, qi) => (
        <div key={qi}>
          <span className="text-xs text-muted-foreground mb-1 block">{quadrant.label}</span>
          <div className="flex gap-1.5">
            {quadrant.numbers.map((num) => {
              const isTreated = treatedTeeth.includes(num)
              return (
                <div
                  key={num}
                  className={`flex size-8 items-center justify-center border text-xs font-mono font-bold
                    ${isTreated ? "bg-primary/20 text-primary border-primary" : "bg-card text-muted-foreground border-border"}
                  `}
                >
                  {num}
                </div>
              )
            })}
          </div>
        </div>
      ))}
      <div className="flex items-center gap-3 text-xs pt-2 border-t border-border">
        <div className="flex items-center gap-1">
          <div className="size-3 border border-primary bg-primary/20" />
          <span>Treated/In Progress</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="size-3 border border-border" />
          <span>Untreated</span>
        </div>
      </div>
    </div>
  )
}

export default function PatientTreatmentPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const patient = patients.find((p) => p.id === id)

  const plans = treatmentPlans.filter((tp) => tp.patientId === id)
  const allTreatedTeeth = plans.flatMap((tp) => tp.toothNumbers)
  // Include teeth from completed sittings
  const completedTeeth = plans
    .filter((tp) => tp.completedSittings > 0)
    .flatMap((tp) => tp.toothNumbers)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          Treatment Plans
        </h1>
        <p className="text-sm text-muted-foreground">
          Track your ongoing and completed treatments.
        </p>
      </div>

      <Tabs defaultValue="plans">
        <TabsList>
          <TabsTrigger value="plans">Active Plans</TabsTrigger>
          <TabsTrigger value="tooth-chart">Tooth Chart</TabsTrigger>
        </TabsList>

        <TabsContent value="plans" className="pt-4 space-y-4">
          {plans.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-sm text-muted-foreground">No treatment plans yet.</p>
              </CardContent>
            </Card>
          ) : (
            plans.map((tp) => (
              <Card key={tp.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm">{tp.title}</CardTitle>
                      <CardDescription>
                        {tp.doctorName} &middot; Tooth #{tp.toothNumbers.join(", #")}
                      </CardDescription>
                    </div>
                    <Badge
                      variant={
                        tp.status === "active"
                          ? "default"
                          : tp.status === "completed"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {tp.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{tp.description}</p>

                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>
                        Sitting {tp.completedSittings} of {tp.totalSittings}
                      </span>
                      <span>
                        {Math.round((tp.completedSittings / tp.totalSittings) * 100)}%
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
                  </div>

                  {/* Sitting list */}
                  <div className="space-y-1 pt-1">
                    {Array.from({ length: tp.totalSittings }, (_, i) => i + 1).map(
                      (sitting) => (
                        <div
                          key={sitting}
                          className="flex items-center gap-2 py-1"
                        >
                          <div
                            className={`size-4 flex items-center justify-center text-[8px] font-bold
                              ${sitting <= tp.completedSittings
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                              }`}
                          >
                            {sitting <= tp.completedSittings ? "✓" : sitting}
                          </div>
                          <span
                            className={`text-xs ${
                              sitting <= tp.completedSittings
                                ? "text-foreground"
                                : "text-muted-foreground"
                            }`}
                          >
                            Sitting {sitting}
                            {sitting <= tp.completedSittings
                              ? " — Completed"
                              : sitting === tp.completedSittings + 1
                                ? " — Next"
                                : ""}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="tooth-chart" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Dental Chart (FDI Notation)</CardTitle>
              <CardDescription>
                Highlighted teeth indicate treated or in-progress treatments.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ToothChartView treatedTeeth={allTreatedTeeth} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
