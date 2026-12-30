"use client"
import * as React from "react"
import { footerSocials, ArrowUpRightIcon } from "./icons"
export function Footer() {
  const [show, setShow] = React.useState(false)
  React.useEffect(() => {
    const onScroll = () => setShow((window.scrollY || 0) > 640)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  const year = new Date().getFullYear()
  return (
    <>
      <footer>
        <div className="wrap footer-inner">
          <a className="footer-name" href="#home">Samiul Hasan <span className="serif">Sojib</span></a>
          <nav className="footer-links" aria-label="Footer">
            <a href="#about">About</a><a href="#skills">Skills</a><a href="#experience">Experience</a>
            <a href="#projects">Projects</a><a href="#contact">Contact</a>
          </nav>
          <div className="footer-socials">
            <div className="footer-socials-head">
              <span className="footer-socials-eyebrow">Let&rsquo;s connect</span>
              <h2>Find me <span className="serif">everywhere</span></h2>
              <p>Code, projects and new videos &mdash; pick your favourite place and say hello.</p>
            </div>
            <div className="footer-social-grid">
              {footerSocials.map(({ label, href, handle, Icon }, i) => (
                <a key={label} className={`footer-social-tile tone-${i % 3}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} — ${handle}`}>
                  <span className="footer-social-icon"><Icon /></span>
                  <span className="footer-social-text"><b>{label}</b><small>{handle}</small></span>
                  <span className="footer-social-arrow" aria-hidden="true"><ArrowUpRightIcon /></span>
                </a>
              ))}
            </div>
          </div>
          <div className="footer-note">
            <span>&copy; {year} Samiul Hasan Sojib</span>
            <span>From Idea to Launch &mdash; Clean Code, Real Results</span>
          </div>
        </div>
      </footer>
      <button type="button" className={`to-top${show ? " show" : ""}`} aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
      </button>
    </>
  )
}
