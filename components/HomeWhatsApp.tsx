"use client";

import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { Whatsapp } from "./Icons";

const whatsappMessage = "Hi Robotronix™, I’d like to know more about your programs.";

export function HomeWhatsApp() {
  const pathname = usePathname();
  const href = `${site.whatsappHref}?text=${encodeURIComponent(whatsappMessage)}`;

  if (pathname === "/book-demo" || pathname.startsWith("/products")) return null;

  return (
    <a
      className="home-whatsapp-float"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Robotronix™ on WhatsApp"
      title="Chat on WhatsApp"
    >
      <span className="home-whatsapp-float__icon" aria-hidden="true"><Whatsapp size={26} /></span>
      <span className="home-whatsapp-float__copy"><strong>Chat on WhatsApp</strong><small>Quick questions welcome</small></span>
    </a>
  );
}
