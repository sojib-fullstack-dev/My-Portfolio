import Link from "next/link";
export default function NotFound() {
  return (
    <section aria-labelledby="not-found-heading">
      <div className="wrap">
        <div className="sec-top in" data-route="GET /404 — not found">
          <h2 id="not-found-heading">Page <span className="serif">not found</span></h2>
          <span className="index" aria-hidden="true">404</span>
        </div>
        <p className="sec-lead">The link may be outdated, or this page has moved. Head back home and pick up where you left off.</p>
        <div className="hero-cta">
          <Link className="btn btn-solid" href="/">Back to home</Link>
          <Link className="btn btn-outline" href="/#projects">Explore projects</Link>
        </div>
      </div>
    </section>
  );
}
