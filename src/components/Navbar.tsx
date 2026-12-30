"use client"
import Image from "next/image"
import { FileText, Menu, X } from "lucide-react"
import * as React from "react"
const navItems = [
  { label: "Home", href: "#home" }, { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" }, { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" }, { label: "Contact", href: "#contact" },
]
export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-black bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex min-h-11 items-center gap-2 py-1 text-lg font-black uppercase tracking-tight text-black" aria-label="Go to home section">
          <span className="inline-flex size-9 overflow-hidden rounded-full border-2 border-black">
            <Image src="/assets/profile.png" alt="Samiul Hasan Sojib" width={36} height={36} priority className="size-full object-cover" />
          </span>
          Sojib<span className="text-[#ff5a1f]">.dev</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navItems.map(({ label, href }, i) => (
            <a key={href} href={href} className="inline-flex min-h-11 items-center px-3.5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-black hover:text-white">
              <span className="mr-1 text-[#ff5a1f]">0{i + 1}</span>{label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <a href="#contact" className="inline-flex min-h-11 items-center bg-[#ff5a1f] px-5 py-2.5 text-sm font-black uppercase text-white shadow-[4px_4px_0_#000] transition-transform hover:-translate-y-0.5">Let&apos;s Talk</a>
          <a href="/assets/Samiul_Hasan_Sojib_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 border-2 border-black bg-white px-5 py-2.5 text-sm font-black uppercase text-black hover:bg-black hover:text-white">
            <FileText className="size-4" aria-hidden="true" />Resume
          </a>
        </div>
        <button type="button" className="inline-flex size-11 items-center justify-center border-2 border-black text-black md:hidden" onClick={() => setIsOpen((o) => !o)} aria-expanded={isOpen} aria-controls="mobile-navigation" aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}>
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {isOpen && (
        <nav id="mobile-navigation" className="border-t-2 border-black bg-white px-4 py-3 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col">
            {navItems.map(({ label, href }, i) => (
              <a key={href} href={href} onClick={() => setIsOpen(false)} className="flex min-h-12 items-center border-b border-black/10 px-2 py-3.5 font-mono text-sm font-bold uppercase text-black">
                <span className="mr-2 text-[#ff5a1f]">0{i + 1}</span>{label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a href="#contact" onClick={() => setIsOpen(false)} className="flex min-h-12 items-center justify-center bg-[#ff5a1f] px-3 py-3 text-center text-sm font-black uppercase text-white">Let&apos;s Talk</a>
              <a href="/assets/Samiul_Hasan_Sojib_Resume.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)} className="flex min-h-12 items-center justify-center border-2 border-black px-3 py-3 text-center text-sm font-black uppercase text-black">Resume</a>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
