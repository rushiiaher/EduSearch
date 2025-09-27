import { Header } from "@/components/header"
import { ReviewList } from "@/components/review-list"
import { QASection } from "@/components/qa-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FilterSidebar } from "@/components/filter-sidebar"
import { Star, MessageSquare, ThumbsUp, Users } from "lucide-react"

const reviewStats = {
  totalReviews: 15420,
  averageRating: 4.2,
  ratingDistribution: [
    { stars: 5, count: 6234, percentage: 40 },
    { stars: 4, count: 4626, percentage: 30 },
    { stars: 3, count: 3084, percentage: 20 },
    { stars: 2, count: 924, percentage: 6 },
    { stars: 1, count: 552, percentage: 4 }
  ]
}

const topColleges = [
  { name: "IIT Delhi", rating: 4.8, reviews: 2847 },
  { name: "AIIMS Delhi", rating: 4.9, reviews: 1923 },
  { name: "ISB Hyderabad", rating: 4.7, reviews: 1456 },
  { name: "IIM Ahmedabad", rating: 4.6, reviews: 1234 }
]

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">College Reviews & Q&A</h1>
          <p className="text-muted-foreground text-lg max-w-3xl">
            Read authentic reviews from students and alumni. Get answers to your questions about colleges, courses, and campus life.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <FilterSidebar />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg mx-auto mb-2">
                    <MessageSquare className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold">{reviewStats.totalReviews.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Total Reviews</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center w-10 h-10 bg-yellow-100 rounded-lg mx-auto mb-2">
                    <Star className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div className="text-2xl font-bold">{reviewStats.averageRating}</div>
                  <div className="text-sm text-muted-foreground">Average Rating</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-lg mx-auto mb-2">
                    <ThumbsUp className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold">89%</div>
                  <div className="text-sm text-muted-foreground">Positive Reviews</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center w-10 h-10 bg-purple-100 rounded-lg mx-auto mb-2">
                    <Users className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="text-2xl font-bold">5.2K</div>
                  <div className="text-sm text-muted-foreground">Active Users</div>
                </CardContent>
              </Card>
            </div>

            {/* Rating Distribution */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Rating Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {reviewStats.ratingDistribution.map((rating) => (
                    <div key={rating.stars} className="flex items-center gap-4">
                      <div className="flex items-center gap-1 w-16">
                        <span className="text-sm font-medium">{rating.stars}</span>
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      </div>
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${rating.percentage}%` }}
                        />
                      </div>
                      <div className="text-sm text-muted-foreground w-16 text-right">
                        {rating.count.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Reviewed Colleges */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Top Reviewed Colleges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {topColleges.map((college, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{college.name}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span>{college.rating}</span>
                          </div>
                          <span>•</span>
                          <span>{college.reviews.toLocaleString()} reviews</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">View</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews and Q&A Tabs */}
            <Tabs defaultValue="reviews" className="w-full">
              <div className="flex items-center justify-between mb-6">
                <TabsList>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                  <TabsTrigger value="qa">Q&A</TabsTrigger>
                </TabsList>
                <div className="flex gap-2">
                  <Button variant="outline">Write Review</Button>
                  <Button>Ask Question</Button>
                </div>
              </div>

              <TabsContent value="reviews">
                <ReviewList reviews={[
                  {
                    id: "1",
                    name: "Rahul Sharma",
                    course: "Computer Science",
                    graduationYear: "2023",
                    rating: 4,
                    pros: "Excellent faculty and great placement opportunities. The campus infrastructure is top-notch.",
                    cons: "Heavy workload and competitive environment can be stressful.",
                    overallExperience: "Overall a great experience that prepared me well for my career.",
                    submittedAt: "2024-01-15",
                    helpful: 12,
                    notHelpful: 2
                  },
                  {
                    id: "2",
                    name: "Priya Patel",
                    course: "MBA",
                    graduationYear: "2022",
                    rating: 5,
                    pros: "Amazing networking opportunities and industry connections. Professors are very experienced.",
                    cons: "Expensive fees but worth the investment.",
                    overallExperience: "Life-changing experience that opened many doors.",
                    submittedAt: "2024-01-10",
                    helpful: 18,
                    notHelpful: 1
                  }
                ]} />
              </TabsContent>

              <TabsContent value="qa">
                <QASection />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}