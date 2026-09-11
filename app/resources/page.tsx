import type { Metadata } from "next";
import { ArrowRight, BookOpen, Circuit, Code, Graduation, Lightbulb, Sparkles } from "@/components/Icons";
import { PageCTA } from "@/components/PageCTA";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Coding, Robotics & AI Guides for Parents & Schools",
  description: "Practical guides on coding, robotics, AI, STEM learning, future skills and course selection for parents, students and schools.",
  alternates: { canonical: "/resources" },
};

const hubs = [
  { icon: BookOpen, title: "Parent Guides", text: "How to choose a starting point, understand learning pathways and support technology learning at home.", tone: "purple" },
  { icon: Code, title: "Coding Basics", text: "Beginner-friendly explainers on Scratch, Python, web development and programming concepts.", tone: "blue" },
  { icon: Circuit, title: "Robotics & Making", text: "Simple explanations of circuits, Arduino, sensors, physical computing, IoT and project ideas.", tone: "teal" },
  { icon: Sparkles, title: "AI & Future Skills", text: "Practical guidance on generative AI, prompting, responsible AI use, data and emerging technology skills.", tone: "pink" },
  { icon: Graduation, title: "School CS & Exams", text: "Support content for senior-school Computer Science, Informatics Practices and AP Computer Science pathways.", tone: "navy" },
  { icon: Lightbulb, title: "Project Ideas", text: "Age-appropriate inspiration for coding, robotics, STEM, design and innovation projects.", tone: "orange" },
];

const guides = [
  ["Grades 2–6", "Scratch or something else?", "Start with visual, feedback-rich tools when a younger learner is new to coding. The goal is confidence with logic before syntax."],
  ["Grades 7+", "Python or Robotics?", "Choose Python for students drawn to coding and problem-solving; choose robotics when physical building, sensors and real-world systems create more motivation."],
  ["Parents", "What does project-based learning mean?", "A useful project should make the learner plan, build, test, debug and explain—not simply copy steps until something runs."],
  ["AI", "How should students use generative AI?", "Use AI to explore ideas and get feedback, but verify outputs, understand the underlying work and avoid replacing independent thinking."],
];

export default function ResourcesPage(){
  return <>
    <section className="page-hero page-hero--resources"><div className="container"><span className="eyebrow">Robotronix™ Resources</span><h1>Useful guidance for parents raising <span className="gradient-text">young creators in a technology-first world.</span></h1><p>Clear, practical resources to help families understand coding, robotics, AI, data, design and the learning choices available to students.</p></div></section>

    <section className="section resource-hubs-section"><div className="container"><SectionHeader eyebrow="Explore by topic" title="Start with the question you have today." text="Browse practical starting points across coding, robotics, AI, data and maker learning. Each topic is designed to help parents ask better questions before choosing a program." /><div className="resource-hub-grid">{hubs.map(({icon:Icon,title,text,tone})=><article className={`resource-hub-card resource-hub-card--${tone}`} key={title}><div><Icon size={30}/></div><h3>{title}</h3><p>{text}</p><span className="resource-hub-card__status">Guides & explainers</span></article>)}</div></div></section>

    <section className="section featured-guides-section"><div className="container"><SectionHeader eyebrow="Quick parent guides" title="Questions parents genuinely ask." text="Short, practical answers to common decisions families face when choosing technology learning." /><div className="featured-guide-grid">{guides.map(([tag,title,text],index)=><article key={title} className={`featured-guide featured-guide--${index+1}`}><span>{tag}</span><h3>{title}</h3><p>{text}</p><div className="featured-guide__footer"><b>Quick guidance</b><ArrowRight size={17}/></div></article>)}</div></div></section>

    <section className="section resource-principles-section"><div className="container resource-principles-grid"><div><span className="eyebrow">For parents</span><h2>Technology changes quickly. Good learning decisions still start with a few simple questions.</h2></div><div className="resource-question-list">{["Is this appropriate for my child’s age?","Does it build a real skill or only teach a tool?","Will my child create something independently?","What is the next step after this program?"].map((q,i)=><div key={q}><b>0{i+1}</b><span>{q}</span></div>)}</div></div></section>

    <PageCTA tone="orange" eyebrow="Need a personalised answer?" title="A guide cannot know your child. We can." text="Tell us their grade, experience and interests and we’ll help you identify the most sensible starting point." primaryLabel="Get Program Guidance" primaryHref="/contact?source=resources&audience=Parent%20%2F%20Guardian&intent=Program%20guidance&cta=Get%20Program%20Guidance#enquiry" secondaryLabel="Browse Programs" />
  </>;
}
