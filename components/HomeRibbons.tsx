import { Sparkles } from "./Icons";

const learningSteps = [
  { label: "BUILD", tone: "violet" },
  { label: "CODE", tone: "blue" },
  { label: "CREATE", tone: "pink" },
  { label: "TEST", tone: "cyan" },
  { label: "IMPROVE", tone: "orange" },
  { label: "INNOVATE", tone: "teal" },
] as const;

function LearningLoopGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="home-learning-loop__group" aria-hidden={duplicate || undefined}>
      {learningSteps.map((step) => (
        <span className={`home-learning-loop__step home-learning-loop__step--${step.tone}`} key={`${duplicate ? "duplicate-" : ""}${step.label}`}>
          <strong>{step.label}</strong><i aria-hidden="true">✦</i>
        </span>
      ))}
    </div>
  );
}

export function LearningLoopRibbon() {
  return (
    <aside className="home-learning-loop" aria-label="Robotronix™ learning loop">
      <div className="container home-learning-loop__inner">
        <span className="home-learning-loop__label"><Sparkles size={15} /> THE ROBOTRONIX™ LEARNING LOOP</span>
        <div className="home-learning-loop__viewport">
          <div className="home-learning-loop__track">
            <LearningLoopGroup />
            <LearningLoopGroup duplicate />
          </div>
        </div>
      </div>
    </aside>
  );
}
