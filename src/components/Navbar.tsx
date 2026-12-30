"use client"
import * as React from "react"
import { ArrowUpRightIcon } from "./icons"
const items = [
  { id: "about", label: "About", no: "01" },
  { id: "skills", label: "Skills", no: "02" },
  { id: "experience", label: "Experience", no: "03" },
  { id: "projects", label: "Projects", no: "04" },
]
export function Navbar() {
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
            <span className="mark">S</span>
            <span className="name">Samiul Hasan Sojib<small>Full Stack Developer</small></span>
          </a>
          <nav className="links" aria-label="Main">
            {items.map((i) => (
              <a key={i.id} href={`#${i.id}`} className={active === i.id ? "active" : undefined}><i>{i.no}</i>{i.label}</a>
            ))}
          </nav>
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
