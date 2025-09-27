"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, MapPin, BookOpen, GraduationCap, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const searchSuggestions = [
  { type: "college", name: "IIT Delhi", location: "New Delhi" },
  { type: "course", name: "Computer Science Engineering", category: "Engineering" },
  { type: "exam", name: "JEE Main", category: "Engineering Entrance" },
  { type: "city", name: "Bangalore", state: "Karnataka" },
  { type: "college", name: "AIIMS Delhi", location: "New Delhi" },
  { type: "course", name: "MBA", category: "Management" },
]

const getIcon = (type: string) => {
  switch (type) {
    case "college":
      return <Building className="h-4 w-4" />
    case "course":
      return <BookOpen className="h-4 w-4" />
    case "exam":
      return <GraduationCap className="h-4 w-4" />
    case "city":
      return <MapPin className="h-4 w-4" />
    default:
      return <Search className="h-4 w-4" />
  }
}

export function SearchBar() {
  const [query, setQuery] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const router = useRouter()

  const filteredSuggestions = searchSuggestions.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      (item.location && item.location.toLowerCase().includes(query.toLowerCase())) ||
      (item.category && item.category.toLowerCase().includes(query.toLowerCase())),
  )

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`)
      setShowSuggestions(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  const handleSuggestionClick = (suggestion: any) => {
    setQuery(suggestion.name)
    setShowSuggestions(false)
    router.push(`/search?q=${encodeURIComponent(suggestion.name)}`)
  }

  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
        <Input
          type="text"
          placeholder="Search colleges, courses, exams, or cities..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onKeyPress={handleKeyPress}
          className="pl-12 pr-24 h-14 text-lg bg-card border-2 border-border focus:border-primary"
        />
        <Button size="lg" onClick={handleSearch} className="absolute right-2 top-1/2 transform -translate-y-1/2 h-10">
          Search
        </Button>
      </div>

      {showSuggestions && (query.length > 0 || true) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
          {query.length === 0 ? (
            <div className="p-4">
              <p className="text-sm text-muted-foreground mb-3">Popular searches:</p>
              <div className="space-y-2">
                {searchSuggestions.slice(0, 6).map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleSuggestionClick(item)}
                    className="flex items-center gap-3 p-2 hover:bg-accent rounded-md cursor-pointer"
                  >
                    {getIcon(item.type)}
                    <div className="flex-1">
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-muted-foreground">{item.location || item.category}</div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {item.type}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          ) : filteredSuggestions.length > 0 ? (
            <div className="p-2">
              {filteredSuggestions.map((item, index) => (
                <div
                  key={index}
                  onClick={() => handleSuggestionClick(item)}
                  className="flex items-center gap-3 p-2 hover:bg-accent rounded-md cursor-pointer"
                >
                  {getIcon(item.type)}
                  <div className="flex-1">
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-muted-foreground">{item.location || item.category}</div>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {item.type}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center text-muted-foreground">No results found for "{query}"</div>
          )}
        </div>
      )}
    </div>
  )
}
