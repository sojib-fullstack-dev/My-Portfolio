"use client"
import Image from "next/image"
import { ArrowUpRight, CalendarDays, Clock3, FileText } from "lucide-react"
import * as React from "react"
const titles = ["Full-Stack Web Developer","MERN Stack Developer","Lead Generation Specialist"]
function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.02c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.69-1.29-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18A11 11 0 0 1 12 6.32c.98 0 1.95.13 2.87.39 2.19-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.08.79 2.17v3.03c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M5.34 7.84H1.98V21h3.36V7.84ZM3.66 1A1.95 1.95 0 1 0 3.66 4.9 1.95 1.95 0 0 0 3.66 1ZM21 13.34c0-3.98-2.12-5.83-4.95-5.83a4.78 4.78 0 0 0-4.34 2.38V7.84H8.35V21h3.36v-6.54c0-1.73.33-3.41 2.48-3.41 2.12 0 2.15 1.98 2.15 3.52V21H21v-7.66Z" />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.23 2.68.23v2.96H15.8c-1.49 0-1.95.93-1.95 1.88v2.28h3.32l-.53 3.49h-2.79V24C19.61 23.09 24 18.1 24 12.07Z" />
    </svg>
  )
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.11-2.12C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.39.53A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.11 2.12c1.89.53 9.39.53 9.39.53s7.5 0 9.39-.53a3 3 0 0 0 2.11-2.12A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  )
}


const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/sojib-fullstack-dev",
    icon: GitHubIcon,
    hoverClass: "hover:border-slate-900 hover:bg-slate-900 hover:text-white hover:shadow-slate-900/20 dark:hover:border-white dark:hover:bg-white dark:hover:text-slate-950",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/samiul-hasan-sojib/",
    icon: LinkedInIcon,
    hoverClass: "hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-[#0A66C2]/25",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/sojib.fullstack.dev",
    icon: FacebookIcon,
    hoverClass: "hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white hover:shadow-[#1877F2]/25",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Coding_With_Sojib",
    icon: YouTubeIcon,
    hoverClass: "hover:border-[#FF0000] hover:bg-[#FF0000] hover:text-white hover:shadow-[#FF0000]/25",
  },
]


export function Hero() {
  const [titleIndex, setTitleIndex] = React.useState(0)
  const [displayedTitle, setDisplayedTitle] = React.useState("")
  const [isDeleting, setIsDeleting] = React.useState(false)
  const [currentTime, setCurrentTime] = React.useState<Date | null>(null)
  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => setCurrentTime(new Date()))
    const timer = window.setInterval(() => setCurrentTime(new Date()), 1000)
    return () => { window.cancelAnimationFrame(frame); window.clearInterval(timer) }
  }, [])
  React.useEffect(() => {
    const currentTitle = titles[titleIndex]
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = window.setTimeout(() => { setDisplayedTitle(currentTitle); setIsDeleting(false) }, 0)
      return () => window.clearTimeout(t)
    }
    let delay = isDeleting ? 45 : 75
    if (!isDeleting && displayedTitle === currentTitle) delay = 1800
    else if (isDeleting && displayedTitle === "") delay = 280
    const timeout = window.setTimeout(() => {
      if (!isDeleting && displayedTitle === currentTitle) { setIsDeleting(true); return }
      if (isDeleting && displayedTitle === "") { setIsDeleting(false); setTitleIndex((i) => (i + 1) % titles.length); return }
      setDisplayedTitle((v) => isDeleting ? v.slice(0, -1) : currentTitle.slice(0, v.length + 1))
    }, delay)
    return () => window.clearTimeout(timeout)
  }, [displayedTitle, isDeleting, titleIndex])
  const dateLabel = currentTime ? new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(currentTime) : "Loading date"
  const dayLabel = currentTime ? new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(currentTime) : "Loading day"
  const timeLabel = currentTime ? new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" }).format(currentTime) : "--:--:--"
  return (
    <section id="home" className="relative overflow-hidden bg-white px-4 py-14 text-black sm:px-6 sm:py-20 lg:px-8" aria-labelledby="hero-name">
      <div aria-hidden="true" className="pointer-events-none absolute -right-6 top-6 select-none font-mono text-[16rem] font-black leading-none text-black/[0.04]">&lt;/&gt;</div>
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff5a1f]">GET / — 200 OK</p>
          <p className="mt-6 inline-flex items-center gap-2 border-2 border-black bg-white px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest shadow-[4px_4px_0_#000]">
            <span className="size-2 rounded-full bg-[#ff5a1f]" />Hello, I&apos;m
          </p>
          <h1 id="hero-name" className="mt-6 text-6xl font-black uppercase leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl">
            Samiul
            <span className="flex items-center gap-4">Hasan
              <span className="relative hidden h-14 w-28 overflow-hidden rounded-full border-2 border-black sm:block">
                <Image src="/assets/profile.png" alt="" fill sizes="112px" className="object-cover" />
              </span>
            </span>
            <span className="font-serif-display font-normal normal-case italic text-[#ff5a1f]">Sojib</span>
          </h1>
          <div className="mt-6 flex min-h-8 items-center font-mono text-lg font-bold sm:text-2xl">
            <span>{displayedTitle}</span>
            <span className="ml-1 inline-block h-[1em] w-2 animate-pulse bg-[#ff5a1f]" aria-hidden="true" />
            <span className="sr-only">Full-Stack Web Developer</span>
          </div>
          <p className="mt-6 max-w-xl text-base leading-7 text-black/70 sm:text-lg sm:leading-8">
            I&apos;m a Full-Stack Web Developer (MERN) focused on building responsive, user-friendly web applications with modern technologies. I also have 2+ years of experience in lead generation and data management.
          </p>
          <div className="mt-7 flex w-fit max-w-full flex-wrap items-center gap-x-4 gap-y-2 border border-black/20 px-3.5 py-2 font-mono text-xs font-semibold text-black/70 sm:text-sm" aria-label={`Current date and time: ${dayLabel}, ${dateLabel}, ${timeLabel}`} role="timer">
            <span className="flex items-center gap-1.5"><CalendarDays className="size-4 text-[#ff5a1f]" aria-hidden="true" />{dayLabel} • {dateLabel}</span>
            <span className="flex items-center gap-1.5 tabular-nums"><Clock3 className="size-4 text-[#ff5a1f]" aria-hidden="true" /><span suppressHydrationWarning>{timeLabel}</span></span>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2" aria-label="Social profiles">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} profile`} title={label} className="inline-flex size-11 items-center justify-center border-2 border-black bg-white text-black transition-colors hover:bg-black hover:text-white">
                  <Icon className="size-[18px]" />
                </a>
              ))}
            </div>
            <a href="#projects" className="inline-flex h-11 items-center gap-2 border-2 border-black bg-white px-5 text-sm font-black uppercase text-black shadow-[4px_4px_0_#000] transition-transform hover:-translate-y-0.5">Explore projects<ArrowUpRight className="size-4" aria-hidden="true" /></a>
            <a href="/assets/Samiul_Hasan_Sojib_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 bg-[#ff5a1f] px-5 text-sm font-black uppercase text-white shadow-[4px_4px_0_#000] transition-transform hover:-translate-y-0.5 sm:px-6"><FileText className="size-4" aria-hidden="true" />Resume</a>
          </div>
          <p className="mt-8 font-mono text-xs font-bold uppercase tracking-widest text-black/50">React / Next.js / Node.js / Express.js / MongoDB</p>
          <p className="mt-2 max-w-xl text-sm text-black/60">Creating Scalable Web Applications &amp; Meaningful Digital Experiences — From Idea to Launch, Clean Code, Real Results.</p>
        </div>
        <div className="relative mx-auto w-[86%] max-w-[420px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] border-2 border-black shadow-[12px_12px_0_#ff5a1f]">
            <Image src="/assets/profile.png" alt="Samiul Hasan Sojib" fill priority sizes="(max-width:1024px) 90vw, 420px" className="object-cover object-center" />
          </div>
          <div aria-hidden="true" className="absolute -left-8 top-6 flex size-28 items-center justify-center rounded-full bg-[#ff5a1f] text-white shadow-[5px_5px_0_#000]">
            <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 size-full">
              <defs><path id="badge-circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" /></defs>
              <text className="fill-white font-mono text-[10px] font-bold uppercase tracking-[2px]"><textPath href="#badge-circle">Full-Stack Developer • MERN • Next.js •</textPath></text>
            </svg>
            <span className="font-mono text-lg font-black">&lt;/&gt;</span>
          </div>
          <div className="absolute -bottom-5 -left-4 border-2 border-black bg-white px-4 py-3 shadow-[6px_6px_0_#000] sm:-left-10">
            <p className="font-mono text-[11px] uppercase tracking-widest text-black/50">Building with</p>
            <p className="mt-1 text-sm font-black">React · Next.js · Node.js</p>
          </div>
          <div className="mt-10 border-2 border-black bg-black px-4 py-3 font-mono text-xs text-white">
            <span className="text-[#ff5a1f]">$</span> whoami<span className="animate-pulse">_</span>
            <span className="block pt-1 text-white/70">full-stack developer — idea to deployment</span>
          </div>
        </div>
      </div>
    </section>
  )
}
