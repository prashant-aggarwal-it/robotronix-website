import Image from "next/image";
import type { ComponentType, CSSProperties, SVGProps } from "react";
import { ArrowRight, BookOpen, Chart, Circuit, Code, Cube, Graduation, Lightbulb, Robot, Route, Sparkles, Users, Wrench } from "@/components/Icons";
import styles from "./CSRComponents.module.css";

type IconType = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

export function CSRPhotoPlaceholder({
  label,
  description,
  ratio = "4 / 3",
  className = "",
  src,
  alt,
  priority = false,
}: {
  label: string;
  description: string;
  ratio?: string;
  className?: string;
  src?: string;
  alt?: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <figure
        className={`${styles.photoVisual} ${className}`}
        style={{ aspectRatio: ratio }}
        data-protected-asset
      >
        <Image
          src={src}
          alt={alt ?? description}
          fill
          sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 760px"
          className={styles.photoImage}
          priority={priority}
          draggable={false}
        />
        <span className={styles.photoVisualWash} aria-hidden="true" />
        <span className={styles.photoVisualLabel}>{label}</span>
      </figure>
    );
  }

  return (
    <div
      className={`${styles.photoPlaceholder} ${className}`}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={`${label}. ${description}`}
      data-protected-asset
    >
      <div className={styles.photoGrid} aria-hidden="true" />
      <div className={styles.photoGlow} aria-hidden="true" />
      <span className={styles.photoIcon} aria-hidden="true"><Robot size={28} /></span>
      <div className={styles.photoCopy}>
        <small>PHOTO / {label}</small>
        <strong>{description}</strong>
      </div>
      <span className={styles.photoRatio}>Replace with authentic project photography</span>
    </div>
  );
}

export function CSRCapabilityCard({ icon: Icon, title, text, tone = "purple" }: { icon: IconType; title: string; text: string; tone?: string }) {
  return (
    <article className={`${styles.capability} ${styles[`tone_${tone}`] ?? ""}`}>
      <span className={styles.capabilityIcon}><Icon size={23} /></span>
      <div><h3>{title}</h3><p>{text}</p></div>
    </article>
  );
}

const journey = [
  { number: "01", title: "Assess", text: "Schools • Learners • Infrastructure", icon: Users },
  { number: "02", title: "Design", text: "Curriculum • Technology • Kits", icon: Lightbulb },
  { number: "03", title: "Deploy", text: "Lab • Equipment • Resources", icon: Wrench },
  { number: "04", title: "Activate", text: "Teachers • Students • Projects", icon: Sparkles },
  { number: "05", title: "Measure & Scale", text: "Participation • Outcomes • Expansion", icon: Chart },
] as const;

export function ImplementationJourney() {
  return (
    <div className={styles.journey} aria-label="CSR implementation journey">
      {journey.map(({ number, title, text, icon: Icon }, index) => (
        <div className={styles.journeyItem} key={title}>
          <span className={styles.journeyNumber}>{number}</span>
          <span className={styles.journeyIcon}><Icon size={21} /></span>
          <div><strong>{title}</strong><small>{text}</small></div>
          {index < journey.length - 1 ? <ArrowRight className={styles.journeyArrow} size={20} aria-hidden="true" /> : null}
        </div>
      ))}
    </div>
  );
}

const stages = [
  {
    grade: "Grades 2–5",
    title: "Explore & Make",
    text: "Simple Machines • Circuits • Creative Making • Block Coding • Introductory Robotics",
    icon: Cube,
    tone: "blue",
  },
  {
    grade: "Grades 6–8",
    title: "Build & Control",
    text: "Electronics • Sensors • Arduino • Robotics • AI Foundations • 3D Design",
    icon: Circuit,
    tone: "teal",
  },
  {
    grade: "Grades 9–12",
    title: "Create Intelligent Systems",
    text: "Python • IoT • Advanced Robotics • AI • Data • Real-world Projects",
    icon: Code,
    tone: "purple",
  },
] as const;

export function LearningStagePathway() {
  return (
    <div className={styles.stagePathway}>
      {stages.map(({ grade, title, text, icon: Icon, tone }, index) => (
        <article className={`${styles.stage} ${styles[`stage_${tone}`]}`} key={grade} style={{ "--stage-index": index } as CSSProperties}>
          <span className={styles.stageIcon}><Icon size={24} /></span>
          <small>{grade}</small>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}

export function CSRModelCard({ title, text, label, description, tone = "purple", image, imageAlt }: { title: string; text: string; label: string; description: string; tone?: string; image?: string; imageAlt?: string }) {
  return (
    <article className={`${styles.modelCard} ${styles[`tone_${tone}`] ?? ""}`}>
      <CSRPhotoPlaceholder label={label} description={description} ratio="16 / 9" className={styles.modelPhoto} src={image} alt={imageAlt} />
      <div className={styles.modelCopy}><span>CSR MODEL</span><h3>{title}</h3><p>{text}</p></div>
    </article>
  );
}

export function PartnershipFlow() {
  return (
    <div className={styles.partnershipFlow} aria-label="CSR partnership model">
      <div className={`${styles.partnerNode} ${styles.partnerCorporate}`}><span><Users size={20} /></span><strong>Corporate / Foundation</strong></div>
      <span className={styles.partnerDown} aria-hidden="true">↓</span>
      <div className={styles.partnerMiddle}>
        <div className={`${styles.partnerNode} ${styles.partnerNgo}`}><span><Route size={20} /></span><strong>NGO / Implementation Partner</strong></div>
        <span className={styles.partnerLink} aria-hidden="true">↔</span>
        <div className={`${styles.partnerNode} ${styles.partnerRobotronix}`}><span><Robot size={20} /></span><strong>Robotronix™</strong><small>STEM & Technology Partner</small></div>
      </div>
      <span className={styles.partnerDown} aria-hidden="true">↓</span>
      <div className={`${styles.partnerNode} ${styles.partnerSchools}`}><span><Graduation size={20} /></span><strong>Schools + Teachers + Students</strong></div>
    </div>
  );
}

const stats = ["Students Reached", "Schools Engaged", "Teachers Supported", "Projects Built"] as const;
type ImpactLabel = (typeof stats)[number];

export function ImpactStats({ values = {} }: { values?: Partial<Record<ImpactLabel, string | number>> }) {
  return (
    <div className={styles.impactStrip}>
      {stats.map((label) => <div key={label}><strong>{values[label] ?? "—"}</strong><span>{label}</span></div>)}
    </div>
  );
}

const faqs = [
  ["Can Robotronix™ work with our existing NGO partner?", "Yes. Robotronix™ can participate as the STEM and technology partner while the NGO or implementation partner manages the wider CSR engagement."],
  ["Can programs be customised by age, grade or board?", "Yes. Curriculum, kits and technology can be adapted according to grade, learner readiness, school context and educational requirements."],
  ["Do you set up complete STEM and Robotics labs?", "Yes. We can support planning, equipment, learning kits, curriculum, orientation and program activation."],
  ["Can teachers be trained to use the lab?", "Yes. Teacher and facilitator training can be included to support long-term use of the resources."],
  ["Can the same program be implemented across multiple schools?", "Yes. We can create a common program framework while adapting implementation to individual schools."],
] as const;

export function CSRFAQ() {
  return (
    <div className={styles.faqList}>
      {faqs.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}<span aria-hidden="true">+</span></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export const csrCapabilities = [
  { icon: Robot, title: "STEM & Robotics Labs", text: "Plan and equip practical spaces for making, coding and robotics.", tone: "purple" },
  { icon: Cube, title: "Grade-wise Learning Kits", text: "Hardware and activities selected around age, grade and learning objectives.", tone: "teal" },
  { icon: BookOpen, title: "Curriculum & Projects", text: "Structured activities that move students from concepts to building.", tone: "blue" },
  { icon: Graduation, title: "Teacher Training", text: "Help educators confidently use technology and guide projects.", tone: "orange" },
  { icon: Users, title: "Student Programs", text: "Regular classes, workshops, bootcamps and hands-on learning.", tone: "pink" },
  { icon: Sparkles, title: "AI & Future Skills", text: "Coding, AI, electronics, IoT, 3D design and emerging technologies.", tone: "purple" },
] as const;
