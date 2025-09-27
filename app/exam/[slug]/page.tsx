import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CollegeCard } from "@/components/college-card"
import { Calendar, Clock, Users, BookOpen, Award, ExternalLink } from "lucide-react"

const examData = {
  name: "JEE Main",
  fullName: "Joint Entrance Examination Main",
  description: "JEE Main is a national level entrance exam conducted by NTA for admission to engineering colleges across India.",
  conductingBody: "National Testing Agency (NTA)",
  examType: "Computer Based Test",
  frequency: "Twice a year",
  duration: "3 hours",
  totalMarks: "300",
  subjects: ["Physics", "Chemistry", "Mathematics"],
  eligibility: {
    qualification: "10+2 with PCM",
    minPercentage: "75%",
    ageLimit: "No age limit"
  },
  importantDates: [
    { event: "Application Start", date: "December 2024" },
    { event: "Application End", date: "January 2025" },
    { event: "Exam Date (Session 1)", date: "January 2025" },
    { event: "Result Declaration", date: "February 2025" },
    { event: "Exam Date (Session 2)", date: "April 2025" }
  ],
  syllabus: {
    Physics: ["Mechanics", "Thermodynamics", "Electrodynamics", "Optics", "Modern Physics"],
    Chemistry: ["Physical Chemistry", "Inorganic Chemistry", "Organic Chemistry"],
    Mathematics: ["Algebra", "Trigonometry", "Coordinate Geometry", "Calculus", "Statistics"]
  },
  examPattern: {
    sections: 3,
    questionsPerSection: 30,
    totalQuestions: 90,
    markingScheme: "+4 for correct, -1 for incorrect",
    timePerSection: "60 minutes"
  }
}

const acceptingColleges = [
  {
    name: "Indian Institute of Technology Delhi",
    location: "New Delhi",
    type: "Government",
    rating: 4.8,
    reviews: 2847,
    fees: "2.5L/year",
    image: "/modern-university-campus.png",
    courses: ["Computer Science", "Mechanical Engineering"],
    established: "1961",
    cutoff: "JEE Main: 250+"
  },
  {
    name: "National Institute of Technology Trichy",
    location: "Tiruchirappalli",
    type: "Government",
    rating: 4.6,
    reviews: 1923,
    fees: "1.8L/year",
    image: "/modern-engineering-college.jpg",
    courses: ["Computer Science", "Electronics"],
    established: "1964",
    cutoff: "JEE Main: 220+"
  }
]

export default function ExamDetailPage({ params }: { params: { slug: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{examData.name}</h1>
              <p className="text-lg text-muted-foreground mb-4">{examData.fullName}</p>
              <p className="text-muted-foreground max-w-3xl">{examData.description}</p>
            </div>
            <Button size="lg">
              <ExternalLink className="mr-2 h-4 w-4" />
              Apply Now
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <Badge variant="secondary">
              <Calendar className="mr-1 h-3 w-3" />
              {examData.frequency}
            </Badge>
            <Badge variant="secondary">
              <Clock className="mr-1 h-3 w-3" />
              {examData.duration}
            </Badge>
            <Badge variant="secondary">
              <BookOpen className="mr-1 h-3 w-3" />
              {examData.examType}
            </Badge>
            <Badge variant="secondary">
              <Award className="mr-1 h-3 w-3" />
              {examData.totalMarks} Marks
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="syllabus">Syllabus</TabsTrigger>
                <TabsTrigger value="pattern">Pattern</TabsTrigger>
                <TabsTrigger value="dates">Dates</TabsTrigger>
                <TabsTrigger value="colleges">Colleges</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Exam Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Conducting Body</h4>
                        <p className="text-muted-foreground">{examData.conductingBody}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Exam Type</h4>
                        <p className="text-muted-foreground">{examData.examType}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Duration</h4>
                        <p className="text-muted-foreground">{examData.duration}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Total Marks</h4>
                        <p className="text-muted-foreground">{examData.totalMarks}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Eligibility Criteria</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <h4 className="font-semibold mb-1">Educational Qualification</h4>
                      <p className="text-muted-foreground">{examData.eligibility.qualification}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Minimum Percentage</h4>
                      <p className="text-muted-foreground">{examData.eligibility.minPercentage}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Age Limit</h4>
                      <p className="text-muted-foreground">{examData.eligibility.ageLimit}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="syllabus" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Exam Syllabus</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {Object.entries(examData.syllabus).map(([subject, topics]) => (
                        <div key={subject}>
                          <h4 className="font-semibold mb-3 text-lg">{subject}</h4>
                          <div className="grid md:grid-cols-2 gap-2">
                            {topics.map((topic, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-primary rounded-full"></div>
                                <span className="text-muted-foreground">{topic}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="pattern" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Exam Pattern</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Number of Sections</h4>
                        <p className="text-muted-foreground">{examData.examPattern.sections}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Questions per Section</h4>
                        <p className="text-muted-foreground">{examData.examPattern.questionsPerSection}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Total Questions</h4>
                        <p className="text-muted-foreground">{examData.examPattern.totalQuestions}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Time per Section</h4>
                        <p className="text-muted-foreground">{examData.examPattern.timePerSection}</p>
                      </div>
                      <div className="md:col-span-2">
                        <h4 className="font-semibold mb-2">Marking Scheme</h4>
                        <p className="text-muted-foreground">{examData.examPattern.markingScheme}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="dates" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Important Dates</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {examData.importantDates.map((item, index) => (
                        <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                          <span className="font-medium">{item.event}</span>
                          <Badge variant="outline">{item.date}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="colleges" className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Colleges Accepting This Exam</h3>
                  <div className="grid gap-6">
                    {acceptingColleges.map((college, index) => (
                      <div key={index} className="relative">
                        <CollegeCard {...college} />
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-green-100 text-green-800">
                            {college.cutoff}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">Apply Now</Button>
                <Button variant="outline" className="w-full">Download Syllabus</Button>
                <Button variant="outline" className="w-full">Previous Papers</Button>
                <Button variant="outline" className="w-full">Preparation Tips</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Exam Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Applicants</span>
                  <span className="font-semibold">12L+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Accepting Colleges</span>
                  <span className="font-semibold">1000+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Success Rate</span>
                  <span className="font-semibold">15%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}