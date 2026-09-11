import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Circuit, Graduation, Sparkles, Users } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the small team of educators, technologists and program specialists behind Robotronix™ hands-on learning.",
  alternates: { canonical: "/team" },
};

const coreTeam = [
  {
    name: "Deepanshu Arya",
    role: "Robotics & Maker Education Mentor",
    credential: "B.Tech",
    image: "/team/deepanshu-arya.webp",
    tone: "teal",
    text: "Works across Arduino, IoT, 3D modelling, block programming and hands-on robotics, helping learners build, test and troubleshoot their own projects.",
  },
  {
    name: "Vaishali Nimbalkar",
    role: "Python & Data Science Mentor",
    credential: "Postgraduate · Data Science",
    image: "/team/vaishali-nimbalkar.webp",
    tone: "purple",
    text: "Works across Python, data science, Scratch and MIT App Inventor, helping learners move from visual coding toward structured programming.",
  },
  {
    name: "Dr. Ankit Singhal",
    role: "Curriculum Expert",
    credential: "PhD · IIT Delhi",
    image: "/team/ankit-singhal.webp",
    tone: "orange",
    text: "Contributes to curriculum review, academic structure and practical project-based learning pathways.",
  },
  {
    name: "Vikas Verma",
    role: "Electronics & Robotics R&D Mentor",
    credential: "Electronics · Robotics",
    image: "/team/vikas-verma.webp",
    tone: "blue",
    text: "Works on electronics, circuits, sensors, prototyping and hands-on robotics, with a focus on practical implementation and troubleshooting.",
  },
] as const;

const supportTeam = [
  {
    initials: "AS",
    name: "Arvind Singhaniya",
    role: "Operations & Program Coordinator",
    text: "Supports scheduling, school communication and day-to-day program coordination.",
    tone: "purple",
  },
  {
    initials: "UV",
    name: "Uma Verma",
    role: "Social Media & Communications Coordinator",
    text: "Supports social-media communication and sharing of student learning and program activities.",
    tone: "teal",
  },
] as const;

export default function OurTeamPage() {
  return (
    <>
      <section className="team-page-hero">
        <div className="team-page-hero__glow team-page-hero__glow--one" aria-hidden="true" />
        <div className="team-page-hero__glow team-page-hero__glow--two" aria-hidden="true" />
        <div className="container team-page-hero__inner">
          <span className="eyebrow"><Users size={16} /> Our Team</span>
          <h1>The people <span className="gradient-text">behind the learning.</span></h1>
          <p>A small team of educators, technologists and program specialists focused on practical, hands-on learning.</p>
          <div className="team-page-hero__principles" aria-label="How the team contributes">
            <span><Graduation size={17} /> Mentoring</span>
            <span><Circuit size={17} /> Curriculum</span>
            <span><Sparkles size={17} /> Program Delivery</span>
          </div>
        </div>
      </section>

      <section className="section team-founder-section">
        <div className="container">
          <article className="team-founder-card">
            <div className="team-founder-card__photo-wrap">
              <Image
                src="/team/prashant-aggarwal.webp"
                alt="Prashant Aggarwal, Founder and Curriculum Lead at Robotronix™"
                fill
                priority
                sizes="(max-width: 760px) calc(100vw - 40px), 390px"
                className="team-founder-card__photo"
              />
            </div>
            <div className="team-founder-card__content">
              <span className="team-section-kicker">Founder</span>
              <h2>Prashant Aggarwal</h2>
              <p className="team-founder-card__role">Founder & Curriculum Lead</p>
              <p className="team-founder-card__bio">18 years of technology-industry experience across Infosys, IBM, IHS Markit and S&amp;P. M.Tech in Data Analytics from BITS Pilani. Leads program design, curriculum development and mentoring at Robotronix™.</p>
              <div className="team-founder-card__facts" aria-label="Founder background">
                <span>18 years · Technology</span>
                <span>M.Tech · BITS Pilani</span>
                <span>Curriculum · Mentoring</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section team-core-section">
        <div className="container">
          <div className="team-section-heading">
            <div>
              <span className="team-section-kicker">Teaching · Curriculum · Technology</span>
              <h2>People working directly on the learning experience.</h2>
            </div>
            <p>Different backgrounds, one practical focus: help learners understand, build and become more independent.</p>
          </div>

          <div className="team-card-grid">
            {coreTeam.map((member) => (
              <article className={`team-person-card team-person-card--${member.tone}`} key={member.name}>
                <div className="team-person-card__photo-wrap">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role} at Robotronix™`}
                    fill
                    sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1100px) 45vw, 290px"
                    className="team-person-card__photo"
                  />
                </div>
                <div className="team-person-card__body">
                  <span className="team-person-card__credential">{member.credential}</span>
                  <h3>{member.name}</h3>
                  <p className="team-person-card__role">{member.role}</p>
                  <p className="team-person-card__text">{member.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section team-support-section">
        <div className="container">
          <div className="team-support-shell">
            <div className="team-support-shell__heading">
              <span className="team-section-kicker">Program & Communications Support</span>
              <h2>Helping the learning experience run smoothly.</h2>
            </div>
            <div className="team-support-grid">
              {supportTeam.map((member) => (
                <article className={`team-support-card team-support-card--${member.tone}`} key={member.name}>
                  <span className="team-support-card__initials" aria-hidden="true">{member.initials}</span>
                  <div>
                    <h3>{member.name}</h3>
                    <p className="team-support-card__role">{member.role}</p>
                    <p>{member.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="team-simple-cta">
        <div className="container team-simple-cta__inner">
          <div>
            <span className="team-section-kicker">Need a starting point?</span>
            <h2>Looking for the right learning path?</h2>
            <p>Tell us the learner&apos;s grade and interests. We&apos;ll help you identify a sensible place to begin.</p>
          </div>
          <div className="team-simple-cta__actions">
            <Link className="button button--primary" href="/contact?source=team&audience=Parent%20%2F%20Guardian&intent=Program%20guidance&cta=Get%20Guidance#enquiry">Get Guidance <ArrowRight size={18} /></Link>
            <Link className="button button--outline" href="/programs">Explore Programs</Link>
          </div>
        </div>
      </section>
    </>
  );
}
