import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, IndianRupee, TrendingUp, ArrowRight } from "lucide-react"

interface RelatedCourse {
  name: string
  category: string
  duration: string
  averageFees: string
  collegesOffering: number
  popularity: "High" | "Medium" | "Low"
  description: string
}

interface RelatedCoursesProps {
  courses: RelatedCourse[]
  currentCourse: string
}

export function RelatedCourses({ courses, currentCourse }: RelatedCoursesProps) {
  const getPopularityColor = (popularity: string) => {
    switch (popularity) {
      case "High":
        return "bg-green-100 text-green-800 border-green-200"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Low":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          Related Courses
        </h3>
        <p className="text-sm text-muted-foreground">Students also explore these courses</p>
      </div>

      <div className="grid gap-4">
        {courses.map((course, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg">{course.name}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{course.description}</p>
                  </div>
                  <Badge className={getPopularityColor(course.popularity)}>
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {course.popularity} Demand
                  </Badge>
                </div>

                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <IndianRupee className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{course.averageFees}</span>
                  </div>
                  <div className="text-muted-foreground">{course.collegesOffering} colleges offering</div>
                  <Badge variant="secondary" className="text-xs">
                    {course.category}
                  </Badge>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button size="sm">
                    Explore Colleges
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
