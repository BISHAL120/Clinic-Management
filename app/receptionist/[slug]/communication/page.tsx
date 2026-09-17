"use client"

import { use, useState } from "react"
import {
  ChatText,
  Phone,
  Clock,
  User,
  Warning,
} from "@phosphor-icons/react"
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
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { queueEntries, staff } from "@/lib/mock-data"

const smsTemplates = [
  {
    id: "tmpl-001",
    name: "Doctor Running Late",
    body: "Dear {patient}, your appointment with {doctor} at {time} has been delayed. The doctor is currently running late. We apologize for the inconvenience. - CityCare Reception",
  },
  {
    id: "tmpl-002",
    name: "Reminder - Tomorrow's Appointment",
    body: "Dear {patient}, this is a reminder of your appointment with {doctor} tomorrow at {time}. Please arrive 10 minutes early. - CityCare Reception",
  },
  {
    id: "tmpl-003",
    name: "Follow-up Due",
    body: "Dear {patient}, you have a pending follow-up appointment with {doctor}. Please call the clinic to schedule. - CityCare Reception",
  },
  {
    id: "tmpl-004",
    name: "Payment Reminder",
    body: "Dear {patient}, you have an outstanding balance of {amount}. Please settle at your earliest convenience. - CityCare Reception",
  },
]

export default function ReceptionistCommunicationPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [messageBody, setMessageBody] = useState("")
  const [recipient, setRecipient] = useState("")

  const member = staff.find((s) => s.id === slug)
  const today = "2025-07-15"
  const todayQueue = queueEntries.filter((q) =>
    q.arrivedAt.startsWith(today)
  )

  const handleTemplateSelect = (templateId: string) => {
    const template = smsTemplates.find((t) => t.id === templateId)
    if (template) {
      setMessageBody(template.body)
      setSelectedTemplate(templateId)
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-lg font-heading font-semibold tracking-wider uppercase">
          Communication
        </h1>
        <p className="text-sm text-muted-foreground">
          Send SMS reminders and notifications to patients
        </p>
      </div>

      <Tabs defaultValue="send-sms">
        <TabsList>
          <TabsTrigger value="send-sms">Send SMS</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="sent">Sent Messages</TabsTrigger>
        </TabsList>

        <TabsContent value="send-sms" className="pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Compose Message</CardTitle>
                <CardDescription>
                  Send an SMS to a patient
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Recipient
                  </label>
                  <Select
                    value={recipient}
                    onValueChange={(v) => v && setRecipient(v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient..." />
                    </SelectTrigger>
                    <SelectContent>
                      {todayQueue.map((q) => (
                        <SelectItem key={q.patientId} value={q.patientId}>
                          {q.patientName} &middot; {q.patientPhone}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                    Message
                  </label>
                  <Textarea
                    placeholder="Type your message..."
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    rows={5}
                    className="resize-none"
                  />
                  <p className="text-[10px] text-muted-foreground text-right">
                    {messageBody.length}/160 characters
                  </p>
                </div>
                <Button className="w-full">
                  <ChatText className="size-4" />
                  Send SMS
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Quick Templates</CardTitle>
                  <CardDescription>
                    Use a pre-written template
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {smsTemplates.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleTemplateSelect(t.id)}
                      className={`w-full text-left p-3 rounded-md border text-sm transition-colors ${
                        selectedTemplate === t.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-muted-foreground"
                      }`}
                    >
                      <p className="font-medium">{t.name}</p>
                      <p className="text-xs text-muted-foreground truncate mt-1">
                        {t.body}
                      </p>
                    </button>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="templates" className="pt-4">
          <div className="space-y-3">
            {smsTemplates.map((t) => (
              <Card key={t.id} size="sm">
                <CardHeader>
                  <CardTitle className="text-sm">{t.name}</CardTitle>
                  <CardDescription className="mt-1 whitespace-pre-wrap">
                    {t.body}
                  </CardDescription>
                  <Button
                    size="xs"
                    variant="outline"
                    className="mt-2"
                    onClick={() => handleTemplateSelect(t.id)}
                  >
                    <ChatText className="size-3" />
                    Use Template
                  </Button>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sent" className="pt-4">
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <ChatText className="size-8 mx-auto mb-3 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  No messages sent yet today.
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Sent message history will appear here.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
