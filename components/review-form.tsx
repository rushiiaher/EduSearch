"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Star, User } from "lucide-react"

interface ReviewFormProps {
  collegeId: string
  onSubmit?: (review: any) => void
}

export function ReviewForm({ collegeId, onSubmit }: ReviewFormProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    course: "",
    graduationYear: "",
    pros: "",
    cons: "",
    overallExperience: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) return

    setIsSubmitting(true)

    const reviewData = {
      ...formData,
      rating,
      collegeId,
      submittedAt: new Date().toISOString(),
      status: "pending", // Will be moderated by admin
    }

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    onSubmit?.(reviewData)
    setIsSubmitting(false)

    // Reset form
    setFormData({
      name: "",
      course: "",
      graduationYear: "",
      pros: "",
      cons: "",
      overallExperience: "",
    })
    setRating(0)
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" />
          Write a Review
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Rating */}
          <div className="space-y-2">
            <Label>Overall Rating *</Label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className="p-1"
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  onClick={() => setRating(star)}
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= (hoveredRating || rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Your Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="course">Course Studied</Label>
              <Input
                id="course"
                value={formData.course}
                onChange={(e) => setFormData((prev) => ({ ...prev, course: e.target.value }))}
                placeholder="e.g., B.Tech Computer Science"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="graduationYear">Graduation Year</Label>
              <Input
                id="graduationYear"
                value={formData.graduationYear}
                onChange={(e) => setFormData((prev) => ({ ...prev, graduationYear: e.target.value }))}
                placeholder="e.g., 2023"
              />
            </div>
          </div>

          {/* Review Content */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pros">What did you like? (Pros) *</Label>
              <Textarea
                id="pros"
                value={formData.pros}
                onChange={(e) => setFormData((prev) => ({ ...prev, pros: e.target.value }))}
                placeholder="Share the positive aspects of your experience..."
                rows={3}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cons">What could be improved? (Cons)</Label>
              <Textarea
                id="cons"
                value={formData.cons}
                onChange={(e) => setFormData((prev) => ({ ...prev, cons: e.target.value }))}
                placeholder="Share areas that need improvement..."
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="overallExperience">Overall Experience</Label>
              <Textarea
                id="overallExperience"
                value={formData.overallExperience}
                onChange={(e) => setFormData((prev) => ({ ...prev, overallExperience: e.target.value }))}
                placeholder="Summarize your overall experience..."
                rows={3}
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting || rating === 0}>
            {isSubmitting ? "Submitting Review..." : "Submit Review"}
          </Button>

          <p className="text-sm text-muted-foreground">Your review will be moderated before being published.</p>
        </form>
      </CardContent>
    </Card>
  )
}
