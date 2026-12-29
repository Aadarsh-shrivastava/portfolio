import Section from "@/components/Section"

interface TechStackSectionProps {
  skills: { name: string; category: string }[]
}

export default function TechStackSection({ skills }: TechStackSectionProps) {
  const categories = [...new Set(skills.map((skill) => skill.category))]

  return (
    <Section id="stack" title="Skills">
      <dl className="divide-y divide-line rounded-card bg-card px-6 py-2 shadow-card sm:px-8">
        {categories.map((category) => (
          <div key={category} className="grid gap-1 py-5 sm:grid-cols-4 sm:gap-6">
            <dt className="font-semibold">{category}</dt>
            <dd className="leading-relaxed text-muted sm:col-span-3">
              {skills.filter((skill) => skill.category === category).map((skill) => skill.name).join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
