"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { FilterSidebar } from "@/components/filter-sidebar"
import { SortDropdown } from "@/components/sort-dropdown"
import { CollegeCard } from "@/components/college-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Grid, List, Loader2 } from "lucide-react"

// Mock data for search results
const mockColleges = [
  {
    name: "Indian Institute of Technology Delhi",
    location: "New Delhi",
    type: "Government",
    rating: 4.8,
    reviews: 2847,
    fees: "2.5L/year",
    image: "/modern-university-campus.png",
    courses: ["Computer Science", "Mechanical Engineering", "Electrical Engineering", "Civil Engineering"],
    established: "1961",
  },
  {
    name: "All India Institute of Medical Sciences",
    location: "New Delhi",
    type: "Government",
    rating: 4.9,
    reviews: 1923,
    fees: "1.4L/year",
    image: "/medical-college-building-with-modern-facilities.jpg",
    courses: ["MBBS", "MD", "MS", "Nursing"],
    established: "1956",
  },
  {
    name: "Indian School of Business",
    location: "Hyderabad",
    type: "Private",
    rating: 4.7,
    reviews: 1456,
    fees: "35L/year",
    image: "/modern-business-school-campus.jpg",
    courses: ["MBA", "Executive MBA", "Management", "Finance"],
    established: "2001",
  },
  {
    name: "Delhi Technological University",
    location: "New Delhi",
    type: "Government",
    rating: 4.5,
    reviews: 1234,
    fees: "3.2L/year",
    image: "/modern-engineering-college.jpg",
    courses: ["Computer Science", "Electronics", "Mechanical", "Civil"],
    established: "1941",
  },
  {
    name: "Manipal Institute of Technology",
    location: "Manipal",
    type: "Private",
    rating: 4.4,
    reviews: 987,
    fees: "18L/year",
    image: "/private-engineering-college-campus.jpg",
    courses: ["Computer Science", "Information Technology", "Biotechnology"],
    established: "1957",
  },
  {
    name: "Vellore Institute of Technology",
    location: "Vellore",
    type: "Private",
    rating: 4.3,
    reviews: 2156,
    fees: "8.5L/year",
    image: "/large-university-campus.jpg",
    courses: ["Computer Science", "Electronics", "Mechanical", "Chemical"],
    established: "1984",
  },
]

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""

  const [colleges, setColleges] = useState(mockColleges)
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState("relevance")

  const resultsPerPage = 12
  const totalResults = 15847
  const totalPages = Math.ceil(totalResults / resultsPerPage)

  useEffect(() => {
    // Simulate loading when search params change
    setLoading(true)
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [query, sortBy])

  const handleSortChange = (newSortBy: string) => {
    setSortBy(newSortBy)
    setCurrentPage(1)
  }

  const handleLoadMore = () => {
    setCurrentPage((prev) => prev + 1)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Search Header */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-6">
          <div className="max-w-2xl mx-auto mb-4">
            <SearchBar />
          </div>

          {query && (
            <div className="text-center">
              <h1 className="text-2xl font-semibold mb-2">Search Results for "{query}"</h1>
              <p className="text-muted-foreground">Found {totalResults.toLocaleString()} colleges and courses</p>
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filter Sidebar */}
          <div className="w-80 flex-shrink-0">
            <FilterSidebar />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <p className="text-sm text-muted-foreground">
                  Showing {(currentPage - 1) * resultsPerPage + 1}-
                  {Math.min(currentPage * resultsPerPage, totalResults)} of {totalResults.toLocaleString()} results
                </p>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="gap-1">
                    <MapPin className="h-3 w-3" />
                    Delhi
                  </Badge>
                  <Badge variant="secondary">Engineering</Badge>
                  <Button variant="ghost" size="sm" className="text-xs h-6">
                    Clear all
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <SortDropdown onSortChange={handleSortChange} currentSort={sortBy} />

                <div className="flex items-center border rounded-md">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">Loading results...</span>
              </div>
            )}

            {/* Results Grid/List */}
            {!loading && (
              <>
                <div className={viewMode === "grid" ? "grid md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
                  {colleges.map((college, index) => (
                    <div key={index}>
                      {viewMode === "grid" ? (
                        <CollegeCard {...college} />
                      ) : (
                        <Card className="overflow-hidden hover:shadow-md transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex gap-6">
                              <div className="w-32 h-24 flex-shrink-0 overflow-hidden rounded-lg">
                                <img
                                  src={college.image || "/placeholder.svg"}
                                  alt={college.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 space-y-3">
                                <div>
                                  <h3 className="font-semibold text-lg">{college.name}</h3>
                                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                    <span className="flex items-center gap-1">
                                      <MapPin className="h-3 w-3" />
                                      {college.location}
                                    </span>
                                    <Badge variant="secondary" className="text-xs">
                                      {college.type}
                                    </Badge>
                                    <span>Est. {college.established}</span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-6">
                                  <div className="flex items-center gap-1">
                                    <span className="text-yellow-500">★</span>
                                    <span className="font-medium">{college.rating}</span>
                                    <span className="text-sm text-muted-foreground">({college.reviews} reviews)</span>
                                  </div>
                                  <div className="text-sm">
                                    <span className="font-medium">₹{college.fees}</span>
                                  </div>
                                </div>

                                <div className="flex items-center justify-between">
                                  <div className="flex flex-wrap gap-1">
                                    {college.courses.slice(0, 2).map((course, idx) => (
                                      <Badge key={idx} variant="outline" className="text-xs">
                                        {course}
                                      </Badge>
                                    ))}
                                    {college.courses.length > 2 && (
                                      <Badge variant="outline" className="text-xs">
                                        +{college.courses.length - 2} more
                                      </Badge>
                                    )}
                                  </div>

                                  <div className="flex gap-2">
                                    <Button variant="outline" size="sm">
                                      View Details
                                    </Button>
                                    <Button size="sm">Apply Now</Button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  ))}
                </div>

                {/* Load More / Pagination */}
                <div className="mt-12 text-center">
                  {currentPage < totalPages ? (
                    <Button onClick={handleLoadMore} size="lg" variant="outline">
                      Load More Results
                    </Button>
                  ) : (
                    <p className="text-muted-foreground">You've reached the end of results</p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
