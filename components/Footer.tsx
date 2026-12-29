import { ChevronRight } from "lucide-react"
import Section from "@/components/Section"
import { loadPortfolioData } from "@/lib/portfolio"

export default function Footer() {
  const { profile } = loadPortfolioData()
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
    { label: "Resume", value: "PDF", href: profile.resume },
  ]

  return (
    <footer>
      <Section id="contact" title="Contact">
        <ul className="divide-y divide-line overflow-hidden rounded-card bg-card shadow-card">
          {links.map(({ label, value, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-5 -outline-offset-4 transition-colors hover:bg-canvas/60 sm:px-8"
              >
                <span className="font-semibold">{label}</span>
                <span className="ml-auto min-w-0 truncate text-muted">{value}</span>
                <ChevronRight aria-hidden className="h-5 w-5 shrink-0 text-muted" />
              </a>
            </li>
          ))}
        </ul>
      </Section>
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 pt-4 pb-12 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          Learn recursion{" "}
          <a href="" className="text-accent hover:underline">
            click here
          </a>
        </p>
      </div>
    </footer>
  )
}
