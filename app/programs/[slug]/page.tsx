import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageCTA } from "@/components/PageCTA";
import { RealMediaCard } from "@/components/RealMediaCard";
import { ProgramMedia } from "@/components/ProgramMedia";
import { ArrowRight, Check, Download, Lightbulb } from "@/components/Icons";
import { programs, skillMeta, type Program, type SkillCategory } from "@/data/programs";
import { programEnrichment, type ProgramBenefit, type ProgramCurriculumModule } from "@/data/programEnrichment";
import { programSeo } from "@/data/programSeo";
import { programDetailEvidence } from "@/data/realMedia";
import { site } from "@/data/site";
import detailStyles from "./ProgramDetailExtras.module.css";

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) return {};
  const seo = programSeo[program.slug];
  const seoTitle = seo?.title ?? program.title;
  const seoDescription = seo?.description ?? program.description;
  return {
    title: seoTitle,
    description: seoDescription,
    alternates: { canonical: `/programs/${program.slug}` },
    openGraph: { title: seoTitle, description: seoDescription, url: `/programs/${program.slug}`, images: [{ url: program.image, alt: program.imageAlt }] },
    twitter: { card: "summary_large_image", title: seoTitle, description: seoDescription, images: [program.image] },
  };
}

const skillLearning: Record<SkillCategory, string[]> = {
  "Coding & Programming": ["Programming logic and structured thinking", "Variables, conditions, loops and reusable code", "Debugging and problem-solving", "Independent coding projects"],
  "Robotics & Smart Systems": ["Electronics, sensors and actuators", "Physical computing and real-world inputs", "Programming hardware behaviour", "Testing, troubleshooting and system design"],
  "AI & Future Skills": ["How modern AI tools work at an age-appropriate level", "Prompting, verification and responsible AI use", "Creative and productivity workflows", "Building practical AI-assisted projects"],
  "Apps, Web & Digital Design": ["Designing digital experiences and interfaces", "Building usable apps, websites or 3D designs", "Logic, interaction and visual communication", "Turning ideas into portfolio-ready projects"],
  "Data & Analytics": ["Working with structured data", "Queries, analysis and visualisation", "Finding patterns and communicating insights", "Practical data projects using real tools"],
  "Academic & Advanced CS": ["Concept clarity aligned to the relevant curriculum", "Programming and problem-solving practice", "Practical / exam-oriented preparation where applicable", "Stronger foundations for advanced computer science"],
};

const skillBenefits: Record<SkillCategory, ProgramBenefit[]> = {
  "Coding & Programming": [
    { title: "Stronger logical thinking", text: "Learners break larger problems into smaller steps and build solutions in a clear sequence." },
    { title: "Real coding confidence", text: "Practice moves beyond watching or copying so students become more comfortable making decisions independently." },
    { title: "Debugging habits", text: "Students learn to test, spot mistakes and improve their work instead of treating errors as failure." },
    { title: "Projects with a purpose", text: "Concepts are applied to working programs that make progress visible and easier to explain." },
  ],
  "Robotics & Smart Systems": [
    { title: "Code meets the real world", text: "Learners see how software decisions create movement, sensing and physical responses." },
    { title: "Systems thinking", text: "Projects connect inputs, logic and outputs so students understand how a complete system works." },
    { title: "Testing and troubleshooting", text: "Hardware projects make iteration visible and build patience, observation and problem-solving." },
    { title: "Hands-on confidence", text: "Learners move from assembling parts to explaining why the system behaves the way it does." },
  ],
  "AI & Future Skills": [
    { title: "Use AI with judgement", text: "Learners practise prompting, checking and improving outputs instead of accepting them blindly." },
    { title: "Create with modern tools", text: "Projects turn AI from a novelty into a practical tool for research, communication and creation." },
    { title: "Verification habits", text: "Students learn to question sources, check claims and explain the choices they made." },
    { title: "Future-ready confidence", text: "The focus stays on thinking and decision-making, with AI supporting rather than replacing the learner." },
  ],
  "Apps, Web & Digital Design": [
    { title: "Turn ideas into products", text: "Learners move from an idea or sketch to a usable digital experience or design." },
    { title: "Design thinking", text: "They consider users, structure, interaction and visual clarity rather than only making something look good." },
    { title: "Build and refine", text: "Projects are tested and improved so students learn that good digital work is iterative." },
    { title: "Portfolio-ready outcomes", text: "The work can be demonstrated, explained and gradually developed into a stronger personal portfolio." },
  ],
  "Data & Analytics": [
    { title: "Think with data", text: "Learners move from raw information to questions, patterns and evidence-based conclusions." },
    { title: "Practical tool fluency", text: "Students use real analysis tools to organise, query, visualise and communicate data." },
    { title: "Clear communication", text: "Charts, dashboards and summaries help learners explain what the data is actually saying." },
    { title: "Problem-solving with evidence", text: "Projects make analysis purposeful instead of turning it into a collection of isolated commands." },
  ],
  "Academic & Advanced CS": [
    { title: "Strong conceptual foundations", text: "Learners connect theory with code, examples and structured problem-solving." },
    { title: "Exam and practical readiness", text: "Practice is aligned to the relevant academic goals without becoming rote memorisation." },
    { title: "More independent problem-solving", text: "Students learn to approach unfamiliar questions methodically instead of relying on memorised answers." },
    { title: "A base for advanced CS", text: "The program strengthens the habits needed for more demanding programming and computer science work." },
  ],
};

const skillProjects: Record<SkillCategory, string[]> = {
  "Coding & Programming": ["Games and logic challenges", "Console / interactive programs", "Mini applications", "Final independent project"],
  "Robotics & Smart Systems": ["Sensor-based automation", "Motor / servo projects", "Smart-device prototypes", "Integrated robotics challenge"],
  "AI & Future Skills": ["AI-assisted research", "Creative AI project", "Prompting challenge", "Responsible-AI mini project"],
  "Apps, Web & Digital Design": ["Interface / app prototype", "Responsive digital project", "Interactive design challenge", "Portfolio project"],
  "Data & Analytics": ["Dataset analysis", "Charts / dashboard", "SQL challenge", "Insight presentation"],
  "Academic & Advanced CS": ["Topic-wise problem sets", "Programming practice", "Practical / lab exercises", "Revision / assessment project"],
};

function getNextPrograms(program: Program) {
  const sameSkill = programs.filter(p => p.skill === program.skill && p.slug !== program.slug && p.grades[0] >= program.grades[0]);
  const crossSkill = programs.filter(p => p.skill !== program.skill && p.grades[0] <= program.grades[1] && p.grades[1] >= program.grades[1]);
  return [...sameSkill, ...crossSkill].slice(0, 3);
}

function getFallbackCurriculum(program: Program): ProgramCurriculumModule[] {
  const learning = [...program.outcomes, ...skillLearning[program.skill]];
  const builds = [...program.builds, ...skillProjects[program.skill]];
  return [
    { number: "01", title: "Foundations", focus: learning.slice(0, 2), projects: builds.slice(0, 1) },
    { number: "02", title: "Core Skills", focus: learning.slice(2, 4), projects: builds.slice(1, 2) },
    { number: "03", title: "Applied Projects", focus: ["Apply concepts to a complete working outcome", "Test, improve and explain decisions"], projects: builds.slice(2, 3) },
    { number: "04", title: "Independent Build", focus: ["Plan a final project", "Build, debug, refine and present"], projects: builds.slice(3, 4) },
  ];
}

function uniqueProjectIdeas(program: Program, curriculum: ProgramCurriculumModule[]) {
  const ideas = [...program.builds, ...curriculum.flatMap((module) => module.projects), ...skillProjects[program.skill]];
  return [...new Set(ideas)].slice(0, 6);
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) notFound();

  const enrichment = programEnrichment[program.slug];
  if (!enrichment) notFound();

  const nextPrograms = getNextPrograms(program);
  const skillSlug = skillMeta[program.skill].slug;
  const realEvidence = programDetailEvidence[program.slug];
  const benefits = enrichment.benefits ?? skillBenefits[program.skill];
  const curriculum = enrichment.curriculumModules?.length ? enrichment.curriculumModules : getFallbackCurriculum(program);
  const projectIdeas = uniqueProjectIdeas(program, curriculum);
  const curriculumDownload = enrichment.curriculumDownload;
  const guidanceHref = `/contact?source=${encodeURIComponent(`program-${program.slug}`)}&audience=${encodeURIComponent("Parent / Guardian")}&intent=${encodeURIComponent("Program guidance")}&cta=${encodeURIComponent("Get Program Guidance")}#enquiry`;
  const programUrl = `${site.url}/programs/${program.slug}`;
  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: program.title,
    description: program.description,
    url: programUrl,
    image: `${site.url}${program.image}`,
    inLanguage: "en-IN",
    educationalLevel: program.gradeLabel,
    provider: {
      "@type": "EducationalOrganization",
      name: site.legalName,
      url: site.url,
    },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Programs", item: `${site.url}/programs` },
      { "@type": "ListItem", position: 3, name: program.title, item: programUrl },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <section className={`page-hero program-detail-hero program-detail-hero--${skillSlug} ${detailStyles.hero}`}>
        <div className={`container program-detail-grid program-detail-grid--v5 ${detailStyles.heroGrid}`}>
          <div className={detailStyles.heroCopy}>
            <div className={detailStyles.heroKickers}>
              <span className="eyebrow">{program.skill}</span>
            </div>
            <h1>{program.title}</h1>
            <p className={detailStyles.heroLead}>{program.description}</p>

            <div className={detailStyles.heroFacts} aria-label="Program at a glance">
              <span><b>Grades</b>{program.gradeLabel.replace("Grades ", "")}</span>
              {program.ageLabel ? <span><b>Age</b>{program.ageLabel.replace("Ages ", "")}</span> : null}
              <span><b>Level</b>{program.level}</span>
              <span><b>Learning</b>Project-led</span>
              {program.formatLabel ? <span><b>Format</b>{program.formatLabel}</span> : null}
            </div>

            <div className={`hero-actions ${detailStyles.heroActions}`}>
              <Link className="button button--primary" href={guidanceHref}>Get Program Guidance <ArrowRight size={18}/></Link>
              <Link className="button button--outline" href="#curriculum">View Learning Journey</Link>
            </div>
            <p className={detailStyles.heroNote}>This {program.shortTitle} course is designed for {program.gradeLabel.toLowerCase()} and can be adapted to the learner&apos;s age, starting level and pace.</p>
          </div>

          <div className={`program-detail-visual program-card--skill-${skillSlug} ${detailStyles.heroVisual}`}>
            <ProgramMedia program={program} variant="detail" priority />
            <div className="program-detail-visual__tools">{program.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
          </div>
        </div>
      </section>

      <section className={`section ${detailStyles.valueSection}`}>
        <div className="container">
          <div className={detailStyles.sectionIntro}>
            <span className="eyebrow">Why this program matters</span>
            <h2>Benefits that go beyond learning a tool.</h2>
            <p>The program is designed to help learners think, create and solve problems more independently - with projects that make progress visible.</p>
          </div>
          <div className={detailStyles.benefitGrid}>
            {benefits.slice(0, 4).map((benefit, index) => (
              <article key={benefit.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${detailStyles.fitOutcomeSection}`}>
        <div className={`container ${detailStyles.fitOutcomeGrid}`}>
          <article className={detailStyles.fitCard}>
            <span className="eyebrow">Best fit</span>
            <h2>Who is this program for?</h2>
            <p>Grade helps us shortlist a course, but confidence, experience and interests matter too.</p>
            <div className={detailStyles.fitList}>
              {enrichment.idealFor.map((item) => <span key={item}><Check size={17}/>{item}</span>)}
            </div>
          </article>

          <div className={detailStyles.outcomePanel} id="outcomes">
            <span className="eyebrow">By the end</span>
            <h2>What should the learner actually be able to do?</h2>
            <div className={detailStyles.outcomeGrid}>
              {enrichment.canDo.slice(0, 4).map((item, index) => (
                <article key={item}>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {enrichment.kit ? (
        <section className={`section ${detailStyles.kitSection}`}>
          <div className={`container ${detailStyles.kitGrid}`}>
            <div className={detailStyles.kitVisual}>
              <ProgramMedia program={program} variant="detail" />
              <span className={detailStyles.kitBadge}>Hands-on kit pathway</span>
            </div>
            <div className={detailStyles.kitCopy}>
              <span className="eyebrow">Your robotics kit</span>
              <h2>{enrichment.kit.title}</h2>
              <p className={detailStyles.kitSubtitle}>{enrichment.kit.subtitle}</p>
              <div className={detailStyles.kitItems}>
                {enrichment.kit.items.map((item) => <span key={item}><Check size={16}/>{item}</span>)}
              </div>
              {enrichment.kit.note ? <p className={detailStyles.kitNote}>{enrichment.kit.note}</p> : null}
            </div>
          </div>
        </section>
      ) : null}

      <section id="curriculum" className={`section ${detailStyles.curriculumSection}`}>
        <div className="container">
          <div className={detailStyles.curriculumHead}>
            <div>
              <span className="eyebrow">Curriculum journey</span>
              <h2>A structured path from foundations to an independent build.</h2>
              <p>The exact pace can change with the learner, while the progression keeps concepts connected to practical outcomes rather than isolated lessons.</p>
            </div>
            {curriculumDownload ? (
              <div className={detailStyles.curriculumDownload}>
                {curriculumDownload.href && curriculumDownload.available !== false ? (
                  <a href={curriculumDownload.href} download><Download size={18}/>{curriculumDownload.label}</a>
                ) : (
                  <span className={detailStyles.curriculumDownloadDisabled} aria-disabled="true"><Download size={18}/>{curriculumDownload.label}</span>
                )}
                {curriculumDownload.note ? <small>{curriculumDownload.note}</small> : null}
              </div>
            ) : null}
          </div>

          <div className={`${detailStyles.moduleGrid} ${curriculum.length > 4 ? detailStyles.moduleGridWide : ""}`}>
            {curriculum.map((module) => (
              <article className={detailStyles.module} key={`${module.number}-${module.title}`}>
                <div className={detailStyles.moduleTop}>
                  <span>{module.number}</span>
                  {module.sessions ? <small>{module.sessions}</small> : <small>Learning block</small>}
                </div>
                <h3>{module.title}</h3>
                <div className={detailStyles.moduleFocus}>
                  {module.focus.slice(0, 4).map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${detailStyles.projectsSection}`}>
        <div className="container">
          <div className={detailStyles.sectionIntro}>
            <span className="eyebrow">What they'll build</span>
            <h2>Projects that turn concepts into visible outcomes.</h2>
            <p>Project examples can vary with level, but every learner should repeatedly plan, build, test and improve something that actually works.</p>
          </div>
          <div className={detailStyles.projectGrid}>
            {projectIdeas.map((item, index) => (
              <article key={item}>
                <div><Lightbulb size={22}/><span>{String(index + 1).padStart(2, "0")}</span></div>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${detailStyles.methodSection}`}>
        <div className={`container ${detailStyles.methodGrid}`}>
          <div className={detailStyles.methodVisual}>
            {realEvidence ? (
              <RealMediaCard item={realEvidence} className={detailStyles.realPhoto} sizes="(max-width: 820px) 100vw, 48vw"/>
            ) : (
              <div className={detailStyles.mediaFallback}><ProgramMedia program={program} variant="detail" /></div>
            )}
          </div>
          <div className={detailStyles.methodCopy}>
            <span className="eyebrow">How learning works</span>
            <h2>Learn, build, test, debug, explain.</h2>
            <p>The mentor supports the thinking process without turning the class into a copy-along exercise. Learners are encouraged to make decisions, ask questions and improve their own work.</p>
            <div className={detailStyles.methodSteps}>
              {["Understand the idea", "Build a working version", "Test what happens", "Debug and improve", "Explain the result"].map((item, index) => (
                <span key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${detailStyles.showcaseSection}`}>
        <div className={`container ${detailStyles.showcaseInner}`}>
          <div>
            <span className="eyebrow">Build Showcase milestone</span>
            <h2>Progress should be explainable - not just runnable.</h2>
            <p>{enrichment.buildShowcase}</p>
          </div>
          <div className={detailStyles.showcaseQuestions}>
            {["What did I build?", "How does it work?", "What went wrong?", "What did I change?", "What would I improve next?"].map((item, index) => (
              <span key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${detailStyles.relatedSection}`}>
        <div className="container">
          <div className={detailStyles.nextHeader}>
            <div>
              <span className="eyebrow">What comes next?</span>
              <h2>A clear next step after this program.</h2>
              <p>{enrichment.nextStep}</p>
            </div>
            <Link href="/programs" className="text-link">Explore all learning pathways <ArrowRight size={16}/></Link>
          </div>
          {nextPrograms.length ? (
            <div className="next-program-grid">
              {nextPrograms.map((next) => (
                <Link href={`/programs/${next.slug}`} key={next.slug} className="next-program-card">
                  <ProgramMedia program={next} variant="thumb" />
                  <div className="next-program-card__body">
                    <span>{next.gradeLabel}</span>
                    <h3>{next.shortTitle}</h3>
                    <p>{next.cardPromise}</p>
                    <b>View program <ArrowRight size={16}/></b>
                  </div>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <PageCTA
        eyebrow="Questions about fit?"
        title={`Is ${program.shortTitle} the right starting point?`}
        text="Tell us the learner's grade, current experience and interests. We'll recommend this program - or a better starting point if there is one."
        primaryLabel="Get Program Guidance"
        primaryHref={guidanceHref}
        secondaryLabel="Explore All Programs"
        secondaryHref="/programs"
      />
    </>
  );
}
