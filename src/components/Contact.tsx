import { socials } from "./icons"
const rows = [
  { label: "Email", value: "samiulhasansojib069@gmail.com", href: "mailto:samiulhasansojib069@gmail.com" },
  { label: "Phone", value: "01858022790", href: "tel:01858022790" },
  { label: "WhatsApp", value: "01858022790", href: "https://wa.me/8801858022790" },
]
const contactSocials = [socials[1], socials[0], socials[2]]
export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="wrap">
        <div className="sec-top reveal" data-route="POST /contact — say hello">
          <h2 id="contact-heading">Let&rsquo;s build<br />something <span className="serif">together</span></h2>
          <span className="index" aria-hidden="true">05</span>
        </div>
        <div className="contact-grid">
          <div className="reveal">
            <p className="lead">Have a project, collaboration, or opportunity in mind? Let&rsquo;s connect.</p>
            <div className="contact-socials" aria-label="Social profiles">
              {contactSocials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"><Icon />{label}</a>
              ))}
            </div>
          </div>
          <div className="contact-rows reveal reveal-d1">
            {rows.map((r) => (
              <a key={r.label} className="contact-row" href={r.href} {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span><small>{r.label}</small><b>{r.value}</b></span>
                <span className="arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg></span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
