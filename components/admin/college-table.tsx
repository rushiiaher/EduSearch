"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, Filter, Plus, MoreHorizontal, Edit, Eye, Trash2, Copy, History } from "lucide-react"

interface College {
  id: string
  name: string
  shortName: string
  type: "government" | "private" | "deemed" | "autonomous"
  city: string
  state: string
  established: string
  status: "active" | "inactive" | "pending"
  lastUpdated: Date
  courses: number
  reviews: number
}

const mockColleges: College[] = [
  {
    id: "1",
    name: "Indian Institute of Technology Delhi",
    shortName: "IIT Delhi",
    type: "government",
    city: "New Delhi",
    state: "Delhi",
    established: "1961",
    status: "active",
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 2),
    courses: 45,
    reviews: 2847,
  },
  {
    id: "2",
    name: "All India Institute of Medical Sciences",
    shortName: "AIIMS Delhi",
    type: "government",
    city: "New Delhi",
    state: "Delhi",
    established: "1956",
    status: "active",
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 24),
    courses: 23,
    reviews: 1923,
  },
  {
    id: "3",
    name: "Indian School of Business",
    shortName: "ISB",
    type: "private",
    city: "Hyderabad",
    state: "Telangana",
    established: "2001",
    status: "pending",
    lastUpdated: new Date(Date.now() - 1000 * 60 * 30),
    courses: 12,
    reviews: 1456,
  },
]

interface CollegeTableProps {
  onEdit: (college: College) => void
  onView: (college: College) => void
  onDelete: (college: College) => void
  onAdd: () => void
}

export function CollegeTable({ onEdit, onView, onDelete, onAdd }: CollegeTableProps) {
  const [colleges, setColleges] = useState(mockColleges)
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const filteredColleges = colleges.filter((college) => {
    const matchesSearch =
      college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      college.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      college.city.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesType = typeFilter === "all" || college.type === typeFilter
    const matchesStatus = statusFilter === "all" || college.status === statusFilter

    return matchesSearch && matchesType && matchesStatus
  })

  const totalPages = Math.ceil(filteredColleges.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedColleges = filteredColleges.slice(startIndex, startIndex + itemsPerPage)

  const getStatusColor = (status: College["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200"
      case "inactive":
        return "bg-gray-100 text-gray-800 border-gray-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getTypeColor = (type: College["type"]) => {
    switch (type) {
      case "government":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "private":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "deemed":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "autonomous":
        return "bg-teal-100 text-teal-800 border-teal-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">College Management</h2>
          <p className="text-muted-foreground">Manage all colleges in your database</p>
        </div>
        <Button onClick={onAdd}>
          <Plus className="h-4 w-4 mr-2" />
          Add College
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filters & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search colleges by name, city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="government">Government</SelectItem>
                <SelectItem value="private">Private</SelectItem>
                <SelectItem value="deemed">Deemed</SelectItem>
                <SelectItem value="autonomous">Autonomous</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredColleges.length)} of{" "}
          {filteredColleges.length} colleges
        </span>
        <span>Total: {colleges.length} colleges</span>
      </div>

      {/* Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>College</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Established</TableHead>
              <TableHead>Courses</TableHead>
              <TableHead>Reviews</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedColleges.map((college) => (
              <TableRow key={college.id}>
                <TableCell>
                  <div>
                    <div className="font-medium">{college.name}</div>
                    <div className="text-sm text-muted-foreground">{college.shortName}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={`text-xs ${getTypeColor(college.type)}`}>{college.type}</Badge>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    <div>{college.city}</div>
                    <div className="text-muted-foreground">{college.state}</div>
                  </div>
                </TableCell>
                <TableCell>{college.established}</TableCell>
                <TableCell>{college.courses}</TableCell>
                <TableCell>{college.reviews.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge className={`text-xs ${getStatusColor(college.status)}`}>{college.status}</Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {college.lastUpdated.toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onView(college)}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEdit(college)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Copy className="h-4 w-4 mr-2" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <History className="h-4 w-4 mr-2" />
                        View History
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => onDelete(college)} className="text-red-600">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  )
}
