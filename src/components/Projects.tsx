"use client"

import Image from "next/image"
import * as React from "react"
import { ExternalLink, GitBranch, Layers3, X } from "lucide-react"

interface Project {
  name: string
  description: string
  tech: string[]
  github: string
  live: string
  imageName: string
  features: string[]
  improvements: string[]
}

const projects: Project[] = [
  {
    name: "HathBodol",
    description:
      "HathBodol is a full-stack, role-based marketplace for buying and selling pre-owned goods. Buyers can discover and compare listings, save favorites, place and track orders, and review sellers. Verified sellers manage their listings and sales, while admins oversee users, seller applications, listings, payments, and marketplace activity. A Gemini-powered shopping assistant helps shoppers find products using natural language.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn/ui",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Better Auth",
      "JWT",
      "SSLCommerz",
      "Google Gemini",
    ],
    github: "https://github.com/sojib-fullstack-dev/HathBodol-Client",
    live: "https://hathbodol.vercel.app/",
    imageName: "hathbodol.png",
    features: [
      "Role-based Buyer, Seller, and Admin dashboards with seller verification and listing moderation.",
      "Search, filter, sort, and paginate listings; buyers can wishlist products, place orders, and track delivery.",
      "Online payment integration, order and refund management, seller sales information, and buyer reviews.",
      "Gemini-powered assistant recommends matching products from real listings and answers marketplace questions.",
    ],
    improvements: [
      "Add saved searches and alerts for newly listed products matching a buyer's filters.",
      "Expand marketplace analytics with trends for listing engagement and sales.",
    ],
  },
  {
    name: "ParcelPro",
    description:
      "ParcelPro is a full-stack courier management platform for Bangladesh, connecting customers, merchants, and branch operators with parcel booking, verified tracking, transparent delivery pricing, and accountable cash-on-delivery settlement.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "REST API",
      "SSLCOMMERZ Payment Gateway",

    ],
    github: "https://github.com/sojib-fullstack-dev/Parcel-Pro-Full-Stack",
    live: "https://parcelpro-courier.vercel.app/",
    imageName: "parcelpro.jpeg",
    features: [
      "Book parcels and follow branch-verified tracking checkpoints from pickup through delivery.",
      "Route shipments through origin and destination branches across Bangladesh.",
      "Estimate transparent intra-city and inter-district delivery fees by parcel weight.",
      "Record verified cash-on-delivery collection with the delivery handoff.",
    ],
    improvements: [
      "Add automated SMS and email notifications for booking and tracking milestones.",
      "Add merchant analytics and bulk parcel booking tools.",
    ],
  },
{
  name: "PizzaHut",
  description:
    "PizzaHut is a full-stack online pizza ordering and multi-vendor restaurant management platform where customers can browse menus and place orders, vendors can manage items, orders, and Stripe-powered Premium subscriptions, and admins can moderate users, menu items, and track all payment transactions.",
  tech: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Better Auth",
    "JWT",
    "Stripe",
    "REST API",
  ],
  github: "https://github.com/sojib-fullstack-dev/PizzaHut-client",
  live: "https://pizzahut-bd.vercel.app/",
  imageName: "pizzahut.jpeg",
  features: [
    "Browse, search, and filter wood-fired pizzas and place orders with duplicate/self-order protection.",
    "Role-based dashboards for Customers, Vendors, and Admins secured with JWT authentication.",
    "Vendor subscription system with $20 Stripe Checkout integration and automated payment verification.",
    "Admin panel to approve/reject menu items, block/unblock users, and audit Stripe transactions.",
  ],
  improvements: [
    "Add real-time order status tracking and delivery notifications.",
    "Integrate customer reviews, ratings, and promo coupon codes.",
  ],
},
{
  name: "Community Serve",
  description:
    "Community Serve is a full-stack community service platform where users can create, explore, join, and manage social welfare events. It connects volunteers and communities to make a positive impact through charity, fundraising, and social initiatives, providing a seamless and user-friendly experience.",
  tech: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Better Auth",
    "REST API",
  ],
  github: "https://github.com/sojib-fullstack-dev/CommunityServe-client",
  live: "https://communityserve.vercel.app/",
  imageName: "cumminityserve.jpeg",
  features: [
    "Create, explore, and join community events.",
    "Support charity, fundraising, and social initiatives.",
  ],
  improvements: [
    "Add event search, filters, and categories.",
    "Add volunteer activity tracking and notifications.",
  ],
},

  {    name: "Wanderlast",
    description: "Wanderlast is a full-stack travel booking platform where users can explore destinations, discover travel packages, add new destinations, and manage their bookings. It provides a seamless travel planning experience with an intuitive and user-friendly interface.",
    tech: [
  "Next.js","React","TypeScript", "Tailwind CSS", "Node.js",  "Express.js",  "MongoDB","Mongoose","Better Auth","REST API",],
    github: "https://github.com/sojib-fullstack-dev/Wonderlust-client",
    live: "https://wanderlust-go.vercel.app/",
    imageName: "wanderlust.jpeg",
    features: [
      "Explore destinations and travel packages.",
      "Add destinations and manage bookings.",
    ],
    improvements: [
      "Add destination filters and sorting.",
      "Add booking status updates and trip reviews.",
    ],
  },
  {
    name: "Bazar Dor",
    description: "A Next.js web application built with TypeScript, authentication, MongoDB, and Tailwind CSS.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Better Auth", "React", "MongoDB"],
    github: "https://github.com/sojib-fullstack-dev/Bazar-Dor",
    live: "https://bazar-dor-web-bd.vercel.app/",
    imageName: "Bazar-Dor.jpeg",
    features: [
      "Track daily market prices in one place.",
      "Built with Next.js, MongoDB, and authentication.",
    ],
    improvements: [
      "Add price history and trend charts.",
      "Add product categories and location filters.",
    ],
  },
  {
    name: "Hero Apps",
    description: "A React and Next.js web application built with TypeScript and Tailwind CSS.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/sojib-fullstack-dev/Hero-Apps",
    live: "https://hero-apps-web.vercel.app/",
    imageName: "Hero-Apps.jpeg",
    features: [
      "React and Next.js application.",
      "TypeScript UI styled with Tailwind CSS.",
    ],
    improvements: [
      "Add a short summary of the app's main features.",
      "Document the key user workflows.",
    ],
  },
  {
    name: "Fit-Log",
    description: "A React and Next.js web application built with TypeScript and Tailwind CSS.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/sojib-fullstack-dev/Fit-Log",
    live: "https://fit-log-pro.vercel.app/",
    imageName: "Fit-Log.jpeg",
    features: [
      "React and Next.js application.",
      "TypeScript UI styled with Tailwind CSS.",
    ],
    improvements: [
      "Add a short summary of the app's main features.",
      "Document the key user workflows.",
    ],
  },
  {
    name: "Book Vibe",
    description: "A React and Next.js web application built with TypeScript and Tailwind CSS.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/sojib-fullstack-dev/Book-Vibe",
    live: "https://bookvibe-web.vercel.app/",
    imageName: "Book-Vibe.jpeg",
    features: [
      "React and Next.js application.",
      "TypeScript UI styled with Tailwind CSS.",
    ],
    improvements: [
      "Add a short summary of the app's main features.",
      "Document the key user workflows.",
    ],
  },
  {
    name: "Dev Stack",
    description: "A React web application built with TypeScript and Tailwind CSS.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/sojib-fullstack-dev/Dev-Stack",
    live: "https://webdev-stack.vercel.app/",
    imageName: "Dev-Stack.jpeg",
    features: [
      "React application built with TypeScript.",
      "Tailwind CSS styling.",
    ],
    improvements: [
      "Add a short summary of the app's main features.",
      "Document the key user workflows.",
    ],
  },
  {
    name: "DEVCONF2026",
    description: "A static HTML and CSS website hosted on GitHub Pages.",
    tech: ["HTML5", "CSS3"],
    github: "https://github.com/sojib-fullstack-dev/DEVCONF2026",
    live: "https://sojib-fullstack-dev.github.io/DEVCONF2026/",
    imageName: "DEVCONF2026.jpeg",
    features: [
      "Static conference website built with HTML and CSS.",
      "Hosted on GitHub Pages.",
    ],
    improvements: [
      "Add speaker profiles and an event schedule.",
      "Add an event registration form.",
    ],
  },
  {
    name: "Demo Portfolio",
    description: "A static HTML and CSS portfolio website hosted on GitHub Pages.",
    tech: ["HTML5", "CSS3"],
    github: "https://github.com/sojib-fullstack-dev/demo-portfolio",
    live: "https://sojib-fullstack-dev.github.io/demo-portfolio/",
    imageName: "Demo-Portfolio.jpeg",
    features: [
      "Static portfolio website built with HTML and CSS.",
      "Hosted on GitHub Pages.",
    ],
    improvements: [
      "Add detailed project case studies.",
      "Add a contact form and more portfolio sections.",
    ],
  },
]


function domainOf(url: string) {
  try { return new URL(url).hostname } catch { return url }
}

function ProjectPreview({ project }: { project: Project }) {
  const [imageFailed, setImageFailed] = React.useState(false)
  return (
    <div className="border-b-2 border-black">
      <div className="flex items-center gap-2 border-b border-black/15 bg-white px-3 py-2">
        <span className="size-2.5 rounded-full bg-[#ff5a1f]" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-black/25" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-black/25" aria-hidden="true" />
        <span className="ml-2 truncate font-mono text-[11px] text-black/55">https://{domainOf(project.live)}</span>
      </div>
      {imageFailed ? (
        <div role="img" aria-label={`${project.name} project preview placeholder using ${project.tech.join(", ")}`} className="flex aspect-[18/10] items-center justify-center bg-black px-6 text-center text-white">
          <div>
            <Layers3 className="mx-auto mb-3 size-8 text-[#ff5a1f]" aria-hidden="true" />
            <p className="text-xl font-black uppercase">{project.name}</p>
            <p className="mt-2 font-mono text-xs text-white/60">{project.tech.join(" · ")}</p>
          </div>
        </div>
      ) : (
        <div className="relative aspect-[18/10] overflow-hidden bg-black/5">
          <Image src={`/assets/${project.imageName}`} alt={`${project.name} project screenshot`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" onError={() => setImageFailed(true)} />
        </div>
      )}
    </div>
  )
}

export function Projects() {
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null)
  const [showAllProjects, setShowAllProjects] = React.useState(false)
  const visibleProjects = showAllProjects ? projects : projects.slice(0, 3)
  React.useEffect(() => {
    if (!selectedProject) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setSelectedProject(null) }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", closeOnEscape)
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", closeOnEscape) }
  }, [selectedProject])

  return (
    <section id="projects" className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff5a1f]">GET /projects — 200 OK · Web Development Projects</p>
        <h2 id="projects-heading" className="mt-3 text-4xl font-black uppercase tracking-tight text-black sm:text-6xl">Featured <span className="font-serif-display font-normal normal-case italic text-[#ff5a1f]">Projects</span></h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-black/75">Selected web projects and experiments with live demos and source code.</p>

        <div id="projects-grid" className="mt-12 grid gap-8 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <article key={project.name} className="group flex h-full flex-col border-2 border-black bg-white shadow-[8px_8px_0_#000] transition-transform hover:-translate-y-1">
              <ProjectPreview project={project} />
              <div className="flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-2xl font-black uppercase tracking-tight text-black">{project.name}</h3>
                  <span className="font-mono text-sm font-black text-[#ff5a1f]">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-black/65">{project.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
                  {project.tech.map((tech) => (
                    <li key={tech} className="border border-black/25 px-2 py-1 font-mono text-[10px] font-bold uppercase text-black/70">{tech}</li>
                  ))}
                </ul>
                <div className="mt-auto grid grid-cols-3 gap-2 pt-6 max-sm:grid-cols-1">
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 bg-[#ff5a1f] px-3 text-sm font-black uppercase text-white shadow-[4px_4px_0_#000]"><ExternalLink className="size-4" aria-hidden="true" />Live Demo</a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 border-2 border-black px-3 text-sm font-black uppercase text-black hover:bg-black hover:text-white"><GitBranch className="size-4" aria-hidden="true" />GitHub</a>
                  <button type="button" onClick={() => setSelectedProject(project)} className="inline-flex h-12 items-center justify-center border-2 border-black px-3 text-sm font-black uppercase text-black hover:bg-black hover:text-white">Details</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllProjects((value) => !value)}
            aria-expanded={showAllProjects}
            aria-controls="projects-grid"
            className="inline-flex h-14 w-full items-center justify-center border-2 border-black bg-[#ff5a1f] px-10 text-base font-black uppercase text-white shadow-[5px_5px_0_#000] transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            {showAllProjects ? "Show Less" : `See All Projects (${projects.length})`}
          </button>
        </div>
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelectedProject(null) }}>
          <div role="dialog" aria-modal="true" aria-labelledby="project-modal-title" className="relative max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto border-2 border-black bg-white shadow-[10px_10px_0_#ff5a1f]">
            <button type="button" onClick={() => setSelectedProject(null)} className="absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center border-2 border-black bg-white text-black hover:bg-black hover:text-white" aria-label="Close project details"><X className="size-5" aria-hidden="true" /></button>
            <div className="border-b-2 border-black p-6 pr-16 sm:p-7">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#ff5a1f]">Project Details</p>
              <h3 id="project-modal-title" className="mt-2 text-3xl font-black uppercase text-black">{selectedProject.name}</h3>
            </div>
            <div className="grid gap-6 p-6 sm:p-7">
              <section aria-labelledby="overview-heading">
                <h4 id="overview-heading" className="font-black uppercase text-black">Overview</h4>
                <p className="mt-2 leading-7 text-black/65">{selectedProject.description}</p>
              </section>
              <section aria-labelledby="stack-heading">
                <h4 id="stack-heading" className="font-black uppercase text-black">Tech Stack</h4>
                <ul className="mt-3 flex flex-wrap gap-1.5">{selectedProject.tech.map((tech) => (<li key={tech} className="border border-black/25 px-2.5 py-1 font-mono text-[11px] font-bold uppercase">{tech}</li>))}</ul>
              </section>
              <section aria-labelledby="features-heading">
                <h4 id="features-heading" className="font-black uppercase text-black">Features</h4>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 text-black/65 marker:text-[#ff5a1f]">{selectedProject.features.map((f) => (<li key={f}>{f}</li>))}</ul>
              </section>
              <section aria-labelledby="improvements-heading">
                <h4 id="improvements-heading" className="font-black uppercase text-black">Potential Improvements</h4>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 text-black/65 marker:text-[#ff5a1f]">{selectedProject.improvements.map((f) => (<li key={f}>{f}</li>))}</ul>
              </section>
              <section className="grid gap-3 border-t-2 border-black pt-6 sm:grid-cols-2" aria-label="Project links">
                <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 bg-[#ff5a1f] px-4 text-sm font-black uppercase text-white shadow-[4px_4px_0_#000]"><ExternalLink className="size-4" aria-hidden="true" />Live URL</a>
                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 border-2 border-black px-4 text-sm font-black uppercase text-black hover:bg-black hover:text-white"><GitBranch className="size-4" aria-hidden="true" />GitHub URL</a>
              </section>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
