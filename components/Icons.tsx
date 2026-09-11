import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const base = (size = 22) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

export function ArrowRight({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>;
}
export function Download({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>;
}
export function ChevronDown({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="m7 10 5 5 5-5"/></svg>;
}
export function Menu({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M4 6h16M4 12h16M4 18h16"/></svg>;
}
export function X({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="m6 6 12 12M18 6 6 18"/></svg>;
}
export function Code({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/></svg>;
}
export function Robot({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M9 7V5a3 3 0 0 1 6 0v2M8 12h.01M16 12h.01M9 16h6"/></svg>;
}
export function Sparkles({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="m12 3 1.3 3.7L17 8l-3.7 1.3L12 13l-1.3-3.7L7 8l3.7-1.3L12 3ZM5 14l.9 2.1L8 17l-2.1.9L5 20l-.9-2.1L2 17l2.1-.9L5 14ZM19 13l.9 2.1L22 16l-2.1.9L19 19l-.9-2.1L16 16l2.1-.9L19 13Z"/></svg>;
}
export function Palette({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M12 3a9 9 0 1 0 0 18h1.3a2 2 0 0 0 1.7-3c-.6-1 .1-2.2 1.3-2.2H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z"/><circle cx="7.5" cy="10" r=".7" fill="currentColor" stroke="none"/><circle cx="10" cy="6.8" r=".7" fill="currentColor" stroke="none"/><circle cx="14" cy="6.8" r=".7" fill="currentColor" stroke="none"/><circle cx="16.5" cy="10" r=".7" fill="currentColor" stroke="none"/></svg>;
}
export function Chart({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>;
}
export function Graduation({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="m2 10 10-5 10 5-10 5L2 10Z"/><path d="M6 12.5V17c3 2 9 2 12 0v-4.5M22 10v6"/></svg>;
}
export function Circuit({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h5v6h5M5 7v10M19 7v10M7 19h10"/></svg>;
}
export function Cube({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>;
}
export function Lightbulb({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M9 18h6M10 22h4M8.7 14.8A7 7 0 1 1 15.3 14.8c-.9.7-1.3 1.5-1.3 2.2h-4c0-.7-.4-1.5-1.3-2.2Z"/></svg>;
}
export function Check({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="m5 12 4 4L19 6"/></svg>;
}
export function Play({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="m9 7 8 5-8 5V7Z"/></svg>;
}
export function Users({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
}

export function Search({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><circle cx="11" cy="11" r="6"/><path d="m20 20-4.2-4.2"/></svg>;
}
export function Layers({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="m12 4 8 4-8 4-8-4 8-4Z"/><path d="m4 12 8 4 8-4"/><path d="m4 16 8 4 8-4"/></svg>;
}
export function Route({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 6h8M18 8v3a5 5 0 0 1-5 5h-1"/></svg>;
}
export function Wrench({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M14.5 6.5a4 4 0 0 0 3.8 5.1l-8 8a2 2 0 0 1-2.8-2.8l8-8a4 4 0 0 0-5.1-3.8l2.4 2.4-2.8 2.8-2.4-2.4A4 4 0 0 1 14.5 6.5Z"/></svg>;
}
export function Refresh({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M20 6v5h-5"/><path d="M4 18v-5h5"/><path d="M6.8 9A7 7 0 0 1 18 11"/><path d="M17.2 15A7 7 0 0 1 6 13"/></svg>;
}
export function BookOpen({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M2 5.5A3.5 3.5 0 0 1 5.5 2H11v18H5.5A3.5 3.5 0 0 0 2 23V5.5ZM22 5.5A3.5 3.5 0 0 0 18.5 2H13v18h5.5A3.5 3.5 0 0 1 22 23V5.5Z"/></svg>;
}

export function Trophy({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M8 4h8v4a4 4 0 0 1-8 0V4Z"/><path d="M8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 12v5M8 21h8M10 17h4"/></svg>;
}

export function MessageCircle({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.5 9.5 0 0 1-4-.9L3 21l1.9-5A8.5 8.5 0 1 1 21 11.5Z"/></svg>;
}
export function Phone({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5 13 13 0 0 0 2.9.7A2 2 0 0 1 22 16.9Z"/></svg>;
}
export function Mail({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
}
export function MapPin({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>;
}
export function ArrowUpRight({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M7 17 17 7M7 7h10v10"/></svg>;
}

export function Instagram({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>;
}
export function Facebook({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><path d="M14 8h4V4h-4c-3 0-5 2-5 5v3H6v4h3v5h4v-5h4l1-4h-5V9c0-.7.3-1 1-1Z"/></svg>;
}
export function Linkedin({ size, ...props }: IconProps) {
  return <svg {...base(size)} {...props}><rect x="3" y="9" width="4" height="12" rx="1"/><circle cx="5" cy="5" r="2"/><path d="M11 21v-7a5 5 0 0 1 10 0v7h-4v-6a2 2 0 0 0-4 0v6h-2Z"/></svg>;
}
export function Whatsapp({ size = 22, ...props }: IconProps) {
  return (
    <svg
      {...props}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.148-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.009-.371-.011-.57-.011-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.981.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.8 9.8 0 0 1 7.021 2.91 9.8 9.8 0 0 1 2.9 7.019c-.002 5.45-4.436 9.884-9.885 9.884m8.413-18.297A11.8 11.8 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.3-1.652a11.9 11.9 0 0 0 5.693 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.484-8.413Z" />
    </svg>
  );
}
