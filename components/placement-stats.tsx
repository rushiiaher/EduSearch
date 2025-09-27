import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Building, Award } from "lucide-react"

interface PlacementData {
  year: string
  placementRate: number
  averagePackage: string
  highestPackage: string
  totalOffers: number
  topRecruiters: string[]
  sectorWiseData: {
    sector: string
    percentage: number
    averagePackage: string
  }[]
}

interface PlacementStatsProps {
  data: PlacementData[]
}

export function PlacementStats({ data }: PlacementStatsProps) {
  const latestData = data[0] // Assuming data is sorted by year desc

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{latestData.placementRate}%</div>
            <div className="text-sm text-muted-foreground">Placement Rate</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{latestData.averagePackage}</div>
            <div className="text-sm text-muted-foreground">Average Package</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{latestData.highestPackage}</div>
            <div className="text-sm text-muted-foreground">Highest Package</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{latestData.totalOffers}</div>
            <div className="text-sm text-muted-foreground">Total Offers</div>
          </CardContent>
        </Card>
      </div>

      {/* Sector-wise Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Sector-wise Placement ({latestData.year})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {latestData.sectorWiseData.map((sector, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex-1">
                  <div className="font-medium">{sector.sector}</div>
                  <div className="text-sm text-muted-foreground">Average Package: {sector.averagePackage}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{sector.percentage}%</div>
                  <div className="w-24 bg-muted rounded-full h-2 mt-1">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${sector.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Recruiters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5 text-primary" />
            Top Recruiters ({latestData.year})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {latestData.topRecruiters.map((recruiter, index) => (
              <Badge key={index} variant="secondary" className="text-sm py-1 px-3">
                {recruiter}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Year-wise Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            Placement Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.map((yearData, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="font-medium">{yearData.year}</div>
                <div className="flex items-center gap-6 text-sm">
                  <div>
                    <span className="text-muted-foreground">Placement Rate: </span>
                    <span className="font-medium">{yearData.placementRate}%</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Avg Package: </span>
                    <span className="font-medium">{yearData.averagePackage}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Highest: </span>
                    <span className="font-medium">{yearData.highestPackage}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
