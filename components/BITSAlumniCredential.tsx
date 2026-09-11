import Image from "next/image";

type BITSAlumniCredentialProps = {
  variant?: "home" | "internal";
  className?: string;
};

export function BITSAlumniCredential({ variant = "internal", className = "" }: BITSAlumniCredentialProps) {
  return (
    <div
      className={`bits-alumni-credential bits-alumni-credential--${variant} ${className}`.trim()}
      aria-label="A BITS-Pilani Alumni Initiative"
    >
      <Image
        src="/brand/bits-pilani-alumni-credential-clean.png"
        alt="A BITS-Pilani Alumni Initiative"
        width={900}
        height={300}
        sizes={variant === "home" ? "(max-width: 760px) 138px, 160px" : "(max-width: 760px) 132px, 150px"}
        className="bits-alumni-credential__image"
      />
    </div>
  );
}
