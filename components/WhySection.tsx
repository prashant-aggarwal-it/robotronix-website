"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  Chart,
  Code,
  Lightbulb,
  MessageCircle,
  Refresh,
  Sparkles,
  Users,
} from "./Icons";
import { CircuitPattern, CodeBrackets } from "./STEMDecor";
import styles from "./WhySection.module.css";

const entrance = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const progressSteps = [
  { label: "Learn", icon: Lightbulb },
  { label: "Practice", icon: Code },
  { label: "Assess", icon: Chart },
  { label: "Improve", icon: Refresh },
];

const progressProofs = ["Projects", "Assignments", "Assessments", "Mentor Feedback"];

export function WhySection() {
  const reduceMotion = useReducedMotion();
  const revealTransition = (delay = 0) => ({
    duration: reduceMotion ? 0 : 0.58,
    delay: reduceMotion ? 0 : delay,
    ease: [0.2, 0.75, 0.2, 1] as const,
  });

  return (
    <section className={`section ${styles.section}`} aria-labelledby="why-robotronix-title">
      <CodeBrackets className={`${styles.decor} ${styles.decorCode}`} />
      <CircuitPattern className={`${styles.decor} ${styles.decorCircuit}`} />
      <span className={`${styles.glow} ${styles.glowPurple}`} aria-hidden="true" />
      <span className={`${styles.glow} ${styles.glowCyan}`} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <motion.header
          className={styles.header}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          variants={entrance}
          transition={revealTransition()}
        >
          <span className={styles.eyebrow}>WHY FAMILIES CHOOSE ROBOTRONIX™</span>
          <h2 id="why-robotronix-title">
            A class they <span>look forward to.</span><br />
            Skills you can see them build.
          </h2>
          <p>
            Engaging mentors, real projects, regular feedback and a learning journey focused on genuine upskilling — not just completing classes.
          </p>
        </motion.header>

        <div className={styles.story}>
          <motion.article
            className={styles.photoFeature}
            initial={reduceMotion ? false : { opacity: 0, clipPath: "inset(10% 8% 10% 8% round 36px)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 30px)" }}
            viewport={{ once: true, amount: 0.22 }}
            transition={revealTransition(0.05)}
          >
            <Image
              src="/real-images/home-hero-digital-v69.webp"
              alt="A Robotronix student smiling beside a laptop showing his own creative digital project"
              fill
              sizes="(max-width: 760px) calc(100vw - 66px), (max-width: 1100px) 40vw, 470px"
              className={styles.studentPhoto}
            />
            <span className={styles.photoWash} aria-hidden="true" />
            <span className={styles.realProjectTag}><Lightbulb size={16} aria-hidden="true" /> Real project <i>•</i> Own creation</span>

            <div className={styles.photoMessage}>
              <div className={styles.photoMessageMain}>
                <motion.span
                  className={styles.messageIcon}
                  aria-hidden="true"
                  animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
                  transition={reduceMotion ? undefined : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
                ><Sparkles size={25} /></motion.span>
                <div>
                  <span className={styles.reasonNumber}>01 • ENJOY</span>
                  <h3>They should want to come back.</h3>
                  <p>Classes feel active, creative and hands-on — not like another tuition.</p>
                </div>
              </div>

              <aside className={styles.founderProof} aria-label="Direct founder guidance">
                <span aria-hidden="true"><Code size={18} /></span>
                <div><strong>Direct founder guidance</strong><small>18+ years software industry experience</small></div>
              </aside>
            </div>
          </motion.article>

          <div className={styles.rightContent}>
            <motion.article
              className={`${styles.reason} ${styles.mentorReason}`}
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              variants={entrance}
              transition={revealTransition(0.12)}
            >
              <div className={`${styles.reasonIcon} ${styles.purpleIcon}`} aria-hidden="true"><Users size={23} /></div>
              <div>
                <span className={styles.reasonNumber}>02 • MENTOR</span>
                <h3>Good mentors make the difference.</h3>
                <p>Patient guidance, encouragement and help when a child gets stuck.</p>
              </div>
            </motion.article>

            <motion.article
              className={`${styles.reason} ${styles.practiceReason}`}
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              variants={entrance}
              transition={revealTransition(0.18)}
            >
              <div className={`${styles.reasonIcon} ${styles.pinkIcon}`} aria-hidden="true"><MessageCircle size={23} /></div>
              <div>
                <span className={styles.reasonNumber}>03 • PRACTICE</span>
                <h3>Learning continues beyond class.</h3>
                <p>Assignments, support and feedback help the learning stick.</p>
              </div>
            </motion.article>

            <motion.article
              className={styles.progressReason}
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              variants={entrance}
              transition={revealTransition(0.24)}
            >
              <div className={styles.progressHeading}>
                <div className={`${styles.reasonIcon} ${styles.tealIcon}`} aria-hidden="true"><Chart size={23} /></div>
                <div>
                  <span className={styles.reasonNumber}>04 • PROGRESS</span>
                  <h3>You can see the progress.</h3>
                </div>
              </div>
              <p>Parents get meaningful updates on what the learner is building, practising and improving.</p>
              <div className={styles.progressTrack} aria-label="Learn, practice, assess and improve">
                <motion.span
                  className={styles.progressLine}
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.7 }}
                  transition={revealTransition(0.38)}
                />
                {progressSteps.map(({ label, icon: Icon }) => (
                  <span className={styles.progressStep} key={label}>
                    <i aria-hidden="true"><Icon size={14} /></i>
                    <strong>{label}</strong>
                  </span>
                ))}
              </div>
              <div className={styles.progressSignals} aria-label="Progress updates include projects, assignments, assessments and mentor feedback">
                {progressProofs.map((proof) => (
                  <span key={proof}>{proof}</span>
                ))}
              </div>
            </motion.article>
          </div>

        </div>
      </div>
    </section>
  );
}
