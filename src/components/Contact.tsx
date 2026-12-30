import { socials } from "./icons"
const contactSocials = [socials[1], socials[0], socials[2], socials[3], socials[4], socials[5]]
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
            <a className="contact-row" href="mailto:samiulhasansojib069@gmail.com">
              <span><small>Email</small><b>samiulhasansojib069@gmail.com</b></span>
              <span className="arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg></span>
            </a>
            <div className="contact-row contact-row-phone">
              <span><small>Phone / WhatsApp</small><b>01858022790</b></span>
              <span className="contact-actions">
                <a href="tel:01858022790">Call</a>
                <a href="https://wa.me/8801858022790" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
