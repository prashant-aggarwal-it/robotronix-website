"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { gradeBands, programs, skillCategories, skillMeta, type SkillCategory } from "@/data/programs";
import { ArrowRight, Check } from "./Icons";
import { SkillIcon } from "./SkillIcon";
import { ProgramRecommendationGrid } from "./ProgramRecommendationGrid";

const allGrade = { label: "All Grades", min: 2, max: 12 };
const allSkillsLabel = "All Skills" as const;

type GradeBand = { label: string; min: number; max: number };

type ProgramFinderProps = {
  compact?: boolean;
  initialGrade?: string;
  initialSkill?: string;
};

function resolveGradeBand(value?: string) {
  if (!value) return allGrade;
  return gradeBands.find((band) => `${band.min}-${band.max}` === value) ?? allGrade;
}

function resolveSkill(value?: string) {
  if (!value) return allSkillsLabel;
  return skillCategories.includes(value as SkillCategory)
    ? (value as SkillCategory)
    : allSkillsLabel;
}

export function ProgramFinder({ compact = false, initialGrade, initialSkill }: ProgramFinderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [localGrade, setLocalGrade] = useState<GradeBand>(() => resolveGradeBand(initialGrade));
  const [localSkill, setLocalSkill] = useState<SkillCategory | typeof allSkillsLabel>(() => resolveSkill(initialSkill));

  const grade = compact ? localGrade : resolveGradeBand(searchParams.get("grade") ?? initialGrade);
  const skill = compact ? localSkill : resolveSkill(searchParams.get("skill") ?? initialSkill);

  const updateFilters = (nextGrade: GradeBand, nextSkill: SkillCategory | typeof allSkillsLabel) => {
    if (compact) {
      setLocalGrade(nextGrade);
      setLocalSkill(nextSkill);
      return;
    }

    const params = new URLSearchParams(searchParams.toString());

    if (nextGrade.label === allGrade.label) params.delete("grade");
    else params.set("grade", `${nextGrade.min}-${nextGrade.max}`);

    if (nextSkill === allSkillsLabel) params.delete("skill");
    else params.set("skill", nextSkill);

    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}#program-finder` : `${pathname}#program-finder`, { scroll: false });
  };

  const filtered = useMemo(() => {
    return programs.filter((program) => {
      const gradeMatches = program.grades[0] <= grade.max && program.grades[1] >= grade.min;
      const skillMatches = skill === allSkillsLabel || program.skill === skill;
      return gradeMatches && skillMatches;
    });
  }, [grade, skill]);

  const allSelected = grade.label === "All Grades" && skill === allSkillsLabel;
  const resultLabel = compact
    ? (allSelected ? "Programs that grow with them" : `${filtered.length} matching ${filtered.length === 1 ? "program" : "programs"}`)
    : (allSelected ? `All ${filtered.length} programs` : `${filtered.length} suitable ${filtered.length === 1 ? "program" : "programs"}`);

  const displayedPrograms = compact ? filtered.slice(0, 6) : filtered;
  const hasMoreHomepageMatches = compact && filtered.length > displayedPrograms.length;
  const queryParts: string[] = [];
  if (grade.label !== "All Grades") queryParts.push(`grade=${encodeURIComponent(`${grade.min}-${grade.max}`)}`);
  if (skill !== allSkillsLabel) queryParts.push(`skill=${encodeURIComponent(skill)}`);
  const matchingProgramsHref = queryParts.length
    ? `/programs?${queryParts.join("&")}#program-finder`
    : "/programs#program-finder";

  return (
    <div id={compact ? "program-finder" : undefined} className={`program-finder ${compact ? "program-finder--compact" : "program-finder--full"}`}>
      <div className="finder-panel">
        <div className="finder-step">
          <div className="finder-step__label"><span>1</span> What grade is your child in?</div>
          <div className="chip-row">
            {[allGrade, ...gradeBands].map((band) => {
              const active = grade.label === band.label;
              return (
                <button key={band.label} className={`filter-chip filter-chip--grade ${active ? "is-active" : ""}`} onClick={() => updateFilters(band, skill)} aria-pressed={active}>
                  {active ? <Check size={15} /> : null}{band.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="finder-divider" />

        <div className="finder-step">
          <div className="finder-step__label"><span>2</span> What would they like to explore?</div>
          <div className="chip-row chip-row--skills">
            <button className={`filter-chip filter-chip--skill ${skill === allSkillsLabel ? "is-active" : ""}`} onClick={() => updateFilters(grade, allSkillsLabel)} aria-pressed={skill === allSkillsLabel}>
              {skill === allSkillsLabel ? <Check size={15} /> : null}All Skills
            </button>
            {skillCategories.map((item) => (
              <button
                key={item}
                className={`filter-chip filter-chip--skill filter-chip--${skillMeta[item].slug} ${skill === item ? "is-active" : ""}`}
                onClick={() => updateFilters(grade, item)}
                aria-pressed={skill === item}
              >
                {skill === item ? <Check size={15} /> : null}
                <span className="filter-chip__icon"><SkillIcon skill={item} size={17} /></span>{item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="finder-results-head" aria-live="polite">
        <div>
          <span className="finder-result-count">{resultLabel}</span>
          <h3>{grade.label === "All Grades" ? "Programs for every stage" : `Recommended for ${grade.label}`}</h3>
        </div>
        {compact ? <Link href="/programs" className="text-link">Explore All Programs <ArrowRight size={17} /></Link> : null}
      </div>

      {filtered.length ? (
        <>
          <div className="finder-shared-proof" aria-label="Shared learning format">
            <span><Check size={15}/> Live mentor-led</span>
            <span><Check size={15}/> Project-based learning</span>
            {!compact ? <span><Check size={15}/> Filters stay linked to the page URL</span> : null}
          </div>
          <ProgramRecommendationGrid items={displayedPrograms} compact={compact} />
          {hasMoreHomepageMatches ? (
            <div className="finder-more-matches">
              <Link href={matchingProgramsHref} className="button button--outline">
                {grade.label === "All Grades" && skill === allSkillsLabel ? "Explore all programs" : `Explore all ${filtered.length} matching programs`} <ArrowRight size={17} />
              </Link>
            </div>
          ) : null}
        </>
      ) : (
        <div className="empty-state"><h3>No exact match yet.</h3><p>Try another skill or let us recommend the best starting point for your child.</p><Link className="button button--primary" href="/contact?source=program-finder-empty&audience=Parent%20%2F%20Guardian&intent=Program%20guidance&cta=Get%20program%20guidance#enquiry">Get program guidance <ArrowRight size={17}/></Link></div>
      )}
    </div>
  );
}
