import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Chart, Circuit, Code, Cube, Lightbulb, Robot, Sparkles } from "@/components/Icons";
import { PageCTA } from "@/components/PageCTA";
import { RealMediaCard } from "@/components/RealMediaCard";
import { SectionHeader } from "@/components/SectionHeader";
import { showcaseMedia } from "@/data/realMedia";

export const metadata: Metadata = {
  title: "Student Coding, Robotics & STEM Projects",
  description: "Explore real student coding, robotics, electronics, Arduino, 3D design and STEM projects built through Robotronix™ programs, competitions and showcases.",
  alternates: { canonical: "/showcase" },
};

const projectTypes = [
  { icon: Code, title: "Games & Digital Projects", text: "Scratch games, animations, websites, Python applications and mobile-app ideas.", tags: ["Scratch", "Python", "Web"], tone: "purple" },
  { icon: Robot, title: "Robotics & Automation", text: "Sensor-based systems, smart devices, robots and practical Arduino projects.", tags: ["Arduino", "Sensors", "Motors"], tone: "teal" },
  { icon: Cube, title: "Design & Prototyping", text: "3D models, product concepts and physical prototypes that connect design thinking with making.", tags: ["Tinkercad", "Onshape", "3D Print"], tone: "orange" },
  { icon: Sparkles, title: "AI Creations", text: "Research, prompting, presentations and age-appropriate AI-powered creative projects.", tags: ["AI", "Prompting", "Research"], tone: "pink" },
  { icon: Chart, title: "Data Projects", text: "Dashboards, charts, SQL exercises and data stories that help older students interpret information.", tags: ["Excel", "SQL", "Power BI"], tone: "blue" },
  { icon: Circuit, title: "Physical Computing", text: "Projects where code interacts with LEDs, switches, sensors, motors and electronic components.", tags: ["Circuits", "Code", "Hardware"], tone: "navy" },
];

const realStories = [
  {
    title: "Robotics builds taken into a challenge setting",
    context: "ROBOTICS + ACHIEVEMENT",
    evidence: "Completed robotics builds, control hardware and an achievement milestone are visible together.",
    skills: "Building • Control • Testing • Presentation",
  },
  {
    title: "Robots tested inside a competition arena",
    context: "COMPETITION",
    evidence: "Students operate and adapt their robots in a real challenge environment rather than only on a classroom table.",
    skills: "Strategy • Testing • Teamwork • Iteration",
  },
  {
    title: "A working water-wheel project explained at an exhibition",
    context: "STEM EXHIBITION",
    evidence: "The project is demonstrated in front of visitors, connecting construction with explanation and confidence.",
    skills: "Making • Science • Demonstration • Communication",
  },
  {
    title: "3D designs turned into physical prototypes",
    context: "3D PROTOTYPING",
    evidence: "A working 3D printer and finished printed objects show the complete design-to-making loop.",
    skills: "3D Design • Prototyping • Iteration • Making",
  },
  {
    title: "Technology explored through a real drone",
    context: "DRONE EXPLORATION",
    evidence: "Students handle and examine a real flying device as part of practical technology exploration.",
    skills: "Observation • Controls • Systems Thinking • Curiosity",
  },
  {
    title: "A simple electronics concept made visible",
    context: "ELECTRONICS",
    evidence: "A working LED circuit gives an immediate, visible result from a basic electricity concept.",
    skills: "Circuits • Polarity • Connections • Troubleshooting",
  },
  {
    title: "Coding connected to a physical-computing build",
    context: "CODE + HARDWARE",
    evidence: "Students are shown with a physical project while block-based programming is visible in the learning environment.",
    skills: "Programming • Electronics • Integration • Explanation",
  },
  {
    title: "Circuit concepts presented to exhibition visitors",
    context: "SCHOOL EXHIBITION",
    evidence: "Students stand beside working circuit demonstrations and explain the ideas to a visitor rather than only completing a worksheet.",
    skills: "Circuits • Demonstration • Communication • Confidence",
  },
  {
    title: "A school robotics team takes its builds to competition",
    context: "COMPETITION TEAM",
    evidence: "Students are photographed with assembled robots beside an external competition display, showing the project taken into a challenge setting.",
    skills: "Building • Teamwork • Control • Presentation",
  },
  {
    title: "AI and prompting taught as a structured future skill",
    context: "AI & FUTURE SKILLS",
    evidence: "Prompt engineering learning material is visible in a Robotronix™ workshop context, supporting the digital side of the learning ecosystem.",
    skills: "Prompting • Questioning • Responsible Use • Digital Fluency",
  },
];

export default function ShowcasePage(){
  return <>
    <section className="page-hero page-hero--showcase showcase-v65-hero"><div className="container"><span className="eyebrow">Built at Robotronix™</span><h1>Don’t just say learning happened. <span className="gradient-text">Show the work.</span></h1><p>Here are real Robotronix™ learning moments—from working circuits and 3D prototypes to exhibitions, robotics challenges and student demonstrations. The work is the evidence.</p><div className="hero-actions"><Link className="button button--primary" href="#project-library">Explore Real Student Work <ArrowRight size={18}/></Link><Link className="button button--outline" href="/programs">Explore Programs</Link></div></div></section>

    <section className="section showcase-proof-banner"><div className="container showcase-proof-banner__grid"><RealMediaCard item={showcaseMedia[0]} className="showcase-proof-banner__main" priority sizes="(max-width: 760px) 100vw, 54vw"/><div className="showcase-proof-banner__copy"><span className="eyebrow">REAL PROJECT EVIDENCE</span><h2>Build it. Test it. <span className="gradient-text">Stand beside it and explain it.</span></h2><p>That is the kind of progress we want students to experience. A project becomes meaningful when the learner understands the decisions behind it and can talk about what worked, what failed and what changed.</p><div className="showcase-proof-chips"><span>Robotics</span><span>Electronics</span><span>3D Making</span><span>Competitions</span><span>Exhibitions</span></div></div></div></section>

    <section className="section showcase-types-section"><div className="container"><SectionHeader eyebrow="What students create" title="Digital, physical and everything in between." text="Different programs produce different artefacts, but the learning process remains similar: plan, build, test, debug, improve and explain." /><div className="showcase-type-grid">{projectTypes.map(({icon:Icon,title,text,tags,tone})=><article className={`showcase-type-card showcase-type-card--${tone}`} key={title}><div className="showcase-type-card__icon"><Icon size={31}/></div><h3>{title}</h3><p>{text}</p><div className="tool-tags">{tags.map(tag=><span key={tag}>{tag}</span>)}</div></article>)}</div></div></section>

    <section id="project-library" className="section project-library-section project-library-section--real"><div className="container"><SectionHeader eyebrow="Real project library" title={<>Hands-on work across <span className="gradient-text">different learning contexts.</span></>} text="These photographs come from actual Robotronix™ activities. We use only what the image and supplied context can support—without inventing learner names, grades, quotes or project histories." align="center" /><div className="project-story-grid project-story-grid--real">{realStories.map((story,index)=><article className={`project-story-card project-story-card--real project-story-card--${["teal","purple","orange","blue","pink","navy"][index % 6]}`} key={story.title}><RealMediaCard item={showcaseMedia[index]} className="project-story-real-photo" sizes="(max-width: 760px) 100vw, 32vw"/><div className="project-story-body"><span className="project-story-category">{story.context}</span><h3>{story.title}</h3><div className="project-story-block"><b>VISIBLE EVIDENCE</b><p>{story.evidence}</p></div><div className="project-story-block"><b>SKILLS IN ACTION</b><p>{story.skills}</p></div></div></article>)}</div></div></section>

    <section className="section showcase-process-section showcase-process-section--v65"><div className="container showcase-process-grid"><div><span className="eyebrow">The Robotronix™ Build Showcase</span><h2>A working project is stronger when the student can <span className="gradient-text">explain the journey.</span></h2><p>At meaningful milestones, students should demonstrate what they built and talk about how they reached the result. The presentation is not theatre—it is a check for ownership and understanding.</p><div className="showcase-question-list">{["What did I build?", "How does it work?", "What went wrong?", "How did I fix or change it?", "What would I improve next?"].map((q,i)=><span key={q}><b>{String(i+1).padStart(2,"0")}</b>{q}</span>)}</div></div><div className="showcase-process-flow">{["IDEA","BUILD","TEST","DEBUG","IMPROVE","PRESENT"].map((x,i)=><div key={x}><b>{i+1}</b><span>{x}</span></div>)}</div></div></section>

    <section className="section showcase-context-section"><div className="container"><SectionHeader eyebrow="Beyond regular classes" title="Learning becomes memorable when students use it in the real world." text="Competitions, exhibitions and demonstrations add a different kind of challenge: the project has to work, the student has to respond, and the idea has to be explained." /><div className="showcase-context-grid"><RealMediaCard item={showcaseMedia[8]} className="showcase-context-card showcase-context-card--wide" sizes="(max-width: 760px) 100vw, 50vw"/><RealMediaCard item={showcaseMedia[7]} className="showcase-context-card" sizes="(max-width: 760px) 100vw, 25vw"/><RealMediaCard item={showcaseMedia[1]} className="showcase-context-card" sizes="(max-width: 760px) 100vw, 25vw"/></div><div className="showcase-context-note"><Lightbulb size={20}/><p>We can add deeper individual student journeys later when approved names, grades, reflections and chronological context are available. Until then, the site shows genuine work without manufacturing a story around it.</p></div></div></section>

    <PageCTA title="What could your child build next?" text="Choose a skill area and start at the right level—or use a demo + guidance interaction to find a pathway that fits their grade, experience and interests." primaryHref="/contact?source=showcase&audience=Parent%20%2F%20Guardian&intent=Program%20guidance&cta=Book%20a%20Free%20Demo#enquiry" />
  </>;
}
