import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, Eye, User, Search, TrendingUp, BookOpen } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "Complete Guide to JEE Main 2025: Preparation Strategy and Tips",
    excerpt: "Everything you need to know about JEE Main 2025 including exam pattern, syllabus, preparation tips, and important dates.",
    content: "JEE Main is one of the most competitive entrance exams in India...",
    category: "Exam Preparation",
    author: {
      name: "Dr. Rajesh Kumar",
      avatar: "/placeholder-user.jpg",
      bio: "Education Expert with 15+ years experience"
    },
    publishedAt: "2024-01-15",
    readTime: "8 min read",
    views: "25.4K",
    featured: true,
    tags: ["JEE Main", "Engineering", "Preparation", "Tips"]
  },
  {
    id: 2,
    title: "Top 10 Medical Colleges in India: Rankings and Admission Process",
    excerpt: "Comprehensive guide to the best medical colleges in India, their admission criteria, fees, and placement records.",
    content: "Medical education in India has evolved significantly...",
    category: "College Rankings",
    author: {
      name: "Dr. Priya Sharma",
      avatar: "/placeholder-user.jpg",
      bio: "Medical Education Consultant"
    },
    publishedAt: "2024-01-12",
    readTime: "12 min read",
    views: "18.7K",
    featured: true,
    tags: ["Medical", "MBBS", "Rankings", "Admissions"]
  },
  {
    id: 3,
    title: "MBA vs MS: Which Path Should You Choose After Engineering?",
    excerpt: "Detailed comparison between MBA and MS programs for engineering graduates, including career prospects and ROI.",
    content: "After completing engineering, many students face the dilemma...",
    category: "Career Guidance",
    author: {
      name: "Amit Patel",
      avatar: "/placeholder-user.jpg",
      bio: "Career Counselor and MBA Graduate"
    },
    publishedAt: "2024-01-10",
    readTime: "6 min read",
    views: "15.2K",
    featured: false,
    tags: ["MBA", "MS", "Career", "Engineering"]
  },
  {
    id: 4,
    title: "Scholarship Guide 2025: How to Fund Your Higher Education",
    excerpt: "Complete guide to scholarships available for Indian students, application process, and tips to increase your chances.",
    content: "Higher education costs are rising, but scholarships can help...",
    category: "Financial Aid",
    author: {
      name: "Sneha Reddy",
      avatar: "/placeholder-user.jpg",
      bio: "Financial Aid Expert"
    },
    publishedAt: "2024-01-08",
    readTime: "10 min read",
    views: "22.1K",
    featured: false,
    tags: ["Scholarships", "Financial Aid", "Education", "Funding"]
  },
  {
    id: 5,
    title: "Data Science vs Computer Science: Making the Right Choice",
    excerpt: "Understanding the differences between Data Science and Computer Science programs to make an informed decision.",
    content: "With the rise of artificial intelligence and machine learning...",
    category: "Course Comparison",
    author: {
      name: "Vikash Singh",
      avatar: "/placeholder-user.jpg",
      bio: "Tech Industry Professional"
    },
    publishedAt: "2024-01-05",
    readTime: "7 min read",
    views: "19.8K",
    featured: false,
    tags: ["Data Science", "Computer Science", "Technology", "Career"]
  },
  {
    id: 6,
    title: "Study Abroad vs Study in India: Pros and Cons Analysis",
    excerpt: "Comprehensive analysis of studying abroad versus staying in India for higher education.",
    content: "The decision to study abroad or in India is crucial...",
    category: "Study Abroad",
    author: {
      name: "Rahul Gupta",
      avatar: "/placeholder-user.jpg",
      bio: "International Education Consultant"
    },
    publishedAt: "2024-01-03",
    readTime: "9 min read",
    views: "16.5K",
    featured: false,
    tags: ["Study Abroad", "International", "Education", "Comparison"]
  }
]

const categories = ["All", "Exam Preparation", "College Rankings", "Career Guidance", "Financial Aid", "Course Comparison", "Study Abroad"]

const popularTags = [
  "JEE Main", "NEET", "MBA", "Engineering", "Medical", "Scholarships", 
  "Career", "Study Abroad", "Rankings", "Admissions"
]

const featuredAuthors = [
  {
    name: "Dr. Rajesh Kumar",
    avatar: "/placeholder-user.jpg",
    posts: 24,
    followers: "12.5K"
  },
  {
    name: "Dr. Priya Sharma",
    avatar: "/placeholder-user.jpg",
    posts: 18,
    followers: "8.7K"
  },
  {
    name: "Amit Patel",
    avatar: "/placeholder-user.jpg",
    posts: 15,
    followers: "6.2K"
  }
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Education Blog</h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Expert insights, guides, and tips to help you make informed decisions about your educational journey. 
            Stay updated with the latest trends in education and career guidance.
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
                    placeholder="Search articles..." 
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "All" ? "default" : "outline"}
                  size="sm"
                  className="text-xs"
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Featured Posts */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Featured Articles
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {blogPosts.filter(post => post.featured).map((post) => (
                  <Card key={post.id} className="hover:shadow-lg transition-shadow">
                    <div className="aspect-video bg-muted rounded-t-lg"></div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="destructive" className="text-xs">FEATURED</Badge>
                        <Badge variant="outline" className="text-xs">{post.category}</Badge>
                      </div>
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">{post.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                      
                      <div className="flex items-center gap-3 mb-4">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={post.author.avatar} alt={post.author.name} />
                          <AvatarFallback>
                            {post.author.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="text-sm">
                          <p className="font-medium">{post.author.name}</p>
                          <p className="text-muted-foreground text-xs">{post.author.bio}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(post.publishedAt).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.readTime}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {post.views}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* All Posts */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Latest Articles</h2>
              <div className="space-y-6">
                {blogPosts.map((post) => (
                  <Card key={post.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="w-48 h-32 bg-muted rounded-lg flex-shrink-0"></div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">{post.category}</Badge>
                            {post.featured && (
                              <Badge variant="destructive" className="text-xs">FEATURED</Badge>
                            )}
                          </div>
                          <h3 className="font-bold text-xl mb-2">{post.title}</h3>
                          <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                          
                          <div className="flex items-center gap-3 mb-4">
                            <Avatar className="w-8 h-8">
                              <AvatarImage src={post.author.avatar} alt={post.author.name} />
                              <AvatarFallback>
                                {post.author.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div className="text-sm">
                              <p className="font-medium">{post.author.name}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(post.publishedAt).toLocaleDateString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {post.readTime}
                              </span>
                              <span className="flex items-center gap-1">
                                <Eye className="h-3 w-3" />
                                {post.views}
                              </span>
                            </div>
                            <Button variant="outline" size="sm">Read More</Button>
                          </div>
                          
                          <div className="flex flex-wrap gap-1 mt-3">
                            {post.tags.map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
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
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Newsletter Signup */}
            <Card>
              <CardHeader>
                <CardTitle>Stay Updated</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Get the latest education insights and career guidance delivered to your inbox.
                </p>
                <div className="space-y-2">
                  <Input placeholder="Enter your email" />
                  <Button className="w-full">Subscribe</Button>
                </div>
              </CardContent>
            </Card>

            {/* Popular Tags */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Popular Tags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Featured Authors */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Featured Authors
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {featuredAuthors.map((author, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={author.avatar} alt={author.name} />
                      <AvatarFallback>
                        {author.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{author.name}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{author.posts} posts</span>
                        <span>•</span>
                        <span>{author.followers} followers</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Follow</Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Posts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Recent Posts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {blogPosts.slice(0, 3).map((post) => (
                  <div key={post.id} className="space-y-2">
                    <h4 className="font-medium text-sm line-clamp-2">{post.title}</h4>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}