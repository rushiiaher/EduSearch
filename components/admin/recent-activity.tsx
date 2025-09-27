import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { formatDistanceToNow } from "date-fns"

interface Activity {
  id: string
  type: "college_added" | "review_pending" | "lead_generated" | "import_completed" | "user_registered"
  title: string
  description: string
  timestamp: Date
  user?: string
  status?: "success" | "pending" | "error"
}

const mockActivities: Activity[] = [
  {
    id: "1",
    type: "college_added",
    title: "New College Added",
    description: "IIT Guwahati added to database",
    timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    user: "Admin",
    status: "success",
  },
  {
    id: "2",
    type: "review_pending",
    title: "Review Pending Approval",
    description: "Review for BITS Pilani needs moderation",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    user: "Student123",
    status: "pending",
  },
  {
    id: "3",
    type: "lead_generated",
    title: "New Lead Generated",
    description: "Student interested in Computer Science at IIT Delhi",
    timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
    status: "success",
  },
  {
    id: "4",
    type: "import_completed",
    title: "Data Import Completed",
    description: "Successfully imported 150 new courses",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    user: "System",
    status: "success",
  },
  {
    id: "5",
    type: "user_registered",
    title: "New User Registration",
    description: "New student registered from Mumbai",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
    status: "success",
  },
]

const getActivityIcon = (type: Activity["type"]) => {
  switch (type) {
    case "college_added":
      return "🏫"
    case "review_pending":
      return "⭐"
    case "lead_generated":
      return "👤"
    case "import_completed":
      return "📊"
    case "user_registered":
      return "✅"
    default:
      return "📝"
  }
}

const getStatusColor = (status?: Activity["status"]) => {
  switch (status) {
    case "success":
      return "bg-green-100 text-green-800 border-green-200"
    case "pending":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "error":
      return "bg-red-100 text-red-800 border-red-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockActivities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">{getActivityIcon(activity.type)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{activity.title}</p>
                  {activity.status && (
                    <Badge className={`text-xs ${getStatusColor(activity.status)}`}>{activity.status}</Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{activity.description}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{formatDistanceToNow(activity.timestamp, { addSuffix: true })}</span>
                  {activity.user && (
                    <>
                      <span>•</span>
                      <span>by {activity.user}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
