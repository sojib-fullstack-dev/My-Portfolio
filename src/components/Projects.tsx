"use client"
import Image from "next/image"
import * as React from "react"
import { ArrowUpRightIcon } from "./icons"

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
    imageName: "hathbodol.jpg",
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


const categories: Record<string, string> = {
  "HathBodol": "Marketplace",
  "ParcelPro": "Courier Platform",
  "PizzaHut": "Food Ordering",
  "Community Serve": "Community Service",
  "Wanderlast": "Travel Booking",
  "Bazar Dor": "Market Prices",
  "Hero Apps": "Web Application",
  "Fit-Log": "Web Application",
  "Book Vibe": "Web Application",
  "Dev Stack": "Web Application",
  "DEVCONF2026": "Conference Website",
  "Demo Portfolio": "Portfolio Website",
}

function ProjectMedia({ project }: { project: Project }) {
  const [failed, setFailed] = React.useState(false)
  return (
    <div className="project-media">
      <div className="browser-bar" aria-hidden="true">
        <span className="dots"><i></i><i></i><i></i></span>
        <span className="url"><span className="lock">https://</span>{domainOf(project.live)}</span>
        <span>&#8635;</span>
      </div>
      {failed ? (
        <div role="img" aria-label={`${project.name} project preview placeholder`} style={{ aspectRatio: "16/10", display: "grid", placeItems: "center", background: "#111", color: "#fff", textAlign: "center", padding: 24 }}>
          <div><p style={{ fontWeight: 800, textTransform: "uppercase" }}>{project.name}</p><p style={{ color: "#b9b9b4", fontSize: ".9rem", marginTop: 8 }}>{project.tech.join(" · ")}</p></div>
        </div>
      ) : (
        <Image src={`/assets/${project.imageName}`} alt={`${project.name} project screenshot`} width={1200} height={750} sizes="(max-width: 900px) 100vw, 680px" loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  )
}

export function Projects() {
  const [selected, setSelected] = React.useState<Project | null>(null)
  const [showAll, setShowAll] = React.useState(false)
  const visible = showAll ? projects : projects.slice(0, 3)
  React.useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null) }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey) }
  }, [selected])

  return (
    <section id="projects" className="projects" aria-labelledby="projects-heading">
      <div className="wrap">
        <div className="sec-top reveal" data-route="GET /projects — 200 OK">
          <h2 id="projects-heading">Featured<br /><span className="serif">projects</span></h2>
          <span className="index" aria-hidden="true">04</span>
        </div>
        <p className="sec-lead reveal">Selected web projects and experiments with live demos and source code.</p>

        <div id="projects-list">
          {visible.map((project, index) => (
            <article key={project.name} className={`project reveal${index % 2 === 1 ? " flip" : ""}`}>
              <ProjectMedia project={project} />
              <div className="project-body">
                <div className="p-top">
                  <span className="p-num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="p-cat">{categories[project.name] ?? "Web Application"}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <p className="project-tech">
                  {project.tech.slice(0, 3).map((t, i) => (
                    <React.Fragment key={t}>{i > 0 && <b> / </b>}{t}</React.Fragment>
                  ))}
                  {project.tech.length > 3 && <><b> / </b><span className="more">+{project.tech.length - 3} more</span></>}
                </p>
                <div className="project-actions">
                  <a className="btn btn-solid" href={project.live} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRightIcon /></a>
                  <a className="btn btn-outline" href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                  <button type="button" className="btn btn-outline" onClick={() => setSelected(project)}>Details</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="see-all-row">
          <button type="button" className="btn btn-accent" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} aria-controls="projects-list">
            {showAll ? "Show Less" : `See All Projects (${projects.length})`}
          </button>
        </div>
      </div>

      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null) }}>
          <div role="dialog" aria-modal="true" aria-labelledby="project-modal-title" className="modal-panel">
            <button type="button" className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details">&times;</button>
            <p style={{ fontFamily: "var(--mono)", fontSize: ".75rem", fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--accent-dark)" }}>Project Details</p>
            <h3 id="project-modal-title" style={{ marginTop: 10 }}>{selected.name}</h3>
            <h4>Overview</h4>
            <p style={{ marginTop: 8 }}>{selected.description}</p>
            <h4>Tech Stack</h4>
            <p className="project-tech" style={{ marginTop: 8 }}>
              {selected.tech.map((t, i) => (<React.Fragment key={t}>{i > 0 && <b> / </b>}{t}</React.Fragment>))}
            </p>
            <h4>Features</h4>
            <ul>{selected.features.map((f) => (<li key={f}>{f}</li>))}</ul>
            <h4>Potential Improvements</h4>
            <ul>{selected.improvements.map((f) => (<li key={f}>{f}</li>))}</ul>
            <div className="project-actions">
              <a className="btn btn-solid" href={selected.live} target="_blank" rel="noopener noreferrer">Live URL <ArrowUpRightIcon /></a>
              <a className="btn btn-outline" href={selected.github} target="_blank" rel="noopener noreferrer">GitHub URL</a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
