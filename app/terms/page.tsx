import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Terms of Service</h1>
          <p className="text-muted-foreground mb-8">Last updated: December 2024</p>

          <div className="prose prose-invert prose-emerald max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">1. Agreement to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using Trade Consciousness and any courses, content, or services provided by William
                Harrison (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), you agree to be bound by these Terms of
                Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">2. Educational Content</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                All content provided through Trade Consciousness, including the Unwritten Market Concept (UMC)
                methodology, courses, live sessions, and educational materials, is for educational and informational
                purposes only.
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Content is not financial advice or investment recommendations</li>
                <li>Past performance discussed does not guarantee future results</li>
                <li>You are solely responsible for your trading decisions</li>
                <li>We do not manage money or provide personalized financial advice</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">3. Course Access & License</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Upon purchase, you receive a personal, non-transferable license to access course content:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Courses are for personal educational use only</li>
                <li>You may not share, resell, or distribute course materials</li>
                <li>Screen recording or downloading of content is prohibited</li>
                <li>Account sharing is not permitted</li>
                <li>We reserve the right to revoke access for violations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">4. User Conduct</h2>
              <p className="text-muted-foreground leading-relaxed">
                You agree not to use our platform to harass others, post harmful content, attempt to gain unauthorized
                access, or engage in any activity that violates applicable laws. We reserve the right to terminate
                accounts that violate these terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">5. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                All content, including the Unwritten Market Concept (UMC), course materials, videos, graphics, and
                methodologies, is the intellectual property of William Harrison Jr. and Trade Consciousness. Unauthorized
                reproduction, distribution, or modification is strictly prohibited.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">6. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                To the maximum extent permitted by law, William Harrison Jr. and Trade Consciousness shall not be liable for
                any trading losses, indirect, incidental, or consequential damages arising from the use of our
                educational content or services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">7. Changes to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these terms at any time. Continued use of our services after changes
                constitutes acceptance of the updated terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">8. Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions about these Terms of Service, please contact us at{" "}
                <a href="mailto:legal@tradeconsciousness.com" className="text-primary hover:underline">
                  legal@tradeconsciousness.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
