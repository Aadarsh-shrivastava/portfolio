interface SectionProps {
  id: string
  title: string
  children: React.ReactNode
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="grid gap-8 py-14 sm:py-20 lg:grid-cols-12 lg:gap-6">
      <h2 className="text-3xl font-bold tracking-tight lg:sticky lg:top-28 lg:col-span-4 lg:self-start">{title}</h2>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </section>
  )
}
