import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, TrendingUp, Eye, Search, BookOpen } from "lucide-react"

const newsArticles = [
  {
    id: 1,
    title: "NEET 2025: Important Changes in Exam Pattern Announced",
    excerpt: "NTA announces significant changes to NEET exam pattern for 2025, including new question types and marking scheme modifications.",
    category: "Exam Updates",
    publishedAt: "2 hours ago",
    readTime: "3 min read",
    views: "12.5K",
    image: "/placeholder.jpg",
    trending: true,
    author: "Education Desk"
  },
  {
    id: 2,
    title: "IIT Admissions 2025: New Reservation Policy Implemented",
    excerpt: "Indian Institutes of Technology announce new reservation policy for 2025 admissions, affecting seat distribution across categories.",
    category: "Admissions",
    publishedAt: "5 hours ago",
    readTime: "4 min read",
    views: "8.3K",
    image: "/placeholder.jpg",
    trending: true,
    author: "Policy Reporter"
  },
  {
    id: 3,
    title: "Top 10 Engineering Colleges Launch New AI Programs",
    excerpt: "Leading engineering institutions across India introduce specialized Artificial Intelligence programs to meet industry demand.",
    category: "Course Updates",
    publishedAt: "1 day ago",
    readTime: "5 min read",
    views: "15.2K",
    image: "/placeholder.jpg",
    trending: false,
    author: "Tech Education"
  },
  {
    id: 4,
    title: "Medical College Fees: Supreme Court Guidelines Released",
    excerpt: "Supreme Court issues new guidelines for medical college fee structure, bringing relief to students and parents.",
    category: "Policy",
    publishedAt: "2 days ago",
    readTime: "6 min read",
    views: "22.1K",
    image: "/placeholder.jpg",
    trending: false,
    author: "Legal Correspondent"
  },
  {
    id: 5,
    title: "Scholarship Alert: ₹500 Crore Fund Announced for Rural Students",
    excerpt: "Government announces massive scholarship fund to support students from rural backgrounds pursuing higher education.",
    category: "Scholarships",
    publishedAt: "3 days ago",
    readTime: "4 min read",
    views: "18.7K",
    image: "/placeholder.jpg",
    trending: false,
    author: "Education Policy"
  },
  {
    id: 6,
    title: "Placement Season 2025: Record-Breaking Offers at Top B-Schools",
    excerpt: "Leading business schools report highest-ever placement packages as companies compete for top talent.",
    category: "Placements",
    publishedAt: "4 days ago",
    readTime: "7 min read",
    views: "25.4K",
    image: "/placeholder.jpg",
    trending: false,
    author: "Career Desk"
  }
]

const categories = ["All", "Exam Updates", "Admissions", "Course Updates", "Policy", "Scholarships", "Placements"]

const trendingTopics = [
  "NEET 2025", "JEE Main", "CUET", "Medical Admissions", "Engineering Colleges", 
  "MBA Admissions", "Scholarship Updates", "Education Policy"
]

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Education News & Updates</h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Stay updated with the latest news, policy changes, exam updates, and admission notifications 
            from the education sector across India.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search Bar */}
            <Card className="mb-8">
              <CardContent className="p-3">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search news articles..." 
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Category Tabs */}
            <Tabs defaultValue="all" className="mb-8">
              <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7">
                {categories.map((category) => (
                  <TabsTrigger 
                    key={category} 
                    value={category.toLowerCase().replace(' ', '-')}
                    className="text-xs"
                  >
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="all" className="space-y-6">
                {/* Featured/Trending News */}
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Trending Now
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {newsArticles.filter(article => article.trending).map((article) => (
                      <Card key={article.id} className="hover:shadow-lg transition-shadow">
                        <div className="aspect-video bg-muted rounded-t-lg"></div>
                        <CardContent className="p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <Badge variant="destructive" className="text-xs">TRENDING</Badge>
                            <Badge variant="outline" className="text-xs">{article.category}</Badge>
                          </div>
                          <h3 className="font-bold text-lg mb-2 line-clamp-2">{article.title}</h3>
                          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{article.excerpt}</p>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <div className="flex items-center gap-4">
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {article.publishedAt}
                              </span>
                              <span className="flex items-center gap-1">
                                <BookOpen className="h-3 w-3" />
                                {article.readTime}
                              </span>
                              <span className="flex items-center gap-1">
                                <Eye className="h-3 w-3" />
                                {article.views}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* All News */}
                <div>
                  <h2 className="text-2xl font-bold mb-4">Latest News</h2>
                  <div className="space-y-6">
                    {newsArticles.map((article) => (
                      <Card key={article.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex gap-6">
                            <div className="w-48 h-32 bg-muted rounded-lg flex-shrink-0"></div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline" className="text-xs">{article.category}</Badge>
                                {article.trending && (
                                  <Badge variant="destructive" className="text-xs">TRENDING</Badge>
                                )}
                              </div>
                              <h3 className="font-bold text-xl mb-2">{article.title}</h3>
                              <p className="text-muted-foreground mb-4">{article.excerpt}</p>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <span>By {article.author}</span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {article.publishedAt}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <BookOpen className="h-3 w-3" />
                                    {article.readTime}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Eye className="h-3 w-3" />
                                    {article.views}
                                  </span>
                                </div>
                                <Button variant="outline" size="sm">Read More</Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Load More */}
                <div className="text-center mt-8">
                  <Button variant="outline" size="lg">Load More Articles</Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {trendingTopics.map((topic, index) => (
                    <Badge key={index} variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card>
              <CardHeader>
                <CardTitle>Stay Updated</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Get the latest education news and updates delivered to your inbox.
                </p>
                <div className="space-y-2">
                  <Input placeholder="Enter your email" />
                  <Button className="w-full">Subscribe to Newsletter</Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" className="w-full justify-start">
                  Exam Notifications
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Admission Updates
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Policy Changes
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Scholarship Alerts
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  College Rankings
                </Button>
              </CardContent>
            </Card>

            {/* Recent Comments */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Discussions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm">
                  <p className="font-medium">NEET Pattern Changes</p>
                  <p className="text-muted-foreground text-xs">45 comments • 2 hours ago</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium">IIT Reservation Policy</p>
                  <p className="text-muted-foreground text-xs">23 comments • 5 hours ago</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium">Medical College Fees</p>
                  <p className="text-muted-foreground text-xs">67 comments • 1 day ago</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}