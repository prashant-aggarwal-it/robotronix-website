import Image from "next/image";
import type { Program } from "@/data/programs";

type ProgramMediaProps = {
  program: Program;
  variant?: "card" | "detail" | "thumb";
  priority?: boolean;
};

export function ProgramMedia({ program, variant = "card", priority = false }: ProgramMediaProps) {
  const sizes = variant === "detail"
    ? "(max-width: 860px) 100vw, 46vw"
    : variant === "thumb"
      ? "(max-width: 650px) 100vw, 320px"
      : "(max-width: 650px) 100vw, (max-width: 1050px) 50vw, 33vw";

  return (
    <div className={`program-media program-media--${variant}`}>
      <Image
        src={program.image}
        alt={program.imageAlt}
        fill
        sizes={sizes}
        priority={priority}
        quality={86}
        className="program-media__image"
      />
      <span className="program-media__wash" aria-hidden="true" />
    </div>
  );
}
