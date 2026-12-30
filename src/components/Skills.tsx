import * as React from "react"
const groups = [
  { title: "Frontend", sub: "Interfaces & user experiences", skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "Tailwind CSS"] },
  { title: "Backend", sub: "Servers, APIs & access control", skills: ["Node.js", "Express.js", "REST APIs", "Better Auth", "Role-Based Access Control (RBAC)"] },
  { title: "Database & Payments", sub: "Data storage and transactions", skills: ["MongoDB", "Mongoose", "Stripe", "SSLCommerz"] },
  { title: "Tools", sub: "Version control & AI workflows", skills: ["Git", "GitHub", "AI Integration", "AI-Assisted Coding"] },
]
export function Skills() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-heading">
      <div className="wrap">
        <div className="sec-top reveal" data-route="GET /skills — 200 OK">
          <h2 id="skills-heading">Technologies<br />I <span className="serif">work with</span></h2>
          <span className="index" aria-hidden="true">02</span>
        </div>
        <p className="sec-lead reveal">A practical toolkit for building modern web applications &mdash; frontend, backend, database, and payments.</p>
        <div className="skill-rows">
          {groups.map((g) => (
            <article className="skill-row reveal" key={g.title}>
              <div>
                <h3>{g.title}</h3>
                <p className="sub">{g.sub}</p>
              </div>
              <p className="skill-names">
                {g.skills.map((s, i) => (
                  <React.Fragment key={s}>
                    {i > 0 && <b> / </b>}<span className="skill-token">{s}</span>
                  </React.Fragment>
                ))}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
