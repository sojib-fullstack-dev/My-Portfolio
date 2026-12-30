const craft = [
  { no: "01 / Frontend", title: "Interfaces with intention", text: "I build responsive React and Next.js experiences that feel clear, fast, and natural to use.", tech: "React · Next.js · Tailwind" },
  { no: "02 / Full stack", title: "Frontend meets backend", text: "I connect polished interfaces to practical server logic, APIs, and real product workflows.", tech: "TypeScript · Node.js · Express" },
  { no: "03 / Backend", title: "APIs built for the product", text: "I shape REST APIs around the way people use an app, keeping features connected and maintainable.", tech: "REST API · Express · Node.js" },
  { no: "04 / Data", title: "Data that fits the app", text: "I use MongoDB to structure application data around real features, relationships, and user needs.", tech: "MongoDB · Mongoose · Models" },
  { no: "05 / Product details", title: "The details make it feel right", text: "Thoughtful responsive layouts, useful feedback, and smooth interactions turn features into a product.", tech: "Responsive UI · UX · Polish" },
  { no: "06 / Shipping", title: "From local build to live", text: "I take projects through iteration and deployment, then keep improving what real users experience.", tech: "Git · Vercel · Iteration" },
]
export function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="wrap">
        <div className="sec-top reveal" data-route="GET /about — 200 OK">
          <h2 id="about-heading">About <span className="serif">me</span></h2>
          <span className="index" aria-hidden="true">01</span>
        </div>
        <div className="about-grid">
          <p className="about-statement reveal">Full stack developer building for the <span className="serif">web</span> &mdash; thoughtful, responsive applications, from the user interface through the backend.</p>
          <div className="about-copy reveal reveal-d1">
            <p>I&rsquo;m a <strong>Full Stack Developer</strong> working mainly with the MERN stack and Next.js. I build useful, responsive web applications with polished React and Next.js interfaces, practical APIs, and dependable server-side features.</p>
            <p>From the first idea to deployment, I connect clean interfaces to real product workflows &mdash; authentication, dashboards, payments, and data that fits the app &mdash; then keep improving what real users experience.</p>
            <p className="about-stack" aria-label="Core stack">
              Next.js<b> / </b>React<b> / </b>TypeScript<b> / </b>Tailwind CSS<b> / </b>Node.js<b> / </b>Express.js<b> / </b>MongoDB<b> / </b>REST APIs
            </p>
          </div>
        </div>

        <div className="focus-list">
          <article className="focus reveal">
            <span className="no">A.</span>
            <h3>Modern Web Development</h3>
            <p>I build full stack applications with Next.js, React, TypeScript, Node.js, Express, and MongoDB, connecting clean interfaces to useful backend features and APIs.</p>
          </article>
          <article className="focus reveal">
            <span className="no">B.</span>
            <h3>Previous Experience</h3>
            <p>Before web development, I worked in lead generation for 2+ years at <strong>RS ZONE IT</strong> and <strong>Shakil Lead Agency</strong> &mdash; that is where my interest in websites and programming started.</p>
          </article>
        </div>

        <div className="craft">
          <div className="craft-head reveal">
            <h3>Full-stack craft, <span className="serif">built with purpose</span></h3>
            <p>A closer look at how I turn modern web technologies into useful, production-ready experiences.</p>
          </div>
          <div className="craft-list">
            {craft.map((c) => (
              <article className="craft-item reveal" key={c.no}>
                <span className="no">{c.no}</span>
                <h4>{c.title}</h4>
                <p>{c.text}</p>
                <span className="tech">{c.tech}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
