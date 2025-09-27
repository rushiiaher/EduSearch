import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, Download, Filter, Eye, Phone, Mail, ExternalLink, Users, TrendingUp, Target, IndianRupee } from "lucide-react"

const leads = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul.sharma@email.com",
    phone: "+91-9876543210",
    location: "Mumbai, Maharashtra",
    interestedCourse: "Computer Science Engineering",
    interestedCollege: "IIT Delhi",
    source: "Organic Search",
    status: "New",
    priority: "High",
    createdAt: "2024-01-15T10:30:00Z",
    lastContact: null,
    notes: "Interested in top engineering colleges",
    budget: "₹5-10L",
    qualification: "12th - 95%"
  },
  {
    id: 2,
    name: "Priya Patel",
    email: "priya.patel@email.com",
    phone: "+91-9876543211",
    location: "Ahmedabad, Gujarat",
    interestedCourse: "MBA",
    interestedCollege: "IIM Ahmedabad",
    source: "Google Ads",
    status: "Contacted",
    priority: "High",
    createdAt: "2024-01-15T09:15:00Z",
    lastContact: "2024-01-15T14:30:00Z",
    notes: "Looking for finance specialization",
    budget: "₹20-25L",
    qualification: "B.Com - 85%"
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit.kumar@email.com",
    phone: "+91-9876543212",
    location: "Delhi, Delhi",
    interestedCourse: "MBBS",
    interestedCollege: "AIIMS Delhi",
    source: "Facebook Ads",
    status: "Qualified",
    priority: "Medium",
    createdAt: "2024-01-14T16:45:00Z",
    lastContact: "2024-01-15T11:00:00Z",
    notes: "NEET qualified, looking for government colleges",
    budget: "₹2-5L",
    qualification: "12th - 92%"
  },
  {
    id: 4,
    name: "Sneha Reddy",
    email: "sneha.reddy@email.com",
    phone: "+91-9876543213",
    location: "Hyderabad, Telangana",
    interestedCourse: "Data Science",
    interestedCollege: "ISB Hyderabad",
    source: "Organic Search",
    status: "Converted",
    priority: "Low",
    createdAt: "2024-01-14T11:20:00Z",
    lastContact: "2024-01-14T15:45:00Z",
    notes: "Successfully enrolled",
    budget: "₹8-12L",
    qualification: "B.Tech - 88%"
  },
  {
    id: 5,
    name: "Vikash Singh",
    email: "vikash.singh@email.com",
    phone: "+91-9876543214",
    location: "Patna, Bihar",
    interestedCourse: "Civil Engineering",
    interestedCollege: "NIT Patna",
    source: "Referral",
    status: "Lost",
    priority: "Low",
    createdAt: "2024-01-13T14:10:00Z",
    lastContact: "2024-01-14T10:30:00Z",
    notes: "Chose different college",
    budget: "₹3-6L",
    qualification: "12th - 78%"
  }
]

const sources = ["All", "Organic Search", "Google Ads", "Facebook Ads", "Referral", "Direct"]
const statuses = ["All", "New", "Contacted", "Qualified", "Converted", "Lost"]
const priorities = ["All", "High", "Medium", "Low"]

export default function LeadsManagementPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar currentPath="/admin/leads" />
      
      <div className="flex-1 p-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Leads Management</h1>
              <p className="text-muted-foreground">Track and manage student inquiries and applications</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Leads
              </Button>
              <Button variant="outline">
                <ExternalLink className="h-4 w-4 mr-2" />
                Send to Partners
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Leads</p>
                    <p className="text-2xl font-bold">2,847</p>
                  </div>
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">+234 this week</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Conversion Rate</p>
                    <p className="text-2xl font-bold">18.5%</p>
                  </div>
                  <Target className="h-8 w-8 text-green-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">+2.3% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Revenue Generated</p>
                    <p className="text-2xl font-bold">₹12.4L</p>
                  </div>
                  <IndianRupee className="h-8 w-8 text-purple-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">This month</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Hot Leads</p>
                    <p className="text-2xl font-bold">156</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-orange-600" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">High priority</p>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search leads by name, email, or phone..." className="pl-10" />
                </div>
                <Select>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Source" />
                  </SelectTrigger>
                  <SelectContent>
                    {sources.map((source) => (
                      <SelectItem key={source} value={source.toLowerCase().replace(' ', '-')}>
                        {source}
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
                <Select>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    {priorities.map((priority) => (
                      <SelectItem key={priority} value={priority.toLowerCase()}>
                        {priority}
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

          {/* Leads Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>All Leads</CardTitle>
                <div className="flex items-center gap-2">
                  <Checkbox id="selectAll" />
                  <label htmlFor="selectAll" className="text-sm">Select All</label>
                  <Button variant="outline" size="sm" className="ml-4">
                    Bulk Actions
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox />
                    </TableHead>
                    <TableHead>Contact Info</TableHead>
                    <TableHead>Interest</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell>
                        <Checkbox />
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">{lead.name}</div>
                          <div className="text-sm text-muted-foreground">{lead.email}</div>
                          <div className="text-sm text-muted-foreground">{lead.phone}</div>
                          <div className="text-xs text-muted-foreground">{lead.location}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium text-sm">{lead.interestedCourse}</div>
                          <div className="text-sm text-muted-foreground">{lead.interestedCollege}</div>
                          <div className="text-xs text-muted-foreground">Budget: {lead.budget}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{lead.source}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            lead.status === "New" ? "default" :
                            lead.status === "Contacted" ? "secondary" :
                            lead.status === "Qualified" ? "outline" :
                            lead.status === "Converted" ? "default" : "destructive"
                          }
                          className={
                            lead.status === "Converted" ? "bg-green-100 text-green-800" :
                            lead.status === "Lost" ? "bg-red-100 text-red-800" : ""
                          }
                        >
                          {lead.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            lead.priority === "High" ? "destructive" :
                            lead.priority === "Medium" ? "default" : "secondary"
                          }
                        >
                          {lead.priority}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Lead Details - {lead.name}</DialogTitle>
                              </DialogHeader>
                              <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <h4 className="font-semibold mb-2">Contact Information</h4>
                                    <div className="space-y-1 text-sm">
                                      <p><strong>Name:</strong> {lead.name}</p>
                                      <p><strong>Email:</strong> {lead.email}</p>
                                      <p><strong>Phone:</strong> {lead.phone}</p>
                                      <p><strong>Location:</strong> {lead.location}</p>
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold mb-2">Interest Details</h4>
                                    <div className="space-y-1 text-sm">
                                      <p><strong>Course:</strong> {lead.interestedCourse}</p>
                                      <p><strong>College:</strong> {lead.interestedCollege}</p>
                                      <p><strong>Budget:</strong> {lead.budget}</p>
                                      <p><strong>Qualification:</strong> {lead.qualification}</p>
                                    </div>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-semibold mb-2">Lead Information</h4>
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    <p><strong>Source:</strong> {lead.source}</p>
                                    <p><strong>Status:</strong> {lead.status}</p>
                                    <p><strong>Priority:</strong> {lead.priority}</p>
                                    <p><strong>Created:</strong> {new Date(lead.createdAt).toLocaleString()}</p>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-semibold mb-2">Notes</h4>
                                  <p className="text-sm text-muted-foreground">{lead.notes}</p>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button variant="ghost" size="sm">
                            <Phone className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Mail className="h-4 w-4" />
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
              Showing 1-5 of 2,847 leads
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