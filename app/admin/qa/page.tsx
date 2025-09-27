"use client"

import { useState } from "react"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Search, Edit, Calendar, User, MessageCircle, CheckCircle } from "lucide-react"

interface QAItem {
  id: string
  collegeName: string
  question: string
  answer?: string
  askedBy: string
  askedAt: string
  status: "pending" | "answered"
  category: string
}

export default function QAManagementPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedItem, setSelectedItem] = useState<QAItem | null>(null)
  const [answerText, setAnswerText] = useState("")

  const qaItems: QAItem[] = [
    {
      id: "1",
      collegeName: "IIT Delhi",
      question: "What is the placement percentage for Computer Science?",
      askedBy: "Student123",
      askedAt: "2024-01-15T09:00:00Z",
      status: "pending",
      category: "placement",
    },
    {
      id: "2",
      collegeName: "BITS Pilani",
      question: "Are there any scholarship opportunities available?",
      answer: "Yes, we offer merit-based scholarships and need-based financial aid. Please check our website for detailed criteria.",
      askedBy: "Parent456",
      askedAt: "2024-01-14T11:30:00Z",
      status: "answered",
      category: "fees",
    },
    {
      id: "3",
      collegeName: "IIT Bombay",
      question: "What are the hostel facilities like?",
      askedBy: "Student789",
      askedAt: "2024-01-13T14:20:00Z",
      status: "pending",
      category: "facilities",
    },
  ]

  const handleAnswerQuestion = (qaId: string, answer: string) => {
    console.log(`Answer question ${qaId}:`, answer)
    setSelectedItem(null)
    setAnswerText("")
  }

  const filteredQA = qaItems.filter((qa) => {
    const matchesSearch =
      qa.collegeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      qa.question.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  const pendingCount = qaItems.filter(q => q.status === "pending").length
  const answeredCount = qaItems.filter(q => q.status === "answered").length

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar currentPath="/admin/qa" />
      
      <div className="flex-1 p-8">
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">Q&A Management</h1>
            <p className="text-muted-foreground">Answer student questions and manage Q&A content</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Pending Questions</p>
                    <p className="text-2xl font-bold text-orange-600">{pendingCount}</p>
                  </div>
                  <MessageCircle className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Answered Questions</p>
                    <p className="text-2xl font-bold text-green-600">{answeredCount}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Questions</p>
                    <p className="text-2xl font-bold">{qaItems.length}</p>
                  </div>
                  <MessageCircle className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search */}
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Q&A List */}
          <div className="space-y-4">
            {filteredQA.map((qa) => (
              <Card key={qa.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{qa.collegeName}</CardTitle>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {qa.askedBy}
                        </span>
                        <Badge variant="secondary">{qa.category}</Badge>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(qa.askedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <Badge variant={qa.status === "answered" ? "default" : "secondary"}>
                      {qa.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <MessageCircle className="h-4 w-4" />
                      Question
                    </h4>
                    <p className="text-sm">{qa.question}</p>
                  </div>

                  {qa.answer && (
                    <div className="bg-green-50 p-3 rounded-lg">
                      <h4 className="font-medium text-green-700 mb-2">Answer</h4>
                      <p className="text-sm">{qa.answer}</p>
                    </div>
                  )}

                  {qa.status === "pending" && (
                    <div className="pt-4 border-t">
                      <Button size="sm" onClick={() => setSelectedItem(qa)} variant="outline">
                        <Edit className="h-4 w-4 mr-2" />
                        Answer Question
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Answer Modal */}
          {selectedItem && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
              <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
                <CardHeader>
                  <CardTitle>Answer Question</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <h4 className="font-medium mb-2">Question</h4>
                    <p className="text-sm">{selectedItem.question}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Your Answer</label>
                    <Textarea
                      value={answerText}
                      onChange={(e) => setAnswerText(e.target.value)}
                      placeholder="Provide a helpful answer..."
                      rows={4}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleAnswerQuestion(selectedItem.id, answerText)}
                      className="flex-1"
                      disabled={!answerText.trim()}
                    >
                      Submit Answer
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedItem(null)
                        setAnswerText("")
                      }}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}