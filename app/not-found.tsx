import Link from "next/link";
import { ArrowRight } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="status-page" aria-labelledby="not-found-title">
      <div className="container status-page__card">
        <span className="eyebrow">404 · PAGE NOT FOUND</span>
        <h1 id="not-found-title">That page is not here.</h1>
        <p>The link may be outdated or the page may have moved. Use the options below to continue without losing your place.</p>
        <div className="status-page__actions">
          <Link className="button button--primary" href="/">Go to Home <ArrowRight size={18} /></Link>
          <Link className="button button--outline" href="/programs">Explore Programs</Link>
        </div>
      </div>
    </section>
  );
}
