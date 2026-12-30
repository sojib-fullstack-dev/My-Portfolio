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
    <section id="experience" className="border-y-2 border-black bg-white px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="experience-heading">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff5a1f]">GET /experience — 200 OK · Experience</p>
        <h2 id="experience-heading" className="mt-3 text-4xl font-black uppercase tracking-tight text-black sm:text-6xl">Professional <span className="font-serif-display font-normal normal-case italic text-[#ff5a1f]">Experience</span></h2>

        <article className="mt-12 grid gap-6 border-t-2 border-black py-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ff5a1f]">01 — Full-Stack Web Developer</p>
            <h3 className="mt-2 text-3xl font-black uppercase text-black sm:text-4xl">Sherpur IT Center</h3>
            <p className="mt-3 inline-flex items-center gap-2 border border-black px-3 py-1.5 font-mono text-xs font-bold uppercase"><CalendarDays className="size-4 text-[#ff5a1f]" aria-hidden="true" />Sep 2026 – Nov 2026</p>
          </div>
          <div>
            <p className="leading-7 text-black/65">Focused mainly on frontend development, creating responsive, user-friendly interfaces with React and Next.js. I also refined layouts and interactions, and connected the frontend to backend APIs when needed.</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Full-stack development skills">
              {fullStackSkills.map(({ label, icon: Icon }) => (
                <li key={label} className="inline-flex items-center gap-2 border border-black px-3 py-1.5 font-mono text-xs font-bold uppercase hover:bg-black hover:text-white"><Icon className="size-4 text-[#ff5a1f]" aria-hidden="true" />{label}</li>
              ))}
            </ul>
          </div>
        </article>

        <article className="grid gap-6 border-t-2 border-black py-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ff5a1f]">02 — Professional Experience</p>
            <h3 className="mt-2 text-3xl font-black uppercase text-black sm:text-4xl">2+ Years of Experience</h3>
            <p className="mt-3 font-mono text-xs font-bold uppercase tracking-widest text-black/60">Lead Generation &amp; Data Management</p>
          </div>
          <div>
            <p className="leading-7 text-black/65">Experienced in building reliable prospect lists and maintaining organized data for B2B outreach. Skilled at researching potential leads, finding decision-maker contact information, qualifying prospects, and delivering accurate, spreadsheet-ready records.</p>
            <div className="mt-5 flex flex-wrap gap-2" aria-label="Professional skills">
              {expertise.map(({ label, icon: Icon }) => (
                <span key={label} className="inline-flex items-center gap-2 border border-black px-3 py-1.5 font-mono text-xs font-bold uppercase hover:bg-black hover:text-white"><Icon className="size-4 text-[#ff5a1f]" aria-hidden="true" />{label}</span>
              ))}
            </div>
          </div>
        </article>

        <div className="border-t-2 border-black pt-12">
          <h3 className="text-3xl font-black uppercase text-black">Lead Generation <span className="font-serif-display font-normal normal-case italic text-[#ff5a1f]">Projects</span></h3>
          <div className="mt-8 grid border-2 border-black md:grid-cols-3">
            {projects.map((project, index) => (
              <article key={project.title} className={`flex flex-col p-6 transition-colors hover:bg-black hover:text-white ${index < projects.length - 1 ? "max-md:border-b-2 md:border-r-2 border-black" : ""}`}>
                <div className="flex items-center justify-between">
                  <Table2 className="size-6 text-[#ff5a1f]" aria-hidden="true" />
                  <span className="font-mono text-sm font-black opacity-40">0{index + 1}</span>
                </div>
                <h4 className="mt-5 text-xl font-black uppercase leading-tight">{project.title}</h4>
                <p className="mt-3 flex-1 text-sm leading-6 opacity-70">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.skills.map((skill) => (<span key={skill} className="border border-current/30 px-2 py-1 font-mono text-[10px] font-bold uppercase">{skill}</span>))}
                </div>
                <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} in Google Sheets`} className="mt-6 inline-flex h-11 items-center justify-center gap-2 bg-[#ff5a1f] px-4 text-sm font-black uppercase text-white shadow-[4px_4px_0_rgba(0,0,0,0.85)]">View Project<ExternalLink className="size-4" aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
