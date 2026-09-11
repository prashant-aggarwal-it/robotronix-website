import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code, Lightbulb, Robot, Sparkles } from "@/components/Icons";
import { PageCTA } from "@/components/PageCTA";
import { RealMediaCard } from "@/components/RealMediaCard";
import { ProgramFinder } from "@/components/ProgramFinder";
import { ProgramTrackRoadmaps } from "@/components/ProgramTrackRoadmaps";
import { SectionHeader } from "@/components/SectionHeader";
import { ProgramsRightFitVisual } from "@/components/ProgramsDecisionSupport";
import { programEvidence } from "@/data/realMedia";
import { BITSAlumniCredential } from "@/components/BITSAlumniCredential";

export const metadata: Metadata = {
  title: "Coding, Robotics & AI Courses for Kids",
  description: "Explore live online coding, robotics, AI, app development, Python, web, data and STEM courses for school students in Grades 2–12 with mentor-led projects.",
  alternates: { canonical: "/programs" },
};


const aiCodingReasons = [
  { icon: Lightbulb, title: "Think logically", text: "Break problems into steps, understand systems and reason about what should happen." },
  { icon: Sparkles, title: "Use AI intelligently", text: "Ask better questions, inspect outputs, verify logic and improve AI-generated work." },
  { icon: Robot, title: "Build, not just consume", text: "Combine coding with AI to create apps, automations and real solutions." },
];

type ProgramsSearchParams = Promise<{
  grade?: string | string[];
  skill?: string | string[];
}>;

export default async function ProgramsPage({ searchParams }: { searchParams: ProgramsSearchParams }) {
  const params = await searchParams;
  const initialGrade = Array.isArray(params.grade) ? params.grade[0] : params.grade;
  const initialSkill = Array.isArray(params.skill) ? params.skill[0] : params.skill;

  return (
    <>
      <section className="page-hero page-hero--programs page-hero--programs-v5 programs-v65-hero programs-v683-hero site-hero-v692 site-hero-v692--programs">
        <div className="container site-hero-v692__grid">
          <div className="programs-v683-hero__copy site-hero-v692__copy">
            <span className="eyebrow">Live Online Programs · Grades 2–12</span>
            <h1>Coding, Robotics &amp; AI that start with what they love. <span className="gradient-text">Build from there.</span></h1>
            <p>Live online coding, robotics and AI courses for school students, alongside app development, web, data and design—structured around age, interest and readiness, with projects that make progress visible.</p>
            <div className="hero-actions"><a className="button button--primary" href="#program-finder">Find the Right Program <ArrowRight size={18}/></a><Link className="button button--outline" href="/contact?source=programs-hero&audience=Parent%20%2F%20Guardian&intent=Book%20a%20free%20demo&cta=Book%20a%20Free%20Demo#enquiry">Book a Free Demo</Link></div>
            <BITSAlumniCredential />
          </div>
          <div className="programs-v683-hero__visual site-hero-v692__media" aria-label="Live online future-skills learning across 3D modelling, AI creativity and physical computing">
            <div className="programs-v683-hero__glow" aria-hidden="true" />
            <Image src="/hero/online-programs-hero-visual.webp" alt="A learner in a live online Robotronix session with 3D modelling, AI creativity, coding and physical computing projects" fill priority sizes="(max-width: 900px) 92vw, 43vw" className="programs-v683-hero__image" />
            <span className="programs-v683-hero__badge"><Sparkles size={15}/> LIVE • GUIDED • PROJECT-LED</span>
          </div>
        </div>
      </section>

      <ProgramTrackRoadmaps />

      <section id="program-finder" className="section programs-finder-page">
        <div className="container">
          <SectionHeader eyebrow="For parents • Program Finder" title="Find the right starting point for your child" text="Explore the bigger picture above, then narrow the best fit by grade and interest. Matching programs update automatically so you can compare suitable options without guessing." />
          <Suspense fallback={<div className="program-finder program-finder--full" aria-hidden="true" />}>
            <ProgramFinder initialGrade={initialGrade} initialSkill={initialSkill} />
          </Suspense>
        </div>
      </section>

      <section className="section programs-ai-context-v684" id="coding-and-ai">
        <div className="container programs-ai-context-v684__shell">
          <div className="programs-ai-context-v684__intro">
            <span className="eyebrow">Coding + AI</span>
            <div className="programs-ai-context-v684__visual" aria-hidden="true">
              <Image src="/illustrations/ai-thinking-illustration.png" alt="" width={112} height={112} />
              <span><Code size={28}/></span>
            </div>
            <h2>Why Coding Still Matters in the Age of AI</h2>
            <p>AI can generate code. Learners still need the thinking skills to understand the problem, judge the output and turn ideas into useful solutions.</p>
            <strong className="programs-ai-context-v684__equation">Coding foundations + AI fluency = stronger creators</strong>
          </div>
          <div className="programs-ai-context-v684__reasons">
            {aiCodingReasons.map(({icon:Icon,title,text},index)=>(
              <article key={title}>
                <span className="programs-ai-context-v684__reason-icon"><Icon size={22}/></span>
                <small>0{index+1}</small>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
            <Link className="text-link programs-ai-context-v684__link" href="/programs?skill=AI%20%26%20Future%20Skills#program-finder">Explore AI &amp; Future Skills <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>

      <section className="section programs-real-evidence-section programs-real-evidence-section--compact">
        <div className="container">
          <SectionHeader eyebrow="Real learning in action" title={<>Digital skills meet <span className="gradient-text">real creation.</span></>} text="A focused glimpse of Robotronix™ learners creating, coding, building and presenting—not just watching." />
          <div className="programs-real-evidence-grid programs-real-evidence-grid--compact">
            {programEvidence.slice(0,4).map((item,index)=><RealMediaCard key={item.src} item={item} className={`programs-real-evidence-card programs-real-evidence-card--${index+1}`} sizes="(max-width: 720px) 100vw, 25vw" />)}
          </div>
        </div>
      </section>

      <ProgramsRightFitVisual />

      <PageCTA eyebrow="Free demo + program guidance" title="Still unsure which program to choose?" text="Tell us the student’s grade, previous experience and interests. We’ll use a short activity and conversation to recommend an appropriate starting point and possible pathway." primaryLabel="Get Program Guidance" primaryHref="/contact?source=programs-final-cta&audience=Parent%20%2F%20Guardian&intent=Program%20guidance&cta=Get%20Program%20Guidance#enquiry" />
    </>
  );
}
