"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Star, Clock, Play, ArrowRight, Search, Grid3x3, List, LayoutGrid, Users, TrendingUp } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { coursesData } from "@/lib/courses-data"
import { CourseGridSkeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/ui/empty-state"
import { toast } from "@/lib/toast"

export const courses = coursesData

type ViewMode = "grid" | "list" | "compact"

export function CourseGrid() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLevel, setSelectedLevel] = useState("All Levels")
  const [viewMode, setViewMode] = useState<ViewMode>("grid")
  const [isLoading, setIsLoading] = useState(true)

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  // Filter courses
  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLevel = selectedLevel === "All Levels" || course.level === selectedLevel
    return matchesSearch && matchesLevel
  })

  const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"]

  const handleLevelChange = (level: string) => {
    setSelectedLevel(level)
    toast.filterApplied("Level", level)
  }

  return (
    <div className="relative min-h-[600px]">
      {/* Sticky Control Bar */}
      <div className="sticky top-[70px] z-30 bg-background/95 backdrop-blur-md border-b border-border py-4 sm:py-6 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 mb-8 sm:mb-12 transition-all duration-300">
        <div className="space-y-4">
          {/* Search + View Toggle */}
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Bar with Gradient Border */}
            <div className="relative flex-1 group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10 group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-card/80 backdrop-blur-sm border-2 border-border rounded-xl pl-12 pr-4 py-3.5 text-base focus:outline-none focus:border-primary focus:bg-card transition-all placeholder:text-muted-foreground/70"
                />
              </div>
            </div>

            {/* View Mode Toggle - Hidden on mobile, visible on tablet+ */}
            <div className="hidden sm:flex gap-2 bg-card border border-border rounded-xl p-1.5 shrink-0">
              <button
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-2 px-3 lg:px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === "grid"
                  ? "bg-primary text-primary-foreground shadow-lg scale-105"
                  : "hover:bg-muted hover:text-foreground text-muted-foreground"
                  }`}
                title="Grid View"
              >
                <Grid3x3 size={18} />
                <span className="hidden lg:inline">Grid</span>
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-2 px-3 lg:px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === "list"
                  ? "bg-primary text-primary-foreground shadow-lg scale-105"
                  : "hover:bg-muted hover:text-foreground text-muted-foreground"
                  }`}
                title="List View"
              >
                <List size={18} />
                <span className="hidden lg:inline">List</span>
              </button>
              <button
                onClick={() => setViewMode("compact")}
                className={`flex items-center gap-2 px-3 lg:px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === "compact"
                  ? "bg-primary text-primary-foreground shadow-lg scale-105"
                  : "hover:bg-muted hover:text-foreground text-muted-foreground"
                  }`}
                title="Compact View"
              >
                <LayoutGrid size={18} />
                <span className="hidden lg:inline">Compact</span>
              </button>
            </div>
          </div>

          {/* Level Pills - Scrollable on mobile */}
          <div className="flex flex-nowrap overflow-x-auto pb-2 sm:pb-0 gap-2 no-scrollbar mask-fade-right">
            {levels.map((level) => (
              <button
                key={level}
                onClick={() => handleLevelChange(level)}
                className={`group px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap relative overflow-hidden shrink-0 ${selectedLevel === level
                  ? "bg-gradient-to-r from-primary to-blue-500 text-white shadow-lg scale-105"
                  : "bg-card border border-border hover:border-primary/60 hover:text-primary"
                  }`}
              >
                <span className="relative z-10">{level}</span>
                {selectedLevel === level && (
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-blue-500/20 animate-pulse"></div>
                )}
              </button>
            ))}
          </div>

          {/* Results Info */}
          <div className="flex items-center justify-between text-sm animate-in fade-in slide-in-from-top-2 duration-500">
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">{filteredCourses.length}</span> {filteredCourses.length === 1 ? 'course' : 'courses'} found
            </p>
          </div>
        </div>
      </div>

      {/* Courses Display */}
      {isLoading ? (
        <CourseGridSkeleton viewMode={viewMode} count={4} />
      ) : filteredCourses.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No courses found"
          description={`We couldn't find any courses matching "${searchQuery}" with ${selectedLevel} filter.`}
          action={{
            label: "Clear Filters",
            onClick: () => {
              setSearchQuery("")
              setSelectedLevel("All Levels")
              toast.success("Filters cleared")
            }
          }}
          suggestions={[
            "Check for spelling errors",
            "Try using broader keywords",
            "Change the level filter"
          ]}
        />
      ) : (
        <>
          {/* Grid View */}
          {viewMode === "grid" && (
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="group relative"
                >
                  <Link
                    href={`/courses/${course.id}`}
                    className="block bg-gradient-to-br from-card via-card to-card/80 border-2 rounded-3xl overflow-hidden transition-all duration-500 h-full border-border hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1"
                  >
                    {/* Image with Overlay */}
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Gradient Overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                      {/* Tag */}
                      {course.tag && (
                        <div className="absolute top-4 right-4 z-10">
                          <span className="bg-gradient-to-r from-primary to-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg backdrop-blur-sm">
                            {course.tag}
                          </span>
                        </div>
                      )}

                      {/* Play Icon */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
                        <div className="w-16 h-16 bg-primary/90 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/40 scale-90 group-hover:scale-100 transition-transform shadow-2xl">
                          <Play size={24} className="fill-white text-white ml-1" />
                        </div>
                      </div>

                      {/* Bottom Stats */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
                        <span className="text-xs font-medium text-white bg-background/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                          {course.level}
                        </span>
                        <div className="flex items-center gap-2 text-xs text-white">
                          <span className="flex items-center gap-1 bg-background/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                            <Clock size={12} />
                            {course.hours}h
                          </span>
                          <span className="flex items-center gap-1 bg-background/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                            <Star size={12} className="fill-yellow-500 text-yellow-500" />
                            {course.rating}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 lg:p-8 flex flex-col h-[calc(100%-aspect-[16/9])]">
                      <h3 className="font-serif text-2xl lg:text-3xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {course.title}
                      </h3>

                      <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-2 flex-grow">
                        {course.description}
                      </p>

                      {/* Stats */}
                      <div className="flex items-center gap-4 mb-6 text-sm">
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Users size={14} className="text-primary" />
                          <span>{course.students.toLocaleString()} students</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <TrendingUp size={14} className="text-emerald-500" />
                          <span>{course.reviews} reviews</span>
                        </div>
                      </div>

                      {/* Price and CTA */}
                      <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
                        <div>
                          {course.price === 0 ? (
                            <span className="font-mono text-3xl font-bold bg-gradient-to-r from-emerald-500 to-green-500 bg-clip-text text-transparent">
                              Free
                            </span>
                          ) : (
                            <div className="flex items-baseline gap-2">
                              <span className="font-mono text-3xl font-bold bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
                                ${course.price}
                              </span>
                              {course.originalPrice > course.price && (
                                <span className="text-sm text-muted-foreground line-through">
                                  ${course.originalPrice}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          Explore
                          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* List View */}
          {viewMode === "list" && (
            <div className="space-y-6">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="group relative"
                >
                  <Link
                    href={`/courses/${course.id}`}
                    className="flex flex-col lg:flex-row bg-gradient-to-r from-card via-card/95 to-card/90 border-2 rounded-2xl overflow-hidden transition-all duration-500 border-border hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
                  >
                    {/* Image Side */}
                    <div className="relative lg:w-[360px] aspect-[16/9] lg:aspect-auto overflow-hidden shrink-0">
                      <Image
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/60"></div>

                      {/* Floating Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-14 h-14 bg-primary/90 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/40">
                          <Play size={20} className="fill-white text-white ml-0.5" />
                        </div>
                      </div>

                      {/* Tag */}
                      {course.tag && (
                        <div className="absolute top-4 left-4">
                          <span className="bg-gradient-to-r from-primary to-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                            {course.tag}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content Side */}
                    <div className="flex-1 p-6 lg:p-8 flex flex-col">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h3 className="font-serif text-2xl lg:text-3xl font-bold group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-blue-500 group-hover:bg-clip-text group-hover:text-transparent transition-all flex-1">
                          {course.title}
                        </h3>
                        <span className="text-xs font-medium bg-gradient-to-r from-primary/10 to-blue-500/10 text-primary px-3 py-1.5 rounded-full shrink-0 border border-primary/20">
                          {course.level}
                        </span>
                      </div>

                      <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-2">
                        {course.description}
                      </p>

                      {/* Meta Info */}
                      <div className="flex flex-wrap items-center gap-6 mb-6 text-sm">
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Clock size={16} className="text-primary" />
                          <span className="font-medium">{course.hours} hours</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Star size={16} className="fill-yellow-500 text-yellow-500" />
                          <span className="font-medium">{course.rating} rating</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Users size={16} className="text-blue-500" />
                          <span className="font-medium">{course.students.toLocaleString()} students</span>
                        </div>
                      </div>

                      {/* Price and CTA */}
                      <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
                        <div>
                          {course.price === 0 ? (
                            <span className="font-mono text-3xl font-bold bg-gradient-to-r from-emerald-500 to-green-500 bg-clip-text text-transparent">
                              Free
                            </span>
                          ) : (
                            <div className="flex items-baseline gap-3">
                              <span className="font-mono text-3xl font-bold bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
                                ${course.price}
                              </span>
                              {course.originalPrice > course.price && (
                                <span className="text-base text-muted-foreground line-through">
                                  ${course.originalPrice}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                          View Course
                          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* Compact View - 3 Columns */}
          {viewMode === "compact" && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="group relative"
                >
                  <Link
                    href={`/courses/${course.id}`}
                    className="block bg-card border-2 rounded-2xl overflow-hidden transition-all duration-500 border-border hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
                  >
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>

                      {course.tag && (
                        <div className="absolute top-3 right-3">
                          <span className="bg-gradient-to-r from-primary to-blue-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-lg">
                            {course.tag}
                          </span>
                        </div>
                      )}

                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                        <span className="flex items-center gap-1 bg-background/60 backdrop-blur-md px-2 py-1 rounded-full">
                          <Clock size={10} />
                          {course.hours}h
                        </span>
                        <span className="flex items-center gap-1 bg-background/60 backdrop-blur-md px-2 py-1 rounded-full">
                          <Star size={10} className="fill-yellow-500 text-yellow-500" />
                          {course.rating}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="font-serif text-xl font-bold group-hover:text-primary transition-colors line-clamp-2 flex-1">
                          {course.title}
                        </h3>
                      </div>

                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                        {course.description}
                      </p>

                      {/* Price */}
                      <div className="pt-4 border-t border-border">
                        {course.price === 0 ? (
                          <span className="font-mono text-2xl font-bold text-emerald-500">
                            Free
                          </span>
                        ) : (
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-2xl font-bold">
                              ${course.price}
                            </span>
                            {course.originalPrice > course.price && (
                              <span className="text-xs text-muted-foreground line-through">
                                ${course.originalPrice}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
