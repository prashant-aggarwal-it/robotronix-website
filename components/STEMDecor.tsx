import type { SVGProps } from "react";

type DecorProps = SVGProps<SVGSVGElement> & { className?: string };

export function CircuitPattern({ className = "", ...props }: DecorProps) {
  return (
    <svg className={`stem-decor stem-decor--circuit ${className}`} viewBox="0 0 420 260" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="M16 51h86c20 0 28 10 28 28v26c0 18 9 27 28 27h82" />
      <path d="M404 58h-66c-17 0-25 8-25 25v61c0 18-9 27-27 27h-58" />
      <path d="M32 207h54c18 0 27-9 27-27v-20c0-18 9-27 27-27h29" />
      <path d="M392 220h-91c-19 0-28-9-28-28v-18" />
      <circle cx="16" cy="51" r="7" />
      <circle cx="240" cy="132" r="7" />
      <circle cx="404" cy="58" r="7" />
      <circle cx="228" cy="171" r="7" />
      <circle cx="32" cy="207" r="7" />
      <circle cx="392" cy="220" r="7" />
      <rect x="168" y="92" width="60" height="80" rx="14" />
      <path d="M180 107h36M180 122h22M180 137h31M180 152h17" />
    </svg>
  );
}

export function NodeNetwork({ className = "", ...props }: DecorProps) {
  return (
    <svg className={`stem-decor stem-decor--nodes ${className}`} viewBox="0 0 360 260" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="m48 58 75 38 72-54 91 34 25 83-75 54-88-24-84 22-25-78 9-75Z" />
      <path d="m123 96 25 93M195 42l41 171M286 76l-138 113M39 133l197 80M48 58l238 18M64 211l131-169" />
      {[ [48,58], [123,96], [195,42], [286,76], [311,159], [236,213], [148,189], [64,211], [39,133] ].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 8 : 5} />)}
    </svg>
  );
}

export function WireframeCube({ className = "", ...props }: DecorProps) {
  return (
    <svg className={`stem-decor stem-decor--cube ${className}`} viewBox="0 0 220 220" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="m110 18 78 45v92l-78 45-78-45V63l78-45Z" />
      <path d="m32 63 78 45 78-45M110 108v92M62 80l78 45M158 80l-78 45" />
      <circle cx="110" cy="18" r="5" /><circle cx="188" cy="63" r="5" /><circle cx="188" cy="155" r="5" /><circle cx="110" cy="200" r="5" /><circle cx="32" cy="155" r="5" /><circle cx="32" cy="63" r="5" />
    </svg>
  );
}

export function DataWave({ className = "", ...props }: DecorProps) {
  return (
    <svg className={`stem-decor stem-decor--wave ${className}`} viewBox="0 0 420 190" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="M12 146c39-8 44-54 82-54 37 0 47 38 81 38 34 0 45-84 84-84 35 0 50 62 83 62 28 0 43-29 66-42" />
      <path d="M12 160h396M46 160v-28M98 160v-53M150 160v-18M202 160v-72M254 160v-96M306 160v-42M358 160v-65" />
      <circle cx="94" cy="92" r="5"/><circle cx="175" cy="130" r="5"/><circle cx="259" cy="46" r="5"/><circle cx="342" cy="108" r="5"/>
    </svg>
  );
}

export function CodeBrackets({ className = "", ...props }: DecorProps) {
  return (
    <svg className={`stem-decor stem-decor--code ${className}`} viewBox="0 0 300 220" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="m100 48-55 62 55 62M200 48l55 62-55 62M174 30l-48 160" />
      <path d="M116 69h39M106 87h62M96 105h44M162 124h39M146 143h58" />
    </svg>
  );
}

export function GearSketch({ className = "", ...props }: DecorProps) {
  return (
    <svg className={`stem-decor stem-decor--gear ${className}`} viewBox="0 0 240 240" fill="none" aria-hidden="true" focusable="false" {...props}>
      <circle cx="120" cy="120" r="45" />
      <circle cx="120" cy="120" r="17" />
      <path d="M120 28v31M120 181v31M28 120h31M181 120h31M55 55l22 22M163 163l22 22M185 55l-22 22M77 163l-22 22" />
      <path d="M90 35l8 28M150 177l8 28M35 150l28-8M177 98l28-8M52 79l27 14M161 147l27 14M161 93l27-14M52 161l27-14" />
    </svg>
  );
}

export function SparkField() {
  return (
    <div className="spark-field" aria-hidden="true">
      <span className="spark-field__a">+</span>
      <span className="spark-field__b">✦</span>
      <span className="spark-field__c">•</span>
      <span className="spark-field__d">+</span>
      <span className="spark-field__e">✦</span>
    </div>
  );
}

export function AtomOrbit({ className = "", ...props }: DecorProps) {
  return (
    <svg className={`stem-decor stem-decor--atom ${className}`} viewBox="0 0 260 260" fill="none" aria-hidden="true" focusable="false" {...props}>
      <circle cx="130" cy="130" r="12" />
      <ellipse cx="130" cy="130" rx="93" ry="34" />
      <ellipse cx="130" cy="130" rx="93" ry="34" transform="rotate(60 130 130)" />
      <ellipse cx="130" cy="130" rx="93" ry="34" transform="rotate(120 130 130)" />
      <circle cx="220" cy="130" r="7" className="atom-electron atom-electron--one" />
      <circle cx="84" cy="49" r="7" className="atom-electron atom-electron--two" />
      <circle cx="83" cy="211" r="7" className="atom-electron atom-electron--three" />
    </svg>
  );
}

export function CircuitChip({ className = "", ...props }: DecorProps) {
  return (
    <svg className={`stem-decor stem-decor--chip ${className}`} viewBox="0 0 260 260" fill="none" aria-hidden="true" focusable="false" {...props}>
      <rect x="72" y="72" width="116" height="116" rx="24" />
      <rect x="102" y="102" width="56" height="56" rx="13" />
      {[86,112,138,164].map((v)=><path key={`t${v}`} d={`M${v} 72V42`} />)}
      {[86,112,138,164].map((v)=><path key={`b${v}`} d={`M${v} 188v30`} />)}
      {[86,112,138,164].map((v)=><path key={`l${v}`} d={`M72 ${v}H42`} />)}
      {[86,112,138,164].map((v)=><path key={`r${v}`} d={`M188 ${v}h30`} />)}
      <path d="M114 128h32M130 112v32" />
    </svg>
  );
}

export function BinaryTrail({ className = "" }: { className?: string }) {
  return <div className={`binary-trail ${className}`} aria-hidden="true"><span>01</span><span>10</span><span>11</span><span>AI</span><span>101</span><span>CODE</span></div>;
}
