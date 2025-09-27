import { Star, MapPin, IndianRupee, Users, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface CollegeOfferingCardProps {
  collegeName: string
  location: string
  type: string
  rating: number
  reviews: number
  fees: string
  seats: number
  cutoff?: string
  image: string
  established: string
}

export function CollegeOfferingCard({
  collegeName,
  location,
  type,
  rating,
  reviews,
  fees,
  seats,
  cutoff,
  image,
  established,
}: CollegeOfferingCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex gap-4">
          <div className="w-20 h-16 flex-shrink-0 overflow-hidden rounded-lg">
            <img src={image || "/placeholder.svg"} alt={collegeName} className="w-full h-full object-cover" />
          </div>

          <div className="flex-1 space-y-3">
            <div>
              <h3 className="font-semibold text-lg text-balance">{collegeName}</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                <MapPin className="h-3 w-3" />
                <span>{location}</span>
                <Badge variant="secondary" className="text-xs">
                  {type}
                </Badge>
                <span>• Est. {established}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{rating}</span>
                <span className="text-muted-foreground">({reviews})</span>
              </div>
              <div className="flex items-center gap-1">
                <IndianRupee className="h-3 w-3 text-muted-foreground" />
                <span className="font-medium">{fees}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3 text-muted-foreground" />
                <span>{seats} seats</span>
              </div>
              {cutoff && (
                <div className="text-muted-foreground">
                  Cutoff: <span className="font-medium">{cutoff}</span>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                View College
              </Button>
              <Button size="sm">
                Apply Now
                <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
