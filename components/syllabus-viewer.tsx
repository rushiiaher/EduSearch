"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, ChevronUp, BookOpen, Clock } from "lucide-react"

interface SyllabusItem {
  semester: string
  subjects: {
    name: string
    credits: number
    topics: string[]
  }[]
}

interface SyllabusViewerProps {
  syllabus: SyllabusItem[]
  courseName: string
}

export function SyllabusViewer({ syllabus, courseName }: SyllabusViewerProps) {
  const [openSemesters, setOpenSemesters] = useState<Record<string, boolean>>({
    [syllabus[0]?.semester]: true, // Open first semester by default
  })

  const toggleSemester = (semester: string) => {
    setOpenSemesters((prev) => ({
      ...prev,
      [semester]: !prev[semester],
    }))
  }

  const totalCredits = syllabus.reduce(
    (total, sem) => total + sem.subjects.reduce((semTotal, subject) => semTotal + subject.credits, 0),
    0,
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          {courseName} Syllabus
        </h3>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>Total Credits: {totalCredits}</span>
        </div>
      </div>

      <div className="space-y-4">
        {syllabus.map((semester, index) => (
          <Card key={index}>
            <Collapsible open={openSemesters[semester.semester]} onOpenChange={() => toggleSemester(semester.semester)}>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                  <CardTitle className="flex items-center justify-between text-base">
                    <span>{semester.semester}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground font-normal">
                        {semester.subjects.length} subjects •{" "}
                        {semester.subjects.reduce((total, subject) => total + subject.credits, 0)} credits
                      </span>
                      {openSemesters[semester.semester] ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </div>
                  </CardTitle>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="pt-0">
                  <div className="space-y-4">
                    {semester.subjects.map((subject, subIndex) => (
                      <div key={subIndex} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-medium">{subject.name}</h4>
                          <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">
                            {subject.credits} credits
                          </span>
                        </div>
                        <div className="space-y-2">
                          <p className="text-sm text-muted-foreground">Topics covered:</p>
                          <div className="grid gap-1">
                            {subject.topics.map((topic, topicIndex) => (
                              <div key={topicIndex} className="text-sm flex items-start gap-2">
                                <span className="text-muted-foreground">•</span>
                                <span>{topic}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        ))}
      </div>
    </div>
  )
}
