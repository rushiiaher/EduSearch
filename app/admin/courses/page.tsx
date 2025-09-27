import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Search, Plus, Edit, Trash2, Eye, Filter, Download, BookOpen, Clock, IndianRupee } from "lucide-react"

const courses = [
  {
    id: 1,
    name: "Computer Science Engineering",
    category: "Engineering",
    duration: "4 years",
    degree: "B.Tech",
    fees: "₹2,50,000/year",
    colleges: 1247,
    eligibility: "10+2 with PCM, 75% minimum",
    description: "Comprehensive program covering programming, algorithms, data structures, and software engineering.",
    status: "Active",
    lastUpdated: "2024-01-15",
    createdBy: "Admin"
  },
  {
    id: 2,
    name: "Master of Business Administration",
    category: "Management",
    duration: "2 years",
    degree: "MBA",
    fees: "₹8,00,000/year",
    colleges: 856,
    eligibility: "Bachelor's degree with 50% minimum, CAT/MAT/XAT",
    description: "Advanced business management program with specializations in various domains.",
    status: "Active",
    lastUpdated: "2024-01-12",
    createdBy: "Admin"
  },
  {
    id: 3,
    name: "Bachelor of Medicine",
    category: "Medical",
    duration: "5.5 years",
    degree: "MBBS",
    fees: "₹5,00,000/year",
    colleges: 542,
    eligibility: "10+2 with PCB, NEET qualification",
    description: "Medical degree program for aspiring doctors with clinical training.",
    status: "Active",
    lastUpdated: "2024-01-10",
    createdBy: "Medical Admin"
  },
  {
    id: 4,
    name: "Data Science",
    category: "Technology",
    duration: "3 years",
    degree: "B.Sc",
    fees: "₹3,00,000/year",
    colleges: 234,
    eligibility: "10+2 with Mathematics, 60% minimum",
    description: "Emerging field combining statistics, programming, and domain expertise.",
    status: "Draft",
    lastUpdated: "2024-01-08",
    createdBy: "Tech Admin"
  },
  {
    id: 5,
    name: "Civil Engineering",
    category: "Engineering",
    duration: "4 years",
    degree: "B.Tech",
    fees: "₹2,00,000/year",
    colleges: 892,
    eligibility: "10+2 with PCM, 75% minimum",
    description: "Engineering discipline dealing with design and construction of infrastructure.",
    status: "Active",
    lastUpdated: "2024-01-05",
    createdBy: "Engineering Admin"
  }
]

const categories = ["All", "Engineering", "Medical", "Management", "Technology", "Arts", "Science"]
const statuses = ["All", "Active", "Draft", "Inactive"]

export default function CoursesManagementPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar currentPath="/admin/courses" />
      
      <div className="flex-1 p-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Course Management</h1>
              <p className="text-muted-foreground">Manage courses, programs, and academic offerings</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Course
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add New Course</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="courseName">Course Name</Label>
                        <Input id="courseName" placeholder="Enter course name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="engineering">Engineering</SelectItem>
                            <SelectItem value="medical">Medical</SelectItem>
                            <SelectItem value="management">Management</SelectItem>
                            <SelectItem value="technology">Technology</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="degree">Degree</Label>
                        <Input id="degree" placeholder="e.g., B.Tech, MBA" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="duration">Duration</Label>
                        <Input id="duration" placeholder="e.g., 4 years" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="fees">Fees</Label>
                        <Input id="fees" placeholder="e.g., ₹2,50,000/year" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="eligibility">Eligibility Criteria</Label>
                      <Input id="eligibility" placeholder="Enter eligibility requirements" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea id="description" placeholder="Enter course description" rows={3} />
                    </div>
                    
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Save as Draft</Button>
                      <Button>Publish Course</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Courses</p>
                    <p className="text-2xl font-bold">1,247</p>
                  </div>
                  <BookOpen className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">+23 this month</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Courses</p>
                    <p className="text-2xl font-bold">1,156</p>
                  </div>
                  <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                    <div className="h-3 w-3 bg-green-600 rounded-full"></div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">92.7% of total</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Draft Courses</p>
                    <p className="text-2xl font-bold">91</p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Pending review</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg. Fees</p>
                    <p className="text-2xl font-bold">₹3.2L</p>
                  </div>
                  <IndianRupee className="h-8 w-8 text-green-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Per year</p>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card>
            <CardContent className="p-6">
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
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((status) => (
                      <SelectItem key={status} value={status.toLowerCase()}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Courses Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Fees</TableHead>
                    <TableHead>Colleges</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {courses.map((course) => (
                    <TableRow key={course.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{course.name}</div>
                          <div className="text-sm text-muted-foreground">{course.degree}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{course.category}</Badge>
                      </TableCell>
                      <TableCell>{course.duration}</TableCell>
                      <TableCell>{course.fees}</TableCell>
                      <TableCell>{course.colleges.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={course.status === "Active" ? "default" : course.status === "Draft" ? "secondary" : "destructive"}
                        >
                          {course.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(course.lastUpdated).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing 1-5 of 1,247 courses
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
  )
}