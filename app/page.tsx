import type { Metadata } from "next";
import {
  FAQSection,
  FinalCTA,
  Hero,
  ProgramsSection,
  RealLearningInActionSection,
  SchoolsSection,
  TestimonialsSection,
  WhySection,
} from "@/components/HomeSections";
import { site } from "@/data/site";
import { LearningLoopRibbon } from "@/components/HomeRibbons";

export const metadata: Metadata = {
  title: "Coding, Robotics & AI Classes for Kids",
  description: "Live online coding, robotics and AI classes for kids and school students, plus hands-on STEM and Maker Lab learning in Delhi for Grades 2–12.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.legalName,
    alternateName: "Robotronix™",
    url: site.url,
    logo: `${site.url}/brand/robotronix-stacked-transparent.png`,
    description: "Live coding, robotics, AI and STEM education for school students, with online programs, a Delhi Maker Lab and school technology programs.",
    telephone: site.phoneDisplay,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "F-184/D, Laxmi Nagar",
      addressLocality: "Delhi",
      postalCode: "110092",
      addressCountry: "IN",
    },
    sameAs: [site.instagramHref, site.facebookHref, site.linkedinHref],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <ProgramsSection />
      <WhySection />
      <LearningLoopRibbon />
      <RealLearningInActionSection />
      <SchoolsSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
