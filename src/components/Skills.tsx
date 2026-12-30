import {
  Bot,
  Braces,
  Code2,
  Component,
  CreditCard,
  Database,
  FileCode2,
  GitBranch,
  Globe2,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
} from "lucide-react"

const skillGroups = [
  {
    title: "Frontend",
    description: "Interfaces & user experiences",
    icon: Component,
    skills: [
      { name: "HTML5", icon: Code2 },
      { name: "CSS3", icon: Braces },
      { name: "JavaScript (ES6+)", icon: FileCode2 },
      { name: "TypeScript", icon: FileCode2 },
      { name: "React.js", icon: Component },
      { name: "Next.js", icon: Globe2 },
      { name: "Tailwind CSS", icon: Sparkles },
    ],
  },
  {
    title: "Backend",
    description: "Servers, APIs & access control",
    icon: Server,
    skills: [
      { name: "Node.js", icon: SquareTerminal },
      { name: "Express.js", icon: Network },
      { name: "REST APIs", icon: Globe2 },
      { name: "Better Auth", icon: ShieldCheck },
      { name: "Role-Based Access Control (RBAC)", icon: ShieldCheck },
    ],
  },
  {
    title: "Database & Payments",
    description: "Data storage and transactions",
    icon: Database,
    skills: [
      { name: "MongoDB", icon: Database },
      { name: "Mongoose", icon: Database },
      { name: "Stripe", icon: CreditCard },
      { name: "SSLCommerz", icon: CreditCard },
    ],
  },
  {
    title: "Tools",
    description: "Version control & AI workflows",
    icon: GitBranch,
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GitBranch },
      { name: "AI Integration", icon: Bot },
      { name: "AI-Assisted Coding", icon: Sparkles },
    ],
  },
]

const leadGenerationSkills = [
  "B2B Lead Generation",
  "LinkedIn Prospecting",
  "Prospect List Building",
  "Contact List Building",
  "Email List Building",
  "Web Research",
  "Market Research",
  "Company Research",
  "Contact Research",
  "Email Finding",
  "Lead Qualification",
  "Data Entry",
  "Data Management",
  "Data Mining",
  "CRM Data Entry",
  "Microsoft Excel",
  "Google Sheets",
]


export function Skills() {
  return (
    <section id="skills" className="bg-black px-4 py-20 text-white sm:px-6 lg:px-8" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff5a1f]">GET /skills — 200 OK · Technical Skills</p>
        <h2 id="skills-heading" className="mt-3 text-4xl font-black uppercase tracking-tight sm:text-6xl">Technologies <span className="font-serif-display font-normal normal-case italic text-[#ff5a1f]">I Work With</span></h2>
        <p className="mt-4 max-w-2xl leading-7 text-white/60">A practical toolkit for building modern web applications and supporting reliable data workflows.</p>
        <div className="mt-12 border-t border-white/25">
          {skillGroups.map((group, gi) => {
            const GroupIcon = group.icon
            return (
              <article key={group.title} className="grid gap-5 border-b border-white/25 py-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ff5a1f]">0{gi + 1}</p>
                  <h3 className="mt-2 flex items-center gap-3 text-3xl font-black uppercase"><GroupIcon className="size-7 text-[#ff5a1f]" aria-hidden="true" />{group.title}</h3>
                  <p className="mt-2 text-sm text-white/55">{group.description}</p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map(({ name, icon: SkillIcon }) => (
                    <li key={name} className="inline-flex items-center gap-2 border border-white/30 px-3.5 py-2.5 font-mono text-xs font-bold uppercase transition-colors hover:border-[#ff5a1f] hover:bg-[#ff5a1f] hover:text-white">
                      <SkillIcon className="size-4" aria-hidden="true" />{name}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
          <details className="group border-b border-white/25 py-8">
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 outline-none focus-visible:ring-2 focus-visible:ring-[#ff5a1f] [&::-webkit-details-marker]:hidden">
              <span>
                <span className="block font-mono text-xs font-bold uppercase tracking-widest text-[#ff5a1f]">05</span>
                <span className="mt-2 flex items-center gap-3 text-3xl font-black uppercase"><Network className="size-7 text-[#ff5a1f]" aria-hidden="true" />Lead Generation</span>
                <span className="mt-2 block text-sm text-white/55">Prospect research, list building &amp; data workflows</span>
              </span>
              <span className="border border-white/40 px-4 py-2 font-mono text-xs font-bold uppercase group-open:bg-[#ff5a1f] group-open:text-white">
                <span className="group-open:hidden">View 17 skills</span><span className="hidden group-open:inline">Hide skills</span>
              </span>
            </summary>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Lead generation skills">
              {leadGenerationSkills.map((skill) => (
                <li key={skill} className="border border-white/30 px-3.5 py-2.5 font-mono text-xs font-bold uppercase transition-colors hover:border-[#ff5a1f] hover:bg-[#ff5a1f]">{skill}</li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  )
}
