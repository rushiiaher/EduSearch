import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Clock, IndianRupee, Users, ArrowRight } from "lucide-react"

interface Course {
  name: string
  duration: string
  fees: string
  seats: number
  eligibility: string
  category: string
}

interface CourseListProps {
  courses: Course[]
  collegeName: string
}

export function CourseList({ courses, collegeName }: CourseListProps) {
  const groupedCourses = courses.reduce(
    (acc, course) => {
      if (!acc[course.category]) {
        acc[course.category] = []
      }
      acc[course.category].push(course)
      return acc
    },
    {} as Record<string, Course[]>,
  )

  return (
    <div className="space-y-6">
      {Object.entries(groupedCourses).map(([category, categorycourses]) => (
        <div key={category}>
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            {category}
          </h3>
          <div className="grid gap-4">
            {categorycourses.map((course, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      <div>
                        <h4 className="font-semibold text-lg">{course.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{course.eligibility}</p>
                      </div>

                      <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <IndianRupee className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{course.fees}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{course.seats} seats</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 ml-4">
                      <Button size="sm" variant="outline">
                        View Details
                        <ArrowRight className="h-3 w-3 ml-1" />
                      </Button>
                      <Button size="sm">Apply Now</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
