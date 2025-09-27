import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, IndianRupee, Users, Clock, Search, Filter } from "lucide-react"

const scholarships = [
  {
    id: 1,
    name: "National Merit Scholarship",
    provider: "Government of India",
    amount: "₹50,000/year",
    eligibility: "Class 12 passed with 85%+",
    deadline: "March 31, 2025",
    category: "Merit-based",
    level: "Undergraduate",
    description: "Merit-based scholarship for outstanding students pursuing undergraduate courses.",
    applicants: "25,000+",
    status: "Open"
  },
  {
    id: 2,
    name: "Inspire Scholarship",
    provider: "Department of Science & Technology",
    amount: "₹80,000/year",
    eligibility: "Science stream, top 1% in boards",
    deadline: "April 15, 2025",
    category: "Science",
    level: "Undergraduate",
    description: "Scholarship for students pursuing science and research careers.",
    applicants: "15,000+",
    status: "Open"
  },
  {
    id: 3,
    name: "Minority Scholarship",
    provider: "Ministry of Minority Affairs",
    amount: "₹30,000/year",
    eligibility: "Minority community, 50%+ marks",
    deadline: "February 28, 2025",
    category: "Need-based",
    level: "All levels",
    description: "Financial assistance for students from minority communities.",
    applicants: "50,000+",
    status: "Open"
  },
  {
    id: 4,
    name: "Women in Engineering Scholarship",
    provider: "Tech Foundation",
    amount: "₹1,00,000/year",
    eligibility: "Female students in engineering",
    deadline: "January 20, 2025",
    category: "Gender-based",
    level: "Undergraduate",
    description: "Encouraging women to pursue careers in engineering and technology.",
    applicants: "8,000+",
    status: "Closing Soon"
  },
  {
    id: 5,
    name: "Rural Development Scholarship",
    provider: "Ministry of Rural Development",
    amount: "₹40,000/year",
    eligibility: "Rural background, family income < 2L",
    deadline: "May 10, 2025",
    category: "Need-based",
    level: "All levels",
    description: "Supporting students from rural areas to access quality education.",
    applicants: "35,000+",
    status: "Open"
  },
  {
    id: 6,
    name: "Sports Excellence Scholarship",
    provider: "Sports Authority of India",
    amount: "₹60,000/year",
    eligibility: "State/National level sports participation",
    deadline: "March 15, 2025",
    category: "Sports",
    level: "All levels",
    description: "For students who have excelled in sports at state or national level.",
    applicants: "12,000+",
    status: "Open"
  }
]

const categories = ["All", "Merit-based", "Need-based", "Science", "Gender-based", "Sports"]
const levels = ["All", "Undergraduate", "Postgraduate", "All levels"]

export default function ScholarshipsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Scholarships & Financial Aid</h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Discover scholarships, grants, and financial aid opportunities to fund your education. 
            Find the perfect scholarship that matches your profile and academic goals.
          </p>
        </div>

        {/* Search and Filter Section */}
        <Card className="mb-8">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search scholarships by name, provider, or keywords..." 
                  className="pl-10"
                />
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
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  {levels.map((level) => (
                    <SelectItem key={level} value={level.toLowerCase()}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button>
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-4">
                <IndianRupee className="h-6 w-6 text-blue-600" />
              </div>
              <div className="text-2xl font-bold">₹500Cr+</div>
              <div className="text-sm text-muted-foreground">Total Funding</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mx-auto mb-4">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-2xl font-bold">2.5L+</div>
              <div className="text-sm text-muted-foreground">Students Helped</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-4">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div className="text-2xl font-bold">150+</div>
              <div className="text-sm text-muted-foreground">Active Scholarships</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mx-auto mb-4">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div className="text-2xl font-bold">85%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </CardContent>
          </Card>
        </div>

        {/* Scholarships Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {scholarships.map((scholarship) => (
            <Card key={scholarship.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{scholarship.name}</CardTitle>
                    <p className="text-muted-foreground">{scholarship.provider}</p>
                  </div>
                  <Badge 
                    variant={scholarship.status === "Closing Soon" ? "destructive" : "default"}
                    className={scholarship.status === "Open" ? "bg-green-100 text-green-800" : ""}
                  >
                    {scholarship.status}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{scholarship.description}</p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-1">Amount</h4>
                    <p className="text-muted-foreground">{scholarship.amount}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Deadline</h4>
                    <p className="text-muted-foreground">{scholarship.deadline}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Category</h4>
                    <Badge variant="outline">{scholarship.category}</Badge>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Level</h4>
                    <Badge variant="outline">{scholarship.level}</Badge>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-1">Eligibility</h4>
                  <p className="text-muted-foreground text-sm">{scholarship.eligibility}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{scholarship.applicants} applicants</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Learn More</Button>
                    <Button size="sm">Apply Now</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Scholarships
          </Button>
        </div>

        {/* Tips Section */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Scholarship Application Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Before Applying</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Read eligibility criteria carefully</li>
                  <li>• Gather all required documents</li>
                  <li>• Check application deadlines</li>
                  <li>• Prepare personal statement</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Application Best Practices</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Apply early to avoid last-minute rush</li>
                  <li>• Double-check all information</li>
                  <li>• Follow up on application status</li>
                  <li>• Apply to multiple scholarships</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}