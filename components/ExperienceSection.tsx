import { ChevronDown } from "lucide-react"
import Section from "@/components/Section"
import type { Experience } from "@/lib/portfolio"

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function ExperienceSection({ experiences }: { experiences: Experience[] }) {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-6">
        {experiences.map((exp) => (
          <article key={exp.id} className="rounded-card bg-card p-6 shadow-card sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-xl font-semibold tracking-tight">{exp.company}</h3>
              <p className="text-sm text-muted tabular-nums">{exp.period}</p>
            </div>
            <p className="mt-1 text-muted">
              {exp.title}, {exp.location}
            </p>
            <p className="mt-6 leading-relaxed">{exp.achievements[0]}</p>

            <details className="group mt-6 border-t border-line pt-2 -mb-2">
              <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg py-3 font-medium text-accent [&::-webkit-details-marker]:hidden">
                <span>
                  Details<span className="sr-only"> for {exp.company}</span>
                </span>
                <ChevronDown aria-hidden className="h-5 w-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="space-y-8 pt-3 pb-2">
                <Bullets items={exp.achievements.slice(1)} />
                {exp.projects?.map((project) => (
                  <div key={project.name}>
                    <h4 className="font-semibold">{project.name}</h4>
                    <p className="mt-2 leading-relaxed text-muted">{project.description}</p>
                    <p className="my-3 leading-relaxed">{project.impact}</p>
                    <Bullets items={project.highlights} />
                    <p className="mt-3 text-sm text-muted">{project.technologies.join(", ")}</p>
                  </div>
                ))}
              </div>
            </details>
          </article>
        ))}
      </div>
    </Section>
  )
}
