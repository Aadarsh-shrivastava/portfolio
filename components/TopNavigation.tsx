interface TopNavigationProps {
  name: string
  resume: string
}

export default function TopNavigation({ name, resume }: TopNavigationProps) {
  const linkClass = "rounded-full px-2 py-2.5 text-muted transition-colors hover:text-ink min-[360px]:px-3 sm:px-4"

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 top-4 z-50 mx-auto flex w-fit items-center rounded-full bg-card/80 p-1 text-sm font-medium shadow-card backdrop-blur-xl"
    >
      <a href="#about" className="hidden rounded-full px-4 py-2.5 font-semibold sm:block">
        {name.split(" ")[0]}
      </a>
      <a href="#experience" className={linkClass}>Experience</a>
      <a href="#projects" className={linkClass}>Projects</a>
      <a href="#stack" className={linkClass}>Skills</a>
      <a
        href={resume}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-ink px-4 py-2.5 text-white transition-opacity hover:opacity-80"
      >
        Resume
      </a>
    </nav>
  )
}
