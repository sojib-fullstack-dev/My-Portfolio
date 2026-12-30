import {
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react"

const contactItems = [
  {
    label: "Email",
    value: "samiulhasansojib069@gmail.com",
    href: "mailto:samiulhasansojib069@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "01858022790",
    href: "tel:01858022790",
    icon: Phone,
  },
  {
    label: "WhatsApp",
    value: "01858022790",
    href: "https://wa.me/8801858022790",
    icon: MessageCircle,
  },
]

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M5.34 7.84H1.98V21h3.36V7.84ZM3.66 1A1.95 1.95 0 1 0 3.66 4.9 1.95 1.95 0 0 0 3.66 1ZM21 13.34c0-3.98-2.12-5.83-4.95-5.83a4.78 4.78 0 0 0-4.34 2.38V7.84H8.35V21h3.36v-6.54c0-1.73.33-3.41 2.48-3.41 2.12 0 2.15 1.98 2.15 3.52V21H21v-7.66Z" />
    </svg>
  )
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.02c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.69-1.29-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18A11 11 0 0 1 12 6.32c.98 0 1.95.13 2.87.39 2.19-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.08.79 2.17v3.03c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .7Z" />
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






const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samiul-hasan-sojib/", icon: LinkedInIcon },
  { label: "GitHub", href: "https://github.com/sojib-fullstack-dev", icon: GitHubIcon },
  { label: "Facebook", href: "https://www.facebook.com/sojib.fullstack.dev", icon: FacebookIcon },

]


export function Contact() {
  return (
    <section id="contact" className="border-t-2 border-black bg-[#ff5a1f] px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-8" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em]">POST /contact — 201 Created · Contact</p>
        <h2 id="contact-heading" className="mt-3 max-w-4xl text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-6xl">Let&apos;s Build <span className="font-serif-display font-normal normal-case italic">Something Together</span></h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-white/95 sm:text-lg">Have a project, collaboration, or opportunity in mind? Let&apos;s connect.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {contactItems.map(({ label, value, href, icon: Icon }) => (
            <a key={label} href={href} aria-label={`${label}: ${value}`} className="group flex min-h-[104px] items-center gap-4 border-2 border-black bg-white p-6 text-left text-black shadow-[7px_7px_0_#000] transition-transform hover:-translate-y-1">
              <span className="inline-flex size-12 shrink-0 items-center justify-center bg-black text-white group-hover:bg-[#ff5a1f]"><Icon className="size-5" aria-hidden="true" /></span>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-black/50">{label}</span>
                <span className="mt-1 block break-all text-sm font-black sm:text-base">{value}</span>
              </span>
            </a>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <p className="font-mono text-xs font-bold uppercase tracking-widest">Connect with me</p>
          <div className="flex flex-wrap gap-3" aria-label="Social media links">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="inline-flex size-12 items-center justify-center border-2 border-black bg-white text-black shadow-[4px_4px_0_#000] transition-transform hover:-translate-y-0.5 hover:bg-black hover:text-white"><Icon className="size-[19px]" /></a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
