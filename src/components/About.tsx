import { ArrowUpRight, Code2, Database, Layers3 } from "lucide-react"
const highlights = [
  { value: "Full-Stack", label: "Developer Toolkit", detail: "React · Next.js · Node.js · MongoDB", icon: Code2 },
  { value: "15+", label: "Completed Projects", detail: "Modern, responsive web applications", icon: Layers3 },
  { value: "2+ Years", label: "Lead Generation Experience", detail: "RS ZONE IT · Shakil Lead Agency", icon: Database },
]
export function About() {
  return (
    <section id="about" className="bg-white px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="about-heading">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff5a1f]">GET /about — 200 OK · About Me</p>
        <h2 id="about-heading" className="mt-3 max-w-4xl text-4xl font-black uppercase leading-[1.02] tracking-tight text-black sm:text-6xl">
          Full-stack developer <span className="font-serif-display font-normal normal-case italic text-[#ff5a1f]">building for the web</span>
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-black/65">I focus on building thoughtful, responsive web applications, from the user interface through the backend.</p>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="border-2 border-black bg-white p-6 shadow-[10px_10px_0_#000] sm:p-10">
            <p className="text-lg leading-8 text-black/70 sm:text-xl sm:leading-9">
              I&apos;m a <strong className="text-black">Full-Stack Web Developer</strong> with a few months of professional experience at Sherpur IT Center (Sep–Nov 2026). I build useful, responsive web applications with polished React and Next.js interfaces, practical APIs, and dependable server-side features.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Professional specialties">
              {["Next.js","React","TypeScript","Tailwind CSS","Node.js","Express.js","MongoDB","REST APIs"].map((skill) => (
                <li key={skill} className="border border-black px-3 py-1.5 font-mono text-xs font-bold uppercase hover:bg-[#ff5a1f] hover:text-white">{skill}</li>
              ))}
            </ul>
            <div className="mt-8 space-y-6 border-t-2 border-black pt-8">
              <div>
                <h3 className="flex items-center gap-2 font-black uppercase text-black"><Code2 className="size-5 text-[#ff5a1f]" aria-hidden="true" />Modern Web Development</h3>
                <p className="mt-2 leading-7 text-black/65">I build full-stack applications with Next.js, React, TypeScript, Node.js, Express, and MongoDB, connecting clean interfaces to useful backend features and APIs.</p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-black uppercase text-black"><Database className="size-5 text-[#ff5a1f]" aria-hidden="true" />Lead Generation Experience</h3>
                <p className="mt-2 leading-7 text-black/65">Alongside development, I bring 2+ years of experience at <strong className="text-black">RS ZONE IT</strong> and <strong className="text-black">Shakil Lead Agency</strong>, with a focus on research, accurate data, and organized prospect lists.</p>
              </div>
            </div>
          </article>
          <div className="grid content-start border-2 border-black">
            {highlights.map(({ value, label, detail, icon: Icon }, i) => (
              <article key={label} className={`group p-6 transition-colors hover:bg-black hover:text-white ${i < highlights.length - 1 ? "border-b-2 border-black" : ""}`}>
                <div className="flex items-start justify-between">
                  <p className="text-4xl font-black uppercase tracking-tight">{value}</p>
                  <ArrowUpRight className="size-5 text-[#ff5a1f]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest"><Icon className="size-4 text-[#ff5a1f]" aria-hidden="true" />{label}</h3>
                <p className="mt-1 text-sm opacity-60">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
