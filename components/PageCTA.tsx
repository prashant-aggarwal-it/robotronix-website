import Link from "next/link";
import { ArrowRight, Sparkles } from "./Icons";

export function PageCTA({
  eyebrow = "Ready to begin?",
  title,
  text,
  primaryLabel = "Book a Free Demo",
  primaryHref = "/contact?source=page-cta&audience=Parent%20%2F%20Guardian&intent=Book%20a%20free%20demo&cta=Book%20a%20Free%20Demo#enquiry",
  secondaryLabel = "Explore Programs",
  secondaryHref = "/programs",
  tone = "brand",
}: {
  eyebrow?: string;
  title: string;
  text: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  tone?: "brand" | "teal" | "orange" | "blue";
}) {
  return (
    <section className={`page-cta page-cta--${tone}`}>
      <div className="container">
        <div className="page-cta__card">
          <div className="page-cta__lead">
            <div className="page-cta__icon" aria-hidden="true"><Sparkles size={21} /></div>
            <div className="page-cta__copy">
              <span className="page-cta__eyebrow">{eyebrow}</span>
              <h2>{title}</h2>
              <p>{text}</p>
              <div className="page-cta__actions">
                <Link className="button button--primary" href={primaryHref}>{primaryLabel} <ArrowRight size={17} /></Link>
                <Link className="button button--outline" href={secondaryHref}>{secondaryLabel}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
