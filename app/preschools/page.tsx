import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Chart,
  Check,
  Cube,
  Graduation,
  Lightbulb,
  MessageCircle,
  Palette,
  Route,
  Sparkles,
  Users,
  Wrench,
} from "@/components/Icons";
import { institutions } from "@/data/institutions";
import { site } from "@/data/site";
import { BITSAlumniCredential } from "@/components/BITSAlumniCredential";
import styles from "./PreschoolsPage.module.css";

export const metadata: Metadata = {
  title: "Preschool STEM Program & Robotics Readiness",
  description: "Hands-on preschool STEM program for ages 2–6 with building, simple machines, sequencing and early robotics readiness for Playgroup, Nursery, LKG and UKG.",
  alternates: { canonical: "/preschools" },
};


const skillAreas: {
  title: string;
  text: string;
  tone: "blue" | "yellow" | "pink" | "green" | "purple";
  image: string;
  alt: string;
  bullets: string[];
}[] = [
  {
    title: "Thinking Skills",
    text: "Children learn to observe, compare, recognise patterns and solve simple problems.",
    tone: "blue",
    image: "/preschools/skill-thinking-clean.webp",
    alt: "Happy lightbulb visual representing thinking skills",
    bullets: ["Observe carefully", "Sort & compare", "Recognise patterns"],
  },
  {
    title: "Physical Skills",
    text: "Building activities strengthen fine-motor control, hand-eye coordination and balance.",
    tone: "yellow",
    image: "/preschools/skill-physical-clean.webp",
    alt: "Colorful gears representing physical and motor skills",
    bullets: ["Fine-motor control", "Finger strength", "Hand-eye coordination"],
  },
  {
    title: "Social-Emotional",
    text: "Shared activities help children develop confidence, cooperation and persistence.",
    tone: "pink",
    image: "/preschools/skill-social-clean.webp",
    alt: "Colorful social skills illustration",
    bullets: ["Confidence", "Cooperation", "Self-expression"],
  },
  {
    title: "Language Skills",
    text: "Children talk about what they made, what they noticed and what they want to try next.",
    tone: "green",
    image: "/preschools/skill-language-clean.webp",
    alt: "Speech bubbles representing language skills",
    bullets: ["Listening & speaking", "Storytelling", "Naming & describing"],
  },
  {
    title: "Creative Skills",
    text: "Open-ended materials support imagination, design ideas and visual thinking.",
    tone: "purple",
    image: "/preschools/skill-creative-clean.webp",
    alt: "Colorful block illustration representing creative skills",
    bullets: ["Imagination", "Designing ideas", "Visual thinking"],
  },
];

const learningTools = [
  {
    no: "01",
    icon: Cube,
    title: "Build & Create",
    text: "Structures, towers and imaginative models.",
    tone: "blue",
    image: "/preschools/tool-build-create.webp",
    alt: "Colorful toy block castle for preschool build and create learning",
  },
  {
    no: "02",
    icon: Wrench,
    title: "Move & Discover",
    text: "Gears, wheels, simple machines and motion.",
    tone: "yellow",
    image: "/preschools/tool-move-discover.webp",
    alt: "Toy gear car for preschool STEM motion and mechanics",
  },
  {
    no: "03",
    icon: MessageCircle,
    title: "Imagine & Express",
    text: "Stories, emotions, characters and purposeful play.",
    tone: "pink",
    image: "/preschools/tool-imagine-express.webp",
    alt: "Playful emotion blocks and story cards",
  },
  {
    no: "04",
    icon: Sparkles,
    title: "Shapes & Design",
    text: "Patterns, symmetry, spatial thinking and 3D ideas.",
    tone: "green",
    image: "/preschools/tool-shapes-design.webp",
    alt: "Colorful magnetic tile castle used for preschool shapes and design",
  },
  {
    no: "05",
    icon: Route,
    title: "Coding Adventures",
    text: "Directions, sequences, logic and route challenges.",
    tone: "purple",
    image: "/preschools/tool-coding-adventures.webp",
    alt: "Cute preschool coding robot bee with arrow path cards",
  },
];

const stages = [
  {
    no: "01",
    level: "Playgroup",
    cue: "Explore",
    verbs: "Touch · Stack · Match · Sort · Name",
    text: "Discover through guided play and sensory exploration.",
    tone: "pink",
    image: "/preschools/stage-playgroup.webp",
    alt: "Colorful toy block set for playgroup exploration",
  },
  {
    no: "02",
    level: "Nursery",
    cue: "Connect",
    verbs: "Copy · Arrange · Compare · Build · Tell",
    text: "Recognise patterns, relationships and simple ideas.",
    tone: "yellow",
    image: "/preschools/stage-nursery.webp",
    alt: "Glossy colorful blocks composition for nursery level preschool learning",
  },
  {
    no: "03",
    level: "LKG",
    cue: "Solve",
    verbs: "Predict · Sequence · Test · Change · Explain",
    text: "Make choices and solve guided challenges.",
    tone: "green",
    image: "/preschools/stage-lkg.webp",
    alt: "Colorful gears and construction elements for LKG problem solving",
  },
  {
    no: "04",
    level: "UKG",
    cue: "Think Further",
    verbs: "Plan · Create · Improve · Find Another Way",
    text: "Build greater independence and purposeful problem-solving.",
    tone: "purple",
    image: "/preschools/stage-ukg.webp",
    alt: "Toy engineering car for UKG design and thinking",
  },
];

const sessionFlow = [
  { no: "01", title: "Warm-Up", text: "Get curious and ready to explore.", tone: "pink", image: "/preschools/session-warmup.webp", alt: "Colorful curiosity lightbulb graphic" },
  { no: "02", title: "Theme / Story", text: "Introduce the idea through a relatable hook.", tone: "yellow", image: "/preschools/session-story.webp", alt: "Colorful open story book graphic" },
  { no: "03", title: "Hands-On Activity", text: "Build, arrange, test or create.", tone: "green", image: "/preschools/session-hands.webp", alt: "Colorful blocks and hands-on activity graphic" },
  { no: "04", title: "Explore & Test", text: "Try possibilities and notice what changes.", tone: "blue", image: "/preschools/session-explore.webp", alt: "Colorful magnifying glass exploration graphic" },
  { no: "05", title: "Connect", text: "Link learning to a simple real-world idea.", tone: "yellow", image: "/preschools/session-connect.webp", alt: "Colorful globe and real-world connection graphic" },
  { no: "06", title: "Share", text: "Children explain what they discovered.", tone: "pink", image: "/preschools/session-share.webp", alt: "Colorful speech bubbles sharing graphic" },
];

const partnershipModels = [
  {
    icon: Users,
    title: "In-School Program",
    text: "Structured Little Innovators sessions delivered at your preschool.",
    bullets: ["Facilitator-led sessions", "Curriculum & activities", "Learning resources"],
    tone: "blue",
    image: "/preschools/partnership-in-school-clean.webp",
    alt: "Female STEM trainer guiding preschool children during a structured in-school STEM session",
  },
  {
    icon: Graduation,
    title: "Teacher Training + Program Setup",
    text: "We train your educators and help establish a ready-to-run early STEM program.",
    bullets: ["Teacher orientation", "Activity framework", "Implementation support"],
    tone: "green",
    image: "/preschools/partnership-teacher-training-clean.webp",
    alt: "Female STEM trainer demonstrating preschool STEM resources to a female preschool teacher",
  },
  {
    icon: Sparkles,
    title: "Activity Day / Demo Workshop",
    text: "A high-engagement STEM experience for children, parents and school events.",
    bullets: ["STEM activity days", "Open houses", "Parent engagement"],
    tone: "pink",
    image: "/preschools/partnership-activity-day-clean.webp",
    alt: "Three preschool children engaged in a colorful hands-on STEM activity day",
  },
];

const realWorkSlots = [
  {
    tag: "REAL MOMENT 01",
    title: "Hands-On Building & Exploration",
    note: "Children build and explore with age-appropriate resources in guided classroom sessions.",
    image: "/preschools/real-moment-01-clean.webp",
    alt: "Children working with construction kits in a Robotronix classroom",
  },
  {
    tag: "REAL MOMENT 02",
    title: "Focused Problem-Solving",
    note: "Students test ideas, make changes and learn through active doing rather than passive watching.",
    image: "/preschools/real-moment-02-clean.webp",
    alt: "Young learner focused on building a model during a Robotronix session",
  },
  {
    tag: "REAL MOMENT 03",
    title: "Pride in What They Create",
    note: "Children feel ownership and confidence when they complete and present a model they made themselves.",
    image: "/preschools/real-moment-03-clean.webp",
    alt: "Young learner proudly showing a tall finished construction model",
  },
];

const partnerProofs = [
  {
    icon: BookOpen,
    title: "Structured Program",
    text: "Thoughtfully planned activities, not disconnected one-off tasks.",
    tone: "purple",
    image: "/preschools/proof-structured.webp",
  },
  {
    icon: Users,
    title: "Age-Adaptive Learning",
    text: "The challenge grows with the child’s developmental readiness.",
    tone: "blue",
    image: "/preschools/proof-adaptive.webp",
  },
  {
    icon: Cube,
    title: "Hands-On, Low-Screen",
    text: "Children learn through building, exploring, talking and trying.",
    tone: "yellow",
    image: "/preschools/proof-hands.webp",
  },
  {
    icon: Chart,
    title: "A Pathway That Grows",
    text: "Early STEM can lead naturally toward robotics, coding, maker learning and future skills.",
    tone: "green",
    image: "/preschools/proof-pathway.webp",
  },
];

const selectedPartners = institutions.filter((item) =>
  [
    "Peek-a-Boo Preschool",
    "DD Blessings School",
    "Cambridge School, Srinivaspuri",
    "Mother's Dreamland Junior High School",
    "Queen Global International School",
    "Salwan Education Trust",
    "Holy Trinity School",
  ].includes(item.name),
);

const scrollingPartners = [...selectedPartners, ...selectedPartners];

const preschoolWhatsapp = `https://wa.me/918595772008?text=${encodeURIComponent(
  "Hi Robotronix, I would like to discuss the Little Innovators preschool STEM program for our school.",
)}`;

export default function PreschoolsPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroGlowOne} aria-hidden="true" />
        <div className={styles.heroGlowTwo} aria-hidden="true" />
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}><Sparkles size={17} /> PRESCHOOL STEM · AGES 2–6</span>
            <h1>
              Little <span>Innovators</span>
            </h1>
            <p className={styles.heroSubline}>Play. Build. Discover.</p>
            <p className={styles.heroLead}>
              A hands-on preschool STEM program with building, simple machines, sequencing and robotics readiness for Playgroup, Nursery, LKG and UKG — joyful for children and practical for preschool leaders.
            </p>
            <div className={styles.heroPills} aria-label="Little Innovators program qualities">
              <span><Check size={15} /> Hands-on</span>
              <span><Check size={15} /> Age-adaptive</span>
              <span><Check size={15} /> Preschool-friendly</span>
            </div>
            <div className={styles.heroActions}>
              <Link href="#preschool-consultation" className="button button--primary">Plan a Preschool Demo <ArrowRight size={18} /></Link>
              <a href={preschoolWhatsapp} target="_blank" rel="noreferrer" className="button button--outline">Talk to Us <MessageCircle size={18} /></a>
            </div>
            <BITSAlumniCredential />
            <p className={styles.heroMicro}>Structured learning · Playful delivery · Flexible partnership formats</p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroPhotoFrame}>
              <Image
                src="/preschools/hero-wide.webp"
                alt="Teacher and young children exploring blocks, gears and early STEM tools together"
                fill
                priority
                sizes="(max-width: 850px) 92vw, 48vw"
              />
              <div className={styles.heroPhotoShade} aria-hidden="true" />
            </div>
            <div className={styles.heroMetaRow} aria-label="Little Innovators highlights">
              <div className={styles.heroAgeMeta}><span>AGES</span><strong>2–6</strong><small>Playgroup · Nursery · LKG · UKG</small></div>
              <div className={styles.heroMiniMeta}><Cube size={18} /><span><b>Build</b><small>Hands-on making</small></span></div>
              <div className={styles.heroMiniMeta}><Route size={18} /><span><b>Sequence</b><small>Early coding logic</small></span></div>
              <div className={styles.heroMiniMeta}><Sparkles size={18} /><span><b>Discover</b><small>Curiosity first</small></span></div>
            </div>
          </div>
        </div>
        <div className={styles.heroRibbon}>
          <div className="container">
            <span>Little hands.</span><b>Big ideas.</b><span>Brighter beginnings.</span>
          </div>
        </div>
      </section>

      <section className={styles.foundationSection}>
        <div className="container">
          <div className={styles.foundationTop}>
            <div className={styles.sectionIntro}>
              <span className={styles.kicker}>WHY EARLY STEM?</span>
              <h2>Big learning <span>begins early.</span></h2>
              <p>Early STEM is not about teaching complex technology. It helps children explore, think, create, communicate and grow through hands-on experiences.</p>
            </div>
            <div className={styles.foundationVisual}>
              <div className={styles.foundationPhotoFrame}>
                <Image
                  src="/preschools/little-innovators-hero.webp"
                  alt="Child smiling while building with large colorful blocks"
                  fill
                  sizes="(max-width: 850px) 92vw, 40vw"
                />
              </div>
              <div className={styles.foundationTraits}>
                <article className={styles.foundationTraitCard}>
                  <span className={styles.foundationTraitIcon}><Cube size={18} /></span>
                  <div><b>Hands-on first</b><small>Build, move, test and explore</small></div>
                </article>
                <article className={styles.foundationTraitCard}>
                  <span className={styles.foundationTraitIcon}><MessageCircle size={18} /></span>
                  <div><b>Talk + think</b><small>Language grows with exploration</small></div>
                </article>
                <article className={styles.foundationTraitCard}>
                  <span className={styles.foundationTraitIcon}><Sparkles size={18} /></span>
                  <div><b>Joyful engagement</b><small>Purposeful play keeps attention high</small></div>
                </article>
              </div>
            </div>
          </div>
          <div className={styles.skillGrid}>
            {skillAreas.map((item) => (
              <article className={`${styles.skillCard} ${styles[`tone_${item.tone}`]}`} key={item.title}>
                <div className={styles.skillArt}>
                  <Image src={item.image} alt={item.alt} width={180} height={140} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <ul className={styles.skillList}>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}><Check size={14} /> {bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className={styles.foundationStatement}>
            <Lightbulb size={23} />
            <strong>A joyful foundation for thinking, confidence and future-ready learning.</strong>
          </div>
        </div>
      </section>

      <section className={styles.toolsSection}>
        <div className="container">
          <div className={styles.sectionIntroCenter}>
            <span className={styles.kicker}>LEARNING TOOLS IN ACTION</span>
            <h2>Five ways children <span>explore, create and discover.</span></h2>
            <p>The tools support the learning. The guided questions, challenges and conversations make the experience meaningful.</p>
          </div>
          <div className={styles.toolGrid}>
            {learningTools.map((item) => {
              const Icon = item.icon;
              return (
                <article className={`${styles.toolCard} ${styles[`tone_${item.tone}`]}`} key={item.no}>
                  <div className={styles.toolMedia}>
                    <Image src={item.image} alt={item.alt} fill sizes="(max-width: 620px) 92vw, (max-width: 1100px) 30vw, 18vw" />
                  </div>
                  <div className={styles.toolBody}>
                    <span className={styles.toolIcon}><Icon size={28} /></span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.growthSection}>
        <div className="container">
          <div className={styles.growthHeader}>
            <div>
              <span className={styles.kicker}>AGE-ADAPTIVE LEARNING</span>
              <h2>Same tools. <span>Deeper thinking.</span></h2>
            </div>
          </div>

          <div className={styles.stageGrid}>
            {stages.map((stage) => (
              <article className={`${styles.stageCard} ${styles[`tone_${stage.tone}`]}`} key={stage.level}>
                <div className={styles.stageTop}><span>{stage.level}</span></div>
                <strong className={styles.stageCue}>{stage.cue}</strong>
                <div className={styles.stageVisual}>
                  <Image src={stage.image} alt={stage.alt} fill sizes="(max-width: 620px) 88vw, (max-width: 850px) 45vw, 22vw" />
                </div>
                <small>{stage.verbs}</small>
                <p>{stage.text}</p>
              </article>
            ))}
          </div>
          <div className={styles.growthFooter}>
            <Chart size={24} /> <span><b>The child grows. The challenge grows.</b> The same learning tools can support different goals at different developmental stages.</span>
          </div>
        </div>
      </section>

      <section className={styles.programSection}>
        <div className="container">
          <div className={styles.sectionIntroCenter}>
            <span className={styles.kicker}>HOW THE PROGRAM WORKS</span>
            <h2>Simple. Structured. <span>Preschool-friendly.</span></h2>
            <p>Short, age-appropriate experiences fit naturally into the preschool routine and keep children actively involved.</p>
          </div>

          <div className={styles.programTopGrid}>
            <article className={styles.formatCard}>
              <div className={styles.formatIcon}><Cube size={34} /></div>
              <div>
                <h3>Class Format</h3>
                <ul>
                  <li><Check size={16} /> Age-appropriate hands-on sessions</li>
                  <li><Check size={16} /> Individual + small-group activities</li>
                  <li><Check size={16} /> Theme-based learning</li>
                  <li><Check size={16} /> Guided by a trained facilitator</li>
                </ul>
              </div>
            </article>
            <article className={styles.approachCard}>
              <h3>Our Teaching Approach</h3>
              <div>
                <span><Lightbulb size={22} /><b>Learn by Doing</b></span>
                <span><Wrench size={22} /><b>Build & Discover</b></span>
                <span><Palette size={22} /><b>Explore & Express</b></span>
                <span><Users size={22} /><b>Play with Purpose</b></span>
              </div>
            </article>
          </div>

          <div className={styles.sessionWrap}>
            <div className={styles.sessionTitle}><BookOpen size={24} /><h3>What happens in a session?</h3></div>
            <div className={styles.sessionFlow}>
              {sessionFlow.map((step) => (
                <article key={step.no} className={styles[`session_${step.tone}`]}>
                  <span className={styles.sessionStep}>{step.no}</span>
                  <div className={styles.sessionGraphic}>
                    <Image src={step.image} alt={step.alt} width={150} height={100} />
                  </div>
                  <strong>{step.title}</strong>
                  <small>{step.text}</small>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.programSnapshot}>
            <div className={styles.programSnapshotMedia}>
              <Image src="/preschools/program-snapshot-photo.webp" alt="Three children enjoying a hands-on Robotronix preschool session" fill sizes="(max-width: 850px) 92vw, 44vw" />
            </div>
            <div className={styles.programSnapshotCopy}>
              <span className={styles.kicker}>IN THE CLASSROOM</span>
              <h3>Structured learning. <span>Joyful experience.</span></h3>
              <p>Every session blends curiosity, conversation, building and guided discovery so children stay actively involved while learning with purpose.</p>
              <div className={`${styles.ctaMeta} ${styles.programMetaGrid}`}>
                <span><Check size={15} /> Short Sessions</span>
                <span><Check size={15} /> Group-Friendly</span>
                <span><Check size={15} /> Mostly Screen-Free</span>
                <span><Check size={15} /> Easy to Integrate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.realWorkSection}>
        <div className="container">
          <div className={styles.realWorkHeader}>
            <div className={styles.realWorkHeading}>
              <span className={styles.kicker}>REAL CLASSROOM MOMENTS</span>
              <h2>See Little Innovators <span>in action.</span></h2>
            </div>
            <div className={styles.realWorkIntro}>
              <p>Real moments from our hands-on sessions — children building, testing ideas and proudly sharing what they create.</p>
              <div className={styles.realWorkChips}>
                <span><Check size={14} /> Real students</span>
                <span><Check size={14} /> Hands-on sessions</span>
                <span><Check size={14} /> Build · Test · Share</span>
              </div>
            </div>
          </div>
          <div className={styles.realWorkGrid}>
            {realWorkSlots.map((slot) => (
              <article className={styles.photoPlaceholder} key={slot.title}>
                <div className={styles.placeholderArt}>
                  <Image src={slot.image} alt={slot.alt} fill sizes="(max-width: 850px) 92vw, 30vw" />
                </div>
                <div className={styles.placeholderCopy}>
                  <span>{slot.tag}</span>
                  <h3>{slot.title}</h3>
                  <p>{slot.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.modelsSection}>
        <div className="container">
          <div className={styles.sectionIntroCenter}>
            <span className={styles.kicker}>PRESCHOOL PARTNERSHIP OPTIONS</span>
            <h2>Choose what works <span>for your preschool.</span></h2>
            <p>Flexible ways to introduce structured, hands-on early STEM into your learning environment.</p>
          </div>
          <div className={styles.modelGrid}>
            {partnershipModels.map((model, index) => {
              const Icon = model.icon;
              return (
                <article className={`${styles.modelCard} ${styles[`tone_${model.tone}`]}`} key={model.title}>
                  <div className={styles.modelNumber}>0{index + 1}</div>
                  <div className={styles.modelMedia}>
                    <Image src={model.image} alt={model.alt} fill sizes="(max-width: 850px) 92vw, 30vw" />
                  </div>
                  <span className={styles.modelIcon}><Icon size={30} /></span>
                  <h3>{model.title}</h3>
                  <p>{model.text}</p>
                  <ul>{model.bullets.map((bullet) => <li key={bullet}><Check size={16} />{bullet}</li>)}</ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.partnerSection}>
        <div className="container">
          <div className={styles.partnerIntro}>
            <div>
              <span className={styles.kicker}>WHY ROBOTRONIX™</span>
              <h2>A learning partner, <span>not just a kit provider.</span></h2>
            </div>
            <p>We combine structured learning, hands-on resources and guided implementation so early STEM becomes meaningful for young children.</p>
          </div>
          <div className={styles.partnerProofGrid}>
            {partnerProofs.map((item) => (
              <article key={item.title} className={styles[`proof_${item.tone}`]}>
                <div className={styles.proofGraphic}>
                  <Image src={item.image} alt="" width={180} height={118} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className={styles.logoPanel}>
            <p>Selected schools & learning communities we work with</p>
            <div className={styles.logoMarquee}>
              <div className={styles.logoTrack}>
                {scrollingPartners.map((partner, index) => (
                  <div className={styles.logoItem} key={`${partner.name}-${index}`}>
                    <Image src={partner.logo} alt={`${partner.name} logo`} width={220} height={100} />
                  </div>
                ))}
              </div>
            </div>
            <small>and other schools and learning communities</small>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection} id="preschool-consultation">
        <div className={`container ${styles.ctaCard}`}>
          <div className={styles.ctaDecor} aria-hidden="true"><i /><i /><i /></div>
          <div>
            <span className={styles.ctaEyebrow}>LITTLE INNOVATORS · PRESCHOOL PARTNERSHIPS</span>
            <h2>Ready to bring <span>Little Innovators</span> to your preschool?</h2>
            <p>Tell us your age groups, number of children and preferred format. We’ll suggest a practical starting model for your school.</p>
            <div className={styles.ctaMeta}>
              <span><Check size={15} /> Playgroup–UKG</span>
              <span><Check size={15} /> In-school or teacher-led</span>
              <span><Check size={15} /> Delhi / NCR + custom engagements</span>
            </div>
          </div>
          <div className={styles.ctaActions}>
            <a href={preschoolWhatsapp} target="_blank" rel="noreferrer" className="button button--light">WhatsApp / Call {site.phoneDisplay} <ArrowRight size={18} /></a>
            <Link href="/contact?source=preschool&audience=Preschool&intent=Preschool%20STEM%20program&cta=Send%20a%20School%20Enquiry#enquiry" className="button button--ghost-light">Send a School Enquiry</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
