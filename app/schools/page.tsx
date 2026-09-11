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
  Route,
  Sparkles,
  Users,
  Wrench,
} from "@/components/Icons";
import { SectionHeader } from "@/components/SectionHeader";
import { ScrollProgressRail } from "@/components/ScrollProgressRail";
import { RealMediaCard } from "@/components/RealMediaCard";
import { Reveal } from "@/components/Reveal";
import { schoolMedia, schoolMilestoneMedia } from "@/data/realMedia";
import { institutions } from "@/data/institutions";
import { BITSAlumniCredential } from "@/components/BITSAlumniCredential";

export const metadata: Metadata = {
  title: "STEM, Robotics & AI Lab Setup for Schools",
  description: "STEM, robotics and AI lab setup for schools with grade-wise curriculum, student programs, teacher training, existing-lab activation and Composite Skill Lab support.",
  alternates: { canonical: "/schools" },
};

const schoolNeeds = [
  {
    icon: Robot,
    title: "School Tech & Robotics Lab",
    text: "Plan a hands-on technology space for STEM, electronics, robotics, physical computing, Coding and AI projects.",
    meta: "Lab planning · Hardware · Curriculum",
    tone: "teal",
  },
  {
    icon: Code,
    title: "Grade-wise Technology Programs",
    text: "Structured Coding, Robotics, AI and Maker learning that can run through timetable periods, clubs or activity programs.",
    meta: "Grades 2–12 · Projects · Reviews",
    tone: "blue",
  },
  {
    icon: Wrench,
    title: "Existing Lab Upgrade & ATL Activation",
    text: "Build on an ICT Lab, Maker Space or existing ATL through relevant equipment, projects, curriculum and student activation.",
    meta: "Audit · Upgrade · Activate",
    tone: "orange",
  },
  {
    icon: Graduation,
    title: "Composite Skill Lab Technology Support",
    text: "Support the STEM, electronics, mechatronics, Coding, AI and digital-technology component within a school’s wider Composite Skill Lab strategy.",
    meta: "Readiness mapping · Technology integration",
    tone: "purple",
  },
];

const labAudit = [
  {
    tag: "ICT / COMPUTER LAB",
    title: "Extend what already exists",
    text: "Use existing digital infrastructure for Computational Thinking, Coding, AI, digital creation and project work.",
  },
  {
    tag: "EXISTING ATL",
    title: "Activate tinkering and innovation",
    text: "Strengthen Robotics, electronics, sensors, prototyping, innovation projects and regular student use of the lab.",
  },
  {
    tag: "MAKER SPACE",
    title: "Assess tools and project readiness",
    text: "Map available equipment, electronics, fabrication, safety and curriculum needs before adding more infrastructure.",
  },
  {
    tag: "COMPOSITE SKILL LAB",
    title: "Map the technology component",
    text: "Plan relevant STEM and technology resources as one part of the school’s broader multi-sector skill-education requirement.",
  },
];

const schoolTechStrands = [
  { icon: Wrench, title: "Mechanics & Assembly" },
  { icon: Circuit, title: "Electronics & Robotics" },
  { icon: Code, title: "Coding & Computational Thinking" },
  { icon: Sparkles, title: "Artificial Intelligence" },
  { icon: Route, title: "IoT & Smart Systems" },
  { icon: Cube, title: "3D Design & Printing" },
];

const schoolStages = [
  {
    band: "Grades 2–5",
    title: "Explore & Make",
    tone: "purple",
    image: "/schools/learning-pathway/schools-stage-explore-make.webp",
    imageAlt: "Premium 3D EdTech visual of early robotics construction, paper circuits and block coding for younger learners.",
    items: ["Mechanics & simple construction", "Paper circuits & early electricity", "Block coding & physical computing", "3D design from Grade 5"],
  },
  {
    band: "Grades 6–8",
    title: "Build & Program",
    tone: "teal",
    image: "/schools/learning-pathway/schools-stage-build-program.webp",
    imageAlt: "Premium 3D EdTech visual of breadboard electronics, Arduino, ultrasonic radar, drone making and 3D printing.",
    items: ["Breadboard, Arduino & sensors", "Radar projects & smart builds", "Drone making & experimentation", "3D printing workflows"],
  },
  {
    band: "Grades 9–12",
    title: "Innovate & Specialise",
    tone: "orange",
    image: "/schools/learning-pathway/schools-stage-innovate-specialise.webp",
    imageAlt: "Premium 3D EdTech visual of advanced robotics, car-based projects, IoT and smart home automation.",
    items: ["Advanced robotics & car-based projects", "Arduino / ESP32 systems", "AI + IoT smart applications", "Home automation & real-world builds"],
  },
];

const schoolTrustPoints = [
  "NEP 2020-aligned experiential approach",
  "Hands-on, project-led learning",
  "Teacher training + implementation support",
  "Flexible timetable, club & lab models",
  "School partnerships across Delhi / NCR",
];

const schoolVoices = [
  {
    quote: "Our students eagerly look forward to Robotronix sessions. It’s amazing to see them build real-world tech projects with such confidence.",
    name: "Ms. Madhavi Goswami",
    role: "Principal",
    school: "Cambridge School, Srinivaspuri",
    image: "/schools/leaders/madhavi-goswami.webp",
    imagePosition: "center 54%",
  },
  {
    quote: "Robotronix is not just a vendor, they are partners in progress. Their curriculum complements our academic goals beautifully.",
    name: "Ms. Priti Parashar",
    role: "Principal",
    school: "Mother’s Dreamland Junior High School, DLF Ankur Vihar",
    image: "/schools/leaders/priti-parashar.webp",
    imagePosition: "center 38%",
  },
  {
    quote: "We have seen real impact—students are excited, teachers are supported, and parents are delighted. A game changer in school education.",
    name: "Principal",
    role: "School Leader",
    school: "NavBharti Convent School, Ghaziabad",
    image: "/schools/leaders/navbharti-principal.webp",
    imagePosition: "center 45%",
  },
  {
    quote: "Robotronix STEM programs sparked curiosity in students, promoting hands-on learning and exploring how things work.",
    name: "Ms. Neeru Mittal",
    role: "ATL Incharge",
    school: "S.R. DAV Public School, Dayanand Vihar",
    image: "/schools/leaders/neeru-mittal.webp",
    imagePosition: "center 42%",
  },
];

const schoolTrustLogos = institutions;

const implementation = [
  ["01", "Assess", "Grades, timetable, goals, existing labs, current equipment and school priorities."],
  ["02", "Design", "Curriculum, project scope, delivery model, hardware requirements and learning evidence."],
  ["03", "Set up", "Technology resources, kits, software, workspace planning and implementation readiness."],
  ["04", "Enable", "Teacher orientation, mentor support, lesson resources and practical troubleshooting."],
  ["05", "Activate & review", "Student sessions, projects, assessments, demonstrations and next-stage recommendations."],
];

const evidenceMedia = [
  schoolMedia[0],
  schoolMedia[3],
  schoolMedia[5],
  schoolMedia[6],
  schoolMilestoneMedia[1],
  schoolMilestoneMedia[3],
];

const schoolFaqs = [
  [
    "Can Robotronix™ work with our existing timetable and infrastructure?",
    "Yes. The program can be planned around grades, timetable periods, clubs, activity slots, existing labs, available equipment and the school’s desired outcomes.",
  ],
  [
    "Do you only set up labs?",
    "No. Robotronix™ can support the learning system around the lab as well—grade-wise curriculum, student sessions, hands-on projects, assessments, teacher enablement, showcases and implementation support.",
  ],
  [
    "Can you support an existing ATL or Maker Space?",
    "Yes. We can assess the current setup and help strengthen regular student use through Robotics, electronics, Coding, project pathways and relevant equipment. ATL is an Atal Innovation Mission program; Robotronix™ is an independent education provider and does not imply AIM affiliation or endorsement.",
  ],
  [
    "What does Composite Skill Lab technology support mean?",
    "CBSE Composite Skill Labs are intended for wider multi-sector skill education. Robotronix™ can support the STEM, electronics, mechatronics, Coding, AI and digital-technology component; schools should plan the complete lab against current CBSE requirements and their broader skill-education strategy.",
  ],
  [
    "Can you train teachers and support student showcases?",
    "Yes. Practical teacher enablement and project showcases can be included where relevant, alongside student programs and implementation support.",
  ],
];

export default function SchoolsPage() {
  return (
    <>
      <section className="schools-v6-hero site-hero-v692 site-hero-v692--schools">
        <div className="schools-v6-hero__glow schools-v6-hero__glow--one" aria-hidden="true" />
        <div className="schools-v6-hero__glow schools-v6-hero__glow--two" aria-hidden="true" />
        <div className="container site-hero-v692__grid">
          <Reveal className="schools-v6-hero__copy site-hero-v692__copy" variant="heading">
            <span className="eyebrow">ROBOTRONIX™ FOR SCHOOLS</span>
            <h1>
              Bring STEM, Robotics, Coding &amp; AI <span className="gradient-text">to Life in Your School.</span>
            </h1>
            <p>
              Robotronix™ helps schools plan and implement STEM, Robotics and AI labs, grade-wise technology programs, curriculum, kits, teacher training and ongoing project-led support.
            </p>
            <div className="schools-v686-credibility schools-v686-credibility--chips" aria-label="School education alignment and lab planning context">
              <span>NEP 2020</span>
              <span>NCF-SE 2023</span>
              <span>CBSE CT &amp; AI</span>
              <span>COMPOSITE SKILL LAB</span>
              <span>ATL / EXISTING LAB ACTIVATION</span>
            </div>
            <div className="schools-v6-hero__actions">
              <Link className="button button--school" href="/contact?source=schools-hero&audience=School%20%2F%20Institution&intent=School%20program%20%2F%20Tech%20Lab&cta=Plan%20a%20School%20Program#enquiry">
                Plan a School Program <ArrowRight size={18} />
              </Link>
              <Link className="button button--outline" href="#school-solutions">
                Explore School Solutions
              </Link>
            </div>
            <BITSAlumniCredential />
          </Reveal>

          <div className="schools-v686-hero-visual site-hero-v692__media" aria-label="Premium Robotronix™ school AI, STEM and Robotics lab environment">
            <div className="schools-v686-hero-visual__frame">
              <Image
                src="/hero/schools-ai-stem-robotics-lab-final-v689.webp"
                alt="Indian students and a teacher building a smart irrigation project in a modern school AI, STEM and Robotics lab with a drone, 3D printer and AI learning display"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 48vw"
              />

            </div>
            <div className="schools-v686-hero-visual__badge">
              <Sparkles size={17} />
              <span><b>AI • STEM • ROBOTICS • MAKING</b><small>Designed for real hands-on school learning</small></span>
            </div>
          </div>
        </div>
      </section>

      <section className="school-readiness-strip-v685" aria-labelledby="school-readiness-title">
        <div className="container">
          <div className="school-readiness-strip-v685__head">
            <div>
              <span className="eyebrow">SCHOOL READINESS · 2026–27</span>
              <h2 id="school-readiness-title">Key school priorities for 2026–27.</h2>
            </div>
            <div className="school-readiness-strip-v685__sources">
              <a href="https://cbseacademic.nic.in/web_material/Circulars/2026/13_Circular_2026.pdf" target="_blank" rel="noreferrer">CBSE Composite Skill Lab <ArrowRight size={14} /></a>
              <a href="https://cbseacademic.nic.in/web_material/CurriculumMain27/CTAI_Pri_2026-27.pdf" target="_blank" rel="noreferrer">CBSE CT &amp; AI Framework <ArrowRight size={14} /></a>
              <a href="https://cbseacademic.nic.in/skill-education-books.html" target="_blank" rel="noreferrer">CBSE Skill Education <ArrowRight size={14} /></a>
            </div>
          </div>
          <div className="school-readiness-strip-v685__grid">
            <article><b>NEP 2020</b><span>Experiential & skill-based learning</span></article>
            <article><b>NCF-SE 2023</b><span>Learning connected to application</span></article>
            <article><b>CBSE CT &amp; AI</b><span>Classes III–VIII · 2026–27</span></article>
            <article><b>KAUSHAL BODH</b><span>Classes VI–VIII · Mandatory</span></article>
            <article className="school-readiness-strip-v685__deadline"><b>COMPOSITE SKILL LAB</b><span>Existing affiliated schools · by 22 Aug 2027</span></article>
          </div>
          <p className="school-readiness-strip-v685__note">
            Framework references provide planning context only. Robotronix™ is an independent education provider and is not affiliated with or endorsed by CBSE, NCERT, NITI Aayog or Atal Innovation Mission. Schools should verify current requirements with the relevant authority.
          </p>
        </div>
      </section>

      <section className="section schools-v6-solutions" id="school-solutions">
        <div className="container">
          <SectionHeader
            eyebrow="What does your school need?"
            title={<>Start with the requirement. <span className="gradient-text">Build what fits.</span></>}
            text="Robotronix™ specialises in STEM, Robotics, Coding, AI and physical computing. Choose the support that matches your school’s current stage."
          />
          <div className="schools-v6-solution-grid schools-v6-solution-grid--four">
            {schoolNeeds.map(({ icon: Icon, title, text, meta, tone }) => (
              <article className={`schools-v6-solution-card schools-v6-solution-card--${tone}`} key={title}>
                <div><Icon size={28} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <small className="school-solution-meta-v685">{meta}</small>
              </article>
            ))}
          </div>

          <div className="school-tech-strands-v687" aria-label="Core AI and Robotics learning areas">
            <div className="school-tech-strands-v687__intro">
              <small>CORE TECHNOLOGY STRANDS</small>
              <strong>What students can learn, build and connect.</strong>
            </div>
            <div className="school-tech-strands-v687__grid">
              {schoolTechStrands.map(({ icon: Icon, title }) => (
                <span key={title}><Icon size={19} /><b>{title}</b></span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section school-lab-audit-v685">
        <div className="container school-lab-audit-v685__grid">
          <div className="school-lab-audit-v685__copy">
            <span className="eyebrow">ALREADY HAVE A LAB?</span>
            <h2>Start with a <span className="gradient-text">readiness audit.</span></h2>
            <p>
              Schools often already have useful infrastructure. Before adding more equipment, map what can be reused, what needs activation and what is genuinely missing.
            </p>
            <Link className="text-link" href="/contact?source=schools-hero&audience=School%20%2F%20Institution&intent=School%20program%20%2F%20Tech%20Lab&cta=Plan%20a%20School%20Program#enquiry">Discuss your current setup <ArrowRight size={17} /></Link>
          </div>
          <div className="school-lab-audit-v685__cards">
            {labAudit.map((item, index) => (
              <article key={item.tag}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><small>{item.tag}</small><h3>{item.title}</h3><p>{item.text}</p></div>
              </article>
            ))}
          </div>
        </div>
        <div className="container school-lab-audit-v685__atl-note">
          <Sparkles size={17} />
          <span>ATL is an Atal Innovation Mission initiative. Robotronix™ can support activation and learning programs in an existing ATL; this does not imply AIM affiliation, funding or authorization to designate a new lab as an ATL.</span>
          <a href="https://aim.gov.in/atl-guidelines-and-information.php" target="_blank" rel="noreferrer">AIM ATL guidance <ArrowRight size={14} /></a>
        </div>
      </section>

      <section className="section schools-v6-stages-section">
        <div className="container">
          <SectionHeader
            eyebrow="Grade-wise learning pathway"
            title={<>Technology learning that <span className="gradient-text">grows with students.</span></>}
            text="The exact curriculum can be adapted to the school, while the learning journey moves from exploration to building and then to deeper specialisation."
            align="center"
          />
          <div className="schools-v6-stage-grid">
            {schoolStages.map((stage) => (
              <article className={`schools-v6-stage-card schools-v6-stage-card--${stage.tone}`} key={stage.band}>
                <span>{stage.band}</span>
                <div className="schools-v688-stage-media">
                  <Image src={stage.image} alt={stage.imageAlt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                </div>
                <h3>{stage.title}</h3>
                <ul>{stage.items.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section schools-v6-process-section school-working-program-v685">
        <div className="container">
          <SectionHeader
            eyebrow="Not just a lab setup"
            title={<>From requirement to a <span className="gradient-text">working school program.</span></>}
            text="The value comes from connecting infrastructure, curriculum, educators, student activity and visible learning evidence—not from equipment sitting unused."
          />
          <ScrollProgressRail steps={["Assess", "Design", "Set up", "Enable", "Activate & review"]} ariaLabel="School technology implementation journey" />
          <div className="schools-v6-process-grid schools-v6-process-grid--five">
            {implementation.map(([n, t, d]) => <article key={n}><b>{n}</b><h3>{t}</h3><p>{d}</p></article>)}
          </div>
          <div className="school-working-program-v685__evidence">
            <span><Lightbulb size={18} /><b>Curriculum</b></span>
            <span><Circuit size={18} /><b>Hardware</b></span>
            <span><Users size={18} /><b>Teacher support</b></span>
            <span><Robot size={18} /><b>Student projects</b></span>
            <span><Graduation size={18} /><b>Assessments & showcases</b></span>
          </div>
        </div>
      </section>

      <section className="section schools-real-evidence-section school-evidence-v685">
        <div className="container">
          <SectionHeader
            eyebrow="Real school learning & outcomes"
            title={<>Learn. Build. Test. <span className="gradient-text">Present.</span></>}
            text="A compact view of real Robotronix™ sessions, project work, student demonstrations and challenge environments."
          />
          <div className="schools-real-evidence-grid school-evidence-v685__grid">
            {evidenceMedia.map((item, index) => (
              <RealMediaCard key={`${item.src}-${index}`} item={item} className={`schools-real-evidence-card schools-real-evidence-card--${index + 1}`} reveal revealDelay={index * 55} sizes="(max-width: 720px) 100vw, 33vw" />
            ))}
          </div>
          <div className="school-evidence-v685__proof" aria-label="Examples of visible learning evidence">
            <span>Projects</span><span>Assignments</span><span>Skill rubrics</span><span>Student demonstrations</span><span>Mentor review</span>
          </div>
        </div>
      </section>

      <section className="section schools-v6-teacher-section" id="teacher-enablement">
        <div className="container schools-v6-teacher-card">
          <div>
            <span className="eyebrow">TEACHER ENABLEMENT</span>
            <h2>Build capability <span className="gradient-text">inside the school.</span></h2>
            <p>
              Practical teacher enablement can help the school sustain technology learning beyond a one-time workshop or installation.
            </p>
            <Link href="/contact?source=schools-hero&audience=School%20%2F%20Institution&intent=School%20program%20%2F%20Tech%20Lab&cta=Plan%20a%20School%20Program#enquiry" className="text-link">Discuss Teacher Training <ArrowRight size={17} /></Link>
          </div>
          <div className="schools-v6-teacher-points">
            <span><Sparkles size={20} /><b>AI for educators</b><small>Responsible AI, lesson planning, productivity and classroom use.</small></span>
            <span><Code size={20} /><b>Coding & Robotics confidence</b><small>Hardware, coding, projects and practical troubleshooting.</small></span>
            <span><Users size={20} /><b>Project-based pedagogy</b><small>Design thinking, rubrics and student demonstrations.</small></span>
            <span><Route size={20} /><b>Implementation support</b><small>Lesson resources, project guidance and review.</small></span>
          </div>
        </div>
      </section>

      <section className="section school-trust-v687">
        <div className="container">
          <div className="school-trust-v687__head">
            <div>
              <span className="eyebrow">WHY SCHOOLS TRUST ROBOTRONIX™</span>
              <h2>Practical technology learning, <span className="gradient-text">built for school reality.</span></h2>
              <p>Strong curriculum matters, but so do teacher support, workable delivery and students who genuinely want to build.</p>
            </div>
            <div className="school-trust-v687__points">
              {schoolTrustPoints.map((point) => <span key={point}><Check size={16} />{point}</span>)}
            </div>
          </div>

          <div className="school-trust-v688__logo-heading">Trusted across schools &amp; learning communities</div>
          <div className="school-trust-v688__logo-marquee" aria-label="Schools and learning communities where Robotronix learning has been delivered">
            <div className="school-trust-v688__logo-track">
              {[...schoolTrustLogos, ...schoolTrustLogos].map((school, index) => (
                <div className="school-trust-v688__logo-item" key={`${school.name}-${index}`} aria-hidden={index >= schoolTrustLogos.length}>
                  <Image src={school.logo} alt={index < schoolTrustLogos.length ? `${school.name} logo` : ""} width={280} height={120} />
                </div>
              ))}
            </div>
          </div>

          <div className="school-voices-v688__head">
            <span className="eyebrow">WHAT SCHOOL LEADERS SAY</span>
            <h2>Trusted by educators. <span className="gradient-text">Driven by real impact.</span></h2>
            <p>Feedback from school leaders across Robotronix™ learning environments.</p>
          </div>
          <div className="school-voices-v688__grid">
            {schoolVoices.map((voice, index) => (
              <blockquote className={`school-voice-v688 school-voice-v688--${index + 1}`} key={`${voice.name}-${voice.school}`}>
                <div className="school-voice-v688__photo">
                  <Image src={voice.image} alt={`${voice.name}, ${voice.school}`} fill sizes="(max-width: 760px) 34vw, 190px" style={{ objectPosition: voice.imagePosition }} />
                </div>
                <div className="school-voice-v688__body">
                  <Sparkles size={18} />
                  <p>“{voice.quote}”</p>
                  <footer><strong>{voice.name}</strong><span>{voice.role}</span><small>{voice.school}</small></footer>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section schools-v6-faq-section">
        <div className="container schools-v6-faq-grid">
          <div>
            <span className="eyebrow">QUESTIONS SCHOOLS ASK</span>
            <h2>What school leaders usually want to know.</h2>
            <p>Every implementation is different. These answers clarify the general approach before a detailed discussion.</p>
          </div>
          <div className="schools-v6-faq-list">
            {schoolFaqs.map(([q, a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="section schools-v6-consultation-section" id="school-consultation">
        <div className="container schools-v6-consultation-grid">
          <div className="schools-v6-consultation-copy">
            <span className="eyebrow">REQUEST A SCHOOL CONSULTATION</span>
            <h2>Let&apos;s plan what <span className="gradient-text">fits your school.</span></h2>
            <p>Share a few basics and we&apos;ll continue on WhatsApp with a practical next step for your school.</p>
            <div className="schools-v6-consultation-points">
              <span><Check size={17} /> Existing-lab readiness</span>
              <span><Check size={17} /> Curriculum + implementation planning</span>
              <span><Check size={17} /> Student + teacher support</span>
            </div>
            <div className="schools-v686-consultation-note"><span>WhatsApp-first</span> No long application. We&apos;ll discuss details together.</div>
          </div>
          <div className="schools-v6-consultation-cta">
            <span className="schools-v6-consultation-cta__eyebrow">ONE ENQUIRY · RIGHT CONTEXT</span>
            <h3>Tell us what you&apos;re planning.</h3>
            <p>Our single enquiry page opens with the school context already selected, so you don&apos;t have to repeat where you came from.</p>
            <Link className="button button--school" href="/contact?source=schools-consultation&audience=School%20%2F%20Institution&intent=School%20program%20%2F%20Tech%20Lab&cta=Discuss%20a%20School%20Program#enquiry">
              Discuss a School Program <ArrowRight size={18} />
            </Link>
            <small>School program · Tech Lab · Teacher training · Existing-lab activation</small>
          </div>
        </div>
      </section>
    </>
  );
}
