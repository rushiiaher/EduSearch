"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Filter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface FilterSidebarProps {
  onFiltersChange?: (filters: any) => void
  activeFilters?: any
}

const cities = [
  { name: "Delhi", count: 1247 },
  { name: "Mumbai", count: 892 },
  { name: "Bangalore", count: 756 },
  { name: "Chennai", count: 634 },
  { name: "Hyderabad", count: 523 },
  { name: "Pune", count: 445 },
  { name: "Kolkata", count: 387 },
  { name: "Ahmedabad", count: 298 },
]

const collegeTypes = [
  { name: "Government", count: 2847 },
  { name: "Private", count: 4521 },
  { name: "Deemed", count: 892 },
  { name: "Autonomous", count: 567 },
]

const degrees = [
  { name: "Engineering", count: 3456 },
  { name: "Medical", count: 1234 },
  { name: "Management", count: 2134 },
  { name: "Arts", count: 1876 },
  { name: "Science", count: 1654 },
  { name: "Commerce", count: 1432 },
]

const exams = [
  { name: "JEE Main", count: 2847 },
  { name: "NEET", count: 1923 },
  { name: "CAT", count: 892 },
  { name: "GATE", count: 756 },
  { name: "CLAT", count: 445 },
  { name: "XAT", count: 334 },
]

export function FilterSidebar({ onFiltersChange, activeFilters }: FilterSidebarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [feeRange, setFeeRange] = useState([0, 50])
  const [ratingRange, setRatingRange] = useState([0, 5])
  const [selectedCities, setSelectedCities] = useState<string[]>([])
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [selectedDegrees, setSelectedDegrees] = useState<string[]>([])
  const [selectedExams, setSelectedExams] = useState<string[]>([])

  const [openSections, setOpenSections] = useState({
    city: true,
    type: true,
    degree: true,
    fees: true,
    rating: true,
    exams: false,
  })

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev],
    }))
  }

  const handleCityChange = (city: string, checked: boolean) => {
    setSelectedCities((prev) => (checked ? [...prev, city] : prev.filter((c) => c !== city)))
  }

  const handleTypeChange = (type: string, checked: boolean) => {
    setSelectedTypes((prev) => (checked ? [...prev, type] : prev.filter((t) => t !== type)))
  }

  const handleDegreeChange = (degree: string, checked: boolean) => {
    setSelectedDegrees((prev) => (checked ? [...prev, degree] : prev.filter((d) => d !== degree)))
  }

  const handleExamChange = (exam: string, checked: boolean) => {
    setSelectedExams((prev) => (checked ? [...prev, exam] : prev.filter((e) => e !== exam)))
  }

  const clearAllFilters = () => {
    setSelectedCities([])
    setSelectedTypes([])
    setSelectedDegrees([])
    setSelectedExams([])
    setFeeRange([0, 50])
    setRatingRange([0, 5])
  }

  const activeFilterCount =
    selectedCities.length +
    selectedTypes.length +
    selectedDegrees.length +
    selectedExams.length +
    (feeRange[0] > 0 || feeRange[1] < 50 ? 1 : 0) +
    (ratingRange[0] > 0 || ratingRange[1] < 5 ? 1 : 0)

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <Button variant="outline" onClick={() => setIsOpen(true)} className="w-full justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filters
            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="ml-2">
                {activeFilterCount}
              </Badge>
            )}
          </div>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <FilterContent
          openSections={openSections}
          toggleSection={toggleSection}
          cities={cities}
          collegeTypes={collegeTypes}
          degrees={degrees}
          exams={exams}
          selectedCities={selectedCities}
          selectedTypes={selectedTypes}
          selectedDegrees={selectedDegrees}
          selectedExams={selectedExams}
          feeRange={feeRange}
          ratingRange={ratingRange}
          handleCityChange={handleCityChange}
          handleTypeChange={handleTypeChange}
          handleDegreeChange={handleDegreeChange}
          handleExamChange={handleExamChange}
          setFeeRange={setFeeRange}
          setRatingRange={setRatingRange}
          clearAllFilters={clearAllFilters}
          activeFilterCount={activeFilterCount}
        />
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-background">
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold">Filters</h2>
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="p-4 overflow-y-auto h-[calc(100vh-120px)]">
            <FilterContent
              openSections={openSections}
              toggleSection={toggleSection}
              cities={cities}
              collegeTypes={collegeTypes}
              degrees={degrees}
              exams={exams}
              selectedCities={selectedCities}
              selectedTypes={selectedTypes}
              selectedDegrees={selectedDegrees}
              selectedExams={selectedExams}
              feeRange={feeRange}
              ratingRange={ratingRange}
              handleCityChange={handleCityChange}
              handleTypeChange={handleTypeChange}
              handleDegreeChange={handleDegreeChange}
              handleExamChange={handleExamChange}
              setFeeRange={setFeeRange}
              setRatingRange={setRatingRange}
              clearAllFilters={clearAllFilters}
              activeFilterCount={activeFilterCount}
            />
          </div>
          <div className="p-4 border-t">
            <Button onClick={() => setIsOpen(false)} className="w-full">
              Apply Filters
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

function FilterContent({
  openSections,
  toggleSection,
  cities,
  collegeTypes,
  degrees,
  exams,
  selectedCities,
  selectedTypes,
  selectedDegrees,
  selectedExams,
  feeRange,
  ratingRange,
  handleCityChange,
  handleTypeChange,
  handleDegreeChange,
  handleExamChange,
  setFeeRange,
  setRatingRange,
  clearAllFilters,
  activeFilterCount,
}: any) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        {activeFilterCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearAllFilters}>
            Clear All
          </Button>
        )}
      </div>

      {/* City Filter */}
      <Card>
        <Collapsible open={openSections.city} onOpenChange={() => toggleSection("city")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="flex items-center justify-between text-base">
                City
                {openSections.city ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {cities.slice(0, 6).map((city) => (
                  <div key={city.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={`city-${city.name}`}
                        checked={selectedCities.includes(city.name)}
                        onCheckedChange={(checked) => handleCityChange(city.name, checked as boolean)}
                      />
                      <Label htmlFor={`city-${city.name}`} className="text-sm">
                        {city.name}
                      </Label>
                    </div>
                    <span className="text-xs text-muted-foreground">{city.count}</span>
                  </div>
                ))}
                <Button variant="ghost" size="sm" className="w-full text-xs">
                  Show More Cities
                </Button>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* College Type Filter */}
      <Card>
        <Collapsible open={openSections.type} onOpenChange={() => toggleSection("type")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="flex items-center justify-between text-base">
                College Type
                {openSections.type ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {collegeTypes.map((type) => (
                  <div key={type.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={`type-${type.name}`}
                        checked={selectedTypes.includes(type.name)}
                        onCheckedChange={(checked) => handleTypeChange(type.name, checked as boolean)}
                      />
                      <Label htmlFor={`type-${type.name}`} className="text-sm">
                        {type.name}
                      </Label>
                    </div>
                    <span className="text-xs text-muted-foreground">{type.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Degree Filter */}
      <Card>
        <Collapsible open={openSections.degree} onOpenChange={() => toggleSection("degree")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="flex items-center justify-between text-base">
                Degree
                {openSections.degree ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {degrees.map((degree) => (
                  <div key={degree.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={`degree-${degree.name}`}
                        checked={selectedDegrees.includes(degree.name)}
                        onCheckedChange={(checked) => handleDegreeChange(degree.name, checked as boolean)}
                      />
                      <Label htmlFor={`degree-${degree.name}`} className="text-sm">
                        {degree.name}
                      </Label>
                    </div>
                    <span className="text-xs text-muted-foreground">{degree.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Fees Filter */}
      <Card>
        <Collapsible open={openSections.fees} onOpenChange={() => toggleSection("fees")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="flex items-center justify-between text-base">
                Annual Fees (Lakhs)
                {openSections.fees ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <Slider value={feeRange} onValueChange={setFeeRange} max={50} step={1} className="w-full" />
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>₹{feeRange[0]}L</span>
                  <span>₹{feeRange[1]}L+</span>
                </div>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Rating Filter */}
      <Card>
        <Collapsible open={openSections.rating} onOpenChange={() => toggleSection("rating")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="flex items-center justify-between text-base">
                Rating
                {openSections.rating ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <Slider value={ratingRange} onValueChange={setRatingRange} max={5} step={0.1} className="w-full" />
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{ratingRange[0].toFixed(1)}★</span>
                  <span>{ratingRange[1].toFixed(1)}★</span>
                </div>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Exams Filter */}
      <Card>
        <Collapsible open={openSections.exams} onOpenChange={() => toggleSection("exams")}>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
              <CardTitle className="flex items-center justify-between text-base">
                Entrance Exams
                {openSections.exams ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {exams.map((exam) => (
                  <div key={exam.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={`exam-${exam.name}`}
                        checked={selectedExams.includes(exam.name)}
                        onCheckedChange={(checked) => handleExamChange(exam.name, checked as boolean)}
                      />
                      <Label htmlFor={`exam-${exam.name}`} className="text-sm">
                        {exam.name}
                      </Label>
                    </div>
                    <span className="text-xs text-muted-foreground">{exam.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>
    </div>
  )
}
