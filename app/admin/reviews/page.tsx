"use client"

import { useState } from "react"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Star, Search, Check, X, Edit, Calendar, User, MessageCircle } from "lucide-react"

interface Review {
  id: string
  collegeName: string
  reviewerName: string
  course?: string
  rating: number
  pros: string
  cons?: string
  overallExperience?: string
  submittedAt: string
  status: "pending" | "approved" | "rejected"
  moderatedBy?: string
  moderatedAt?: string
  moderationNote?: string
}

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

export default function ReviewModerationPage() {
  const [activeTab, setActiveTab] = useState<"reviews" | "qa">("reviews")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "approved" | "rejected">("all")
  const [selectedItem, setSelectedItem] = useState<Review | QAItem | null>(null)
  const [moderationNote, setModerationNote] = useState("")

  // Mock data
  const reviews: Review[] = [
    {
      id: "1",
      collegeName: "IIT Delhi",
      reviewerName: "Rahul Sharma",
      course: "B.Tech Computer Science",
      rating: 4,
      pros: "Excellent faculty, great placement opportunities, strong alumni network",
      cons: "High competition, stressful environment",
      overallExperience: "Overall a great experience that prepared me well for my career",
      submittedAt: "2024-01-15T10:30:00Z",
      status: "pending",
    },
    {
      id: "2",
      collegeName: "BITS Pilani",
      reviewerName: "Priya Patel",
      course: "B.E. Electronics",
      rating: 5,
      pros: "Flexible curriculum, industry exposure, campus life",
      cons: "Expensive fees",
      submittedAt: "2024-01-14T15:45:00Z",
      status: "approved",
      moderatedBy: "Admin",
      moderatedAt: "2024-01-14T16:00:00Z",
    },
  ]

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
      answer:
        "Yes, we offer merit-based scholarships and need-based financial aid. Please check our website for detailed criteria.",
      askedBy: "Parent456",
      askedAt: "2024-01-14T11:30:00Z",
      status: "answered",
      category: "fees",
    },
  ]

  const handleModerateReview = (reviewId: string, action: "approve" | "reject") => {
    console.log(`${action} review ${reviewId}`, { moderationNote })
    setSelectedItem(null)
    setModerationNote("")
  }

  const handleAnswerQuestion = (qaId: string, answer: string) => {
    console.log(`Answer question ${qaId}:`, answer)
    setSelectedItem(null)
  }

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.collegeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.reviewerName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || review.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const filteredQA = qaItems.filter((qa) => {
    const matchesSearch =
      qa.collegeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      qa.question.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar currentPath="/admin/reviews" />
      
      <div className="flex-1 p-8">
        <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Review & Q&A Moderation</h1>
        <p className="text-muted-foreground">Moderate user reviews and answer questions</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab("reviews")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "reviews"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Reviews ({reviews.filter((r) => r.status === "pending").length} pending)
        </button>
        <button
          onClick={() => setActiveTab("qa")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "qa"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Q&A ({qaItems.filter((q) => q.status === "pending").length} pending)
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        {activeTab === "reviews" && (
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2 border border-input rounded-md bg-background"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        )}
      </div>

      {/* Content */}
      {activeTab === "reviews" ? (
        <div className="space-y-4">
          {filteredReviews.map((review) => (
            <Card key={review.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{review.collegeName}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {review.reviewerName}
                      </span>
                      {review.course && <Badge variant="secondary">{review.course}</Badge>}
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(review.submittedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <Badge
                      variant={
                        review.status === "approved"
                          ? "default"
                          : review.status === "rejected"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {review.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-green-700 mb-1">Pros</h4>
                  <p className="text-sm">{review.pros}</p>
                </div>
                {review.cons && (
                  <div>
                    <h4 className="font-medium text-red-700 mb-1">Cons</h4>
                    <p className="text-sm">{review.cons}</p>
                  </div>
                )}
                {review.overallExperience && (
                  <div>
                    <h4 className="font-medium mb-1">Overall Experience</h4>
                    <p className="text-sm">{review.overallExperience}</p>
                  </div>
                )}

                {review.status === "pending" && (
                  <div className="flex gap-2 pt-4 border-t">
                    <Button size="sm" onClick={() => setSelectedItem(review)} variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Moderate
                    </Button>
                  </div>
                )}

                {review.moderatedBy && (
                  <div className="text-xs text-muted-foreground pt-2 border-t">
                    Moderated by {review.moderatedBy} on {new Date(review.moderatedAt!).toLocaleDateString()}
                    {review.moderationNote && <div className="mt-1">Note: {review.moderationNote}</div>}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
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
                  <Badge variant={qa.status === "answered" ? "default" : "secondary"}>{qa.status}</Badge>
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
      )}

      {/* Moderation Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>{"rating" in selectedItem ? "Moderate Review" : "Answer Question"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {"rating" in selectedItem ? (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Moderation Note</label>
                    <Textarea
                      value={moderationNote}
                      onChange={(e) => setModerationNote(e.target.value)}
                      placeholder="Add a note about your moderation decision..."
                      rows={3}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={() => handleModerateReview(selectedItem.id, "approve")} className="flex-1">
                      <Check className="h-4 w-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      onClick={() => handleModerateReview(selectedItem.id, "reject")}
                      variant="destructive"
                      className="flex-1"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <h4 className="font-medium mb-2">Question</h4>
                    <p className="text-sm">{selectedItem.question}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Your Answer</label>
                    <Textarea
                      value={moderationNote}
                      onChange={(e) => setModerationNote(e.target.value)}
                      placeholder="Provide a helpful answer..."
                      rows={4}
                    />
                  </div>
                  <Button
                    onClick={() => handleAnswerQuestion(selectedItem.id, moderationNote)}
                    className="w-full"
                    disabled={!moderationNote.trim()}
                  >
                    Submit Answer
                  </Button>
                </>
              )}
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedItem(null)
                  setModerationNote("")
                }}
                className="w-full"
              >
                Cancel
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
        </div>
      </div>
    </div>
  )
}
