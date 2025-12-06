"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Youtube } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center grid-pattern">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5">
              <span className="text-primary text-sm font-medium">India's Greatest Synergistic Market Analyst</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] text-balance">
              I&apos;m <span className="text-primary">William Harrison Jr.</span>
            </h1>

            <blockquote className="border-l-2 border-primary pl-6 py-2">
              <p className="text-lg sm:text-xl text-muted-foreground italic leading-relaxed">
                &ldquo;Observe the market silently, without bias. Don&apos;t depend on UMC or anyone. Truth reveals
                itself.&rdquo;
              </p>
              <cite className="text-sm text-primary mt-2 block not-italic">— UMC</cite>
            </blockquote>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              The mind behind the <span className="text-foreground font-medium">Unwritten Market Concept (UMC). </span> This is my original creation, built from scratch using pure logic, deep psychology, and years of real market insight. UMC is a vision the world has never seen before.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/courses">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-base px-8 h-12 gap-2">
                  Explore Courses
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <a href="https://youtube.com/@tradeconsciousness" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-foreground/20 hover:border-primary hover:bg-primary/10 text-base px-8 h-12 gap-2"
                >
                  <Youtube size={18} />
                  Watch on YouTube
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="font-mono text-2xl font-bold text-foreground">8+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="font-mono text-2xl font-bold text-foreground">5K+</div>
                <div className="text-sm text-muted-foreground">Students</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="font-mono text-2xl font-bold text-primary">Daily</div>
                <div className="text-sm text-muted-foreground">YouTube Live</div>
              </div>
            </div>
          </div>

          {/* Right Content - William's Image with Price Action Art */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border shadow-2xl">
              <Image src="/images/william-back.png" alt="William Harrison Jr." fill className="object-cover" priority />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 bg-gradient-to-t from-background via-background/95 to-transparent">
                <div className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-1">William Harrison Jr.</div>
                <div className="text-sm sm:text-base text-muted-foreground">Founder & Creator of UMC</div>
              </div>
            </div>

            {/* Price Action Art Card - Repositioned to top-right, hidden on mobile */}
            <div className="hidden sm:block absolute -top-4 -right-4 bg-gradient-to-br from-card to-card/80 backdrop-blur-md border-2 border-primary/30 rounded-2xl p-3 lg:p-4 shadow-2xl shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 hover:scale-105">
              <div className="relative w-36 h-20 lg:w-48 lg:h-28 mb-2">
                <Image
                  src="/images/william-price-action.png"
                  alt="WILLIAM spelled in market candles"
                  fill
                  className="object-contain filter brightness-110"
                />
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold text-primary mb-0.5">My Signature in Charts</p>
              </div>
            </div>

            <div className="hidden sm:flex absolute -bottom-4 -left-4 bg-card border border-border rounded-full px-4 lg:px-5 py-2 lg:py-3 shadow-lg items-center gap-2 hover:shadow-xl transition-all duration-300">
              <span className="w-2 lg:w-2.5 h-2 lg:h-2.5 bg-red-500 rounded-full animate-pulse" />
              <span className="text-xs lg:text-sm font-medium">Live Daily on YouTube</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
