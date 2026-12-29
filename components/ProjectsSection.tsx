import { ArrowUpRight } from "lucide-react"
import Section from "@/components/Section"
import type { PersonalProject } from "@/lib/portfolio"

export default function ProjectsSection({ projects }: { projects: PersonalProject[] }) {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="flex flex-col rounded-card bg-card p-6 shadow-card sm:p-8">
            <h3 className="text-xl leading-snug font-semibold tracking-tight text-balance">{project.title}</h3>
            <p className="mt-4 mb-6 leading-relaxed text-muted">{project.description}</p>
            <p className="mt-auto text-sm">{project.technologies.join(", ")}</p>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 -mb-2 inline-flex items-center gap-1 self-start py-2 font-medium text-accent hover:underline"
              >
                GitHub<span className="sr-only">: {project.title}</span>
                <ArrowUpRight aria-hidden className="h-4 w-4" />
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}
