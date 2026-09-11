"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import {
  BookOpen,
  ChevronDown,
  Circuit,
  Code,
  Graduation,
  MessageCircle,
  Play,
  Refresh,
  Sparkles,
  Users,
  Wrench,
} from "./Icons";
import styles from "./FAQ.module.css";

type FAQIcon = typeof MessageCircle;

type FAQItem = {
  question: string;
  answer: string;
  icon: FAQIcon;
};

type FAQCategory = {
  id: "programs" | "classes" | "technology" | "support";
  label: string;
  items: readonly FAQItem[];
};

const faqCategories = [
  {
    id: "programs",
    label: "Programs & Fit",
    items: [
      {
        question: "How do you decide which program is right for my child?",
        answer: "We consider your child’s grade, interests, previous experience and learning goals. Parents can also book a free demo or speak with us so we can recommend a sensible starting point.",
        icon: MessageCircle,
      },
      {
        question: "What grades are Robotronix™ programs suitable for?",
        answer: "Our student programs cover Grades 2–12, with learning paths suited to different ages and skill levels. We also offer separate early-STEM experiences for preschool learners.",
        icon: Graduation,
      },
      {
        question: "Does my child need previous coding or robotics experience?",
        answer: "No. Beginners can start with the fundamentals, while learners with prior experience can begin at a more suitable level after a discussion or demo.",
        icon: Sparkles,
      },
      {
        question: "Can my child try a class before enrolling?",
        answer: "Yes. Parents can book a free demo so the child can experience the teaching approach and we can understand their interests before recommending a program.",
        icon: Play,
      },
    ],
  },
  {
    id: "classes",
    label: "Class Experience",
    items: [
      {
        question: "How are online classes conducted?",
        answer: "Online classes are conducted live on Zoom with an instructor. Depending on the program and enrolment option, learners may join a small group or a one-to-one class.",
        icon: BookOpen,
      },
      {
        question: "Are the classes practical or mostly theory-based?",
        answer: "Robotronix™ programs are project-led and practical. Students learn by coding, building, experimenting, testing and improving their work instead of only watching explanations.",
        icon: Wrench,
      },
      {
        question: "How many students are there in a class?",
        answer: "We focus on small-group learning and personalised attention so every learner has opportunities to ask questions, interact with the mentor and work on projects. One-to-one options may also be available.",
        icon: Users,
      },
      {
        question: "How is my child’s progress observed?",
        answer: "Progress is visible through class participation, assignments, debugging ability and completed projects. Mentors guide learners according to their pace and help them progress towards increasingly independent work.",
        icon: Graduation,
      },
    ],
  },
  {
    id: "technology",
    label: "Tech & Materials",
    items: [
      {
        question: "What device is required for online classes?",
        answer: "A laptop or desktop computer with a stable internet connection, microphone and camera is recommended. Classes are conducted on Zoom, and we provide guidance for any required software setup.",
        icon: Code,
      },
      {
        question: "Does my child need a robotics kit at home?",
        answer: "Hardware-based programs such as robotics, Arduino, electronics and IoT require the relevant kit or components. Robotronix™ will clearly explain what is required and whether it is included before enrolment. Software programs such as Scratch, Python and web development do not require a robotics kit.",
        icon: Circuit,
      },
      {
        question: "Are class recordings provided?",
        answer: "No. To protect learner privacy, class recordings are not provided. However, learning materials such as slides, assignments, project resources and supporting files are made accessible for revision and practice.",
        icon: BookOpen,
      },
      {
        question: "Is homework or practice required outside class?",
        answer: "Assignments and short practice activities may be shared to reinforce what was taught. Regular practice is encouraged because it helps learners complete projects more confidently, but the workload should remain manageable alongside school.",
        icon: Sparkles,
      },
    ],
  },
  {
    id: "support",
    label: "Fees & Support",
    items: [
      {
        question: "Can a scheduled class be changed or rescheduled?",
        answer: "Please inform Robotronix™ as early as possible. Rescheduling or a make-up option depends on the program format, batch schedule, mentor availability and the terms communicated at enrolment.",
        icon: Refresh,
      },
      {
        question: "What happens if my child misses a class?",
        answer: "A missed group session does not automatically qualify for a refund or individual make-up class. Where practical, available learning materials or another suitable option may be suggested according to the program terms.",
        icon: Users,
      },
      {
        question: "Are course fees refundable?",
        answer: "Fees paid for a confirmed enrolment are non-refundable because the learner’s seat, mentor time, schedule and learning resources are reserved after enrolment. Parents are encouraged to review the program details and attend the free demo before making payment.",
        icon: MessageCircle,
      },
      {
        question: "What happens if Robotronix™ has to change a class?",
        answer: "If Robotronix™ cannot conduct a scheduled class, we will normally arrange a rescheduled session or an appropriate alternative so the paid learning session is not lost.",
        icon: Refresh,
      },
    ],
  },
] as const satisfies readonly FAQCategory[];

export function FAQ() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [openQuestionIndex, setOpenQuestionIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeCategory = faqCategories[activeCategoryIndex];

  function selectCategory(index: number) {
    if (index !== activeCategoryIndex) setOpenQuestionIndex(0);
    setActiveCategoryIndex(index);
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % faqCategories.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + faqCategories.length) % faqCategories.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = faqCategories.length - 1;
    else return;

    event.preventDefault();
    selectCategory(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className={styles.experience}>
      <div className={styles.tabs} role="tablist" aria-label="FAQ categories">
        {faqCategories.map((category, index) => {
          const selected = index === activeCategoryIndex;

          return (
            <button
              key={category.id}
              ref={(element) => { tabRefs.current[index] = element; }}
              type="button"
              role="tab"
              id={`faq-tab-${category.id}`}
              aria-selected={selected}
              aria-controls="faq-panel"
              tabIndex={selected ? 0 : -1}
              className={styles.tab}
              onClick={() => selectCategory(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>

      <div
        className={styles.panel}
        role="tabpanel"
        id="faq-panel"
        aria-labelledby={`faq-tab-${activeCategory.id}`}
      >
        <div className={styles.list}>
          {activeCategory.items.map((item, index) => {
            const isOpen = openQuestionIndex === index;
            const questionId = `faq-${activeCategory.id}-question-${index}`;
            const answerId = `faq-${activeCategory.id}-answer-${index}`;
            const Icon = item.icon;

            return (
              <div className={`${styles.card} ${isOpen ? styles.cardOpen : ""}`} key={item.question}>
                <button
                  type="button"
                  className={styles.questionButton}
                  id={questionId}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenQuestionIndex(isOpen ? -1 : index)}
                >
                  <span className={styles.icon} aria-hidden="true"><Icon size={19} /></span>
                  <span className={styles.question}>{item.question}</span>
                  <span className={styles.toggle} aria-hidden="true"><ChevronDown size={18} /></span>
                </button>
                <div
                  className={styles.answer}
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
