"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Heart, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center">
              <Image
                src="/EduSearchLogo.jpg"
                alt="EduSearch Logo"
                width={120}
                height={60}
                className="rounded-lg"
              />
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="/search" className="text-sm font-medium hover:text-primary transition-colors">
                Colleges
              </Link>
              <Link href="/courses" className="text-sm font-medium hover:text-primary transition-colors">
                Courses
              </Link>
              <Link href="/exam/jee-main" className="text-sm font-medium hover:text-primary transition-colors">
                Exams
              </Link>
              <Link href="/reviews" className="text-sm font-medium hover:text-primary transition-colors">
                Reviews
              </Link>
              <Link href="/scholarships" className="text-sm font-medium hover:text-primary transition-colors">
                Scholarships
              </Link>
              <Link href="/news" className="text-sm font-medium hover:text-primary transition-colors">
                News
              </Link>
              <Link href="/blog" className="text-sm font-medium hover:text-primary transition-colors">
                Blog
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2">
              <Button variant="ghost" size="sm" className="relative">
                <Heart className="h-4 w-4" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs">3</Badge>
              </Button>
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs">2</Badge>
              </Button>
            </div>

            <div className="hidden md:flex items-center gap-2">
              <Link href="/auth/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>

            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t py-4">
            <nav className="flex flex-col gap-4">
              <Link href="/search" className="text-sm font-medium hover:text-primary transition-colors">
                Colleges
              </Link>
              <Link href="/courses" className="text-sm font-medium hover:text-primary transition-colors">
                Courses
              </Link>
              <Link href="/exam/jee-main" className="text-sm font-medium hover:text-primary transition-colors">
                Exams
              </Link>
              <Link href="/reviews" className="text-sm font-medium hover:text-primary transition-colors">
                Reviews
              </Link>
              <Link href="/scholarships" className="text-sm font-medium hover:text-primary transition-colors">
                Scholarships
              </Link>
              <Link href="/news" className="text-sm font-medium hover:text-primary transition-colors">
                News
              </Link>
              <Link href="/blog" className="text-sm font-medium hover:text-primary transition-colors">
                Blog
              </Link>
              <div className="flex gap-2 pt-4">
                <Link href="/auth/login" className="flex-1">
                  <Button variant="ghost" size="sm" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link href="/auth/register" className="flex-1">
                  <Button size="sm" className="w-full">
                    Sign Up
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
