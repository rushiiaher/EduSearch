"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Plus, User, Calendar, CheckCircle } from "lucide-react"

interface QAItem {
  id: string
  question: string
  answer?: string
  askedBy: string
  askedAt: string
  answeredBy?: string
  answeredAt?: string
  status: "pending" | "answered"
  category: string
}

interface QASectionProps {
  collegeId: string
  qaItems: QAItem[]
}

export function QASection({ collegeId, qaItems }: QASectionProps) {
  const [showForm, setShowForm] = useState(false)
  const [question, setQuestion] = useState("")
  const [askerName, setAskerName] = useState("")
  const [category, setCategory] = useState("general")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const categories = [
    { value: "general", label: "General" },
    { value: "admission", label: "Admission" },
    { value: "fees", label: "Fees" },
    { value: "placement", label: "Placement" },
    { value: "facilities", label: "Facilities" },
    { value: "courses", label: "Courses" },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!question.trim() || !askerName.trim()) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubmitting(false)
    setQuestion("")
    setAskerName("")
    setShowForm(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <MessageCircle className="h-5 w-5" />
          Questions & Answers
        </h3>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          <Plus className="h-4 w-4 mr-2" />
          Ask Question
        </Button>
      </div>

      {/* Question Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Ask a Question</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Your Name *</label>
                  <Input value={askerName} onChange={(e) => setAskerName(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  >
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Your Question *</label>
                <Textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask anything about this college..."
                  rows={3}
                  required
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Question"}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Your question will be reviewed and answered by college representatives or verified students.
              </p>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Q&A List */}
      <div className="space-y-4">
        {qaItems.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center">
              <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No questions yet. Be the first to ask!</p>
            </CardContent>
          </Card>
        ) : (
          qaItems.map((item) => (
            <Card key={item.id}>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {/* Question */}
                  <div>
                    <div className="flex items-start gap-3 mb-2">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <User className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{item.askedBy}</span>
                          <Badge variant="secondary" className="text-xs">
                            {categories.find((c) => c.value === item.category)?.label}
                          </Badge>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(item.askedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed">{item.question}</p>
                      </div>
                    </div>
                  </div>

                  {/* Answer */}
                  {item.answer ? (
                    <div className="ml-6 pl-4 border-l-2 border-green-200">
                      <div className="flex items-start gap-3">
                        <div className="bg-green-100 p-2 rounded-full">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-green-700">
                              {item.answeredBy || "College Representative"}
                            </span>
                            <Badge variant="outline" className="text-xs border-green-200">
                              Verified Answer
                            </Badge>
                            {item.answeredAt && (
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(item.answeredAt).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                          <p className="text-sm leading-relaxed">{item.answer}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="ml-6 pl-4 border-l-2 border-gray-200">
                      <p className="text-sm text-muted-foreground italic">
                        Waiting for answer from college representative...
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
