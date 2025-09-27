import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { CollegeCard } from "@/components/college-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Award, BookOpen, Star, ArrowRight } from "lucide-react"

const featuredColleges = [
  {
    name: "Indian Institute of Technology Delhi",
    location: "New Delhi",
    type: "Government",
    rating: 4.8,
    reviews: 2847,
    fees: "2.5L/year",
    image: "/modern-university-campus.png",
    courses: ["Computer Science", "Mechanical Engineering", "Electrical Engineering", "Civil Engineering"],
    established: "1961",
  },
  {
    name: "All India Institute of Medical Sciences",
    location: "New Delhi",
    type: "Government",
    rating: 4.9,
    reviews: 1923,
    fees: "1.4L/year",
    image: "/medical-college-building-with-modern-facilities.jpg",
    courses: ["MBBS", "MD", "MS", "Nursing"],
    established: "1956",
  },
  {
    name: "Indian School of Business",
    location: "Hyderabad",
    type: "Private",
    rating: 4.7,
    reviews: 1456,
    fees: "35L/year",
    image: "/modern-business-school-campus.jpg",
    courses: ["MBA", "Executive MBA", "Management", "Finance"],
    established: "2001",
  },
]

const trendingCourses = [
  { name: "Computer Science Engineering", colleges: "2,847 colleges", growth: "+23%" },
  { name: "Data Science", colleges: "1,234 colleges", growth: "+45%" },
  { name: "Digital Marketing", colleges: "892 colleges", growth: "+67%" },
  { name: "Artificial Intelligence", colleges: "567 colleges", growth: "+89%" },
  { name: "Cyber Security", colleges: "445 colleges", growth: "+34%" },
  { name: "MBA", colleges: "3,456 colleges", growth: "+12%" },
]

const stats = [
  { icon: Users, label: "Students Helped", value: "2M+" },
  { icon: BookOpen, label: "Colleges Listed", value: "15K+" },
  { icon: Award, label: "Courses Available", value: "50K+" },
  { icon: Star, label: "Average Rating", value: "4.6" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <Badge className="mb-4">
                <TrendingUp className="h-3 w-3 mr-1" />
                Trusted by 2M+ students nationwide
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-balance">
                Find Your Perfect
                <span className="text-primary"> College & Course</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
                Discover the best colleges, compare courses, and make informed decisions about your educational future
                with comprehensive data and real student reviews.
              </p>
            </div>

            <div className="flex justify-center">
              <SearchBar />
            </div>

            <div className="flex flex-wrap justify-center gap-2 text-sm text-muted-foreground">
              <span>Popular searches:</span>
              <Button variant="link" size="sm" className="h-auto p-0 text-sm">
                Engineering
              </Button>
              <Button variant="link" size="sm" className="h-auto p-0 text-sm">
                Medical
              </Button>
              <Button variant="link" size="sm" className="h-auto p-0 text-sm">
                MBA
              </Button>
              <Button variant="link" size="sm" className="h-auto p-0 text-sm">
                Delhi
              </Button>
              <Button variant="link" size="sm" className="h-auto p-0 text-sm">
                Bangalore
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Colleges */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Colleges</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Explore top-rated institutions with excellent academic records and outstanding placement opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredColleges.map((college, index) => (
              <CollegeCard key={index} {...college} />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline">
              View All Colleges
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Trending Courses */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Trending Courses</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover the most popular and in-demand courses based on current industry trends and student preferences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingCourses.map((course, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{course.name}</h3>
                      <p className="text-sm text-muted-foreground">{course.colleges}</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-green-200">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {course.growth}
                    </Badge>
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Explore Course
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Join thousands of students who have found their perfect college match. Get personalized recommendations
                and expert guidance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary">
                  Get Started Free
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                >
                  Talk to Counselor
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">E</span>
                </div>
                <span className="font-bold text-xl">EduSearch</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Your trusted partner in finding the perfect educational path. Empowering students to make informed
                decisions about their future.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Explore</h3>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-muted-foreground hover:text-foreground">
                  Colleges
                </a>
                <a href="#" className="block text-muted-foreground hover:text-foreground">
                  Courses
                </a>
                <a href="#" className="block text-muted-foreground hover:text-foreground">
                  Exams
                </a>
                <a href="#" className="block text-muted-foreground hover:text-foreground">
                  Reviews
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-muted-foreground hover:text-foreground">
                  Scholarships
                </a>
                <a href="#" className="block text-muted-foreground hover:text-foreground">
                  Career Guidance
                </a>
                <a href="#" className="block text-muted-foreground hover:text-foreground">
                  Blog
                </a>
                <a href="#" className="block text-muted-foreground hover:text-foreground">
                  News
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-muted-foreground hover:text-foreground">
                  Help Center
                </a>
                <a href="#" className="block text-muted-foreground hover:text-foreground">
                  Contact Us
                </a>
                <a href="#" className="block text-muted-foreground hover:text-foreground">
                  Privacy Policy
                </a>
                <a href="#" className="block text-muted-foreground hover:text-foreground">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 EduSearch. All rights reserved. Made with ❤️ for students across India.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
