import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { CoursesSection } from "@/components/courses-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <CoursesSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
