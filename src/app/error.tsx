"use client";
import Link from "next/link";
import * as React from "react";
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  React.useEffect(() => { console.error(error); }, [error]);
  return (
    <section aria-labelledby="error-heading">
      <div className="wrap">
        <div className="sec-top in" data-route="GET / — 500 error">
          <h2 id="error-heading">Something <span className="serif">went wrong</span></h2>
          <span className="index" aria-hidden="true">500</span>
        </div>
        <p className="sec-lead">A network or rendering issue interrupted this page. Your connection may be unstable — try again in a moment.</p>
        <div className="hero-cta">
          <button type="button" className="btn btn-solid" onClick={() => retry()}>Try again</button>
          <Link className="btn btn-outline" href="/">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
