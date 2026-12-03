import {
  Braces,
  BriefcaseBusiness,
  CalendarDays,
  Component,
  Database,
  ExternalLink,
  Globe2,
  Layers3,
  Mail,
  Network,
  Palette,
  Server,
  Search,
  Table2,
  Target,
} from "lucide-react"

const expertise = [
  { label: "B2B Lead Generation", icon: Target },
  { label: "LinkedIn Prospecting", icon: Search },
  { label: "Web & Company Research", icon: Search },
  { label: "Email Finding", icon: Mail },
  { label: "Lead Qualification", icon: BriefcaseBusiness },
  { label: "Data Entry & Data Management", icon: Database },
  { label: "Microsoft Excel", icon: Table2 },
  { label: "Google Sheets", icon: Table2 },
  { label: "RocketReach", icon: Table2 } ,                        
  { label: "Apollo.io", icon: Table2 } ,                        
                         
]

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

const projects = [
  {
    title: "Chiropractor 1000 contact lead list in Florida",
    description: "A structured prospect research and lead data project demonstrating organized contact discovery, qualification, and data management.",
    skills: [
  "B2B Lead Generation",
  "LinkedIn Prospecting",
  "Email Finding",
  "Web Research",
  "Data Management"
],
    href: "https://docs.google.com/spreadsheets/d/1fUU020uhrPCuyfqxyTJSW4aIzNL7LRxloVWnXJ2TUO4/edit?gid=0#gid=0",
  },
  {
    title: "1000 USA SaaS  Contact Lead List",
    description: "A focused prospect database project covering lead collection, verification, and clean data organization for outreach workflows.",
    skills: [
  "B2B Lead Generation",
  "LinkedIn Prospecting",
  "Email Finding",
  "Web Research",
  "Data Management"
],
    href: "https://docs.google.com/spreadsheets/d/182kuXG8yDH51WKHIpSXVpDVKiCjP_4M55c1WIzR5BFs/edit?gid=0#gid=0",
  },
  {
    title: "USA Dental 1000 Contact Lead List",
    description: "A lead qualification and research project presenting prospect details in an organized spreadsheet for efficient review and use.",
    skills: [
  "B2B Lead Generation",
  "LinkedIn Prospecting",
  "Email Finding",
  "Web Research",
  "Data Management"
],
    href: "https://docs.google.com/spreadsheets/d/1Osvw0DoahPO8A6YPljQ359qDbqzHNiRImtc4bwpM21w/edit?gid=0#gid=0",
  },
]

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-gradient-to-r from-emerald-50/50 via-white/20 to-sky-50/50 px-4 py-24 sm:px-6 sm:py-28 lg:px-8 dark:from-emerald-950/20 dark:via-white/[0.01] dark:to-sky-950/20"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-3xl sm:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-300">
            Experience
          </p>
          <h2
            id="experience-heading"
            className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white"
          >
            Professional Experience
          </h2>
        </div>

        <article className="glass relative mb-6 overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-9">
          <div className="absolute -right-16 -top-20 size-56 rounded-full bg-teal-200/30 blur-3xl dark:bg-teal-800/15" />
          <div className="relative">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-600/20 dark:from-emerald-400 dark:to-teal-500 dark:text-emerald-950">
                  <BriefcaseBusiness className="size-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
                    Full-Stack Web Developer
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                    Sherpur IT Center
                  </h3>
                </div>
              </div>
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200/80 bg-white/75 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200">
                <CalendarDays className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Sep 2026 – Nov 2026</span>
              </div>
            </div>
            <p className="mt-6 max-w-4xl border-t border-slate-200/70 pt-5 leading-7 text-slate-600 dark:border-white/10 dark:text-slate-300">
              Focused mainly on frontend development, creating responsive, user-friendly interfaces with React and Next.js. I also refined layouts and interactions, and connected the frontend to backend APIs when needed.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Full-stack development skills">
              {fullStackSkills.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
                >
                  <Icon className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article className="glass relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <div className="absolute -right-20 -top-20 size-48 rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-800/10" />

          <div className="relative grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div>
              <div className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
                <BriefcaseBusiness className="size-6" aria-hidden="true" />
              </div>
              <p className="text-sm font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Professional Experience
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                2+ Years of Experience
              </h3>
              <p className="mt-3 font-medium text-slate-600 dark:text-slate-300">
                Lead Generation &amp; Data Management
              </p>
            </div>

            <div>
              <p className="max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
                Experienced in building reliable prospect lists and maintaining
                organized data for B2B outreach. Skilled at researching potential
                leads, finding decision-maker contact information, qualifying prospects,
                and delivering accurate, spreadsheet-ready records.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5" aria-label="Professional skills">
                {expertise.map(({ label, icon: Icon }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
                  >
                    <Icon className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>



        <div className="mt-14">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
             
              <h3 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                Lead Generation Projects
              </h3>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="glass group flex min-h-72 flex-col rounded-3xl p-6 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/10 dark:hover:border-emerald-700/70 dark:hover:shadow-black/30"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="inline-flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                    <Table2 className="size-5" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-bold text-slate-300 dark:text-slate-600">
                    0{index + 1}
                  </span>
                </div>

                <h4 className="text-xl font-bold text-slate-950 dark:text-white">
                  {project.title}
                </h4>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} in Google Sheets`}
                  className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 px-4 text-sm font-bold text-white shadow-md shadow-emerald-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-600 hover:to-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:from-emerald-400 dark:to-teal-500 dark:text-emerald-950 dark:hover:from-emerald-300 dark:hover:to-teal-400"
                >
                  View Project
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
