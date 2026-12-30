import {
  Braces,
  CalendarDays,
  Component,
  Database,
  Globe2,
  Layers3,
  Network,
  Palette,
  Server,
} from "lucide-react"

const fullStackSkills = [
  { label: "React", icon: Component },
  { label: "Next.js", icon: Layers3 },
  { label: "TypeScript", icon: Braces },
  { label: "Tailwind CSS", icon: Palette },
  { label: "Node.js", icon: Server },
  { label: "Express.js", icon: Network },
  { label: "MongoDB", icon: Database },
  { label: "REST APIs", icon: Globe2 },
]

export function Experience() {
  return (
    <section id="experience" className="border-y-2 border-black bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8" aria-labelledby="experience-heading">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff5a1f]">GET /experience — 200 OK · Experience</p>
        <h2 id="experience-heading" className="mt-3 text-4xl font-black uppercase tracking-tight text-black sm:text-6xl">Professional <span className="font-serif-display font-normal normal-case italic text-[#ff5a1f]">Experience</span></h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-black/75 sm:text-lg">Web development is my main work and focus.</p>

        <article className="mt-12 grid gap-7 border-t-2 border-black py-11 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ff5a1f]">01 — Full Stack Developer</p>
            <h3 className="mt-2 text-3xl font-black uppercase text-black sm:text-4xl">Sherpur IT Center</h3>
            <p className="mt-4 inline-flex min-h-11 items-center gap-2 border border-black px-3.5 py-2 font-mono text-xs font-bold uppercase"><CalendarDays className="size-4 text-[#ff5a1f]" aria-hidden="true" />Sep 2026 – Nov 2026</p>
          </div>
          <div>
            <p className="text-base leading-8 text-black/75">Focused mainly on frontend development, creating responsive, user-friendly interfaces with React and Next.js. I also refined layouts and interactions, and connected the frontend to backend APIs when needed.</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Full stack development skills">
              {fullStackSkills.map(({ label, icon: Icon }) => (
                <li key={label} className="inline-flex items-center gap-2 border border-black px-3.5 py-2 font-mono text-xs font-bold uppercase hover:bg-black hover:text-white"><Icon className="size-4 text-[#ff5a1f]" aria-hidden="true" />{label}</li>
              ))}
            </ul>
          </div>
        </article>

        <article className="grid gap-4 border-t border-black/25 py-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-black/55">02 — Previous Experience</p>
            <h3 className="mt-2 text-xl font-black uppercase text-black sm:text-2xl">Lead Generation</h3>
            <p className="mt-2 font-mono text-xs font-bold uppercase tracking-widest text-black/55">2+ Years · RS ZONE IT · Shakil Lead Agency</p>
          </div>
          <p className="max-w-xl leading-8 text-black/70">
            Before web development, I worked in lead generation and data management for 2+ years. That work led me to websites, and then to learning programming.
          </p>
        </article>
      </div>
    </section>
  )
}
