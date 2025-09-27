"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ThumbsUp, ThumbsDown, User, Calendar } from "lucide-react"

interface Review {
  id: string
  name: string
  course?: string
  graduationYear?: string
  rating: number
  pros: string
  cons?: string
  overallExperience?: string
  submittedAt: string
  helpful: number
  notHelpful: number
}

interface ReviewListProps {
  reviews: Review[]
  showAll?: boolean
}

export function ReviewList({ reviews = [], showAll = false }: ReviewListProps) {
  const [displayCount, setDisplayCount] = useState(showAll ? reviews.length : 3)
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, "helpful" | "not-helpful" | null>>({})

  const handleHelpfulVote = (reviewId: string, type: "helpful" | "not-helpful") => {
    setHelpfulVotes((prev) => ({
      ...prev,
      [reviewId]: prev[reviewId] === type ? null : type,
    }))
  }

  const displayedReviews = reviews.slice(0, displayCount)

  if (reviews.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No reviews yet. Be the first to share your experience!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {displayedReviews.map((review) => (
        <Card key={review.id}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold">{review.name}</h4>
                  {review.course && (
                    <Badge variant="secondary" className="text-xs">
                      {review.course}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="ml-1 font-medium">{review.rating}/5</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(review.submittedAt).toLocaleDateString()}
                  </div>
                  {review.graduationYear && <span>Class of {review.graduationYear}</span>}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Pros */}
            <div>
              <h5 className="font-medium text-green-700 mb-2 flex items-center gap-1">
                <ThumbsUp className="h-4 w-4" />
                Pros
              </h5>
              <p className="text-sm leading-relaxed">{review.pros}</p>
            </div>

            {/* Cons */}
            {review.cons && (
              <div>
                <h5 className="font-medium text-red-700 mb-2 flex items-center gap-1">
                  <ThumbsDown className="h-4 w-4" />
                  Cons
                </h5>
                <p className="text-sm leading-relaxed">{review.cons}</p>
              </div>
            )}

            {/* Overall Experience */}
            {review.overallExperience && (
              <div>
                <h5 className="font-medium mb-2">Overall Experience</h5>
                <p className="text-sm leading-relaxed">{review.overallExperience}</p>
              </div>
            )}

            {/* Helpful Votes */}
            <div className="flex items-center gap-4 pt-2 border-t">
              <span className="text-sm text-muted-foreground">Was this review helpful?</span>
              <div className="flex gap-2">
                <Button
                  variant={helpfulVotes[review.id] === "helpful" ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleHelpfulVote(review.id, "helpful")}
                  className="text-xs"
                >
                  <ThumbsUp className="h-3 w-3 mr-1" />
                  Yes ({review.helpful})
                </Button>
                <Button
                  variant={helpfulVotes[review.id] === "not-helpful" ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleHelpfulVote(review.id, "not-helpful")}
                  className="text-xs"
                >
                  <ThumbsDown className="h-3 w-3 mr-1" />
                  No ({review.notHelpful})
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {!showAll && reviews.length > displayCount && (
        <div className="text-center">
          <Button variant="outline" onClick={() => setDisplayCount((prev) => Math.min(prev + 3, reviews.length))}>
            Load More Reviews ({reviews.length - displayCount} remaining)
          </Button>
        </div>
      )}
    </div>
  )
}
