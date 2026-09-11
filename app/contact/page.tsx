import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code,
  Graduation,
  Mail,
  MapPin,
  Phone,
  Whatsapp,
  Robot,
  Sparkles,
  Users,
} from "@/components/Icons";
import { UniversalEnquiryForm } from "@/components/UniversalEnquiryForm";
import { PageCTA } from "@/components/PageCTA";
import { RealMediaCard } from "@/components/RealMediaCard";
import { site } from "@/data/site";
import { contactMedia } from "@/data/realMedia";

export const metadata: Metadata = {
  title: "Contact for Coding, Robotics & STEM Programs",
  description: "Contact Robotronix™ for coding, robotics and AI classes, Maker Lab visits in Delhi, free program guidance, school STEM programs and lab setup enquiries.",
  alternates: { canonical: "/contact" },
};

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

type ContactPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = searchParams ? await searchParams : {};
  const presetAudience = first(params.audience) || "Parent / Guardian";
  const presetInquiry = first(params.intent) || first(params.inquiry) || "Program guidance";
  const enquirySource = first(params.source) || "contact-page";
  const enquiryCta = first(params.cta) || "Talk to Us";

  return <>
    <section className="contact-v6-hero">
      <div className="contact-v6-orb contact-v6-orb--one" aria-hidden="true" />
      <div className="contact-v6-orb contact-v6-orb--two" aria-hidden="true" />
      <div className="container contact-v6-hero__grid">
        <div className="contact-v6-hero__copy">
          <span className="eyebrow">LET&apos;S CONNECT</span>
          <h1>Have a question? <span className="gradient-text">Let&apos;s find the right next step.</span></h1>
          <p>Whether you&apos;re choosing a program for your child, planning a Maker Lab visit, or exploring a school partnership, we&apos;ll help you get to the right place quickly.</p>
          <div className="hero-actions">
            <Link className="button button--primary" href="/contact?source=contact-hero&audience=Parent%20%2F%20Guardian&intent=Book%20a%20free%20demo&cta=Book%20a%20Free%20Demo#enquiry">Book a Free Demo <ArrowRight size={18} /></Link>
            <a className="button button--outline" href={site.whatsappHref} target="_blank" rel="noreferrer"><Whatsapp size={18} /> WhatsApp Us</a>
          </div>
          <div className="contact-v6-chips" aria-label="Ways Robotronix™ can help">
            <span><Users size={17} /> Parents & Students</span>
            <span><Robot size={17} /> Maker Lab</span>
            <span><Graduation size={17} /> Schools</span>
          </div>
        </div>

        <div className="contact-v6-hero__visual">
          <RealMediaCard item={contactMedia} className="contact-v6-media-card contact-v6-media-card--real" priority sizes="(max-width: 900px) 100vw, 48vw" />
          <div className="contact-float-card contact-float-card--parent"><Users size={21} /><div><b>Program Guidance</b><span>Find the right starting point</span></div></div>
          <div className="contact-float-card contact-float-card--lab"><Robot size={21} /><div><b>Maker Lab Visit</b><span>See hands-on learning</span></div></div>
          <div className="contact-float-card contact-float-card--school"><Graduation size={21} /><div><b>For Schools</b><span>STEM & robotics programs</span></div></div>
        </div>
      </div>
    </section>

    <section className="section contact-hub-section">
      <div className="container contact-hub-grid" id="enquiry" data-scroll-target>
        <div className="contact-form-shell">
          <div className="contact-form-shell__bar"><span>ROBOTRONIX ENQUIRY</span><i /><i /><i /></div>
          <UniversalEnquiryForm variant="contact" presetAudience={presetAudience} presetInquiry={presetInquiry} source={enquirySource} cta={enquiryCta} />
        </div>

        <aside className="contact-quick-panel">
          <span className="contact-panel-eyebrow">QUICK CONNECT</span>
          <h2>Prefer to reach us directly?</h2>
          <p>Choose whichever channel is easiest. For program guidance, sharing the student&apos;s grade and interests is usually enough to begin.</p>

          <div className="contact-quick-list">
            <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="contact-quick-item contact-quick-item--teal allow-copy">
              <span><Whatsapp size={22} /></span><div><b>WhatsApp</b><small>Fastest for quick questions</small></div><ArrowUpRight size={18} />
            </a>
            <a href={`tel:${site.phoneHref}`} className="contact-quick-item contact-quick-item--purple allow-copy">
              <span><Phone size={22} /></span><div><b>Call us</b><small>{site.phoneDisplay}</small></div><ArrowUpRight size={18} />
            </a>
            <a href={`mailto:${site.email}`} className="contact-quick-item contact-quick-item--blue allow-copy">
              <span><Mail size={22} /></span><div><b>Email</b><small>{site.email}</small></div><ArrowUpRight size={18} />
            </a>
          </div>
          <a href={mapsHref} target="_blank" rel="noreferrer" className="contact-location-inline">
            <MapPin size={18} /><span><b>Maker Lab</b><small>Laxmi Nagar, Delhi</small></span><ArrowUpRight size={16} />
          </a>

          <div className="contact-guidance-note">
            <Sparkles size={20} />
            <div><b>Not sure what to ask for?</b><span>Tell us the student&apos;s grade, previous experience and what they enjoy. We&apos;ll guide you from there.</span></div>
          </div>

        </aside>
      </div>
    </section>

    <section className="section contact-paths-section">
      <div className="container">
        <div className="contact-section-heading">
          <span className="eyebrow">CHOOSE YOUR PATH</span>
          <h2>Start with what brings you here.</h2>
          <p>A parent enquiry, a school requirement and a Maker Lab visit need different conversations. Pick the most relevant route.</p>
        </div>
        <div className="contact-path-grid">
          <article className="contact-path-card contact-path-card--purple">
            <div className="contact-path-card__icon"><Users size={28} /></div>
            <span>FOR PARENTS & STUDENTS</span>
            <h3>Find the right program.</h3>
            <p>Share the student&apos;s grade, experience and interests. We&apos;ll help identify a sensible starting point instead of choosing by course name alone.</p>
            <Link href="/contact?source=contact-path&audience=Parent%20%2F%20Guardian&intent=Program%20guidance&cta=Get%20Program%20Guidance#enquiry">Get Program Guidance <ArrowRight size={17} /></Link>
          </article>
          <article className="contact-path-card contact-path-card--teal">
            <div className="contact-path-card__icon"><Robot size={28} /></div>
            <span>FOR LOCAL LEARNERS</span>
            <h3>Visit the Maker Lab.</h3>
            <p>Explore hands-on robotics, electronics, Arduino, physical computing and 3D making. Contact us before visiting so we can suggest a suitable session.</p>
            <Link href="/maker-lab">Explore the Maker Lab <ArrowRight size={17} /></Link>
          </article>
          <article className="contact-path-card contact-path-card--orange">
            <div className="contact-path-card__icon"><Graduation size={28} /></div>
            <span>FOR SCHOOLS</span>
            <h3>Plan a STEM initiative.</h3>
            <p>Tell us the grades, student count, infrastructure and your objectives. We can discuss a suitable curriculum, delivery model and implementation approach.</p>
            <Link href="/contact?source=contact-school-path&audience=School%20%2F%20Institution&intent=School%20program%20%2F%20Tech%20Lab&cta=Request%20a%20School%20Consultation#enquiry">Request a School Consultation <ArrowRight size={17} /></Link>
          </article>
        </div>
      </div>
    </section>

    <section className="section contact-lab-section">
      <div className="container contact-lab-card">
        <div className="contact-lab-copy">
          <span className="eyebrow">VISIT ROBOTRONIX™</span>
          <h2>A real place to build, test and create.</h2>
          <p>Our Maker Lab in Laxmi Nagar supports hands-on learning in electronics, Arduino, robotics, physical computing, IoT and 3D design.</p>
          <div className="contact-lab-highlights">
            <span><Code size={17} /> Coding + Hardware</span>
            <span><Robot size={17} /> Robotics & Arduino</span>
            <span><Sparkles size={17} /> Project-Based Learning</span>
          </div>
          <div className="contact-lab-address allow-copy"><MapPin size={21} /><div><b>Robotronix™ Maker Lab</b><span>{site.address}</span></div></div>
          <div className="contact-lab-actions">
            <a className="button button--primary" href={mapsHref} target="_blank" rel="noreferrer">Get Directions <ArrowUpRight size={18} /></a>
            <a className="button button--outline" href={site.whatsappHref} target="_blank" rel="noreferrer">Plan a Lab Visit</a>
          </div>
        </div>
        <div className="contact-lab-photo-wrap">
          <RealMediaCard item={contactMedia} className="contact-lab-real-photo" sizes="(max-width: 760px) 100vw, 46vw" />
          <div className="contact-lab-photo-location"><MapPin size={20}/><span><b>Robotronix™ Maker Lab</b><small>Laxmi Nagar • Delhi</small></span></div>
        </div>
      </div>
    </section>

    <section className="contact-methods-strip">
      <div className="container contact-methods-strip__grid">
        <a className="allow-copy" href={`tel:${site.phoneHref}`}><Phone size={19} /><div><b>Talk to our team</b><span>{site.phoneDisplay}</span></div></a>
        <a className="allow-copy" href={site.whatsappHref} target="_blank" rel="noreferrer"><Whatsapp size={19} /><div><b>Ask a quick question</b><span>WhatsApp Robotronix™</span></div></a>
        <a className="allow-copy" href={`mailto:${site.email}`}><Mail size={19} /><div><b>Send a detailed query</b><span>{site.email}</span></div></a>
        <a href={mapsHref} target="_blank" rel="noreferrer"><MapPin size={19} /><div><b>Visit the Maker Lab</b><span>Laxmi Nagar, Delhi</span></div></a>
      </div>
    </section>

    <PageCTA
      eyebrow="NOT SURE WHERE TO BEGIN?"
      title="Tell us the grade and interests. We’ll help you find the right starting point."
      text="Get a sensible recommendation based on age, experience and interests."
      primaryLabel="Find the Right Program"
      primaryHref="/programs#program-finder"
      secondaryLabel="Talk to Us"
      secondaryHref="/contact#enquiry"
    />
  </>;
}
