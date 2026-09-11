import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Code, Lightbulb, MessageCircle, Robot, Trophy, Users, Wrench } from "@/components/Icons";
import styles from "./ProgramsDecisionSupport.module.css";

const principles = [
  { icon: Users, title: "Active Participation", text: "Live, guided and involved learning—not passive watching." },
  { icon: Robot, title: "Project-Based Learning", text: "Ideas turn into real builds, code, creations and prototypes." },
  { icon: Wrench, title: "Mentor Guidance", text: "Support, challenge and feedback—without doing the work for the learner." },
  { icon: Lightbulb, title: "Independent Thinking", text: "Students debug, decide, improve, explain and reflect." },
] as const;

const expectationSignals = [
  { icon: Trophy, title: "Visible work", text: "Projects, prototypes, code and digital creations become the evidence of learning." },
  { icon: MessageCircle, title: "Meaningful feedback", text: "Mentors help identify strengths, sticking points and the next appropriate challenge." },
  { icon: Check, title: "Real progression", text: "The next step is chosen by readiness and interest—not by finishing random courses." },
] as const;

export function ProgramsRightFitVisual() {
  return (
    <section className={styles.fitSection} aria-labelledby="program-fit-title">
      <div className="container">
        <div className={styles.fitShell}>
          <div className={styles.fitIntro}>
            <span className={styles.kicker}>Is Robotronix™ the right fit?</span>
            <h2 id="program-fit-title">Best for learners who like to <span className="gradient-text">build, create and think.</span></h2>
            <p>A strong fit for families who value active participation, project-based learning and real skill development.</p>
            <Link className="button button--primary" href="/contact?source=programs-decision-support&audience=Parent%20%2F%20Guardian&intent=Program%20guidance&cta=Talk%20to%20us%20about%20the%20right%20starting%20point#enquiry">Talk to us about the right starting point <ArrowRight size={18} /></Link>
          </div>

          <div className={styles.fitVisual}>
            <Image
              src="/real-images/demo-learning-v69.webp"
              alt="Robotronix learners actively coding and building a hands-on electronics project"
              fill
              sizes="(max-width: 900px) 100vw, 42vw"
              className={styles.fitPhoto}
            />
            <div className={styles.fitPhotoWash} />
            <span className={`${styles.floatBadge} ${styles.floatBadgeCode}`}><Code size={16} /> Create, not just consume</span>
            <span className={`${styles.floatBadge} ${styles.floatBadgeProject}`}><Trophy size={16} /> Real projects</span>
          </div>

          <div className={styles.fitLower}>
            <div className={styles.principlesBoard}>
              <div className={styles.panelHead}>
                <span className={styles.panelKicker}>How learning works here</span>
                <h3>Active, guided and project-led.</h3>
              </div>
              <div className={styles.principleGrid}>
                {principles.map(({ icon: Icon, title, text }) => (
                  <article className={styles.principle} key={title}>
                    <span className={styles.principleIcon}><Icon size={22} /></span>
                    <div><h4>{title}</h4><p>{text}</p></div>
                  </article>
                ))}
              </div>
            </div>

            <div className={styles.expectationsBoard}>
              <div className={styles.panelHead}>
                <span className={styles.panelKicker}>What parents usually notice</span>
                <h3>Evidence of real learning—not just classes attended.</h3>
              </div>

              <div className={styles.expectationList}>
                {expectationSignals.map(({ icon: Icon, title, text }, index) => (
                  <article className={styles.expectationItem} key={title}>
                    <span className={styles.expectationStep}>{`0${index + 1}`}</span>
                    <span className={styles.expectationIcon}><Icon size={18} /></span>
                    <div>
                      <h4>{title}</h4>
                      <p>{text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.fitSignal}>
            <div className={styles.fitSignalLead}>
              <span className={styles.fitSignalMark}><Check size={19} /></span>
              <div>
                <small>THE ROBOTRONIX™ FIT</small>
                <strong>The learner participates, practises and builds their own work.</strong>
              </div>
            </div>
            <div className={styles.fitSignalDivider} aria-hidden="true" />
            <div className={styles.fitSignalContrast}>
              <small>NOT THE MODEL FOR</small>
              <span>Passive video-only learning</span>
              <span>Done-for-you projects</span>
              <span>Certificate-only goals</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
