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
import { Search, Plus, Edit, Trash2, Eye, Filter, Download, FileText, Calendar, Users, Clock } from "lucide-react"

const exams = [
  {
    id: 1,
    name: "JEE Main",
    fullName: "Joint Entrance Examination Main",
    type: "National",
    conductingBody: "NTA",
    frequency: "Twice a year",
    applicationStart: "2024-12-01",
    applicationEnd: "2025-01-15",
    examDate: "2025-01-24",
    resultDate: "2025-02-15",
    acceptingColleges: 1247,
    totalApplicants: "1,200,000",
    status: "Active",
    lastUpdated: "2024-01-15"
  },
  {
    id: 2,
    name: "NEET",
    fullName: "National Eligibility cum Entrance Test",
    type: "National",
    conductingBody: "NTA",
    frequency: "Once a year",
    applicationStart: "2024-12-15",
    applicationEnd: "2025-01-31",
    examDate: "2025-05-05",
    resultDate: "2025-06-04",
    acceptingColleges: 542,
    totalApplicants: "1,800,000",
    status: "Active",
    lastUpdated: "2024-01-12"
  },
  {
    id: 3,
    name: "CAT",
    fullName: "Common Admission Test",
    type: "National",
    conductingBody: "IIMs",
    frequency: "Once a year",
    applicationStart: "2024-08-01",
    applicationEnd: "2024-09-20",
    examDate: "2024-11-24",
    resultDate: "2025-01-05",
    acceptingColleges: 856,
    totalApplicants: "300,000",
    status: "Completed",
    lastUpdated: "2024-01-10"
  },
  {
    id: 4,
    name: "GATE",
    fullName: "Graduate Aptitude Test in Engineering",
    type: "National",
    conductingBody: "IIT/IISc",
    frequency: "Once a year",
    applicationStart: "2024-08-24",
    applicationEnd: "2024-10-07",
    examDate: "2025-02-01",
    resultDate: "2025-03-16",
    acceptingColleges: 234,
    totalApplicants: "900,000",
    status: "Active",
    lastUpdated: "2024-01-08"
  },
  {
    id: 5,
    name: "CUET",
    fullName: "Common University Entrance Test",
    type: "National",
    conductingBody: "NTA",
    frequency: "Once a year",
    applicationStart: "2025-02-01",
    applicationEnd: "2025-03-15",
    examDate: "2025-05-15",
    resultDate: "2025-06-30",
    acceptingColleges: 892,
    totalApplicants: "1,500,000",
    status: "Draft",
    lastUpdated: "2024-01-05"
  }
]

const examTypes = ["All", "National", "State", "University", "Institute"]
const statuses = ["All", "Active", "Draft", "Completed", "Cancelled"]

export default function ExamsManagementPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar currentPath="/admin/exams" />
      
      <div className="flex-1 p-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Exam Management</h1>
              <p className="text-muted-foreground">Manage entrance exams, dates, and eligibility criteria</p>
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
                    Add Exam
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl">
                  <DialogHeader>
                    <DialogTitle>Add New Exam</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="examName">Exam Name</Label>
                        <Input id="examName" placeholder="e.g., JEE Main" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input id="fullName" placeholder="Full exam name" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="type">Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="national">National</SelectItem>
                            <SelectItem value="state">State</SelectItem>
                            <SelectItem value="university">University</SelectItem>
                            <SelectItem value="institute">Institute</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="conductingBody">Conducting Body</Label>
                        <Input id="conductingBody" placeholder="e.g., NTA" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="frequency">Frequency</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select frequency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="once">Once a year</SelectItem>
                            <SelectItem value="twice">Twice a year</SelectItem>
                            <SelectItem value="multiple">Multiple times</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="applicationStart">Application Start Date</Label>
                        <Input id="applicationStart" type="date" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="applicationEnd">Application End Date</Label>
                        <Input id="applicationEnd" type="date" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="examDate">Exam Date</Label>
                        <Input id="examDate" type="date" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="resultDate">Result Date</Label>
                        <Input id="resultDate" type="date" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea id="description" placeholder="Enter exam description" rows={3} />
                    </div>
                    
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Save as Draft</Button>
                      <Button>Publish Exam</Button>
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
                    <p className="text-sm font-medium text-muted-foreground">Total Exams</p>
                    <p className="text-2xl font-bold">156</p>
                  </div>
                  <FileText className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">+5 this month</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Exams</p>
                    <p className="text-2xl font-bold">89</p>
                  </div>
                  <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                    <div className="h-3 w-3 bg-green-600 rounded-full"></div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Currently accepting applications</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Upcoming</p>
                    <p className="text-2xl font-bold">23</p>
                  </div>
                  <Calendar className="h-8 w-8 text-orange-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Next 30 days</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Applicants</p>
                    <p className="text-2xl font-bold">5.7M</p>
                  </div>
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">This academic year</p>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search exams..." className="pl-10" />
                </div>
                <Select>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {examTypes.map((type) => (
                      <SelectItem key={type} value={type.toLowerCase()}>
                        {type}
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

          {/* Exams Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Exams</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Exam Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Conducting Body</TableHead>
                    <TableHead>Application Dates</TableHead>
                    <TableHead>Exam Date</TableHead>
                    <TableHead>Colleges</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {exams.map((exam) => (
                    <TableRow key={exam.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{exam.name}</div>
                          <div className="text-sm text-muted-foreground">{exam.fullName}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{exam.type}</Badge>
                      </TableCell>
                      <TableCell>{exam.conductingBody}</TableCell>
                      <TableCell className="text-sm">
                        <div>{new Date(exam.applicationStart).toLocaleDateString()}</div>
                        <div className="text-muted-foreground">to {new Date(exam.applicationEnd).toLocaleDateString()}</div>
                      </TableCell>
                      <TableCell>{new Date(exam.examDate).toLocaleDateString()}</TableCell>
                      <TableCell>{exam.acceptingColleges.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            exam.status === "Active" ? "default" : 
                            exam.status === "Draft" ? "secondary" : 
                            exam.status === "Completed" ? "outline" : "destructive"
                          }
                        >
                          {exam.status}
                        </Badge>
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
              Showing 1-5 of 156 exams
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