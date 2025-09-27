"use client"

import { useState } from "react"
import { ChevronDown, ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const sortOptions = [
  { value: "relevance", label: "Relevance", icon: ArrowUpDown },
  { value: "rating-high", label: "Rating: High to Low", icon: ArrowUpDown },
  { value: "rating-low", label: "Rating: Low to High", icon: ArrowUpDown },
  { value: "fees-low", label: "Fees: Low to High", icon: ArrowUpDown },
  { value: "fees-high", label: "Fees: High to Low", icon: ArrowUpDown },
  { value: "popularity", label: "Popularity", icon: ArrowUpDown },
  { value: "newest", label: "Newest First", icon: ArrowUpDown },
]

interface SortDropdownProps {
  onSortChange?: (sortBy: string) => void
  currentSort?: string
}

export function SortDropdown({ onSortChange, currentSort = "relevance" }: SortDropdownProps) {
  const [selectedSort, setSelectedSort] = useState(currentSort)

  const handleSortChange = (sortValue: string) => {
    setSelectedSort(sortValue)
    onSortChange?.(sortValue)
  }

  const currentSortLabel = sortOptions.find((option) => option.value === selectedSort)?.label || "Relevance"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="justify-between min-w-[160px] bg-transparent">
          <span className="text-sm">Sort by: {currentSortLabel}</span>
          <ChevronDown className="h-4 w-4 ml-2" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {sortOptions.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => handleSortChange(option.value)}
            className="flex items-center gap-2"
          >
            <option.icon className="h-4 w-4" />
            <span>{option.label}</span>
            {selectedSort === option.value && <div className="ml-auto h-2 w-2 bg-primary rounded-full" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
