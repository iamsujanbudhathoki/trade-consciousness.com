"use client"

import { Star, Quote } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    quote:
      "As a former ICT follower, I was stuck. UMC didn't just add a layer to my knowledge; it *demolished* my old framework. William taught me the true flow of market intent, allowing me to finally trade based on my own vision, not borrowed concepts.",
    name: "Rajesh Kumar",
    title: "Former ICT Trader",
    rating: 5,
    image: "/images/testimonials/sarah-chen.jpg",
    location: "Mumbai, India",
  },
  {
    quote:
      "In institutional finance, we value proprietary edge. UMC is that edge. It's the first method I’ve seen truly built from pure cognitive logic and market psychology, completely free of recycled theories. It’s a masterclass in observation.",
    name: "David Chen",
    title: "Institutional Analyst",
    rating: 5,
    image: "/images/testimonials/michael-roberts.jpg",
    location: "Singapore",
  },
  {
    quote: "After ten years, I thought I knew the limits of analysis. UMC is outside those limits. It bypasses indicators and systems, going straight for the raw market truth. William’s approach is the definition of unfiltered, original insight.",
    name: "Alex Morrison",
    title: "Professional Trader",
    rating: 5,
    image: "/images/testimonials/james-wilson.jpg",
    location: "London, UK",
  },
  {
    quote:
      "UMC is genuinely revolutionary. It doesn't just improve old techniques; it makes them obsolete. I finally grasp the foundational mechanics of price action, understanding the market’s behavior from the ground up through pure observation.",
    name: "Priya Malhotra",
    title: "Market Research Analyst",
    rating: 5,
    image: "/images/testimonials/emily-thompson.jpg",
    location: "Delhi, India",
  },
  {
    quote:
      "William is India's leading synergistic analyst for a reason. His daily live sessions revealed market forces and structures I didn't know existed. UMC isn't theory; it’s transformational, direct application that shifts your entire trading calculus.",
    name: "Marcus Johnson",
    title: "Hedge Fund Trader",
    rating: 5,
    image: "/images/testimonials/david-martinez.jpg",
    location: "New York, USA",
  },
  {
    quote: "UMC was the spark I needed to move past pattern recognition. William doesn't teach you what to think; he fundamentally shifts *how* you see price action. Now, I decode market psychology autonomously. That is true education.",
    name: "Ananya Sharma",
    title: "Technical Analyst",
    rating: 5,
    image: "/images/testimonials/priya-sharma.jpg",
    location: "Bangalore, India",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-2 rounded-full mb-6">
            <Star size={14} className="fill-primary" />
            What Students Say
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            Trusted by Traders <br className="hidden sm:block" />
            <span className="text-primary">Worldwide</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real results from real traders who've transformed their market understanding through UMC methodology.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 flex flex-col"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote size={32} className="text-primary/20" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-base leading-relaxed mb-6 flex-1">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20 shrink-0">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{testimonial.title}</div>
                  <div className="text-xs text-primary truncate">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="font-mono text-3xl font-bold text-primary mb-1">5,000+</div>
            <div className="text-sm text-muted-foreground">Happy Students</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="font-mono text-3xl font-bold text-primary mb-1">4.9</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="font-mono text-3xl font-bold text-primary mb-1">98%</div>
            <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="font-mono text-3xl font-bold text-primary mb-1">50+</div>
            <div className="text-sm text-muted-foreground">Countries Reached</div>
          </div>
        </div>
      </div>
    </section>
  )
}
