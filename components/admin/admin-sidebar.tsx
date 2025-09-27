"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  Building,
  BookOpen,
  GraduationCap,
  MessageSquare,
  Star,
  FileText,
  Upload,
  Settings,
  Users,
  BarChart3,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin",
    badge: null,
  },
  {
    title: "Colleges",
    icon: Building,
    href: "/admin/colleges",
    badge: "2,847",
  },
  {
    title: "Courses",
    icon: BookOpen,
    href: "/admin/courses",
    badge: "15,234",
  },
  {
    title: "Exams",
    icon: GraduationCap,
    href: "/admin/exams",
    badge: "156",
  },
  {
    title: "Reviews",
    icon: Star,
    href: "/admin/reviews",
    badge: "23",
    badgeVariant: "destructive" as const,
  },
  {
    title: "Q&A",
    icon: MessageSquare,
    href: "/admin/qa",
    badge: "12",
    badgeVariant: "destructive" as const,
  },
  {
    title: "Content",
    icon: FileText,
    href: "/admin/content",
    badge: null,
  },
  {
    title: "Data Import",
    icon: Upload,
    href: "/admin/import",
    badge: "3",
    badgeVariant: "secondary" as const,
  },
  {
    title: "Leads",
    icon: Users,
    href: "/admin/leads",
    badge: "156",
  },
  {
    title: "Analytics",
    icon: BarChart3,
    href: "/admin/analytics",
    badge: null,
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/admin/settings",
    badge: null,
  },
]

interface AdminSidebarProps {
  currentPath?: string
}

export function AdminSidebar({ currentPath = "/admin" }: AdminSidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className={cn("flex flex-col border-r bg-muted/30 transition-all duration-300", collapsed ? "w-16" : "w-64")}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">E</span>
            </div>
            <span className="font-bold text-lg">Admin Panel</span>
          </div>
        )}
        <Button variant="ghost" size="sm" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const isActive = currentPath === item.href
            return (
              <Button
                key={item.href}
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3",
                  collapsed && "justify-center px-2",
                  isActive && "bg-primary text-primary-foreground",
                )}
                asChild
              >
                <a href={item.href}>
                  <item.icon className="h-4 w-4" />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{item.title}</span>
                      {item.badge && (
                        <Badge variant={item.badgeVariant || "secondary"} className="text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </a>
              </Button>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-muted rounded-full flex items-center justify-center">
              <Users className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium">Admin User</div>
              <div className="text-xs text-muted-foreground">admin@edusearch.com</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
