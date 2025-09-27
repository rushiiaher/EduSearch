import { Header } from "@/components/header"
import { CollegeOfferingCard } from "@/components/college-offering-card"
import { SyllabusViewer } from "@/components/syllabus-viewer"
import { RelatedCourses } from "@/components/related-courses"
import { LeadForm } from "@/components/lead-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, IndianRupee, GraduationCap, BookOpen, Users, TrendingUp, CheckCircle, AlertCircle } from "lucide-react"

// Mock data - in real app this would come from API
const courseData = {
  name: "Computer Science Engineering",
  shortName: "CSE",
  category: "Engineering",
  duration: "4 years",
  level: "Undergraduate",
  averageFees: "₹3-15 LPA",
  totalColleges: 2847,
  description:
    "Computer Science Engineering is a comprehensive program that combines computer science theory with engineering principles. Students learn programming, algorithms, data structures, software engineering, computer networks, database systems, and emerging technologies like AI and machine learning.",
  eligibility: [
    "Passed 10+2 with Physics, Chemistry, and Mathematics",
    "Minimum 75% marks in 12th (70% for reserved categories)",
    "Valid JEE Main/Advanced score for top colleges",
    "Age limit: 25 years (30 for reserved categories)",
  ],
  careerProspects: [
    "Software Developer/Engineer",
    "Data Scientist/Analyst",
    "Machine Learning Engineer",
    "Cybersecurity Specialist",
    "Product Manager",
    "System Architect",
    "Research Scientist",
    "Entrepreneur/Startup Founder",
  ],
  averageSalary: {
    fresher: "₹4-12 LPA",
    experienced: "₹15-50 LPA",
    senior: "₹50+ LPA",
  },
  topExams: [
    { name: "JEE Main", description: "National level entrance exam", acceptingColleges: 1200 },
    { name: "JEE Advanced", description: "For IITs and top institutes", acceptingColleges: 150 },
    { name: "BITSAT", description: "BITS Pilani entrance exam", acceptingColleges: 4 },
    { name: "VITEEE", description: "VIT University entrance", acceptingColleges: 6 },
    { name: "SRMJEEE", description: "SRM University entrance", acceptingColleges: 8 },
  ],
  syllabus: [
    {
      semester: "Semester 1",
      subjects: [
        {
          name: "Programming Fundamentals",
          credits: 4,
          topics: ["Introduction to Programming", "C Programming", "Problem Solving", "Debugging Techniques"],
        },
        {
          name: "Mathematics I",
          credits: 4,
          topics: ["Calculus", "Linear Algebra", "Differential Equations", "Probability"],
        },
        {
          name: "Physics",
          credits: 3,
          topics: ["Mechanics", "Thermodynamics", "Waves and Oscillations", "Modern Physics"],
        },
        {
          name: "English Communication",
          credits: 2,
          topics: ["Technical Writing", "Presentation Skills", "Grammar", "Vocabulary"],
        },
      ],
    },
    {
      semester: "Semester 2",
      subjects: [
        {
          name: "Data Structures",
          credits: 4,
          topics: ["Arrays", "Linked Lists", "Stacks and Queues", "Trees", "Graphs", "Hashing"],
        },
        {
          name: "Mathematics II",
          credits: 4,
          topics: ["Discrete Mathematics", "Statistics", "Numerical Methods", "Graph Theory"],
        },
        {
          name: "Digital Logic Design",
          credits: 3,
          topics: ["Boolean Algebra", "Logic Gates", "Combinational Circuits", "Sequential Circuits"],
        },
        {
          name: "Environmental Science",
          credits: 2,
          topics: ["Ecology", "Pollution", "Sustainable Development", "Environmental Laws"],
        },
      ],
    },
    {
      semester: "Semester 3",
      subjects: [
        {
          name: "Object Oriented Programming",
          credits: 4,
          topics: ["OOP Concepts", "Java Programming", "Inheritance", "Polymorphism", "Exception Handling"],
        },
        {
          name: "Computer Organization",
          credits: 4,
          topics: ["CPU Architecture", "Memory Systems", "I/O Systems", "Assembly Language"],
        },
        {
          name: "Database Management Systems",
          credits: 3,
          topics: ["Relational Model", "SQL", "Normalization", "Transaction Management"],
        },
      ],
    },
  ],
  topColleges: [
    {
      collegeName: "Indian Institute of Technology Delhi",
      location: "New Delhi",
      type: "Government",
      rating: 4.8,
      reviews: 2847,
      fees: "₹2.5L/year",
      seats: 120,
      cutoff: "Rank 1-500",
      image: "/modern-university-campus.png",
      established: "1961",
    },
    {
      collegeName: "Indian Institute of Technology Bombay",
      location: "Mumbai",
      type: "Government",
      rating: 4.9,
      reviews: 3156,
      fees: "₹2.5L/year",
      seats: 130,
      cutoff: "Rank 1-400",
      image: "/modern-engineering-college.jpg",
      established: "1958",
    },
    {
      collegeName: "Delhi Technological University",
      location: "New Delhi",
      type: "Government",
      rating: 4.5,
      reviews: 1234,
      fees: "₹3.2L/year",
      seats: 180,
      cutoff: "Rank 5000-15000",
      image: "/private-engineering-college-campus.jpg",
      established: "1941",
    },
  ],
  relatedCourses: [
    {
      name: "Information Technology",
      category: "Engineering",
      duration: "4 years",
      averageFees: "₹2-12 LPA",
      collegesOffering: 1856,
      popularity: "High" as const,
      description: "Focuses on application of computing technology to solve business problems",
    },
    {
      name: "Electronics and Communication",
      category: "Engineering",
      duration: "4 years",
      averageFees: "₹3-10 LPA",
      collegesOffering: 2134,
      popularity: "High" as const,
      description: "Deals with electronic devices, circuits, and communication systems",
    },
    {
      name: "Data Science",
      category: "Technology",
      duration: "3-4 years",
      averageFees: "₹5-20 LPA",
      collegesOffering: 567,
      popularity: "High" as const,
      description: "Interdisciplinary field using statistics, programming, and domain expertise",
    },
  ],
}

export default function CourseDetailPage({ params }: { params: { slug: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Header */}
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{courseData.category}</Badge>
                  <Badge variant="outline">{courseData.level}</Badge>
                </div>
                <h1 className="text-3xl font-bold text-balance">{courseData.name}</h1>
                <p className="text-lg text-muted-foreground leading-relaxed">{courseData.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <Clock className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <div className="font-semibold">{courseData.duration}</div>
                    <div className="text-sm text-muted-foreground">Duration</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <IndianRupee className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <div className="font-semibold">{courseData.averageFees}</div>
                    <div className="text-sm text-muted-foreground">Average Fees</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <div className="font-semibold">{courseData.totalColleges}</div>
                    <div className="text-sm text-muted-foreground">Colleges</div>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-lg">
                    <TrendingUp className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <div className="font-semibold">High</div>
                    <div className="text-sm text-muted-foreground">Demand</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs Content */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="eligibility">Eligibility</TabsTrigger>
                <TabsTrigger value="syllabus">Syllabus</TabsTrigger>
                <TabsTrigger value="colleges">Colleges</TabsTrigger>
                <TabsTrigger value="exams">Exams</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Career Prospects</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      {courseData.careerProspects.map((career, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm">{career}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold">Salary Expectations</h4>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="text-center p-4 border rounded-lg">
                          <div className="font-semibold text-primary">{courseData.averageSalary.fresher}</div>
                          <div className="text-sm text-muted-foreground">Fresher (0-2 years)</div>
                        </div>
                        <div className="text-center p-4 border rounded-lg">
                          <div className="font-semibold text-primary">{courseData.averageSalary.experienced}</div>
                          <div className="text-sm text-muted-foreground">Experienced (3-8 years)</div>
                        </div>
                        <div className="text-center p-4 border rounded-lg">
                          <div className="font-semibold text-primary">{courseData.averageSalary.senior}</div>
                          <div className="text-sm text-muted-foreground">Senior (8+ years)</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="eligibility" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <GraduationCap className="h-5 w-5 text-primary" />
                      Eligibility Criteria
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {courseData.eligibility.map((criteria, index) => (
                        <div key={index} className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
                          <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                          <span className="text-sm">{criteria}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="syllabus">
                <SyllabusViewer syllabus={courseData.syllabus} courseName={courseData.name} />
              </TabsContent>

              <TabsContent value="colleges" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Top Colleges Offering {courseData.shortName}</h3>
                  <Button variant="outline">View All {courseData.totalColleges} Colleges</Button>
                </div>

                <div className="space-y-4">
                  {courseData.topColleges.map((college, index) => (
                    <CollegeOfferingCard key={index} {...college} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="exams" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Entrance Exams</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {courseData.topExams.map((exam, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="space-y-1">
                            <div className="font-semibold">{exam.name}</div>
                            <div className="text-sm text-muted-foreground">{exam.description}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">{exam.acceptingColleges} colleges</div>
                            <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                              View Details
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Related Courses */}
            <RelatedCourses courses={courseData.relatedCourses} currentCourse={courseData.name} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <LeadForm collegeName={`${courseData.name} Programs`} />

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Download Brochure
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Compare Colleges
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Check Eligibility
                </Button>
              </CardContent>
            </Card>

            {/* Course Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Course Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Seats</span>
                  <span className="font-medium">50,000+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Applications</span>
                  <span className="font-medium">8,00,000+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Competition</span>
                  <span className="font-medium">1:16</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Avg Placement</span>
                  <span className="font-medium">85%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
