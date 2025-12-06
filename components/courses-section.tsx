"use client"

import { Button } from "@/components/ui/button"
import { Star, Clock, Play, CheckCircle2, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const courses = [
  {
    id: "umc-foundation",
    title: "UMC Foundation",
    description: "Master the fundamentals of Unwritten Market Concept. Build your analytical foundation from scratch.",
    lessons: 24,
    hours: 18,
    rating: 4.9,
    students: 2840,
    price: 299,
    originalPrice: 499,
    level: "Beginner",
    image: "/yt-bg.png",
    tag: "Most Popular",
    highlights: ["Core UMC principles", "Market structure basics", "Entry & exit logic"],
  },
  {
    id: "advanced-structures",
    title: "UMC Advanced Structures",
    description: "Deep dive into complex market structures and institutional order flow patterns.",
    lessons: 32,
    hours: 26,
    rating: 4.9,
    students: 1456,
    price: 599,
    originalPrice: 899,
    level: "Advanced",
    image: "/images/william-lifestyle.png",
    tag: "Best Seller",
    highlights: ["Institutional flow", "Complex structures", "Multi-timeframe"],
  },
  {
    id: "live-sessions",
    title: "Live Market Analysis",
    description: "Real-time market breakdown sessions. Watch William decode markets as they move.",
    lessons: 48,
    hours: 40,
    rating: 4.8,
    students: 892,
    price: 799,
    originalPrice: 1299,
    level: "All Levels",
    image: "/market-structure.jpg",
    tag: "Live Sessions",
    highlights: ["Real-time analysis", "Live Q&A sessions", "Trade breakdowns"],
  },
]

export function CoursesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Centered like Testimonials */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-2 rounded-full mb-6">
            <Play size={14} className="fill-primary" />
            Educational Work
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            My <span className="text-primary">Courses</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-4">
            I've dedicated years to developing original market analysis methodologies. Each course represents deep expertise distilled into actionable learning.
          </p>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline group"
          >
            View All Courses
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 2x2 Course Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-8">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.id}`}
              className="group bg-card border border-border rounded-3xl overflow-hidden hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

                {/* Tag */}
                {course.tag && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                      {course.tag}
                    </span>
                  </div>
                )}

                {/* Play Icon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-16 h-16 bg-primary/90 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/40 scale-90 group-hover:scale-100 transition-transform">
                    <Play size={24} className="fill-white text-white ml-1" />
                  </div>
                </div>

                {/* Bottom Info Badge */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-white/90 bg-background/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    {course.level}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-white/90">
                    <span className="flex items-center gap-1 bg-background/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      <Clock size={12} />
                      {course.hours}h
                    </span>
                    <span className="flex items-center gap-1 bg-background/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      <Star size={12} className="fill-yellow-500 text-yellow-500" />
                      {course.rating}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8 flex flex-col flex-grow">
                <h3 className="font-serif text-2xl lg:text-3xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {course.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                  {course.description}
                </p>

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-2xl lg:text-3xl font-bold">${course.price}</span>
                      <span className="text-sm text-muted-foreground line-through">${course.originalPrice}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn More
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>


        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/40 transition-all duration-300">
            <div className="font-mono text-3xl lg:text-4xl font-bold text-primary mb-1">5K+</div>
            <div className="text-sm text-muted-foreground">Students Worldwide</div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/40 transition-all duration-300">
            <div className="font-mono text-3xl lg:text-4xl font-bold text-primary mb-1">180+</div>
            <div className="text-sm text-muted-foreground">Hours Created</div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/40 transition-all duration-300">
            <div className="font-mono text-3xl lg:text-4xl font-bold text-primary mb-1">4.9</div>
            <div className="text-sm text-muted-foreground">Avg. Rating</div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/40 transition-all duration-300">
            <div className="font-mono text-3xl lg:text-4xl font-bold text-primary mb-1">Daily</div>
            <div className="text-sm text-muted-foreground">Live Sessions</div>
          </div>
        </div>
      </div>
    </section>
  )
}
