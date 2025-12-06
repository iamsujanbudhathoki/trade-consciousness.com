import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Youtube, Users, BookOpen, Play, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "About William Harrison Jr. | Trade Consciousness",
  description:
    "Meet William Harrison Jr. - India's greatest Synergistic Market Analyst and creator   of the Unwritten Market Concept (UMC).",
}

const umcPillars = [
"It is an original framework, completely untainted by old ideas.",
  "Its foundation rests on pure, fundamental logic and deep human psychology.",
  "It never demands blind adherence, asking only for unbiased observation.",
  "UMC is the spark; the profound understanding must be born from your own clarity.",
  "It replaces the patchwork of outdated strategies with true, undeniable clarity.",]

export default function AboutPage() {
  return (
    <main>
      <Navigation />

      <section className="pt-28 pb-16 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top section - Full width intro */}
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-primary font-medium mb-4">Meet the Creator of UMC</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              The Mind Behind <span className="text-primary">Trade Consciousness</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Synergistic Market Analyst, a master of charts and the intricate flow of market forces, ready to shape the
              global stage.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            {/* Content - takes more space */}
            <div className="lg:col-span-3 space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold">Who is William Harrison Jr.?</h2>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Hey there, I&apos;m William, a Synergistic Market Analyst and the creator of the{" "}
                <span className="text-foreground font-semibold">Unwritten Market Concept (UMC)</span>.
              </p>

<p className="text-muted-foreground leading-relaxed">
    The Unwritten Market Concept (UMC) isn't patched together from yesterday's thoughts; it stands as an <strong>original blueprint</strong>. It’s built entirely from fundamental logic, a deep comprehension of human nature, and quiet insight into the market's true rhythm. This is a vision the world hasn't quite glimpsed before.
</p>

<p className="text-muted-foreground leading-relaxed">
    UMC doesn't just mend what’s broken; it offers an entirely new lens—a powerful, clear way to finally see the market as it is. Yet, the concept carries a single caution: it will not ask you to follow blindly. It calls on you, instead, to <strong>observe everything you encounter in the market directly and simply</strong> to trust your own eyes.
</p>

<p className="text-muted-foreground leading-relaxed">
    UMC is not the final word. Consider it only a <strong>spark</strong>, a point of light showing the way. That profound understanding, the real clarity, must ultimately awaken from your own focused observation.
</p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a href="https://youtube.com/@tradeconsciousness" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-red-600 hover:bg-red-700 gap-2">
                    <Youtube size={20} />
                    Watch Daily Live Sessions
                  </Button>
                </a>
                <Link href="/courses">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-foreground/20 hover:border-primary hover:bg-primary/10"
                  >
                    Explore Courses
                  </Button>
                </Link>
              </div>
            </div>

            {/* Image - different style */}
            <div className="lg:col-span-2">
              <div className="relative">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-border">
                  <Image src="/images/william-lifestyle.png" alt="William Harrison Jr." fill className="object-cover" />
                </div>
                {/* Floating card - price action signature */}
                <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-4 shadow-2xl">
                  <div className="relative w-36 h-20">
                    <Image
                      src="/images/william-price-action.png"
                      alt="WILLIAM spelled in market structure"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground text-center mt-2">My name in market structure</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* UMC explanation */}
            <div>
              <p className="text-primary font-medium mb-3">The Method</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6">What is UMC?</h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                {/* Whether you&apos;re a beginner or an advanced trader, UMC will teach you the greatest concept ever
                crafted — pure, direct, and unmatched. */}
Whether you are just starting out or already an advanced trader, UMC will reveal a concept unlike any other: one that is pure, direct, and fundamentally unmatched.              </p>
              <blockquote className="border-l-2 border-primary pl-4 py-2 mb-8">
                <p className="text-muted-foreground italic">
                  &ldquo;The market is unwritten. Your understanding must be unwritten too.&rdquo;
                </p>
              </blockquote>

              <ul className="space-y-4">
                {umcPillars.map((pillar, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground">{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Video/YouTube CTA */}
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden border border-border bg-background">
                <Image
                  src="/images/william-back.png"
                  alt="William Harrison Jr. teaching UMC"
                  fill
                  className="object-cover opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <a
                    href="https://youtube.com/@tradeconsciousness"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center transition-transform hover:scale-110 shadow-2xl"
                  >
                    <Play className="w-8 h-8 text-white ml-1" fill="white" />
                  </a>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-background/90 backdrop-blur-sm rounded-lg p-4 border border-border">
                    <p className="font-medium mb-1">Daily Live Sessions on YouTube</p>
                    <p className="text-sm text-muted-foreground">Join thousands learning UMC in real-time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">How I Teach</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Multiple ways to learn UMC, from free daily sessions to comprehensive courses.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
              <div className="w-14 h-14 bg-red-600/10 rounded-xl flex items-center justify-center mx-auto mb-5">
                <Youtube className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Free Daily Live Sessions</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Join me every day on YouTube as I break down markets in real-time using UMC.
              </p>
              <a
                href="https://youtube.com/@tradeconsciousness"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline"
              >
                Subscribe Now
              </a>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-5">
                <BookOpen className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Structured Courses</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Deep-dive into UMC with comprehensive courses from beginner to advanced.
              </p>
              <Link href="/courses" className="text-sm text-primary hover:underline">
                View Courses
              </Link>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-5">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Community</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Join 5,000+ analysts in our community, sharing insights and growing together.
              </p>
              <Link href="/contact" className="text-sm text-primary hover:underline">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/5 border-y border-primary/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6">Ready to See Markets Differently?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Join thousands who have transformed their market analysis with the Unwritten Market Concept.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/courses">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Start Learning UMC
              </Button>
            </Link>
            <a href="https://youtube.com/@tradeconsciousness" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="border-foreground/20 hover:border-primary hover:bg-primary/10 gap-2"
              >
                <Youtube size={18} />
                Watch Free on YouTube
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
