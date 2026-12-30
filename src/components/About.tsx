import { ArrowUpRight, Code2, Server, ShieldCheck } from "lucide-react"
const highlights = [
  { value: "MERN + Next.js", label: "Main Stack", detail: "MongoDB · Express.js · React · Node.js · Next.js", icon: Code2 },
  { value: "Frontend → Backend", label: "Full Stack Development", detail: "Clean interfaces connected to APIs and databases", icon: Server },
  { value: "Auth & Payments", label: "Real-World Features", detail: "Authentication, dashboards, and payment integration", icon: ShieldCheck },
]
export function About() {
  return (
    <section id="about" className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8" aria-labelledby="about-heading">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff5a1f]">GET /about — 200 OK · About Me</p>
        <h2 id="about-heading" className="mt-3 max-w-4xl text-4xl font-black uppercase leading-[1.02] tracking-tight text-black sm:text-6xl">
          Full Stack Developer <span className="font-serif-display font-normal normal-case italic text-[#ff5a1f]">building for the web</span>
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-black/75 sm:text-lg">My focus is web development: building thoughtful, responsive web applications, from the user interface through the backend.</p>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="border-2 border-black bg-white p-6 shadow-[10px_10px_0_#000] sm:p-10">
            <p className="text-lg leading-9 text-black/80 sm:text-xl sm:leading-10">
              I&apos;m a <strong className="text-black">Full Stack Developer</strong> working mainly with the MERN stack and Next.js, with professional experience at Sherpur IT Center (Sep–Nov 2026). I build useful, responsive web applications with polished React and Next.js interfaces, practical APIs, and dependable server-side features.
            </p>
            <p className="mt-5 leading-8 text-black/70">
              Before moving into web development, I worked in lead generation for 2+ years — that is where my interest in websites and programming started.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Professional specialties">
              {["Next.js","React","TypeScript","Tailwind CSS","Node.js","Express.js","MongoDB","REST APIs"].map((skill) => (
                <li key={skill} className="border border-black px-3.5 py-2 font-mono text-xs font-bold uppercase hover:bg-[#ff5a1f] hover:text-white">{skill}</li>
              ))}
            </ul>
            <div className="mt-9 space-y-7 border-t-2 border-black pt-9">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-black uppercase text-black"><Code2 className="size-5 text-[#ff5a1f]" aria-hidden="true" />Modern Web Development</h3>
                <p className="mt-2 leading-8 text-black/70">I build full stack applications with Next.js, React, TypeScript, Node.js, Express, and MongoDB, connecting clean interfaces to useful backend features and APIs.</p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-lg font-black uppercase text-black"><Server className="size-5 text-[#ff5a1f]" aria-hidden="true" />Backend, APIs &amp; Databases</h3>
                <p className="mt-2 leading-8 text-black/70">On the server side I work with REST APIs, authentication, role-based access control, MongoDB with Mongoose, and payment integration with Stripe and SSLCommerz.</p>
              </div>
            </div>
          </article>
          <div className="grid content-start border-2 border-black">
            {highlights.map(({ value, label, detail, icon: Icon }, i) => (
              <article key={label} className={`group p-6 transition-colors hover:bg-black hover:text-white sm:p-7 ${i < highlights.length - 1 ? "border-b-2 border-black" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-3xl font-black uppercase tracking-tight sm:text-4xl">{value}</p>
                  <ArrowUpRight className="size-5 shrink-0 text-[#ff5a1f]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest"><Icon className="size-4 text-[#ff5a1f]" aria-hidden="true" />{label}</h3>
                <p className="mt-2 text-sm leading-6 opacity-70">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
