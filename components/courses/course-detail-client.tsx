"use client"

import { useState } from "react"
import {
  Star,
  Clock,
  Play,
  Users,
  ChevronDown,
  Check,
  Youtube,
  Globe,
  Award,
  FileText,
  Download,
  Shield,
  ArrowLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Course } from "./course-grid"
import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

interface CourseDetailClientProps {
  course: Course
}

export function CourseDetailClient({ course }: CourseDetailClientProps) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const totalLessons = course.curriculum.reduce((acc, module) => acc + module.lessons.length, 0)

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background pt-20">
        {/* Hero Section with Video */}
        <section className="relative bg-gradient-to-b from-muted/50 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
            {/* Back Link */}
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
            >
              <ArrowLeft size={16} />
              Back to Courses
            </Link>

            <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
              {/* Left Content */}
              <div className="lg:col-span-3 space-y-6">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>Courses</span>
                  <span>/</span>
                  <span className="text-primary">{course.level}</span>
                </div>

                {/* Title */}
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">{course.title}</h1>

                {/* Description */}
                <p className="text-lg text-muted-foreground leading-relaxed">{course.longDescription}</p>

                {/* Stats Row */}
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < Math.floor(course.rating) ? "fill-yellow-500 text-yellow-500" : "text-muted"}
                        />
                      ))}
                    </div>
                    <span className="font-semibold">{course.rating}</span>
                    <span className="text-muted-foreground">({course.reviews.toLocaleString()} reviews)</span>
                  </div>
                  <span className="text-muted-foreground">|</span>
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Users size={16} />
                    {course.students.toLocaleString()} students enrolled
                  </span>
                </div>

                {/* Instructor */}
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden">
                    <Image src="/images/william-lifestyle.png" alt="William Harrison Jr." fill className="object-cover" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Created by</p>
                    <p className="font-medium text-primary">{course.instructor}</p>
                  </div>
                </div>

                {/* Meta Info */}
                <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Globe size={16} />
                    English
                  </span>
                  <span className="flex items-center gap-2">
                    <FileText size={16} />
                    {course.lessons} lessons
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock size={16} />
                    {course.hours} hours total
                  </span>
                  <span className="flex items-center gap-2">
                    <Award size={16} />
                    Certificate of completion
                  </span>
                </div>
              </div>

              {/* Right - Video & Purchase Card */}
              <div className="lg:col-span-2">
                <div className="sticky top-24 bg-card border border-border rounded-2xl overflow-hidden shadow-2xl">
                  {/* Video Preview */}
                  <div className="relative aspect-video bg-muted">
                    {!isVideoPlaying ? (
                      <>
                        <Image
                          src={course.image || "/placeholder.svg"}
                          alt={course.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <button
                            onClick={() => setIsVideoPlaying(true)}
                            className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/50 hover:bg-white/30 transition-all hover:scale-105"
                          >
                            <Play size={32} className="text-white ml-1" fill="white" />
                          </button>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <p className="text-white text-sm font-medium">Preview this course</p>
                        </div>
                      </>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-black">
                        <p className="text-white/60 text-sm">Video player would load here</p>
                      </div>
                    )}
                  </div>

                  {/* Purchase Info */}
                  <div className="p-6 space-y-6">
                    {/* Price */}
                    <div className="flex items-center gap-3">
                      {course.price === 0 ? (
                        <span className="font-mono text-4xl font-bold text-emerald-500">Free</span>
                      ) : (
                        <>
                          <span className="font-mono text-4xl font-bold">${course.price}</span>
                          {course.originalPrice > course.price && (
                            <>
                              <span className="text-xl text-muted-foreground line-through">
                                ${course.originalPrice}
                              </span>
                              <span className="bg-primary/10 text-primary text-sm font-semibold px-2 py-1 rounded">
                                {Math.round((1 - course.price / course.originalPrice) * 100)}% off
                              </span>
                            </>
                          )}
                        </>
                      )}
                    </div>

                    {/* CTA Buttons */}
                    <div className="space-y-3">
                      <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-lg h-14">
                        {course.price === 0 ? "Start Learning Free" : "Enroll Now"}
                      </Button>
                      <Button size="lg" variant="outline" className="w-full border-border bg-transparent h-12">
                        Add to Wishlist
                      </Button>
                    </div>

                    {/* Guarantee */}
                    <p className="text-center text-sm text-muted-foreground">30-day money-back guarantee</p>

                    {/* Course Includes */}
                    <div className="pt-4 border-t border-border space-y-3">
                      <h4 className="font-semibold">This course includes:</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-center gap-3">
                          <Play size={16} className="text-primary" />
                          {course.hours} hours on-demand video
                        </li>
                        <li className="flex items-center gap-3">
                          <FileText size={16} className="text-primary" />
                          {course.lessons} downloadable resources
                        </li>
                        <li className="flex items-center gap-3">
                          <Globe size={16} className="text-primary" />
                          Full lifetime access
                        </li>
                        <li className="flex items-center gap-3">
                          <Download size={16} className="text-primary" />
                          Access on mobile and desktop
                        </li>
                        <li className="flex items-center gap-3">
                          <Award size={16} className="text-primary" />
                          Certificate of completion
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Course Content */}
        <section className="py-16 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-5 gap-12">
              <div className="lg:col-span-3 space-y-12">
                {/* What You'll Learn */}
                <div className="bg-muted/30 rounded-2xl p-8 border border-border">
                  <h2 className="font-serif text-2xl font-bold mb-6">What you&apos;ll learn</h2>
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {course.whatYouLearn.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={14} className="text-primary" />
                        </div>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Course Content / Curriculum */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-serif text-2xl font-bold">Course content</h2>
                    <span className="text-sm text-muted-foreground">
                      {course.curriculum.length} sections • {totalLessons} lectures • {course.hours}h total
                    </span>
                  </div>
                  <div className="space-y-3">
                    {course.curriculum.map((module, i) => (
                      <details
                        key={i}
                        className="group bg-muted/30 rounded-xl overflow-hidden border border-border"
                        open={i === 0}
                      >
                        <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-muted/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-sm font-mono font-bold text-primary">
                              {i + 1}
                            </div>
                            <div>
                              <span className="font-semibold">{module.title}</span>
                              <p className="text-sm text-muted-foreground">{module.lessons.length} lectures</p>
                            </div>
                          </div>
                          <ChevronDown
                            size={20}
                            className="text-muted-foreground transition-transform group-open:rotate-180"
                          />
                        </summary>
                        <div className="px-5 pb-5 space-y-1">
                          {module.lessons.map((lesson, j) => (
                            <div
                              key={j}
                              className="flex items-center justify-between py-4 px-4 rounded-lg hover:bg-muted/30 transition-colors border-b border-border/50 last:border-0"
                            >
                              <div className="flex items-center gap-4">
                                <Play size={16} className="text-muted-foreground" />
                                <span className="text-muted-foreground">{lesson.name}</span>
                              </div>
                              <span className="text-sm text-muted-foreground font-mono">{lesson.duration}</span>
                            </div>
                          ))}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>

                {/* Requirements */}
                <div>
                  <h2 className="font-serif text-2xl font-bold mb-6">Requirements</h2>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                      No prior trading experience required
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                      Access to a computer with internet connection
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5" />
                      Open mind and willingness to observe with clarity
                    </li>
                  </ul>
                </div>

                {/* Instructor - Updated with authentic content */}
                <div className="bg-gradient-to-br from-muted/50 to-muted/30 rounded-2xl p-8 border border-border">
                  <h2 className="font-serif text-2xl font-bold mb-6">Your Instructor</h2>
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="relative w-32 h-32 rounded-2xl overflow-hidden shrink-0">
                      <Image src="/images/william-lifestyle.png" alt="William Harrison Jr." fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-xl font-bold mb-1">William Harrison Jr.</h3>
                      <p className="text-primary mb-3">Founder, Trade Consciousness</p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center gap-1.5">
                          <Star size={14} className="fill-yellow-500 text-yellow-500" />
                          4.9 Instructor Rating
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Users size={14} />
                          5,000+ Students
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Play size={14} />9 Courses
                        </span>
                      </div>
                      <p className="text-muted-foreground mb-4">
                        Synergistic Market Analyst and creator of the Unwritten Market Concept (UMC). UMC is an original
                        creation built from pure logic, deep psychology, and real market insight — a vision the world
                        has never seen before. Teaching live daily on YouTube.
                      </p>
                      <a
                        href="https://youtube.com/@tradeconsciousness"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-red-500 hover:text-red-400 transition-colors font-medium"
                      >
                        <Youtube size={18} />
                        Watch Free on YouTube
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar - Trust Elements */}
              <div className="lg:col-span-2 space-y-6 lg:pl-8">
                <div className="hidden lg:block sticky top-24 space-y-6">
                  {/* Trust Card - Updated with UMC content */}
                  <div className="bg-muted/30 rounded-2xl p-6 border border-border">
                    <div className="flex items-center gap-3 mb-4">
                      <Shield size={24} className="text-primary" />
                      <h3 className="font-semibold">Why Learn with William?</h3>
                    </div>
                    <ul className="space-y-4 text-sm text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <Check size={16} className="text-primary mt-0.5 shrink-0" />
                        Original methodology — UMC is not found anywhere else
                      </li>
                      <li className="flex items-start gap-3">
                        <Check size={16} className="text-primary mt-0.5 shrink-0" />
                        Daily live teaching on YouTube for free
                      </li>
                      <li className="flex items-start gap-3">
                        <Check size={16} className="text-primary mt-0.5 shrink-0" />
                        Built from pure logic and deep psychology
                      </li>
                      <li className="flex items-start gap-3">
                        <Check size={16} className="text-primary mt-0.5 shrink-0" />
                        Active community of 5,000+ analysts
                      </li>
                    </ul>
                  </div>

                  {/* Student Reviews */}
                  <div className="bg-muted/30 rounded-2xl p-6 border border-border">
                    <h3 className="font-semibold mb-4">Student Reviews</h3>
                    <div className="space-y-4">
                      {[
                        {
                          name: "Rahul M.",
                          text: "UMC changed how I see markets. Nothing else comes close.",
                          rating: 5,
                        },
                        {
                          name: "Priya S.",
                          text: "William explains concepts in a way that makes you truly understand.",
                          rating: 5,
                        },
                      ].map((review, i) => (
                        <div key={i} className="pb-4 border-b border-border last:border-0 last:pb-0">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={12}
                                  className={i < review.rating ? "fill-yellow-500 text-yellow-500" : "text-muted"}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">&ldquo;{review.text}&rdquo;</p>
                          <p className="text-xs text-muted-foreground/70">{review.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
