"use client"
import { ArrowUpRight, Code2, Database, SearchCheck, Sparkles, Workflow } from "lucide-react"
const showcaseCards = [
  {
    eyebrow: "01 / Frontend",
    title: "Interfaces with intention",
    text: "I build responsive React and Next.js experiences that feel clear, fast, and natural to use.",
    icon: Code2,
    stack: "React · Next.js · Tailwind",
  },
  {
    eyebrow: "02 / Full stack",
    title: "Frontend meets backend",
    text: "I connect polished interfaces to practical server logic, APIs, and real product workflows.",
    icon: Workflow,
    stack: "TypeScript · Node.js · Express",
  },
  {
    eyebrow: "03 / Backend",
    title: "APIs built for the product",
    text: "I shape REST APIs around the way people use an app, keeping features connected and maintainable.",
    icon: SearchCheck,
    stack: "REST API · Express · Node.js",
  },
  {
    eyebrow: "04 / Data",
    title: "Data that fits the app",
    text: "I use MongoDB to structure application data around real features, relationships, and user needs.",
    icon: Database,
    stack: "MongoDB · Mongoose · Models",
  },
  {
    eyebrow: "05 / Product details",
    title: "The details make it feel right",
    text: "Thoughtful responsive layouts, useful feedback, and smooth interactions turn features into a product.",
    icon: Sparkles,
    stack: "Responsive UI · UX · Polish",
  },
  {
    eyebrow: "06 / Shipping",
    title: "From local build to live",
    text: "I take projects through iteration and deployment, then keep improving what real users experience.",
    icon: ArrowUpRight,
    stack: "Git · Vercel · Iteration",
  },
]


export function PortfolioShowcase() {
  return (
    <section id="showcase" className="bg-white" aria-labelledby="showcase-heading">
      <div className="overflow-hidden border-y-2 border-black bg-black py-3 text-white" aria-hidden="true">
        <div className="marquee-track flex w-max whitespace-nowrap font-mono text-sm font-black uppercase tracking-widest">
          {[0,1].map((n)=>(<span key={n} className="pr-2">Frontend ✦ Backend ✦ Database ✦ REST API ✦ Authentication ✦ Deployment ✦&nbsp;</span>))}
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff5a1f]">GET /showcase — 200 OK · From idea to deployment</p>
        <h2 id="showcase-heading" className="mt-3 text-4xl font-black uppercase tracking-tight text-black sm:text-5xl">Full Stack craft, <span className="font-serif-display font-normal normal-case italic text-[#ff5a1f]">built with purpose</span></h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-black/75 sm:text-lg">A closer look at how I turn modern web technologies into useful, production-ready experiences.</p>
        <div className="mt-10 grid border-2 border-black sm:grid-cols-2 lg:grid-cols-3">
          {showcaseCards.map(({ eyebrow, title, text, icon: Icon, stack }) => (
            <article key={title} className="group border-black p-6 transition-colors sm:p-7 hover:bg-black hover:text-white max-lg:odd:border-r-2 max-sm:border-b-2 lg:[&:not(:nth-child(3n))]:border-r-2 lg:[&:nth-child(-n+3)]:border-b-2">
              <div className="flex items-start justify-between">
                <Icon className="size-7 text-[#ff5a1f]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest opacity-50">{eyebrow}</span>
              </div>
              <h3 className="mt-6 text-xl font-black uppercase tracking-tight">{title}</h3>
              <p className="mt-3 text-sm leading-7 opacity-75">{text}</p>
              <p className="mt-5 border-t border-current/20 pt-3 font-mono text-[11px] font-bold uppercase tracking-wider opacity-60">{stack}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
