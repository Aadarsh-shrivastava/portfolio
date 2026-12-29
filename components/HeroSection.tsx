interface HeroSectionProps {
  profile: {
    picture: string
    name: string
    title: string
    bio: string
    email: string
    location: string
  }
}

export default function HeroSection({ profile }: HeroSectionProps) {
  const [firstName, lastName] = profile.name.split(" ")

  return (
    <section
      id="about"
      className="grid items-end gap-12 pt-32 pb-14 sm:pt-40 sm:pb-20 lg:grid-cols-12 lg:gap-6"
    >
      <div className="lg:col-span-8">
        <p className="font-semibold text-accent">{profile.title}</p>
        <h1 className="mt-4 text-[clamp(3rem,9.5vw,6.5rem)] leading-[0.95] font-bold tracking-[-0.045em]">
          {firstName}
          <br />
          {lastName}
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{profile.bio}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-accent px-6 py-3.5 font-semibold text-white transition-opacity hover:opacity-85"
          >
            Email me
          </a>
          <span className="text-muted">{profile.location}</span>
        </div>
      </div>
      <img
        src={profile.picture}
        alt={profile.name}
        className="aspect-4/5 w-full max-w-sm rounded-card object-cover object-[50%_60%] shadow-card lg:col-span-4"
      />
    </section>
  )
}
