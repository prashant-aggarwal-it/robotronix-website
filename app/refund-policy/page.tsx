import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description: "Cancellation, missed-session and refund policy for Robotronix™ learning programs.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <>
      <section className="legal-hero legal-hero--orange">
        <div className="container narrow">
          <span className="eyebrow">Payments & Enrolment</span>
          <h1>Cancellation & Refund Policy</h1>
          <p>This policy explains how confirmed enrolments, learner absences, Robotronix™ schedule changes and physical materials are handled.</p>
          <span className="legal-updated">Updated: 3 September 2026</span>
        </div>
      </section>

      <section className="section legal-section">
        <div className="container legal-layout">
          <aside className="legal-nav">
            <strong>On this page</strong>
            <a href="#enrolment">Confirmed enrolments</a>
            <a href="#missed">Missed sessions</a>
            <a href="#robotronix">Robotronix™ changes</a>
            <a href="#hardware">Kits & hardware</a>
            <a href="#rights">Statutory rights</a>
            <a href="#contact">Questions</a>
          </aside>

          <article className="legal-content">
            <p>Fees paid for a confirmed enrolment are non-refundable because the learner’s seat, mentor time, schedule and learning resources are reserved after enrolment. Parents are encouraged to review the program details and attend the free demo before making payment.</p>

            <section id="enrolment">
              <h2>1. Confirmed enrolments and learner cancellation</h2>
              <p>Confirmed enrolment and course fees are non-refundable. A learner cancellation or withdrawal does not create an entitlement to a refund, credit or transfer.</p>
            </section>

            <section id="missed">
              <h2>2. Learner absence or missed sessions</h2>
              <p>A learner’s absence or a missed group session does not create a refund entitlement or an automatic entitlement to an individual make-up class. Where practical, available learning materials or another suitable option may be suggested according to the program terms.</p>
            </section>

            <section id="robotronix">
              <h2>3. Sessions changed by Robotronix™</h2>
              <p>If Robotronix™ cannot conduct a scheduled class, we will normally arrange a rescheduled session or an appropriate alternative so the paid learning session is not lost.</p>
            </section>

            <section id="hardware">
              <h2>4. Kits, components and physical materials</h2>
              <p>Physical kits, components and other supplied materials remain subject to the purchase and return conditions communicated separately before purchase or enrolment.</p>
            </section>

            <section id="rights">
              <h2>5. Statutory rights</h2>
              <p>Nothing in this policy limits or excludes rights or remedies that cannot lawfully be limited or excluded. Applicable statutory obligations remain unaffected.</p>
            </section>

            <section id="contact">
              <h2>6. Questions about this policy</h2>
              <p>Please contact us at <a href={`mailto:${site.email}`}>{site.email}</a> or through the <Link href="/contact">Contact page</Link> before enrolment if you need clarification about the program format, fees, scheduling or materials.</p>
            </section>
</article>
        </div>
      </section>
    </>
  );
}
