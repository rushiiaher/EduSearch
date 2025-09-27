"use client"

import { useState } from "react"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { CollegeTable } from "@/components/admin/college-table"
import { CollegeForm } from "@/components/admin/college-form"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Building, Edit, Trash2 } from "lucide-react"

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

type ViewMode = "list" | "add" | "edit" | "view"

export default function CollegesPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("list")
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const handleAdd = () => {
    setSelectedCollege(null)
    setViewMode("add")
  }

  const handleEdit = (college: College) => {
    setSelectedCollege(college)
    setViewMode("edit")
  }

  const handleView = (college: College) => {
    setSelectedCollege(college)
    setViewMode("view")
  }

  const handleDelete = (college: College) => {
    setSelectedCollege(college)
    setShowDeleteDialog(true)
  }

  const handleSubmit = (data: any) => {
    console.log("Submitting college data:", data)
    // Handle form submission
    setViewMode("list")
  }

  const handleCancel = () => {
    setSelectedCollege(null)
    setViewMode("list")
  }

  const confirmDelete = () => {
    if (selectedCollege) {
      console.log("Deleting college:", selectedCollege.id)
      // Handle deletion
      setShowDeleteDialog(false)
      setSelectedCollege(null)
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar currentPath="/admin/colleges" />

      <div className="flex-1 p-8">
        {viewMode === "list" && (
          <CollegeTable onAdd={handleAdd} onEdit={handleEdit} onView={handleView} onDelete={handleDelete} />
        )}

        {(viewMode === "add" || viewMode === "edit") && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={handleCancel}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to List
              </Button>
              <div>
                <h1 className="text-2xl font-bold">{viewMode === "add" ? "Add New College" : "Edit College"}</h1>
                <p className="text-muted-foreground">
                  {viewMode === "add"
                    ? "Create a new college entry in the database"
                    : `Editing ${selectedCollege?.name}`}
                </p>
              </div>
            </div>

            <CollegeForm
              initialData={selectedCollege || undefined}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isEditing={viewMode === "edit"}
            />
          </div>
        )}

        {viewMode === "view" && selectedCollege && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={handleCancel}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to List
                </Button>
                <div>
                  <h1 className="text-2xl font-bold">{selectedCollege.name}</h1>
                  <p className="text-muted-foreground">{selectedCollege.shortName}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleEdit(selectedCollege)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button variant="outline" onClick={() => handleDelete(selectedCollege)}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5" />
                  College Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Type</label>
                      <p className="capitalize">{selectedCollege.type}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Location</label>
                      <p>
                        {selectedCollege.city}, {selectedCollege.state}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Established</label>
                      <p>{selectedCollege.established}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Status</label>
                      <p className="capitalize">{selectedCollege.status}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Courses</label>
                      <p>{selectedCollege.courses} courses offered</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Reviews</label>
                      <p>{selectedCollege.reviews.toLocaleString()} student reviews</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Delete Confirmation Dialog */}
        <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete College</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p>
                Are you sure you want to delete <strong>{selectedCollege?.name}</strong>? This action cannot be undone
                and will also remove all associated courses and reviews.
              </p>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={confirmDelete}>
                  Delete College
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
