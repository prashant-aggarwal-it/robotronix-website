import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Circuit, Code, Graduation, Lightbulb, Robot, Sparkles, Users, Wrench } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  CSRCapabilityCard,
  CSRFAQ,
  CSRModelCard,
  CSRPhotoPlaceholder,
  ImpactStats,
  ImplementationJourney,
  LearningStagePathway,
  PartnershipFlow,
  csrCapabilities,
} from "@/components/csr/CSRComponents";
import { site } from "@/data/site";
import { BITSAlumniCredential } from "@/components/BITSAlumniCredential";
import styles from "./CSRPage.module.css";

export const metadata: Metadata = {
  title: "CSR STEM Education & Robotics Programs in India",
  description: "CSR STEM education programs for schools in India with robotics and AI labs, curriculum, student learning, teacher training and end-to-end implementation support.",
  alternates: { canonical: "/csr-partnerships" },
};

const models = [
  {
    title: "Build a Tech Lab",
    text: "Create a permanent STEM, Robotics or AI learning space.",
    label: "CSR TECH LAB",
    description: "Completed school STEM / Robotics lab with active learning zones.",
    tone: "purple",
    image: "/real-images/schools-maker.webp",
    imageAlt: "Students working inside a practical school maker and robotics lab.",
  },
  {
    title: "Upgrade an Existing Lab",
    text: "Add relevant technology, learning kits and structured curriculum.",
    label: "LAB UPGRADE",
    description: "Students using Arduino and electronics inside an existing school lab.",
    tone: "teal",
    image: "/real-images/schools-electronics-v69.webp",
    imageAlt: "Students building an electronics project with sensors and circuit components in a school lab.",
  },
  {
    title: "Sponsor Student Learning",
    text: "Run structured STEM programs even where a permanent lab isn’t required.",
    label: "STUDENT PROGRAM",
    description: "Students collaboratively working on a guided STEM project.",
    tone: "orange",
    image: "/real-images/schools-hands-on.webp",
    imageAlt: "School students collaborating on a guided hands-on STEM project.",
  },
  {
    title: "Scale Across Schools",
    text: "Build a repeatable STEM program for multiple beneficiary schools.",
    label: "MULTI-SCHOOL",
    description: "Multi-school implementation and hands-on learning collage.",
    tone: "pink",
    image: "/real-images/about-learning-main-v69.webp",
    imageAlt: "A group of students participating in structured hands-on learning suitable for scaled school programs.",
  },
] as const;

const differentiators = [
  { icon: Code, title: "Technology Expertise", text: "Coding, electronics, robotics, AI and IoT under one program." },
  { icon: Lightbulb, title: "Hands-on by Design", text: "Students learn through building, testing and solving." },
  { icon: Circuit, title: "Hardware + Learning Together", text: "Equipment is connected to curriculum and meaningful projects." },
  { icon: Wrench, title: "Support Beyond Installation", text: "Training and implementation help keep the lab active." },
] as const;

export default function CSRPartnershipsPage() {
  return (
    <div className={styles.page}>
      <section className={`${styles.hero} site-hero-v692 site-hero-v692--csr`}>
        <div className={`container site-hero-v692__grid`}>
          <Reveal variant="soft" className={`${styles.heroCopy} site-hero-v692__copy`}>
            <span className="eyebrow">CSR • STEM • AI • ROBOTICS</span>
            <h1>Turn CSR investment into <span className="gradient-text">hands-on learning.</span></h1>
            <p>Partner with Robotronix™ for CSR STEM education implementation in schools—from Robotics and AI labs, learning kits and curriculum to student programs, teacher training and ongoing activation.</p>
            <div className={`${styles.heroActions} site-hero-v692__actions`}>
              <Link className="button button--primary" href="/contact?source=csr&audience=CSR%20%2F%20NGO%20%2F%20Organisation&intent=CSR%20%2F%20NGO%20partnership&cta=Design%20a%20CSR%20Initiative#enquiry">Design a CSR Initiative <ArrowRight size={18} /></Link>
              <a className="button button--outline" href={site.whatsappHref} target="_blank" rel="noreferrer">Talk to Us</a>
            </div>
            <BITSAlumniCredential />
            <div className={styles.heroTrust} aria-label="CSR partners we work with">
              <span>Corporates</span><span>Foundations</span><span>NGOs</span><span>Education Initiatives</span>
            </div>
          </Reveal>

          <Reveal delay={90} variant="scale" className={`${styles.heroVisual} site-hero-v692__media`}>
            <CSRPhotoPlaceholder label="CSR STEM PROGRAM" description="Students in a modest school classroom learning through mechanics, circuits, robotics and hands-on STEM projects with teacher guidance." ratio="5 / 4" className={styles.heroPhoto} src="/csr/csr-government-school-stem-hero-v689.webp" alt="Indian school students in a modest classroom building robotics, mechanics and paper-circuit projects with teacher guidance as part of a CSR STEM learning program." priority />
            <span className={`${styles.floatTag} ${styles.floatTagOne}`}><Robot size={16} /> STEM Labs</span>
            <span className={`${styles.floatTag} ${styles.floatTagTwo}`}><Graduation size={16} /> Teacher Training</span>
            <span className={`${styles.floatTag} ${styles.floatTagThree}`}><Sparkles size={16} /> Student Projects</span>
          </Reveal>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSoft}`}>
        <div className="container">
          <SectionHeader
            eyebrow="What we deliver"
            title={<>Everything needed to make a <span className="gradient-text">STEM initiative work.</span></>}
            text="We do more than supply equipment. The learning model connects technology, curriculum, teachers and students so resources become active learning." 
          />
          <div className={styles.capabilityGrid}>
            {csrCapabilities.map((item, index) => (
              <Reveal key={item.title} delay={index * 45} variant="soft"><CSRCapabilityCard {...item} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.journeyIntro}>
            <div>
              <span className="eyebrow">Implementation Journey</span>
              <h2>From CSR idea to <span className="gradient-text">active classroom.</span></h2>
              <p>One partner. A complete implementation journey.</p>
            </div>
            <span className={styles.journeyBadge}>Single school → repeatable multi-school model</span>
          </div>
          <Reveal variant="soft"><ImplementationJourney /></Reveal>
          <p className={styles.journeySupport}>We can support a single-school intervention or design a repeatable model for multiple schools.</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionCool}`}>
        <div className="container">
          <SectionHeader
            eyebrow="Age / grade aligned"
            title={<>Learning that <span className="gradient-text">grows with the child.</span></>}
            text="Different ages need different technology experiences. Programs are adapted to learner readiness, school context and CSR objectives."
          />
          <LearningStagePathway />
          <div className={styles.boardLine}><span>CBSE</span><span>State Boards</span><span>School-specific requirements</span></div>
        </div>
      </section>

      <section id="csr-models" className={styles.section}>
        <div className="container">
          <SectionHeader
            eyebrow="CSR engagement models"
            title={<>One CSR goal. <span className="gradient-text">Multiple ways to deliver it.</span></>}
            text="Choose the intervention model that fits the schools, infrastructure and scale of your initiative."
          />
          <div className={styles.modelsGrid}>
            {models.map((model, index) => <Reveal key={model.title} delay={index * 55} variant="soft"><CSRModelCard {...model} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionWarm}`}>
        <div className={`container ${styles.partnershipGrid}`}>
          <Reveal variant="soft"><PartnershipFlow /></Reveal>
          <Reveal delay={70} variant="soft" className={styles.partnerCopy}>
            <span className="eyebrow">Partnership model</span>
            <h2>We fit into your existing <span className="gradient-text">CSR ecosystem.</span></h2>
            <p>Robotronix™ can participate as the STEM, Robotics, AI and technology implementation partner while your corporate, foundation or NGO structure remains intact.</p>
            <div className={styles.partnerNote}>
              <span>Already have an NGO partner?</span>
              <h3>Perfect. We can plug into the initiative.</h3>
              <p>We bring the curriculum, technology, kits, training and classroom implementation.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.whyGrid}`}>
          <Reveal variant="scale"><CSRPhotoPlaceholder label="REAL ROBOTRONIX™ CLASSROOM" description="Authentic Robotronix™ classroom photograph showing students, facilitator and physical projects." ratio="4 / 3" className={styles.whyPhoto} src="/real-images/demo-learning-v69.webp" alt="Robotronix students working together on an electronics and coding project in a real classroom." /></Reveal>
          <Reveal delay={60} variant="soft" className={styles.whyCopy}>
            <span className="eyebrow">Why Robotronix™</span>
            <h2>Built in classrooms. <span className="gradient-text">Not just planned on paper.</span></h2>
            <div className={styles.whyList}>
              {differentiators.map(({ icon: Icon, title, text }) => (
                <article className={styles.whyItem} key={title}><span><Icon size={21} /></span><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSoft}`}>
        <div className="container">
          <div className={styles.impactHeader}>
            <div><span className="eyebrow">Impact</span><h2>From resources delivered to <span className="gradient-text">learning activated.</span></h2></div>
            <p>Verified impact values can be inserted here as reporting data is finalised. No placeholder numbers are published.</p>
          </div>
          <ImpactStats />
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.faqGrid}`}>
          <div className={styles.faqCopy}><span className="eyebrow">CSR FAQs</span><h2>Practical questions, <span className="gradient-text">clear answers.</span></h2><p>Short answers to the questions most CSR, NGO and school teams ask before implementation.</p></div>
          <CSRFAQ />
        </div>
      </section>

      <section className={styles.finalCta}>
        <div className={`container ${styles.finalInner}`}>
          <div className={styles.finalCopy}>
            <span>Design the intervention</span>
            <h2>What change do you want to create?</h2>
            <p>Tell us the schools, communities or learners you want to support. We&apos;ll help shape the right STEM, AI, Coding or Robotics intervention around your goals.</p>
          </div>
          <div className={styles.finalActions}>
            <Link className={styles.finalPrimary} href="/contact?source=csr&audience=CSR%20%2F%20NGO%20%2F%20Organisation&intent=CSR%20%2F%20NGO%20partnership&cta=Design%20a%20CSR%20Initiative#enquiry">Design a CSR Initiative <ArrowRight size={18} /></Link>
            <a className={styles.finalSecondary} href={site.whatsappHref} target="_blank" rel="noreferrer">Discuss Your Requirement</a>
          </div>
        </div>
        <div className={`container ${styles.finalLine}`}>Labs • Kits • Curriculum • Teacher Training • Student Programs</div>
      </section>
    </div>
  );
}
