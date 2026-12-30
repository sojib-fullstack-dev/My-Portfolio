"use client"
import Image from "next/image"
import * as React from "react"
import { ArrowUpRightIcon } from "./icons"
const items = [
  { id: "about", label: "About", no: "01" },
  { id: "skills", label: "Skills", no: "02" },
  { id: "experience", label: "Experience", no: "03" },
  { id: "projects", label: "Projects", no: "04" },
]
export function Navbar() {
  const dark = React.useSyncExternalStore(
    (onChange) => {
      const mo = new MutationObserver(onChange)
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
      return () => mo.disconnect()
    },
    () => document.documentElement.classList.contains("dark"),
    () => false,
  )
  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = !document.documentElement.classList.contains("dark")
    const apply = () => {
      document.documentElement.classList.toggle("dark", next)
      try { localStorage.setItem("theme", next ? "dark" : "light") } catch {}
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
    if (!reduced && typeof doc.startViewTransition === "function") {
      const r = e.currentTarget.getBoundingClientRect()
      document.documentElement.style.setProperty("--vt-x", `${r.left + r.width / 2}px`)
      document.documentElement.style.setProperty("--vt-y", `${r.top + r.height / 2}px`)
      doc.startViewTransition(apply)
    } else {
      document.documentElement.classList.add("theme-fade")
      apply()
      window.setTimeout(() => document.documentElement.classList.remove("theme-fade"), 500)
    }
  }
  const [open, setOpen] = React.useState(false)
  const [active, setActive] = React.useState("")
  React.useEffect(() => {
    const ids = [...items.map((i) => i.id), "contact"]
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id) })
    }, { rootMargin: "-38% 0px -55% 0px" })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  React.useEffect(() => {
    const close = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (open && !t.closest("#mobileMenu") && !t.closest("#burger")) setOpen(false)
    }
    document.addEventListener("click", close)
    return () => document.removeEventListener("click", close)
  }, [open])
  return (
    <>
      <header className="nav" id="nav">
        <div className="wrap nav-inner">
          <a className="logo" href="#home" aria-label="Samiul Hasan Sojib — home">
            <span className="mark"><Image src="/assets/profile-face.jpg" alt="" width={512} height={512} priority /></span>
            <span className="name">Samiul Hasan Sojib<small>Full Stack Developer</small></span>
          </a>
          <nav className="links" aria-label="Main">
            {items.map((i) => (
              <a key={i.id} href={`#${i.id}`} className={active === i.id ? "active" : undefined}><i>{i.no}</i>{i.label}</a>
            ))}
          </nav>
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={dark} title={dark ? "Light mode" : "Dark mode"}>
            {dark ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11Z" /></svg>
            )}
            <span>{dark ? "Light" : "Dark"}</span>
          </button>
          <a className="btn btn-accent btn-nav nav-cta" href="#contact">Contact <ArrowUpRightIcon /></a>
          <button type="button" id="burger" className={`burger${open ? " open" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobileMenu" onClick={() => setOpen((o) => !o)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
      <div className={`mobile-menu${open ? " open" : ""}`} id="mobileMenu">
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} onClick={() => setOpen(false)}>{i.label} <i>{i.no}</i></a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)}>Contact <i>05</i></a>
        <a className="btn btn-accent" href="#contact" onClick={() => setOpen(false)}>Let&rsquo;s Talk</a>
      </div>
    </>
  )
}
