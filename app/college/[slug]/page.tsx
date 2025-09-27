import { Header } from "@/components/header"
import { CollegeGallery } from "@/components/college-gallery"
import { LeadForm } from "@/components/lead-form"
import { CourseList } from "@/components/course-list"
import { PlacementStats } from "@/components/placement-stats"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Calendar, Phone, Mail, Globe, Star, Heart, Share2, CheckCircle } from "lucide-react"

// Mock data - in real app this would come from API
const collegeData = {
  name: "Indian Institute of Technology Delhi",
  shortName: "IIT Delhi",
  location: "New Delhi, Delhi",
  established: "1961",
  type: "Government",
  affiliation: "Autonomous",
  rating: 4.8,
  reviews: 2847,
  images: [
    "/modern-university-campus.png",
    "/modern-engineering-college.jpg",
    "/private-engineering-college-campus.jpg",
    "/large-university-campus.jpg",
  ],
  overview:
    "Indian Institute of Technology Delhi is one of the premier engineering institutions in India. Established in 1961, IIT Delhi has been a leader in engineering education and research. The institute offers undergraduate, postgraduate, and doctoral programs in various fields of engineering, science, and technology.",
  highlights: [
    "NIRF Ranking #2 in Engineering (2024)",
    "QS World University Rankings #197 (2024)",
    "100% Placement Record",
    "500+ Research Publications per year",
    "Alumni in Fortune 500 companies",
  ],
  contact: {
    phone: "+91-11-2659-1000",
    email: "info@admin.iitd.ac.in",
    website: "https://home.iitd.ac.in",
  },
  courses: [
    {
      name: "Computer Science and Engineering",
      duration: "4 years",
      fees: "2.5L/year",
      seats: 120,
      eligibility: "JEE Advanced qualified",
      category: "Engineering",
    },
    {
      name: "Mechanical Engineering",
      duration: "4 years",
      fees: "2.5L/year",
      seats: 100,
      eligibility: "JEE Advanced qualified",
      category: "Engineering",
    },
    {
      name: "Electrical Engineering",
      duration: "4 years",
      fees: "2.5L/year",
      seats: 90,
      eligibility: "JEE Advanced qualified",
      category: "Engineering",
    },
    {
      name: "Master of Technology",
      duration: "2 years",
      fees: "1.2L/year",
      seats: 200,
      eligibility: "GATE qualified",
      category: "Postgraduate",
    },
  ],
  placementData: [
    {
      year: "2023-24",
      placementRate: 95,
      averagePackage: "₹18.5 LPA",
      highestPackage: "₹2.1 Cr",
      totalOffers: 1247,
      topRecruiters: ["Google", "Microsoft", "Amazon", "Goldman Sachs", "McKinsey", "Flipkart", "Adobe", "Intel"],
      sectorWiseData: [
        { sector: "Software/IT", percentage: 45, averagePackage: "₹22 LPA" },
        { sector: "Core Engineering", percentage: 25, averagePackage: "₹15 LPA" },
        { sector: "Consulting", percentage: 15, averagePackage: "₹25 LPA" },
        { sector: "Finance", percentage: 10, averagePackage: "₹28 LPA" },
        { sector: "Research", percentage: 5, averagePackage: "₹12 LPA" },
      ],
    },
    {
      year: "2022-23",
      placementRate: 93,
      averagePackage: "₹17.2 LPA",
      highestPackage: "₹1.8 Cr",
      totalOffers: 1156,
      topRecruiters: ["Google", "Microsoft", "Amazon", "Goldman Sachs"],
      sectorWiseData: [],
    },
  ],
  cutoffs: [
    { exam: "JEE Advanced", category: "General", rank: "1-500" },
    { exam: "JEE Advanced", category: "OBC", rank: "1-800" },
    { exam: "JEE Advanced", category: "SC", rank: "1-1200" },
    { exam: "JEE Advanced", category: "ST", rank: "1-1500" },
  ],
  facilities: [
    "Central Library with 4 lakh books",
    "24/7 Wi-Fi Campus",
    "Modern Laboratories",
    "Sports Complex",
    "Medical Center",
    "Hostels for 8000+ students",
    "Cafeterias and Food Courts",
    "Transportation Facility",
  ],
}

export default function CollegeDetailPage({ params }: { params: { slug: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* College Header */}
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold text-balance">{collegeData.name}</h1>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{collegeData.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Est. {collegeData.established}</span>
                    </div>
                    <Badge variant="secondary">{collegeData.type}</Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{collegeData.rating}</span>
                      <span className="text-sm text-muted-foreground">({collegeData.reviews} reviews)</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Heart className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-1" />
                    Share
                  </Button>
                </div>
              </div>

              {/* Gallery */}
              <CollegeGallery images={collegeData.images} collegeName={collegeData.name} />
            </div>

            {/* Tabs Content */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="courses">Courses</TabsTrigger>
                <TabsTrigger value="placements">Placements</TabsTrigger>
                <TabsTrigger value="cutoffs">Cutoffs</TabsTrigger>
                <TabsTrigger value="facilities">Facilities</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>About {collegeData.shortName}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed mb-6">{collegeData.overview}</p>

                    <div className="space-y-4">
                      <h4 className="font-semibold">Key Highlights</h4>
                      <div className="grid gap-2">
                        {collegeData.highlights.map((highlight, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="text-sm text-muted-foreground">Phone</div>
                          <div className="font-medium">{collegeData.contact.phone}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="text-sm text-muted-foreground">Email</div>
                          <div className="font-medium">{collegeData.contact.email}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="text-sm text-muted-foreground">Website</div>
                          <a href={collegeData.contact.website} className="font-medium text-primary hover:underline">
                            Visit Website
                          </a>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="courses">
                <CourseList courses={collegeData.courses} collegeName={collegeData.name} />
              </TabsContent>

              <TabsContent value="placements">
                <PlacementStats data={collegeData.placementData} />
              </TabsContent>

              <TabsContent value="cutoffs" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Admission Cutoffs (2024)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {collegeData.cutoffs.map((cutoff, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <div className="font-medium">{cutoff.exam}</div>
                            <div className="text-sm text-muted-foreground">{cutoff.category} Category</div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">Rank {cutoff.rank}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="facilities" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Campus Facilities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {collegeData.facilities.map((facility, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm">{facility}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <LeadForm collegeName={collegeData.name} />

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Placement Rate</span>
                  <span className="font-medium">95%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Average Package</span>
                  <span className="font-medium">₹18.5 LPA</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Students</span>
                  <span className="font-medium">8,000+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Faculty</span>
                  <span className="font-medium">500+</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
