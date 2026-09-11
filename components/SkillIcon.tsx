import type { SkillCategory } from "@/data/programs";
import { Chart, Code, Graduation, Palette, Robot, Sparkles } from "./Icons";

export function SkillIcon({ skill, size = 20 }: { skill: SkillCategory; size?: number }) {
  if (skill === "Coding & Programming") return <Code size={size} />;
  if (skill === "Robotics & Smart Systems") return <Robot size={size} />;
  if (skill === "AI & Future Skills") return <Sparkles size={size} />;
  if (skill === "Apps, Web & Digital Design") return <Palette size={size} />;
  if (skill === "Data & Analytics") return <Chart size={size} />;
  return <Graduation size={size} />;
}
