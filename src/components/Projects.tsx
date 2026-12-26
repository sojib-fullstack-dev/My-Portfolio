"use client"

import Image from "next/image"
import * as React from "react"
import { ChevronDown, ExternalLink, GitBranch, Layers3, X } from "lucide-react"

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

function ProjectPreview({ project }: { project: Project }) {
  const [imageFailed, setImageFailed] = React.useState(false)

  if (imageFailed) {
    return (
      <div
        role="img"
        aria-label={`${project.name} project preview placeholder using ${project.tech.join(", ")}`}
        className="relative flex aspect-[18/10] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-6 text-center"
      >
        <div className="absolute -right-16 -top-16 size-44 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-16 size-48 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="relative max-w-xs">
          <div className="mx-auto mb-3 inline-flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-emerald-300">
            <Layers3 className="size-5" aria-hidden="true" />
          </div>
          <p className="text-xl font-bold tracking-tight text-white">{project.name}</p>
          <p className="mt-2 text-xs font-medium text-slate-300">{project.tech.join(" · ")}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative aspect-[18/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
      <Image
        src={`/assets/${project.imageName}`}
        alt={`${project.name} project screenshot`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        onError={() => setImageFailed(true)}
      />
    </div>
  )
}

export function Projects() {
  const [showMore, setShowMore] = React.useState(false)
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null)
  const [expandedDescriptions, setExpandedDescriptions] = React.useState<string[]>([])
  const [expandedTechStacks, setExpandedTechStacks] = React.useState<string[]>([])

  React.useEffect(() => {
    if (!selectedProject) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null)
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", closeOnEscape)

    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [selectedProject])

  const visibleProjects = showMore ? projects : projects.slice(0, 4)

  return (
    <section
      id="projects"
      className="bg-gradient-to-r from-emerald-50/50 via-white/20 to-sky-50/50 px-4 py-24 sm:px-6 sm:py-28 lg:px-8 dark:from-emerald-950/20 dark:via-white/[0.01] dark:to-sky-950/20"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-300">
          Web Development Projects
        </p>
        <div className="mb-10 max-w-3xl sm:mb-12">
          <h2 id="projects-heading" className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Featured Projects
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
            Selected web projects and experiments with live demos and source code.
          </p>
        </div>

        <div id="projects-grid" className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.name}
              className="glass group flex h-full flex-col overflow-hidden rounded-[1.75rem] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-slate-900/10 dark:hover:border-emerald-700/70"
            >
              <ProjectPreview project={project} />

              <div className="flex h-full flex-col p-5 sm:px-6 sm:py-5">
                <h3 className="text-xl font-bold text-slate-950 dark:text-white">{project.name}</h3>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedDescriptions((current) =>
                      current.includes(project.name)
                        ? current.filter((name) => name !== project.name)
                        : [...current, project.name],
                    )
                  }
                  aria-expanded={expandedDescriptions.includes(project.name)}
                  className={`mt-3 min-h-10 w-full cursor-pointer text-left text-sm leading-6 text-slate-600 dark:text-slate-300 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                    expandedDescriptions.includes(project.name) ? "" : "line-clamp-3"
                  }`}
                >
                  {project.description}
                </button>

                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                  {project.tech
                    .slice(
                      0,
                      expandedTechStacks.includes(project.name) ? project.tech.length : 3,
                    )
                    .map((tech) => (
                    <li key={tech} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {tech}
                    </li>
                  ))}
                  {project.tech.length > 3 && (
                    <li className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedTechStacks((current) =>
                            current.includes(project.name)
                              ? current.filter((name) => name !== project.name)
                              : [...current, project.name],
                          )
                        }
                        aria-expanded={expandedTechStacks.includes(project.name)}
                        className="cursor-pointer focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                      >
                        {expandedTechStacks.includes(project.name)
                          ? "Show less"
                          : `+${project.tech.length - 3} more`}
                      </button>
                    </li>
                  )}
                </ul>

                <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 px-3 text-sm font-bold text-white shadow-md shadow-emerald-600/25 transition-all hover:-translate-y-0.5 hover:from-emerald-600 hover:to-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-bold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-800"
                  >
                    <GitBranch className="size-4" aria-hidden="true" />
                    GitHub
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="col-span-2 inline-flex h-10 items-center justify-center rounded-lg border border-emerald-600 px-3 text-sm font-bold text-emerald-700 transition-colors hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShowMore((current) => !current)}
            className="glass inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-bold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-700 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
            aria-expanded={showMore}
            aria-controls="projects-grid"
          >
            {showMore ? "Show Less" : "View All Projects"}
            <ChevronDown className={`size-4 transition-transform ${showMore ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null)
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="glass relative max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto rounded-3xl shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute right-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
              aria-label="Close project details"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <div className="border-b border-slate-100 p-6 pr-16 sm:p-7 dark:border-slate-800">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">Project Details</p>
              <h3 id="project-modal-title" className="mt-2 text-2xl font-extrabold text-slate-950 dark:text-white">
                {selectedProject.name}
              </h3>
            </div>

            <div className="grid gap-6 p-6 sm:p-7">
              <section aria-labelledby="overview-heading">
                <h4 id="overview-heading" className="text-sm font-bold text-slate-950 dark:text-white">Overview</h4>
                <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{selectedProject.description}</p>
              </section>

              <section aria-labelledby="stack-heading">
                <h4 id="stack-heading" className="text-sm font-bold text-slate-950 dark:text-white">Tech Stack</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech) => (
                    <li key={tech} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="features-heading">
                <h4 id="features-heading" className="text-sm font-bold text-slate-950 dark:text-white">Features</h4>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 marker:text-emerald-600 dark:text-slate-300 dark:marker:text-emerald-400">
                  {selectedProject.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="improvements-heading">
                <h4 id="improvements-heading" className="text-sm font-bold text-slate-950 dark:text-white">Potential Improvements</h4>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-6 marker:text-emerald-600 dark:text-slate-300 dark:marker:text-emerald-400">
                  {selectedProject.improvements.map((improvement) => (
                    <li key={improvement}>{improvement}</li>
                  ))}
                </ul>
              </section>

              <section className="grid gap-3 border-t border-slate-100 pt-6 sm:grid-cols-2 dark:border-slate-800" aria-label="Project links">
                <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-bold text-white transition-colors hover:bg-emerald-700">
                  <ExternalLink className="size-4" aria-hidden="true" />
                  Live URL
                </a>
                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-bold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                  <GitBranch className="size-4" aria-hidden="true" />
                  GitHub URL
                </a>
              </section>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
