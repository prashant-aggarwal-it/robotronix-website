import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  Sparkles,
} from "./Icons";
import { ProgramFinder } from "./ProgramFinder";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { FAQ } from "./FAQ";
import faqStyles from "./FAQ.module.css";
import {
  AtomOrbit,
  BinaryTrail,
  CircuitChip,
  CircuitPattern,
  CodeBrackets,
  DataWave,
  NodeNetwork,
  SparkField,
} from "./STEMDecor";
import { schoolMedia, showcaseMedia } from "@/data/realMedia";
import { institutions } from "@/data/institutions";
import { homePresentationVideos } from "@/data/homeVideos";
import { OnlinePresentationGallery } from "./OnlinePresentationGallery";
import { RealMediaCard } from "./RealMediaCard";
import { BITSAlumniCredential } from "./BITSAlumniCredential";
export { WhySection } from "./WhySection";

const testimonials = [
  {
    quote: "My son now uses screen time to create. He enjoys showing us the games and small apps he builds, and his interest in programming has grown.",
    name: "Parent of Shaurya Wagh",
    program: "Robotronix™ learner family",
    image: "/testimonials/parent-learner-shaurya.webp",
    imageAlt: "Robotronix™ parent and learner during an online learning session",
  },
  {
    quote: "Structured learning gave my children direction. Their interest increased and the quality of the projects they created improved significantly.",
    name: "Parent of Nimit Jalan",
    program: "Robotronix™ learner family",
    image: "/testimonials/parent-learner-nimit.webp",
    imageAlt: "Robotronix™ parent and learner",
  },
  {
    quote: "For me, a great class is one a child looks forward to. I also value the regular communication about what is being taught and how the child is progressing.",
    name: "Parent of Avanthika L.",
    program: "Robotronix™ learner family",
    image: "/testimonials/parent-learner-avanthika.webp",
    imageAlt: "Robotronix™ parent and learner",
  },
];


const showcaseCopy = [
  { label: "ROBOTICS + ACHIEVEMENT", title: "Build something worth demonstrating.", text: "Working robotics projects make learning visible and give students something concrete to explain." },
  { label: "CHALLENGE + TESTING", title: "Take projects beyond the classroom.", text: "External challenges ask learners to test, adjust, make decisions and work under real constraints." },
  { label: "PROJECT + PRESENTATION", title: "Explain the idea, not just the result.", text: "Showcases build confidence because students must communicate what they made and how it works." },
];

export function Hero() {
  return (
    <section className="hero hero--v2 premium-page-hero premium-page-hero--home">
      <div className="hero-grid hero-grid--dots" />
      <BinaryTrail className="hero-binary" />
      <AtomOrbit className="hero-decor hero-decor--atom" />
      <CircuitChip className="hero-decor hero-decor--chip" />
      <div className="hero-blob hero-blob--one" />
      <div className="hero-blob hero-blob--two" />
      <div className="hero-blob hero-blob--three" />
      <CircuitPattern className="hero-decor hero-decor--circuit" />
      <NodeNetwork className="hero-decor hero-decor--nodes" />
      <SparkField />
      <div className="container hero-inner premium-page-hero__grid">
        <div className="hero-copy premium-page-hero__copy">
          <Reveal>
            <span className="hero-nep-badge"><Sparkles size={16} /> NEP 2020 ALIGNED</span>
            <div className="hero-approach-kicker" aria-label="Educational approach">
              <span>Experiential Learning</span><i aria-hidden="true">•</i><span>21st Century Skills</span>
            </div>
            <h1><span>Future-Ready</span> Coding, Robotics &amp; AI for the Real World.</h1>
            <p className="hero-lede">Live online coding, robotics and AI classes plus hands-on STEM projects—designed for school students to build, think, create and solve with confidence.</p>
            <div className="hero-actions">
              <Link href="/programs#program-finder" className="button button--primary">Find the Right Program <ArrowRight size={19}/></Link>
              <Link href="/contact?source=home-hero&audience=Parent%20%2F%20Guardian&intent=Program%20guidance&cta=Get%20Guidance#enquiry" className="button button--outline">Get Guidance <ArrowRight size={18}/></Link>
            </div>
            <BITSAlumniCredential variant="home" />
          </Reveal>
        </div>

        <Reveal className="hero-showcase-wrap premium-page-hero__media" delay={90} variant="scale">
          <figure className="hero-showcase hero-showcase--premium hero-showcase--artwork-v690" aria-label="Robotronix™ students presenting the MineRover student innovation project at a real school showcase">
            <div className="hero-showcase__glow" aria-hidden="true" />
            <span className="hero-showcase__halo hero-showcase__halo--one" aria-hidden="true" />
            <span className="hero-showcase__halo hero-showcase__halo--two" aria-hidden="true" />
            <div className="hero-showcase__artwork-v690">
              <Image
                src="/hero/home-minerover-large-v693.webp"
                alt="Robotronix™ students presenting the MineRover student innovation project at a school showcase"
                fill
                priority
                sizes="(max-width: 680px) calc(100vw - 28px), (max-width: 1100px) 860px, 900px"
                className="hero-showcase__artwork-image-v690 hero-showcase__artwork-image-v693"
              />
            </div>
          </figure>
        </Reveal>
      </div>

      <div className="hero-color-rail" aria-hidden="true"><i/><i/><i/><i/><i/></div>
    </section>
  );
}


export function ProgramsSection() {
  return (
    <section className="section home-v619-section home-programs-v619">
      <div className="section-spectrum" aria-hidden="true" />
      <SparkField />
      <AtomOrbit className="programs-decor programs-decor--atom" />
      <CodeBrackets className="programs-decor programs-decor--code" />
      <div className="container">
        <SectionHeader
          eyebrow="For parents • Program Finder"
          title={<>Not sure where your child should start? <span className="gradient-text">Find the right program for them.</span></>}
          text="Choose your child’s grade and what they’d like to explore. We’ll show the most suitable starting options — so you don’t have to guess."
          align="center"
        />
        <div className="home-program-finder-immediate-v688">
          <Suspense fallback={<div className="program-finder program-finder--compact" aria-hidden="true" />}>
            <ProgramFinder compact />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

export function RealLearningInActionSection() {
  const hasVideos = homePresentationVideos.length > 0;
  return (
    <section className="section home-real-learning-v684">
      <DataWave className="home-energy-decor home-energy-decor--online" />
      <div className="container">
        <SectionHeader
          eyebrow="Real learning in action"
          title={<>Learners create, explain and <span className="gradient-text">show what they can do.</span></>}
          text="A compact look at live online presentations and hands-on project outcomes—the evidence behind the learning journey."
          align="center"
        />

        <div className="home-real-learning-v684__online">
          <Reveal className="home-real-learning-v684__online-copy">
            <span className="eyebrow">Live Online</span>
            <h3>Present. Explain. Improve.</h3>
            <p>Students share screens, explain their thinking and demonstrate what they have built with mentor guidance.</p>
            <div className="home-online-v620__proof">
              <span><Check size={17}/> Live mentor interaction</span>
              <span><Check size={17}/> Student-led explanations</span>
              <span><Check size={17}/> Visible project outcomes</span>
            </div>
            <Link href="/programs" className="text-link">Explore Live Online Programs <ArrowRight size={17}/></Link>
          </Reveal>
          {hasVideos ? (
            <Reveal delay={70} className="home-real-learning-v684__videos">
              <OnlinePresentationGallery videos={homePresentationVideos} limit={2} />
            </Reveal>
          ) : null}
        </div>

        <div className="home-real-learning-v684__projects">
          <div className="home-real-learning-v684__projects-head">
            <div><span className="eyebrow">Projects & Showcases</span><h3>Ideas become something learners can demonstrate.</h3></div>
            <Link href="/showcase" className="text-link">Explore Student Work <ArrowRight size={17}/></Link>
          </div>
          <div className="home-showcase-grid-v619 home-showcase-grid-v619--compact">
            {showcaseMedia.slice(0, 3).map((item, index) => (
              <Reveal key={item.src} delay={index * 45}>
                <article className="home-showcase-card-v619">
                  <RealMediaCard item={item} className="home-showcase-card-v619__media" sizes="(max-width: 760px) 100vw, 32vw" showCaption={false} />
                  <div className="home-showcase-card-v619__copy"><span>{showcaseCopy[index].label}</span><h3>{showcaseCopy[index].title}</h3><p>{showcaseCopy[index].text}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SchoolsSection() {
  const schoolBenefits = ["Tech / Skill Lab Planning", "Curriculum alignment", "Grade-wise programs", "Curriculum & project kits", "Hands-on projects & showcases", "Teacher Upskilling"];
  return (
    <section className="section home-v619-section home-schools-v619">
      <CircuitPattern className="home-energy-decor home-energy-decor--schools" />
      <div className="container">
        <SectionHeader eyebrow="Schools & learning communities" title={<>School future-readiness, built for <span className="gradient-text">practical implementation.</span></>} text="Robotronix™ supports schools with STEM, Robotics, Coding & AI programs, Tech / Skill Lab planning, kits, curriculum and teacher upskilling—adapted to the school’s goals and infrastructure." align="center" />
        <div className="home-schools-main-v619">
          <Reveal className="home-schools-main-v619__photo"><RealMediaCard item={schoolMedia[0]} className="home-schools-main-v619__media" sizes="(max-width: 820px) 100vw, 47vw" showCaption={false} /></Reveal>
          <Reveal delay={70} className="home-schools-main-v619__copy">
            <span className="eyebrow">Robotronix™ for Schools</span>
            <h3>More than a workshop. A school future-readiness model.</h3>
            <p>From curriculum and Tech / Skill Lab planning to recurring grade-wise programs, project kits, focused workshops and educator support, the model can be shaped around what the school genuinely needs.</p>
            <div className="home-schools-benefits-v619">{schoolBenefits.map((item) => <span key={item}><Check size={16}/>{item}</span>)}</div>
            <div className="home-schools-actions-v619"><Link href="/schools" className="button button--primary">Explore School Programs <ArrowRight size={17}/></Link><Link href="/contact?source=home-schools&audience=School%20%2F%20Institution&intent=School%20program%20%2F%20Tech%20Lab&cta=Request%20a%20consultation#enquiry" className="text-link">Request a consultation <ArrowRight size={16}/></Link></div>
          </Reveal>
        </div>
        <Reveal className="home-school-logos-v619" aria-label="Institutions associated with Robotronix™">
          {institutions.map((institution, index) => (
            <article className={`home-school-logo-v619 institution-card--${institution.tone}`} key={`${institution.name}-${index}`} title={institution.name}>
              <span className="home-school-logo-v619__accent" aria-hidden="true" />
              <span className="home-school-logo-v619__media">
                <Image src={institution.logo} alt={`${institution.name} logo`} fill sizes="(max-width: 760px) 44vw, 15vw" />
              </span>
              <strong>{institution.shortName}</strong>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="section home-v619-section home-testimonials-v619">
      <div className="container">
        <SectionHeader eyebrow="Parent voices" title={<>Real families. Real learning journeys. <span className="gradient-text">Real confidence.</span></>} text="Parents often notice the difference in confidence, curiosity, consistency and the quality of what their child begins to create." />
        <div className="testimonial-grid testimonial-grid--families">
          {testimonials.map((item, index) => (
            <Reveal key={`${item.name}-${index}`} delay={index * 55}>
              <blockquote className="testimonial-card testimonial-card--family">
                <div className="testimonial-card__photo">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 780px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                  <span>REAL PARENT + LEARNER</span>
                </div>
                <div className="testimonial-card__body">
                  <div className="quote-mark">“</div>
                  <p>{item.quote}</p>
                  <footer>
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.program}</span>
                    </div>
                  </footer>
                </div>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQSection() {
  return (
    <section className={`section home-v619-section ${faqStyles.section}`}>
      <div className="container">
        <Reveal className={faqStyles.header}>
          <span className="eyebrow">Parent FAQs</span>
          <h2>Questions before you choose? <span className="gradient-text">Start here.</span></h2>
          <p>Quick answers to the questions parents ask most before choosing a program.</p>
        </Reveal>
        <Reveal delay={70}><FAQ /></Reveal>
        <Reveal delay={110} className={faqStyles.footer}>
          <span>Still unsure what fits your child?</span>
          <Link href="/contact" className={faqStyles.footerLink}>Ask us directly <ArrowRight size={17}/></Link>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="final-cta section home-final-v619">
      <div className="final-cta__grid" />
      <CircuitPattern className="final-decor final-decor--circuit" />
      <NodeNetwork className="final-decor final-decor--nodes" />
      <div className="container final-cta__inner">
        <Reveal><span className="eyebrow">Not sure where to begin?</span><h2>Let’s find the right starting point <span>for your child.</span></h2><p>Tell us their grade, experience and interests. We’ll help you choose a first step that is challenging enough to help them grow and engaging enough to keep them curious.</p><div className="final-cta__actions"><Link className="button button--primary" href="/contact?source=home-final-cta&audience=Parent%20%2F%20Guardian&intent=Program%20guidance&cta=Find%20the%20Right%20Starting%20Point#enquiry">Find the Right Starting Point <ArrowRight size={18}/></Link><Link className="button button--outline" href="/programs#program-finder">Explore Programs</Link></div></Reveal>
        <Reveal className="final-cta__badge" delay={90}><BookOpen size={38}/><strong>Build curiosity.<br/>Create confidence.</strong><span>Future-ready skills for Grades 2–12</span></Reveal>
      </div>
    </section>
  );
}
