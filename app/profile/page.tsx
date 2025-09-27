import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CollegeCard } from "@/components/college-card"
import { User, Mail, Phone, MapPin, Calendar, BookOpen, Heart, MessageSquare, Settings, Bell } from "lucide-react"

const userData = {
  name: "Rahul Sharma",
  email: "rahul.sharma@email.com",
  phone: "+91 9876543210",
  location: "Mumbai, Maharashtra",
  joinedDate: "January 2024",
  userType: "Student",
  avatar: "/placeholder-user.jpg"
}

const savedColleges = [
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
    savedDate: "2 days ago"
  },
  {
    name: "All India Institute of Medical Sciences",
    location: "New Delhi",
    type: "Government",
    rating: 4.9,
    reviews: 1923,
    fees: "1.4L/year",
    image: "/medical-college-building-with-modern-facilities.jpg",
    courses: ["MBBS", "MD", "MS"],
    established: "1956",
    savedDate: "1 week ago"
  }
]

const reviewHistory = [
  {
    id: 1,
    collegeName: "Delhi University",
    rating: 4,
    title: "Great academic environment",
    content: "The faculty is excellent and the campus facilities are top-notch. Would recommend to anyone looking for quality education.",
    date: "2 weeks ago",
    likes: 12,
    status: "Published"
  },
  {
    id: 2,
    collegeName: "Jawaharlal Nehru University",
    rating: 5,
    title: "Outstanding research opportunities",
    content: "JNU provides excellent research facilities and has a very diverse student community. The library is amazing.",
    date: "1 month ago",
    likes: 8,
    status: "Published"
  },
  {
    id: 3,
    collegeName: "Jamia Millia Islamia",
    rating: 4,
    title: "Good value for money",
    content: "Decent college with affordable fees. The placement cell is quite active and helpful.",
    date: "2 months ago",
    likes: 5,
    status: "Under Review"
  }
]

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6 text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarImage src={userData.avatar} alt={userData.name} />
                  <AvatarFallback className="text-2xl">
                    {userData.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <h2 className="text-xl font-bold mb-2">{userData.name}</h2>
                <Badge variant="secondary" className="mb-4">{userData.userType}</Badge>
                
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>{userData.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>{userData.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{userData.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Joined {userData.joinedDate}</span>
                  </div>
                </div>
                
                <Button className="w-full mt-6">
                  <Settings className="mr-2 h-4 w-4" />
                  Edit Profile
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Activity Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saved Colleges</span>
                  <span className="font-semibold">{savedColleges.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reviews Written</span>
                  <span className="font-semibold">{reviewHistory.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Questions Asked</span>
                  <span className="font-semibold">5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Helpful Votes</span>
                  <span className="font-semibold">25</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="saved" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="saved">
                  <Heart className="mr-2 h-4 w-4" />
                  Saved
                </TabsTrigger>
                <TabsTrigger value="reviews">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Reviews
                </TabsTrigger>
                <TabsTrigger value="settings">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </TabsTrigger>
                <TabsTrigger value="notifications">
                  <Bell className="mr-2 h-4 w-4" />
                  Notifications
                </TabsTrigger>
              </TabsList>

              {/* Saved Colleges Tab */}
              <TabsContent value="saved" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Saved Colleges</h2>
                  <Badge variant="outline">{savedColleges.length} colleges</Badge>
                </div>
                
                {savedColleges.length > 0 ? (
                  <div className="grid gap-6">
                    {savedColleges.map((college, index) => (
                      <div key={index} className="relative">
                        <CollegeCard {...college} />
                        <div className="absolute top-4 right-4 flex gap-2">
                          <Badge variant="secondary" className="text-xs">
                            Saved {college.savedDate}
                          </Badge>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No saved colleges yet</h3>
                      <p className="text-muted-foreground mb-4">
                        Start exploring colleges and save your favorites to keep track of them.
                      </p>
                      <Button>Explore Colleges</Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Reviews Tab */}
              <TabsContent value="reviews" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">My Reviews</h2>
                  <Button>Write New Review</Button>
                </div>

                <div className="space-y-6">
                  {reviewHistory.map((review) => (
                    <Card key={review.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-lg">{review.title}</h3>
                            <p className="text-muted-foreground">{review.collegeName}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={review.status === "Published" ? "default" : "secondary"}>
                              {review.status}
                            </Badge>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <span
                                  key={i}
                                  className={`text-sm ${
                                    i < review.rating ? "text-yellow-400" : "text-gray-300"
                                  }`}
                                >
                                  ★
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <p className="text-muted-foreground mb-4">{review.content}</p>
                        
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{review.date}</span>
                          <div className="flex items-center gap-4">
                            <span>{review.likes} likes</span>
                            <Button variant="ghost" size="sm">Edit</Button>
                            <Button variant="ghost" size="sm" className="text-red-600">Delete</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings" className="space-y-6">
                <h2 className="text-2xl font-bold">Account Settings</h2>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" defaultValue="Rahul" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" defaultValue="Sharma" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" defaultValue={userData.email} />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" defaultValue={userData.phone} />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input id="location" defaultValue={userData.location} />
                    </div>
                    
                    <Button>Save Changes</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Change Password</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <Input id="currentPassword" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword">New Password</Label>
                      <Input id="newPassword" type="password" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm New Password</Label>
                      <Input id="confirmPassword" type="password" />
                    </div>
                    <Button>Update Password</Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Notifications Tab */}
              <TabsContent value="notifications" className="space-y-6">
                <h2 className="text-2xl font-bold">Notification Preferences</h2>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Email Notifications</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">New College Listings</h4>
                        <p className="text-sm text-muted-foreground">Get notified when new colleges are added</p>
                      </div>
                      <Button variant="outline" size="sm">Enable</Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Admission Updates</h4>
                        <p className="text-sm text-muted-foreground">Important admission dates and updates</p>
                      </div>
                      <Button variant="outline" size="sm">Enable</Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Scholarship Alerts</h4>
                        <p className="text-sm text-muted-foreground">New scholarship opportunities</p>
                      </div>
                      <Button variant="outline" size="sm">Enable</Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Review Responses</h4>
                        <p className="text-sm text-muted-foreground">When someone responds to your reviews</p>
                      </div>
                      <Button variant="outline" size="sm">Enable</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}