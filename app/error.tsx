"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Keep production logging minimal; Netlify function logs will capture the
    // server-side error. This is only a browser fallback for unexpected issues.
    console.error(error);
  }, [error]);

  return (
    <section className="status-page" aria-labelledby="error-title">
      <div className="container status-page__card">
        <span className="eyebrow">SOMETHING WENT WRONG</span>
        <h1 id="error-title">We could not load this page.</h1>
        <p>Please try again. If the problem continues, you can return home or contact Robotronix™.</p>
        <div className="status-page__actions">
          <button className="button button--primary" type="button" onClick={reset}>Try Again</button>
          <Link className="button button--outline" href="/">Go to Home</Link>
        </div>
      </div>
    </section>
  );
}
