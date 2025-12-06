import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AlertTriangle } from "lucide-react"

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Important Warning Banner */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6 mb-8 flex gap-4">
            <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold text-amber-500 mb-2">Important Risk Warning</h2>
              <p className="text-sm text-muted-foreground">
                Trading in financial markets involves substantial risk of loss and is not suitable for all investors.
                Please read this entire disclaimer carefully before enrolling in any course.
              </p>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-2">Risk Disclaimer</h1>
          <p className="text-muted-foreground mb-8">Last updated: December 2024</p>

          <div className="prose prose-invert prose-emerald max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">Educational Purpose Only</h2>
              <p className="text-muted-foreground leading-relaxed">
                All content provided by William Harrison Jr. and Trade Consciousness, including the Unwritten Market Concept
                (UMC), courses, live sessions, YouTube videos, and any other educational materials, is strictly for
                educational and informational purposes only. Nothing contained herein constitutes financial advice,
                investment advice, trading advice, or any other type of advice.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">No Financial Advice</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                William Harrison Jr. is NOT a registered financial advisor, broker, or dealer. The information provided:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Should not be construed as personalized investment advice</li>
                <li>Does not take into account your personal financial situation</li>
                <li>Is not a recommendation to buy or sell any security</li>
                <li>Should not be the sole basis for any investment decision</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">Trading Risks</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Trading and investing in financial markets carries significant risks:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>You can lose some or all of your invested capital</li>
                <li>Past performance is not indicative of future results</li>
                <li>Leveraged products can amplify both gains and losses</li>
                <li>Market conditions can change rapidly and unpredictably</li>
                <li>Emotional decisions can lead to significant losses</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">Your Responsibility</h2>
              <p className="text-muted-foreground leading-relaxed">
                You are solely responsible for your own trading and investment decisions. Before making any financial
                decisions, you should consult with a qualified financial advisor who can assess your individual
                circumstances, risk tolerance, and financial goals. Never trade with money you cannot afford to lose.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">No Guarantees</h2>
              <p className="text-muted-foreground leading-relaxed">
                We make no guarantees or representations regarding your potential earnings or results from using our
                educational content. Any examples of past trades or performance are for illustrative purposes only and
                do not represent typical results. Your results may vary significantly.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">Hypothetical Performance</h2>
              <p className="text-muted-foreground leading-relaxed">
                Any hypothetical or simulated performance results discussed have inherent limitations. Unlike actual
                trading records, simulated results do not represent actual trading. Also, since the trades have not
                actually been executed, the results may have under-or over-compensated for the impact of certain market
                factors, such as lack of liquidity.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4 text-foreground">Acknowledgment</h2>
              <p className="text-muted-foreground leading-relaxed">
                By using our website, enrolling in courses, or consuming any content from Trade Consciousness, you
                acknowledge that you have read, understood, and agree to this Risk Disclaimer. You accept full
                responsibility for any trading or investment decisions you make.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
