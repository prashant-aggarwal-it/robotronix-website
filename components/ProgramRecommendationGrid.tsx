import Link from "next/link";
import { ArrowRight, Check } from "./Icons";
import { ProgramMedia } from "./ProgramMedia";
import { skillMeta, type Program } from "@/data/programs";

export function ProgramRecommendationGrid({
  items,
  compact = false,
}: {
  items: Program[];
  compact?: boolean;
}) {
  const countClass = `program-results-grid--count-${Math.min(items.length, 6)}`;

  return (
    <div className={`program-results-grid ${countClass}`} aria-label="Recommended programs">
      {items.map((program, index) => (
        <article
          key={program.slug}
          className={`program-card program-card--compact-v635 program-card--${program.accent} program-card--skill-${skillMeta[program.skill].slug}`}
          style={{ animationDelay: `${Math.min(index, 6) * 45}ms` }}
        >
          <div className="program-card__visual">
            <ProgramMedia program={program} priority={compact && index < 3} />
            <span className="program-card__grade">{program.gradeLabel}</span>
            <span className="program-card__energy" aria-hidden="true" />
          </div>

          <div className="program-card__body">
            <div className="program-card__meta program-card__meta--category-only">
              <span>{program.skill}</span>
            </div>

            <h4>{program.shortTitle}</h4>
            <p className="program-card__promise">{program.cardPromise}</p>

            <div className="program-card__tool-row">
              <b>TOOLS</b>
              <span>{program.tools.slice(0, 2).join(" • ")}</span>
            </div>

            <div className="program-card__builds">
              <b>What they’ll build</b>
              <div>{program.builds.slice(0, 2).map((item) => <span key={item}>{item}</span>)}</div>
            </div>

            {program.outcomes[0] ? (
              <div className="program-card__outcomes program-card__outcomes--compact">
                <span><Check size={15} />{program.outcomes[0]}</span>
              </div>
            ) : null}

            <div className="program-card__actions">
              <Link href={`/programs/${program.slug}#curriculum`} className="program-card__curriculum">View curriculum</Link>
              <Link href={`/programs/${program.slug}`} className="program-card__link">View program <ArrowRight size={16} /></Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
