import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Play, Pause, RotateCcw, AlertCircle, CheckCircle, Clock } from "lucide-react"

interface IngestionJob {
  id: string
  name: string
  type: "scraper" | "csv" | "api"
  status: "running" | "completed" | "failed" | "paused" | "scheduled"
  progress: number
  recordsProcessed: number
  totalRecords: number
  lastRun: Date
  nextRun?: Date
  errors?: number
}

const mockJobs: IngestionJob[] = [
  {
    id: "1",
    name: "College Data Scraper",
    type: "scraper",
    status: "running",
    progress: 65,
    recordsProcessed: 1847,
    totalRecords: 2847,
    lastRun: new Date(Date.now() - 1000 * 60 * 30),
    errors: 0,
  },
  {
    id: "2",
    name: "Course CSV Import",
    type: "csv",
    status: "completed",
    progress: 100,
    recordsProcessed: 1500,
    totalRecords: 1500,
    lastRun: new Date(Date.now() - 1000 * 60 * 60 * 2),
    errors: 0,
  },
  {
    id: "3",
    name: "Placement Data API",
    type: "api",
    status: "failed",
    progress: 25,
    recordsProcessed: 125,
    totalRecords: 500,
    lastRun: new Date(Date.now() - 1000 * 60 * 60 * 4),
    errors: 15,
  },
  {
    id: "4",
    name: "Exam Schedule Sync",
    type: "api",
    status: "scheduled",
    progress: 0,
    recordsProcessed: 0,
    totalRecords: 200,
    lastRun: new Date(Date.now() - 1000 * 60 * 60 * 24),
    nextRun: new Date(Date.now() + 1000 * 60 * 60 * 2),
    errors: 0,
  },
]

const getStatusIcon = (status: IngestionJob["status"]) => {
  switch (status) {
    case "running":
      return <Clock className="h-4 w-4 text-blue-600" />
    case "completed":
      return <CheckCircle className="h-4 w-4 text-green-600" />
    case "failed":
      return <AlertCircle className="h-4 w-4 text-red-600" />
    case "paused":
      return <Pause className="h-4 w-4 text-yellow-600" />
    case "scheduled":
      return <Clock className="h-4 w-4 text-gray-600" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

const getStatusColor = (status: IngestionJob["status"]) => {
  switch (status) {
    case "running":
      return "bg-blue-100 text-blue-800 border-blue-200"
    case "completed":
      return "bg-green-100 text-green-800 border-green-200"
    case "failed":
      return "bg-red-100 text-red-800 border-red-200"
    case "paused":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "scheduled":
      return "bg-gray-100 text-gray-800 border-gray-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

export function IngestionStatus() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Data Ingestion Jobs</CardTitle>
        <Button variant="outline" size="sm">
          View All Jobs
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockJobs.map((job) => (
            <div key={job.id} className="space-y-3 p-4 border rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getStatusIcon(job.status)}
                  <div>
                    <h4 className="font-medium">{job.name}</h4>
                    <p className="text-sm text-muted-foreground capitalize">{job.type} job</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={`text-xs ${getStatusColor(job.status)}`}>{job.status}</Badge>
                  {job.status === "running" && (
                    <Button variant="ghost" size="sm">
                      <Pause className="h-3 w-3" />
                    </Button>
                  )}
                  {job.status === "paused" && (
                    <Button variant="ghost" size="sm">
                      <Play className="h-3 w-3" />
                    </Button>
                  )}
                  {job.status === "failed" && (
                    <Button variant="ghost" size="sm">
                      <RotateCcw className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              </div>

              {job.status === "running" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progress</span>
                    <span>
                      {job.recordsProcessed.toLocaleString()} / {job.totalRecords.toLocaleString()}
                    </span>
                  </div>
                  <Progress value={job.progress} className="h-2" />
                </div>
              )}

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Last run: {job.lastRun.toLocaleString()}</span>
                {job.errors > 0 && <span className="text-red-600">{job.errors} errors</span>}
                {job.nextRun && <span>Next: {job.nextRun.toLocaleString()}</span>}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
