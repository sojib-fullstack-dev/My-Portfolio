"use client"
import Image from "next/image"
import * as React from "react"
import { heroSocials, ReactIcon, NextIcon, TypeScriptIcon, NodeIcon, ExpressIcon, MongoIcon, TailwindIcon, RestApiIcon } from "./icons"

const phrases = ["building interfaces", "connecting APIs", "shipping products", "clean code, real results"]
const titles = ["Full Stack Developer", "MERN Stack Developer", "Lead Generation Specialist"]
const marquee = [
  { name: "React", Icon: ReactIcon, color: "#61dafb" },
  { name: "Next.js", Icon: NextIcon, color: "#ffffff" },
  { name: "TypeScript", Icon: TypeScriptIcon, color: "#5b9bd5" },
  { name: "Node.js", Icon: NodeIcon, color: "#7ac74f" },
  { name: "Express.js", Icon: ExpressIcon, color: "#d6d6d6" },
  { name: "MongoDB", Icon: MongoIcon, color: "#47a248" },
  { name: "Tailwind CSS", Icon: TailwindIcon, color: "#38bdf8" },
  { name: "REST APIs", Icon: RestApiIcon, color: "#a5b4fc" },
]
const stats = [
  { value: "MERN", label: "MongoDB · Express.js · React · Node.js" },
  { value: "Next.js", label: "Full Stack Apps, Frontend to Backend" },
  { value: "Auth & Payments", label: "Authentication, Dashboards & Payment Integration" },
  { value: "Frontend → Backend", label: "Clean Interfaces Connected to APIs & Databases" },
]

export function Hero() {
  const [title, setTitle] = React.useState(titles[0])
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let ti = 0, ci = titles[0].length, deleting = true, timer = 0
    const tick = () => {
      if (deleting) {
        ci--
        if (ci <= 0) { deleting = false; ti = (ti + 1) % titles.length; ci = 0 }
      } else {
        ci++
        if (ci >= titles[ti].length) { deleting = true; setTitle(titles[ti]); timer = window.setTimeout(tick, 2100); return }
      }
      setTitle(titles[ti].slice(0, ci))
      timer = window.setTimeout(tick, deleting ? 30 : 62)
    }
    timer = window.setTimeout(tick, 2100)
    return () => window.clearTimeout(timer)
  }, [])
  const portraitRef = React.useRef<HTMLElement>(null)
  const onPortraitMove = (e: React.MouseEvent) => {
    const el = portraitRef.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`)
    el.style.setProperty("--tilt-y", `${(x * 6).toFixed(2)}deg`)
  }
  const onPortraitLeave = () => {
    const el = portraitRef.current
    if (!el) return
    el.style.setProperty("--tilt-x", "0deg")
    el.style.setProperty("--tilt-y", "0deg")
  }
  const [typed, setTyped] = React.useState(phrases[0])
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let pi = 0, ci = phrases[0].length, deleting = true, timer = 0
    const tick = () => {
      if (deleting) {
        ci--
        if (ci <= 0) { deleting = false; pi = (pi + 1) % phrases.length; ci = 0 }
      } else {
        ci++
        if (ci >= phrases[pi].length) { deleting = true; setTyped(phrases[pi]); timer = window.setTimeout(tick, 1900); return }
      }
      setTyped(phrases[pi].slice(0, ci))
      timer = window.setTimeout(tick, deleting ? 34 : 68)
    }
    timer = window.setTimeout(tick, 1900)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="hero" id="home">
      <div className="wrap">
        <div className="hero-meta">
          <span className="role"><span className="heartbeat-dot" aria-hidden="true"></span>Full Stack Developer (MERN)</span>
          <span className="stack">React &middot; Next.js &middot; Node.js &middot; MongoDB</span>
        </div>
        <div className="hero-grid">
          <h1 className="hero-name">
            <span className="line">Samiul Hasan</span>
            <span className="line line-2">
              <span className="sojib">Sojib</span>
            </span>
          </h1>
          <div className="hero-copy">
            <p className="titles-line" aria-label="Full Stack Developer, MERN Stack Developer, Lead Generation Specialist">
              <span className="titles-code" aria-hidden="true">const titles = [</span>
              <span className="titles-typed" aria-hidden="true">&quot;{title}&quot;</span>
              <span className="titles-caret" aria-hidden="true"></span>
              <span className="titles-code" aria-hidden="true">]</span>
            </p>
            <p className="tagline">Creating scalable web applications &amp; <span className="serif">meaningful</span> digital experiences.</p>
            <p className="tagline-2">From Idea to Launch &mdash; Clean Code, Real Results</p>
            <p className="intro">I&rsquo;m a <strong>Full Stack Developer (MERN)</strong> focused on building responsive, user-friendly web applications with modern technologies &mdash; from clean interfaces to APIs, authentication, and databases.</p>
            <p className="stack-line" aria-label="Core technologies">
              <span>React</span><b> / </b><span>Next.js</span><b> / </b><span>Node.js</span><b> / </b><span>Express.js</span><b> / </b><span>MongoDB</span>
            </p>
            <div className="hero-cta">
              <a className="btn btn-solid btn-projects" href="#projects">View My Projects
                <svg className="btn-icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
              </a>
              <a className="btn btn-outline btn-resume" href="/assets/Samiul_Hasan_Sojib_Resume.pdf" target="_blank" rel="noopener noreferrer">
                <svg className="btn-icon-download" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5M4 19h16" /></svg>
                Download Resume
              </a>
            </div>
            <a
              className="problem-profile"
              href="https://codelab.programming-hero.com/u/samiulhasansojib"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Samiul Hasan Sojib's problem solving profile on CodeLab by Programming Hero"
            >
              <span className="problem-profile-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
                </svg>
              </span>
              <span className="problem-profile-copy">
                <small>CodeLab &middot; Programming Hero</small>
                <strong>Problem Solving Profile</strong>
              </span>
              <span className="problem-profile-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
            <div className="hero-socials">
              <span className="lbl">Find me on</span>
              {heroSocials.map(({ label, href, Icon }) => (
                <a key={label} className="soc-link" href={href} target="_blank" rel="noopener noreferrer"><Icon />{label}</a>
              ))}
            </div>
          </div>
          <figure className="portrait reveal in" ref={portraitRef} onMouseMove={onPortraitMove} onMouseLeave={onPortraitLeave}>
            <div className="portrait-glow" aria-hidden="true"></div>
            <div className="portrait-frame">
              <Image src="/assets/profile.jpg" alt="Portrait of Samiul Hasan Sojib" width={1080} height={1080} priority />
            </div>
            <span className="float-chip chip-react" aria-hidden="true"><i style={{ color: "#0899c9" }}><ReactIcon /></i>React</span>
            <span className="float-chip chip-next" aria-hidden="true"><i><NextIcon /></i>Next.js</span>
            <span className="float-chip chip-node" aria-hidden="true"><i style={{ color: "#4c9a2a" }}><NodeIcon /></i>Node.js</span>
            <figcaption><span>Samiul Hasan Sojib</span><span>MERN + Next.js</span></figcaption>
            <svg className="orbit-badge" viewBox="0 0 128 128" aria-hidden="true">
              <defs>
                <linearGradient id="orbitGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
                <path id="orbitPath" d="M64,64 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"></path>
              </defs>
              <circle className="disc" cx="64" cy="64" r="60" fill="url(#orbitGrad)"></circle>
              <circle className="orbit-ring" cx="64" cy="64" r="63"></circle>
              <g className="spin"><text><textPath href="#orbitPath">FULL STACK DEVELOPER • MERN • NEXT.JS • </textPath></text></g>
              <text className="core" x="64" y="76" textAnchor="middle">&#10038;</text>
            </svg>
          </figure>
          <div className="code-card" aria-label="Developer profile in code">
            <div className="dots" aria-hidden="true"><i></i><i></i><i></i></div>
            <div><span className="p">$</span> <span className="typed-line">{typed}</span><span className="caret" aria-hidden="true"></span></div>
            <div><span className="k">const</span> sojib <span className="p">=</span> {"{"}</div>
            <div>&nbsp;&nbsp;stack: [<span className="s">&quot;React&quot;</span>, <span className="s">&quot;Next.js&quot;</span>, <span className="s">&quot;Node.js&quot;</span>, <span className="s">&quot;MongoDB&quot;</span>],</div>
            <div>&nbsp;&nbsp;focus: <span className="s">&quot;clean code, real results&quot;</span></div>
            <div>{"}"}</div>
          </div>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <div className="marquee-group" key={n}>
              {marquee.map(({ name, Icon, color }) => (
                <React.Fragment key={name}>
                  <span className="marquee-item"><i style={{ color }}><Icon /></i>{name}</span>
                  <b>&#10022;</b>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.value}><b>{s.value}</b><span>{s.label}</span></div>
          ))}
        </div>
      </div>
    </div>
  )
}
