import Link from "next/link"
import { Twitter, Youtube, Linkedin, Instagram } from "lucide-react"

const footerLinks = {
  Learn: [
    { label: "All Courses", href: "/courses" },
    { label: "About William", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Risk Disclaimer", href: "/disclaimer" },
    { label: "Refund Policy", href: "/refund" },
  ],
}

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com/williamharrison", label: "Twitter" },
  { icon: Youtube, href: "https://youtube.com/@tradeconsciousness", label: "YouTube" },
  { icon: Instagram, href: "https://instagram.com/williamharrison", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com/in/williamharrison", label: "LinkedIn" },
]

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-serif text-xl font-bold">WH</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs">
              William Harrison Jr. — Synergistic Market Analyst and creator of the Unwritten Market Concept (UMC).
            </p>
            <p className="text-xs text-muted-foreground/70 italic mb-6 max-w-xs">
              &ldquo;Observe the market silently, without bias. Don&apos;t depend on UMC or anyone. Truth reveals
              itself.&rdquo;
              <span className="block mt-1 not-italic text-primary">— UMC</span>
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-medium mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} William Harrison Jr. / Trade Consciousness. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
