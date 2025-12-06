import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CheckCircle, XCircle, Info, Shield, FileText, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-2 rounded-full mb-6">
              <Shield size={14} />
              Legal Information
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              Refund Policy
            </h1>
            <p className="text-muted-foreground text-lg">
              Please read our refund policy carefully before making a purchase
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Last updated: December 2024
            </p>
          </div>

          {/* Important Notice */}
          <div className="bg-card border-2 border-primary/20 rounded-2xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <AlertCircle size={24} className="text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Important Notice</h3>
                <p className="text-muted-foreground">
                  All course purchases on Trade Consciousness are <strong className="text-foreground">final and non-refundable</strong>.
                  We encourage you to review course materials, preview content, and contact our support team with any questions
                  before completing your purchase.
                </p>
              </div>
            </div>
          </div>

          {/* Policy Items */}
          <div className="space-y-6">
            {/* No Refund After Purchase */}
            <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="shrink-0">
                  <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center">
                    <XCircle size={20} className="text-red-500" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">No Refund After Purchase</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    All purchases made for courses on Trade Consciousness are final. Once you have completed your payment
                    and gained access to the course content, no refunds will be processed under any circumstances.
                  </p>
                </div>
              </div>
            </div>

            {/* Thorough Review Before Purchase */}
            <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="shrink-0">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <Info size={20} className="text-blue-500" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">Thorough Review Before Purchase</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We strongly encourage all users to thoroughly review the course descriptions, curriculum modules,
                    and any available preview content before making a purchase. If you have any doubts or questions
                    about the course content, our support team is available to provide guidance and clarification
                    prior to your purchase.
                  </p>
                </div>
              </div>
            </div>

            {/* Accountability of Learner */}
            <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="shrink-0">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
                    <Shield size={20} className="text-purple-500" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">Accountability of Learner</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    By enrolling in a course, users acknowledge their responsibility for understanding and completing
                    the course material as per the instructions provided. Your success depends on your commitment to
                    the learning process.
                  </p>
                </div>
              </div>
            </div>

            {/* Course Access */}
            <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="shrink-0">
                  <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <CheckCircle size={20} className="text-green-500" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">Lifetime Course Access</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Once a course is purchased, learners gain lifetime access to all course materials, including any
                    future updates and improvements. This ensures ongoing value from your investment as we continuously
                    enhance our content.
                  </p>
                </div>
              </div>
            </div>

            {/* Digital Product Policy */}
            <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="shrink-0">
                  <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
                    <FileText size={20} className="text-orange-500" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">Digital Product Policy</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    As our courses are digital products that provide instant access upon purchase, they cannot be
                    "returned" once accessed. This is standard practice for online educational content and digital
                    information products.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Support Section */}
          <div className="mt-12 bg-muted/30 border border-border rounded-2xl p-8 text-center">
            <h3 className="font-serif text-2xl font-bold mb-3">Questions About Our Courses?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Our support team is here to help you make an informed decision. Don't hesitate to reach out
              before making your purchase.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-all duration-300 cursor-pointer"
              >
                Contact Support
              </Link>
              <a
                href="/courses"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-card border border-border font-medium rounded-lg hover:border-primary/40 hover:bg-card/80 transition-all duration-300 cursor-pointer"
              >
                Browse Courses
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
