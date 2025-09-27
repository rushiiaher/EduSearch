import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FilterSidebar } from "@/components/filter-sidebar"
import { Search, BookOpen, Clock, IndianRupee, Users, TrendingUp } from "lucide-react"

const courses = [
  {
    id: 1,
    name: "Computer Science Engineering",
    degree: "B.Tech",
    duration: "4 years",
    fees: "₹2,50,000/year",
    colleges: 1247,
    category: "Engineering",
    eligibility: "10+2 with PCM, 75% minimum",
    description: "Comprehensive program covering programming, algorithms, data structures, and software engineering.",
    avgSalary: "₹8-15 LPA",
    topColleges: ["IIT Delhi", "IIT Bombay", "BITS Pilani"],
    trending: true
  },
  {
    id: 2,
    name: "Master of Business Administration",
    degree: "MBA",
    duration: "2 years", 
    fees: "₹8,00,000/year",
    colleges: 856,
    category: "Management",
    eligibility: "Bachelor's degree with 50% minimum, CAT/MAT/XAT",
    description: "Advanced business management program with specializations in various domains.",
    avgSalary: "₹12-25 LPA",
    topColleges: ["IIM Ahmedabad", "IIM Bangalore", "ISB Hyderabad"],
    trending: true
  },
  {
    id: 3,
    name: "Bachelor of Medicine",
    degree: "MBBS",
    duration: "5.5 years",
    fees: "₹5,00,000/year", 
    colleges: 542,
    category: "Medical",
    eligibility: "10+2 with PCB, NEET qualification",
    description: "Medical degree program for aspiring doctors with clinical training.",
    avgSalary: "₹6-12 LPA",
    topColleges: ["AIIMS Delhi", "CMC Vellore", "JIPMER"],
    trending: false
  },
  {
    id: 4,
    name: "Data Science",
    degree: "B.Sc",
    duration: "3 years",
    fees: "₹3,00,000/year",
    colleges: 234,
    category: "Technology", 
    eligibility: "10+2 with Mathematics, 60% minimum",
    description: "Emerging field combining statistics, programming, and domain expertise.",
    avgSalary: "₹6-12 LPA",
    topColleges: ["IIT Madras", "ISI Kolkata", "IIIT Hyderabad"],
    trending: true
  },
  {
    id: 5,
    name: "Civil Engineering",
    degree: "B.Tech",
    duration: "4 years",
    fees: "₹2,00,000/year",
    colleges: 892,
    category: "Engineering",
    eligibility: "10+2 with PCM, 75% minimum", 
    description: "Engineering discipline dealing with design and construction of infrastructure.",
    avgSalary: "₹4-8 LPA",
    topColleges: ["IIT Roorkee", "NIT Trichy", "BITS Pilani"],
    trending: false
  },
  {
    id: 6,
    name: "Bachelor of Commerce",
    degree: "B.Com",
    duration: "3 years",
    fees: "₹50,000/year",
    colleges: 1456,
    category: "Commerce",
    eligibility: "10+2 with Commerce/Any stream, 50% minimum",
    description: "Undergraduate program in commerce, accounting, and business studies.",
    avgSalary: "₹3-6 LPA", 
    topColleges: ["Delhi University", "Mumbai University", "Calcutta University"],
    trending: false
  }
]

const categories = ["All", "Engineering", "Medical", "Management", "Technology", "Commerce", "Arts", "Science"]

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Explore Courses</h1>
          <p className="text-muted-foreground text-lg max-w-3xl">
            Discover the perfect course for your career goals. Compare programs, fees, eligibility, and career prospects.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <FilterSidebar />
          </div>

          <div className="lg:col-span-3">
            {/* Search and Filters */}
            <Card className="mb-8">
              <CardContent className="px-4 py-3">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search courses..." className="pl-10" />
                  </div>
                  <Select>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category.toLowerCase()}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="popularity">Popularity</SelectItem>
                      <SelectItem value="fees-low">Fees: Low to High</SelectItem>
                      <SelectItem value="fees-high">Fees: High to Low</SelectItem>
                      <SelectItem value="duration">Duration</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <Card>
                <CardContent className="p-4 text-center">
                  <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold">5,000+</div>
                  <div className="text-sm text-muted-foreground">Courses Available</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold">15K+</div>
                  <div className="text-sm text-muted-foreground">Colleges Offering</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold">85%</div>
                  <div className="text-sm text-muted-foreground">Placement Rate</div>
                </CardContent>
              </Card>
            </div>

            {/* Course Cards */}
            <div className="space-y-6">
              {courses.map((course) => (
                <Card key={course.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl font-bold">{course.name}</h3>
                          {course.trending && (
                            <Badge variant="destructive" className="text-xs">TRENDING</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <span>{course.degree}</span>
                          <span>•</span>
                          <span>{course.duration}</span>
                          <span>•</span>
                          <Badge variant="outline">{course.category}</Badge>
                        </div>
                        <p className="text-muted-foreground mb-4">{course.description}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <IndianRupee className="h-4 w-4 text-green-600" />
                        <div>
                          <div className="font-semibold">{course.fees}</div>
                          <div className="text-xs text-muted-foreground">Average Fees</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-blue-600" />
                        <div>
                          <div className="font-semibold">{course.duration}</div>
                          <div className="text-xs text-muted-foreground">Duration</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-purple-600" />
                        <div>
                          <div className="font-semibold">{course.colleges.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">Colleges</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-orange-600" />
                        <div>
                          <div className="font-semibold">{course.avgSalary}</div>
                          <div className="text-xs text-muted-foreground">Avg Salary</div>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">Eligibility</h4>
                      <p className="text-sm text-muted-foreground">{course.eligibility}</p>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">Top Colleges</h4>
                      <div className="flex flex-wrap gap-2">
                        {course.topColleges.map((college, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {college}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button>View Details</Button>
                      <Button variant="outline">Compare</Button>
                      <Button variant="outline">Find Colleges</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-8">
              <p className="text-sm text-muted-foreground">
                Showing 1-6 of 5,000+ courses
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Previous</Button>
                <Button variant="outline" size="sm">1</Button>
                <Button variant="outline" size="sm">2</Button>
                <Button variant="outline" size="sm">3</Button>
                <Button variant="outline" size="sm">Next</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}