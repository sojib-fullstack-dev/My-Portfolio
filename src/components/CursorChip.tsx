"use client"
import * as React from "react"
/** Signature layer: cursor chip, scroll rail, reveal, magnetic buttons, project tilt. */
export function CursorChip() {
  const [label, setLabel] = React.useState("SHS")
  const [hot, setHot] = React.useState(false)
  const [railLabel, setRailLabel] = React.useState("Home")
  const chipRef = React.useRef<HTMLDivElement | null>(null)
  const fillRef = React.useRef<HTMLDivElement | null>(null)
  const packetRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    // reveal on scroll (also catches elements added later, e.g. See All)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target) } })
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" })
    const scan = () => document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el))
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [])

  React.useEffect(() => {
    const names: [string, string][] = [["home", "Home"], ["about", "01 / About"], ["skills", "02 / Skills"], ["experience", "03 / Experience"], ["projects", "04 / Projects"], ["contact", "05 / Contact"]]
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min((window.scrollY || 0) / max, 1) : 0
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${p})`
      if (packetRef.current) packetRef.current.style.top = `${p * 100}%`
      let current = "Home"
      names.forEach(([id, name]) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) current = name
      })
      setRailLabel((prev) => (prev === current ? prev : current))
    }
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    update()
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update) }
  }, [])

  React.useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let mx = -100, my = -100, cx = -100, cy = -100, raf = 0
    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY
      const t = e.target as HTMLElement
      if (t.closest(".project-media")) { setLabel("VIEW"); setHot(true) }
      else if (t.closest("a, button")) { setLabel("OPEN ↗"); setHot(true) }
      else { setLabel("SHS"); setHot(false) }
    }
    const loop = () => {
      cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18
      if (chipRef.current) chipRef.current.style.transform = `translate(${cx + 18}px, ${cy + 20}px) rotate(-3deg)`
      raf = requestAnimationFrame(loop)
    }
    document.addEventListener("mousemove", onMove, { passive: true })
    raf = requestAnimationFrame(loop)
    // magnetic buttons + tilt via delegation-friendly direct binding, rescanned on mutation
    const bind = () => {
      document.querySelectorAll<HTMLElement>(".btn:not([data-mag])").forEach((btn) => {
        btn.dataset.mag = "1"
        btn.addEventListener("mousemove", (e) => {
          const r = btn.getBoundingClientRect()
          btn.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.14}px, ${(e.clientY - (r.top + r.height / 2)) * 0.22}px)`
        })
        btn.addEventListener("mouseleave", () => { btn.style.transform = "" })
      })
      document.querySelectorAll<HTMLElement>(".project-media:not([data-tilt])").forEach((media) => {
        media.dataset.tilt = "1"
        media.addEventListener("mousemove", (e) => {
          const r = media.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width - 0.5
          const py = (e.clientY - r.top) / r.height - 0.5
          media.style.transform = `rotateY(${px * 5}deg) rotateX(${-py * 5}deg)`
        })
        media.addEventListener("mouseleave", () => { media.style.transform = "" })
      })
    }
    bind()
    const mo = new MutationObserver(bind)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { document.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); mo.disconnect() }
  }, [])

  return (
    <>
      <div ref={chipRef} className={`cursor-chip${hot ? " hot" : ""}`} aria-hidden="true">
        <span className="glyph">&lt;/&gt;</span><span>{label}</span>
      </div>
      <div className="rail" aria-hidden="true">
        <span className="rail-label">{railLabel}</span>
        <div className="rail-track"><div ref={fillRef} className="rail-fill"></div><div ref={packetRef} className="rail-packet"></div></div>
        <span className="rail-code">200</span>
      </div>
    </>
  )
}
