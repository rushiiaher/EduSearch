import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { StatsCard } from "@/components/admin/stats-card"
import { RecentActivity } from "@/components/admin/recent-activity"
import { IngestionStatus } from "@/components/admin/ingestion-status"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Building,
  BookOpen,
  Users,
  Star,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  Eye,
} from "lucide-react"

// Mock data for dashboard
const dashboardStats = {
  colleges: {
    total: 2847,
    change: { value: "+12", type: "increase" as const, period: "this week" },
    pending: 23,
  },
  courses: {
    total: 15234,
    change: { value: "+156", type: "increase" as const, period: "this week" },
    pending: 45,
  },
  reviews: {
    total: 12847,
    change: { value: "+89", type: "increase" as const, period: "this week" },
    pending: 23,
  },
  leads: {
    total: 1567,
    change: { value: "+234", type: "increase" as const, period: "this week" },
    today: 45,
  },
}

const recentLeads = [
  {
    id: "1",
    name: "Rahul Sharma",
    email: "rahul@email.com",
    phone: "+91-9876543210",
    course: "Computer Science",
    college: "IIT Delhi",
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    source: "Organic",
  },
  {
    id: "2",
    name: "Priya Patel",
    email: "priya@email.com",
    phone: "+91-9876543211",
    course: "MBA",
    college: "IIM Ahmedabad",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    source: "Paid",
  },
  {
    id: "3",
    name: "Amit Kumar",
    email: "amit@email.com",
    phone: "+91-9876543212",
    course: "Mechanical Engineering",
    college: "NIT Trichy",
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    source: "Organic",
  },
]

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar currentPath="/admin" />

      <div className="flex-1 p-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back! Here's what's happening with your platform.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button>
                <Eye className="h-4 w-4 mr-2" />
                View Site
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Colleges"
              value={dashboardStats.colleges.total.toLocaleString()}
              change={dashboardStats.colleges.change}
              icon={Building}
              description={`${dashboardStats.colleges.pending} pending approval`}
            />
            <StatsCard
              title="Total Courses"
              value={dashboardStats.courses.total.toLocaleString()}
              change={dashboardStats.courses.change}
              icon={BookOpen}
              description={`${dashboardStats.courses.pending} pending review`}
            />
            <StatsCard
              title="Reviews"
              value={dashboardStats.reviews.total.toLocaleString()}
              change={dashboardStats.reviews.change}
              icon={Star}
              description={`${dashboardStats.reviews.pending} pending moderation`}
            />
            <StatsCard
              title="Leads Generated"
              value={dashboardStats.leads.total.toLocaleString()}
              change={dashboardStats.leads.change}
              icon={Users}
              description={`${dashboardStats.leads.today} leads today`}
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Ingestion Status */}
              <IngestionStatus />

              {/* Recent Leads */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Recent Leads</CardTitle>
                  <Button variant="outline" size="sm">
                    View All Leads
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentLeads.map((lead) => (
                      <div key={lead.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{lead.name}</h4>
                            <Badge variant={lead.source === "Paid" ? "default" : "secondary"} className="text-xs">
                              {lead.source}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {lead.course} at {lead.college}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{lead.email}</span>
                            <span>{lead.phone}</span>
                            <span>{lead.timestamp.toLocaleString()}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            Contact
                          </Button>
                          <Button size="sm">Export</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* System Health */}
              <Card>
                <CardHeader>
                  <CardTitle>System Health</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">API Status</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-green-200">Healthy</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">Database</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-green-200">Connected</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      <span className="text-sm">Search Index</span>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Rebuilding</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span className="text-sm">Response Time</span>
                    </div>
                    <span className="text-sm font-medium">245ms</span>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <RecentActivity />

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start">
                    <Building className="h-4 w-4 mr-2" />
                    Add New College
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Import Courses
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Star className="h-4 w-4 mr-2" />
                    Moderate Reviews
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
