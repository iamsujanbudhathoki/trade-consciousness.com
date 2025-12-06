import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CourseFilters } from "@/components/courses/course-filters"
import { CourseGrid } from "@/components/courses/course-grid"

export const metadata = {
  title: "Courses | Trade Consciousness",
  description: "Comprehensive UMC education for every level. Master the markets with original methodology.",
}

export default function CoursesPage() {
  return (
    <main>
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-2 rounded-full mb-6">
              Educational Work
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              All <span className="text-primary">Courses</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Deep dive into the Unwritten Market Concept with comprehensive courses designed for traders at every level.
            </p>
          </div>

          <CourseGrid />
        </div>
      </section>

      <Footer />
    </main>
  )
}
