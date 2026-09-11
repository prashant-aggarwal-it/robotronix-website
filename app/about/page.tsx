import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Circuit,
  Code,
  Cube,
  Graduation,
  Lightbulb,
  Robot,
  Sparkles,
  Users,
} from "@/components/Icons";
import { RealMediaCard } from "@/components/RealMediaCard";
import { mentorContextMedia } from "@/data/realMedia";

export const metadata: Metadata = {
  title: "About Us | Coding, Robotics & STEM Education",
  description: "Learn about Robotronix™ Tech Lab, our project-based approach to coding, robotics, AI and STEM education, and the team behind programs for students and schools.",
  alternates: { canonical: "/about" },
};

const learningPillars = [
  {
    icon: Cube,
    number: "01",
    title: "Learn by building",
    text: "Concepts become meaningful when students turn them into games, circuits, robots, apps, models and working prototypes.",
    tone: "purple",
  },
  {
    icon: Circuit,
    number: "02",
    title: "Think through the problem",
    text: "Testing, mistakes and debugging are part of the learning. We want students to understand why something works—not just copy the answer.",
    tone: "pink",
  },
  {
    icon: Users,
    number: "03",
    title: "Grow towards independence",
    text: "Mentors guide and question, but gradually step back so learners can make decisions, explain their work and own the outcome.",
    tone: "teal",
  },
] as const;

const learningEnvironments = [
  {
    icon: Code,
    title: "Live Programs",
    text: "Coding, AI, design, data and computer science pathways.",
    href: "/programs",
    tone: "purple",
  },
  {
    icon: Robot,
    title: "Maker Lab",
    text: "Robotics, electronics, Arduino, mechanics, IoT and 3D making.",
    href: "/maker-lab",
    tone: "teal",
  },
  {
    icon: Graduation,
    title: "Schools",
    text: "Structured hands-on STEM, coding, robotics and AI programs.",
    href: "/schools",
    tone: "orange",
  },
] as const;



export default function AboutPage() {
  return (
    <>
      <section className="about-v615-hero site-hero-v692 site-hero-v692--about">
        <div className="about-v615-glow about-v615-glow--one" aria-hidden="true" />
        <div className="about-v615-glow about-v615-glow--two" aria-hidden="true" />
        <div className="container site-hero-v692__grid">
          <div className="about-v615-hero__copy site-hero-v692__copy">
            <span className="eyebrow">About Robotronix™</span>
            <h1>
              Built Around Real Learning. <span className="gradient-text">Led With Real Involvement.</span>
            </h1>
            <p>
              Robotronix™ was created to make technology learning practical, personal and meaningful—through hands-on projects, thoughtful mentoring and experiences that help learners build, explore and grow with confidence.
            </p>
            <div className="about-v615-hero__proof about-v615-hero__proof--v693">
              <span><Check size={16} /> Schools</span>
              <span><Check size={16} /> Maker Lab</span>
              <span><Check size={16} /> Online Learning</span>
              <span><Check size={16} /> Community STEM Initiatives</span>
            </div>
            <div className="hero-actions">
              <Link className="button button--primary" href="/programs">
                Explore Programs <ArrowRight size={18} />
              </Link>
              <Link className="button button--outline" href="/contact?source=about&audience=Parent%20%2F%20Guardian&intent=Program%20guidance&cta=Find%20the%20Right%20Starting%20Point#enquiry">Find the Right Starting Point</Link>
            </div>
          </div>

          <div className="about-v615-hero__visual about-v6100-hero-single site-hero-v692__media" aria-label="Robotronix founder, students and visitors discussing hands-on projects at Cambridge School Srinivaspuri">
            <figure className="about-v6100-hero-single__frame">
              <Image
                src="/about/about-cambridge-hero-v6100.webp"
                alt="Robotronix founder, students and visitors discussing hands-on technology projects at Cambridge School Srinivaspuri"
                fill
                priority
                sizes="(max-width: 1100px) 100vw, 56vw"
                className="about-v6100-hero-single__image"
              />
              <figcaption><Sparkles size={16}/><span><b>Learning made visible</b><small>Students present, explain and demonstrate what they build.</small></span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section about-v615-story">
        <div className="container about-v615-story__grid">
          <div className="about-v615-story__intro">
            <span className="eyebrow">Why Robotronix™ exists</span>
            <h2>Children should do more than <span className="gradient-text">consume technology.</span></h2>
            <p className="about-v615-story__lead">
              They should be able to question it, understand it and use it to turn an idea into something that works.
            </p>
            <p>
              That belief shapes the way we teach. A learner may start with a game, circuit, robot or 3D model—but the
              real objective is bigger: stronger thinking, greater confidence and the ability to solve problems with
              increasing independence.
            </p>
            <div className="about-v615-shift" aria-label="Robotronix™ learner transformation">
              <span>FROM</span><strong>Technology consumer</strong><ArrowRight size={21} />
              <span>TO</span><strong>Technology creator</strong>
            </div>
          </div>

          <div className="about-v615-environments">
            <div className="about-v615-environments__head">
              <span>ONE LEARNING PHILOSOPHY</span>
              <strong>Three ways to experience Robotronix™</strong>
            </div>
            {learningEnvironments.map(({ icon: Icon, title, text, href, tone }) => (
              <Link className={`about-v615-environment about-v615-environment--${tone}`} href={href} key={title}>
                <span className="about-v615-environment__icon"><Icon size={23} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
                <ArrowRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-v615-learning">
        <div className="container">
          <div className="about-v615-heading">
            <span className="eyebrow">How learning works here</span>
            <h2>Less passive instruction. <span className="gradient-text">More thinking, making and improving.</span></h2>
            <p>We keep the learning model simple: students use concepts in real work and become more independent over time.</p>
          </div>

          <div className="about-v615-pillars">
            {learningPillars.map(({ icon: Icon, number, title, text, tone }) => (
              <article className={`about-v615-pillar about-v615-pillar--${tone}`} key={title}>
                <div className="about-v615-pillar__top"><span>{number}</span><Icon size={27} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>

          <div className="about-v615-process" aria-label="Robotronix™ project learning process">
            {[
              ["IDEA", "Choose what to solve"],
              ["BUILD", "Turn it into a first version"],
              ["TEST", "See what really happens"],
              ["DEBUG", "Find and understand the problem"],
              ["IMPROVE", "Make the solution better"],
              ["PRESENT", "Explain the thinking"],
            ].map(([step, note], index, all) => (
              <div key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
                <small>{note}</small>
                {index < all.length - 1 ? <ArrowRight size={16} /> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-v615-founder-section">
        <div className="container about-v615-founder-grid">
          <article className="about-v615-founder-card">
            <div className="about-v615-founder-card__accent" aria-hidden="true" />
            <div className="about-v615-founder-card__header">
              <span className="about-v615-founder-card__mark"><Lightbulb size={30} /></span>
              <div><small>FOUNDER • ROBOTRONIX™</small><h2>Prashant Aggarwal</h2></div>
            </div>
            <div className="about-v615-founder-card__credentials">
              <span>BITS Pilani alumnus</span><i>•</i><span>M.Tech — Data Analytics</span><i>•</i><span>Technology professional</span>
            </div>
            <p>
              Before Robotronix™, Prashant spent years building technology at organisations including Infosys, IBM and IHS Markit. As a parent and technologist, he wanted children to experience technology through making, experimenting and solving real problems—not passive screen time.
            </p>
            <div className="about-v615-founder-card__belief">
              <Sparkles size={18} />
              <span><b>The belief behind Robotronix™:</b> children gain confidence when they build something, explain it and discover part of the solution themselves.</span>
            </div>
          </article>

          <div className="about-v615-mentoring">
            <div className="about-v615-mentoring__photo-wrap">
              <RealMediaCard
                item={mentorContextMedia[0]}
                className="about-v615-mentoring__photo"
                sizes="(max-width: 900px) 100vw, 40vw"
              />
            </div>
            <div className="about-v615-mentoring__content">
              <span className="eyebrow">What good mentoring looks like</span>
              <h3>Guide enough to unlock thinking. <span className="gradient-text">Step back enough to build independence.</span></h3>
              <div className="about-v615-mentor-principles">
                <span><b>Question before answer</b><small>Encourage reasoning before giving the solution.</small></span>
                <span><b>Debug together</b><small>Treat mistakes as clues to investigate.</small></span>
                <span><b>Build independence</b><small>Give learners more ownership as confidence grows.</small></span>
              </div>
              <Link href="/team" className="text-link">Meet the team <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-v615-proof">
        <div className="container">
          <div className="about-v615-closing">
            <div className="about-v615-closing__copy">
              <span className="eyebrow">What we’re working towards</span>
              <h3>Confident learners who can understand technology, use it thoughtfully and <span className="gradient-text">turn ideas into things that work.</span></h3>
            </div>
            <div className="about-v615-values">
              <span><Check size={17} /><b>Curiosity</b> before memorisation</span>
              <span><Check size={17} /><b>Creation</b> before consumption</span>
              <span><Check size={17} /><b>Capability</b> before certificates</span>
            </div>
            <div className="about-v615-closing__actions">
              <Link className="button button--primary" href="/contact?source=about&audience=Parent%20%2F%20Guardian&intent=Program%20guidance&cta=Find%20the%20Right%20Starting%20Point#enquiry">Find the Right Starting Point <ArrowRight size={18} /></Link>
              <Link className="button button--outline" href="/showcase">Explore Student Work</Link>
              <Link className="about-v615-school-link" href="/schools"><Graduation size={17} /> School partnerships</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
