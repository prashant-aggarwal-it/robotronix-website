import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Fredoka, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContentProtection } from "@/components/ContentProtection";
import { HomeWhatsApp } from "@/components/HomeWhatsApp";
import { BackToTop } from "@/components/BackToTop";
import { RouteScrollManager } from "@/components/RouteScrollManager";
import { site } from "@/data/site";

const headingFont = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
  display: "swap",
});


const preschoolFont = Fredoka({
  subsets: ["latin"],
  variable: "--font-preschool",
  weight: ["600", "700"],
  display: "swap",
});
const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Robotronix™ | Coding, Robotics, AI & Future-Ready Skills for Students",
    template: "%s | Robotronix™",
  },
  description: "Live, project-based Coding, Robotics, AI, Web, Data and Maker programs for Grades 2–12. Online learning and hands-on Maker Lab in Delhi.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Robotronix™ – Future Ready Skills",
    description: "Coding, Robotics, AI, Design, Data and hands-on Maker learning for Grades 2–12.",
    url: site.url,
    siteName: "Robotronix™",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/brand/robotronix-social.png", width: 1200, height: 630, alt: "Robotronix™ Future Ready Skills" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Robotronix™ – Future Ready Skills",
    description: "Coding, Robotics, AI, Design, Data and Maker learning for Grades 2–12.",
    images: ["/brand/robotronix-social.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      suppressHydrationWarning
      lang="en-IN"
      className={`${bodyFont.variable} ${headingFont.variable} ${preschoolFont.variable}`}
      data-typography="outfit-plus-jakarta"
      style={{
        "--font-heading": headingFont.style.fontFamily,
        "--font-copy": bodyFont.style.fontFamily,
      } as CSSProperties}
    >
      <body suppressHydrationWarning className={bodyFont.className}>
        <ContentProtection />
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <RouteScrollManager />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <BackToTop />
        <HomeWhatsApp />
      </body>
    </html>
  );
}
