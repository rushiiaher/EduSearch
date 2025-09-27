import { Star, MapPin, IndianRupee } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface CollegeCardProps {
  name: string
  location: string
  type: string
  rating: number
  reviews: number
  fees: string
  image: string
  courses: string[]
  established: string
}

export function CollegeCard({
  name,
  location,
  type,
  rating,
  reviews,
  fees,
  image,
  courses,
  established,
}: CollegeCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-video relative overflow-hidden">
        <img src={image || "/placeholder.svg"} alt={name} className="w-full h-full object-cover" />
        <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">{type}</Badge>
      </div>
      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg text-balance">{name}</h3>
            <div className="flex items-center gap-1 text-muted-foreground mt-1">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">{location}</span>
              <span className="text-sm">• Est. {established}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{rating}</span>
              <span className="text-sm text-muted-foreground">({reviews} reviews)</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <IndianRupee className="h-4 w-4" />
              <span className="text-sm font-medium">{fees}</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Popular Courses:</p>
            <div className="flex flex-wrap gap-1">
              {courses.slice(0, 3).map((course, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {course}
                </Badge>
              ))}
              {courses.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{courses.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              View Details
            </Button>
            <Button size="sm" className="flex-1">
              Apply Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
