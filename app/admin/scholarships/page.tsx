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
import { Search, Plus, Edit, Trash2, Eye, Filter, Download, IndianRupee, Users, Calendar, Award } from "lucide-react"

const scholarships = [
  {
    id: 1,
    name: "National Merit Scholarship",
    provider: "Government of India",
    amount: "₹50,000/year",
    category: "Merit-based",
    eligibility: "Class 12 passed with 85%+",
    applicationStart: "2024-12-01",
    applicationEnd: "2025-03-31",
    totalFunding: "₹5,00,00,000",
    applicants: 25000,
    beneficiaries: 1000,
    status: "Active",
    lastUpdated: "2024-01-15"
  },
  {
    id: 2,
    name: "Inspire Scholarship",
    provider: "Department of Science & Technology",
    amount: "₹80,000/year",
    category: "Science",
    eligibility: "Science stream, top 1% in boards",
    applicationStart: "2024-11-15",
    applicationEnd: "2025-04-15",
    totalFunding: "₹12,00,00,000",
    applicants: 15000,
    beneficiaries: 1500,
    status: "Active",
    lastUpdated: "2024-01-12"
  },
  {
    id: 3,
    name: "Minority Scholarship",
    provider: "Ministry of Minority Affairs",
    amount: "₹30,000/year",
    category: "Need-based",
    eligibility: "Minority community, 50%+ marks",
    applicationStart: "2024-10-01",
    applicationEnd: "2025-02-28",
    totalFunding: "₹15,00,00,000",
    applicants: 50000,
    beneficiaries: 5000,
    status: "Active",
    lastUpdated: "2024-01-10"
  },
  {
    id: 4,
    name: "Women in Engineering Scholarship",
    provider: "Tech Foundation",
    amount: "₹1,00,000/year",
    category: "Gender-based",
    eligibility: "Female students in engineering",
    applicationStart: "2024-09-01",
    applicationEnd: "2025-01-20",
    totalFunding: "₹8,00,00,000",
    applicants: 8000,
    beneficiaries: 800,
    status: "Closing Soon",
    lastUpdated: "2024-01-08"
  },
  {
    id: 5,
    name: "Rural Development Scholarship",
    provider: "Ministry of Rural Development",
    amount: "₹40,000/year",
    category: "Need-based",
    eligibility: "Rural background, family income < 2L",
    applicationStart: "2025-01-01",
    applicationEnd: "2025-05-10",
    totalFunding: "₹14,00,00,000",
    applicants: 35000,
    beneficiaries: 3500,
    status: "Draft",
    lastUpdated: "2024-01-05"
  }
]

const categories = ["All", "Merit-based", "Need-based", "Science", "Gender-based", "Sports"]
const statuses = ["All", "Active", "Draft", "Closed", "Closing Soon"]

export default function ScholarshipsManagementPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar currentPath="/admin/scholarships" />
      
      <div className="flex-1 p-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Scholarship Management</h1>
              <p className="text-muted-foreground">Manage scholarships, grants, and financial aid programs</p>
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
                    Add Scholarship
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl">
                  <DialogHeader>
                    <DialogTitle>Add New Scholarship</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="scholarshipName">Scholarship Name</Label>
                        <Input id="scholarshipName" placeholder="Enter scholarship name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="provider">Provider</Label>
                        <Input id="provider" placeholder="Organization/Government body" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="amount">Amount</Label>
                        <Input id="amount" placeholder="e.g., ₹50,000/year" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="merit">Merit-based</SelectItem>
                            <SelectItem value="need">Need-based</SelectItem>
                            <SelectItem value="science">Science</SelectItem>
                            <SelectItem value="gender">Gender-based</SelectItem>
                            <SelectItem value="sports">Sports</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="totalFunding">Total Funding</Label>
                        <Input id="totalFunding" placeholder="e.g., ₹5,00,00,000" />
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
                    
                    <div className="space-y-2">
                      <Label htmlFor="eligibility">Eligibility Criteria</Label>
                      <Input id="eligibility" placeholder="Enter eligibility requirements" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea id="description" placeholder="Enter scholarship description" rows={3} />
                    </div>
                    
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Save as Draft</Button>
                      <Button>Publish Scholarship</Button>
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
                    <p className="text-sm font-medium text-muted-foreground">Total Scholarships</p>
                    <p className="text-2xl font-bold">156</p>
                  </div>
                  <Award className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">+12 this month</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Funding</p>
                    <p className="text-2xl font-bold">₹500Cr</p>
                  </div>
                  <IndianRupee className="h-8 w-8 text-green-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Available this year</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Beneficiaries</p>
                    <p className="text-2xl font-bold">25.4K</p>
                  </div>
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Students helped</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Programs</p>
                    <p className="text-2xl font-bold">89</p>
                  </div>
                  <Calendar className="h-8 w-8 text-orange-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Currently accepting applications</p>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search scholarships..." className="pl-10" />
                </div>
                <Select>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category.toLowerCase().replace('-', '')}>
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
                      <SelectItem key={status} value={status.toLowerCase().replace(' ', '-')}>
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

          {/* Scholarships Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Scholarships</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Scholarship Name</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Application Period</TableHead>
                    <TableHead>Applicants</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scholarships.map((scholarship) => (
                    <TableRow key={scholarship.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{scholarship.name}</div>
                          <div className="text-sm text-muted-foreground">
                            Total Funding: {scholarship.totalFunding}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{scholarship.provider}</TableCell>
                      <TableCell>{scholarship.amount}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{scholarship.category}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        <div>{new Date(scholarship.applicationStart).toLocaleDateString()}</div>
                        <div className="text-muted-foreground">to {new Date(scholarship.applicationEnd).toLocaleDateString()}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{scholarship.applicants.toLocaleString()} applied</div>
                          <div className="text-muted-foreground">{scholarship.beneficiaries.toLocaleString()} selected</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            scholarship.status === "Active" ? "default" : 
                            scholarship.status === "Draft" ? "secondary" : 
                            scholarship.status === "Closing Soon" ? "destructive" : "outline"
                          }
                        >
                          {scholarship.status}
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
              Showing 1-5 of 156 scholarships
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