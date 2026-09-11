"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/site";
import { gradeBands, skillCategories, skillMeta } from "@/data/programs";
import { ArrowRight, ChevronDown, Code, Graduation, Menu, Robot, Sparkles, Users, X } from "./Icons";
import { SkillIcon } from "./SkillIcon";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isSchools = pathname?.startsWith("/schools");
  const isCSR = pathname?.startsWith("/csr-partnerships");
  const isPreschools = pathname?.startsWith("/preschools");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const programsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setProgramsOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!programsOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!programsRef.current?.contains(event.target as Node)) setProgramsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProgramsOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [programsOpen]);

  return (
    <>
      <div className={`announcement-bar ${isHome ? "announcement-bar--home-ecosystem" : ""}`}>
        {isHome ? (
          <div className="announcement-ecosystem__inner">
            <div className="announcement-ecosystem__label"><Sparkles size={14} /><span>ROBOTRONIX™ ECOSYSTEM</span></div>
            <div className="announcement-ecosystem__viewport" aria-label="Robotronix™ ecosystem for parents, schools, Maker Lab, preschools and educators">
              <div className="announcement-ecosystem__track">
                {[false, true].map((duplicate) => (
                  <div className="announcement-ecosystem__group" aria-hidden={duplicate || undefined} key={duplicate ? "ecosystem-duplicate" : "ecosystem-primary"}>
                    {[
                      { icon: Code, label: "FOR PARENTS", text: "Live Online · 1:1 & Small Groups", href: "/programs", tone: "purple" },
                      { icon: Graduation, label: "FOR SCHOOLS", text: "Tech Labs · Composite Skill Labs · Curriculum", href: "/schools", tone: "orange" },
                      { icon: Robot, label: "MAKER LAB · DELHI", text: "Robotics · Coding · Making", href: "/maker-lab", tone: "teal" },
                      { icon: Sparkles, label: "FOR PRESCHOOLS", text: "Early STEM · Building · Robotics Readiness", href: "/preschools", tone: "pink" },
                      { icon: Users, label: "FOR EDUCATORS", text: "Teacher Training · AI · Coding · Robotics", href: "/schools#teacher-enablement", tone: "blue" },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link className={`announcement-ecosystem__item announcement-ecosystem__item--${item.tone}`} href={item.href} key={`${duplicate ? "duplicate-" : ""}${item.label}`} tabIndex={duplicate ? -1 : undefined}>
                          <span className="announcement-ecosystem__icon"><Icon size={15} /></span>
                          <span className="announcement-ecosystem__copy"><strong>{item.label}</strong><small>{item.text}</small></span>
                          <span className="announcement-ecosystem__spark" aria-hidden="true">✦</span>
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="container announcement-bar__inner">
            <span className="announcement-dot" aria-hidden="true" />
            <span>{isCSR ? "Planning a STEM, AI or Robotics CSR initiative?" : isPreschools ? "Planning hands-on early STEM for your preschool?" : isSchools ? "Planning Robotics, Coding or AI learning for your school?" : "Admissions open for live programs & Maker Lab batches"}</span>
            <Link href={isCSR ? "/contact?source=announcement&audience=CSR%20%2F%20NGO%20%2F%20Organisation&intent=CSR%20%2F%20NGO%20partnership&cta=Discuss%20a%20CSR%20initiative#enquiry" : isPreschools ? "/contact?source=announcement&audience=Preschool&intent=Preschool%20STEM%20program&cta=Plan%20a%20preschool%20demo#enquiry" : isSchools ? "/contact?source=announcement&audience=School%20%2F%20Institution&intent=School%20program%20%2F%20Tech%20Lab&cta=Request%20a%20school%20consultation#enquiry" : "/contact?source=announcement&audience=Parent%20%2F%20Guardian&intent=Book%20a%20free%20demo&cta=Book%20a%20free%20demo#enquiry"}>{isCSR ? "Discuss a CSR initiative" : isPreschools ? "Plan a preschool demo" : isSchools ? "Request a school consultation" : "Book a free demo"} <ArrowRight size={15} /></Link>
          </div>
        )}
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="Robotronix™ home">
            <Image src="/brand/robotronix-horizontal-transparent.png" alt="Robotronix™ Future Ready Skills" width={400} height={103} priority />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) =>
              item.hasMegaMenu ? (
                <div
                  ref={programsRef}
                  className="nav-item nav-item--mega"
                  key={item.label}
                  onMouseEnter={() => setProgramsOpen(true)}
                  onMouseLeave={() => setProgramsOpen(false)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setProgramsOpen(false);
                      (event.currentTarget.querySelector(".nav-link--button") as HTMLButtonElement | null)?.focus();
                    }
                  }}
                >
                  <div className="nav-item__trigger">
                    <Link
                      className="nav-link"
                      aria-current={pathname === item.href ? "page" : undefined}
                      href={item.href}
                      onClick={(event) => {
                        setProgramsOpen(false);
                        if (pathname === item.href) {
                          event.preventDefault();
                          window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                        }
                      }}
                    >
                      {item.label}
                    </Link>
                    <button
                      className="nav-link nav-link--button nav-link--chevron"
                      aria-label="Open Programs menu"
                      aria-expanded={programsOpen}
                      aria-controls="programs-mega-menu"
                      onClick={() => setProgramsOpen((v) => !v)}
                    >
                      <ChevronDown size={16} />
                    </button>
                  </div>

                  <div id="programs-mega-menu" className={`mega-menu ${programsOpen ? "is-open" : ""}`} aria-hidden={!programsOpen} inert={programsOpen ? undefined : true}>
                    <div>
                      <p className="mega-title">By grade</p>
                      <div className="mega-list">
                        {gradeBands.map((band) => (
                          <Link key={band.label} href={`/programs?grade=${band.min}-${band.max}#program-finder`} onClick={() => setProgramsOpen(false)}>{band.label}</Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mega-title">By interest</p>
                      <div className="mega-list mega-list--skills">
                        {skillCategories.map((skill) => (
                          <Link className={`mega-skill mega-skill--${skillMeta[skill].slug}`} key={skill} href={`/programs?skill=${encodeURIComponent(skill)}#program-finder`} onClick={() => setProgramsOpen(false)}>
                            <span className="mega-icon"><SkillIcon skill={skill} size={17} /></span><b>{skill}</b>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <Link href="/programs" className="mega-menu__footer-link" onClick={() => setProgramsOpen(false)}>
                      View all programs <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ) : (
                <Link className="nav-link" aria-current={pathname === item.href ? "page" : undefined} href={item.href} key={item.label}>{item.label}</Link>
              )
            )}
          </nav>

          <div className="header-actions">
            <Link href="/contact" className="button button--small button--primary">Talk to Us <ArrowRight size={17} /></Link>
            <button className="mobile-menu-button" aria-label="Toggle menu" aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen((v) => !v)}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div id="mobile-navigation" className={`mobile-panel ${mobileOpen ? "is-open" : ""}`} aria-hidden={!mobileOpen} inert={mobileOpen ? undefined : true}>
          <div className="container mobile-panel__inner">
            {navItems.map((item) => <Link key={item.label} href={item.href} onClick={() => setMobileOpen(false)}>{item.label}</Link>)}
            <Link className="button button--primary" href="/contact" onClick={() => setMobileOpen(false)}>Talk to Us <ArrowRight size={17} /></Link>
          </div>
        </div>
      </header>
    </>
  );
}
