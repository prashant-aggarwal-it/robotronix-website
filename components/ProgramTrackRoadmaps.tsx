"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { Chart, Code, Palette, Robot, Route } from "@/components/Icons";
import styles from "./ProgramTrackRoadmaps.module.css";

type TrackTone = "code" | "developer" | "robotics" | "creator" | "ai";

type TrackItem = {
  id: string;
  number: string;
  name: string;
  descriptor: string;
  typeLabel: string;
  tone: TrackTone;
  image: string;
  alt: string;
};

const trackIcon = {
  code: Code,
  developer: Route,
  robotics: Robot,
  creator: Palette,
  ai: Chart,
} as const;

const tracks: TrackItem[] = [
  {
    id: "code-build",
    number: "01",
    name: "Code & Build",
    descriptor: "Coding & Software Development",
    typeLabel: "Suggested Journey",
    tone: "code",
    image: "/track-infographics/track-01-code-build.webp",
    alt: "Code and Build learning pathway showing Scratch Coding, Mobile App Development, Web Design and Development, and Python Programming with a representative visual and build outcome for each program.",
  },
  {
    id: "developer-pro",
    number: "02",
    name: "Developer Pro",
    descriptor: "Advanced Computer Science & Development",
    typeLabel: "Independent Specialisations",
    tone: "developer",
    image: "/track-infographics/track-02-developer-pro.webp",
    alt: "Developer Pro pathway showing Database Design and SQL, Java Programming and OOP, Full-Stack Development, and Data Structures and Algorithms as independent specialisations with representative project visuals.",
  },
  {
    id: "robotics-iot",
    number: "03",
    name: "Robotics & IoT",
    descriptor: "Robotics, Electronics & Smart Systems",
    typeLabel: "Suggested Journey",
    tone: "robotics",
    image: "/track-infographics/track-03-robotics-iot.webp",
    alt: "Robotics and IoT learning pathway showing Quarky block coding, Arduino Robotics, ESP32 IoT, and AI Robotics and Computer Vision, with Raspberry Pi and Python shown as an optional advanced program.",
  },
  {
    id: "creator-studio",
    number: "04",
    name: "Creator Studio",
    descriptor: "3D Design & AI Creation",
    typeLabel: "Independent Programs",
    tone: "creator",
    image: "/track-infographics/track-04-creator-studio.webp",
    alt: "Creator Studio pathway showing 3D Design and Modelling and AI Creators as independent creative programs with representative visual outcomes.",
  },
  {
    id: "ai-data",
    number: "05",
    name: "AI & Data",
    descriptor: "AI, Data & Automation",
    typeLabel: "Independent Specialisations",
    tone: "ai",
    image: "/track-infographics/track-05-ai-data.webp",
    alt: "AI and Data pathway showing Data Analytics, Data Science with Python, and Generative AI and Automation as independent specialisations with representative project visuals.",
  },
];

export function ProgramTrackRoadmaps() {
  const [activeId, setActiveId] = useState(tracks[0].id);
  const activeTrack = tracks.find((track) => track.id === activeId) ?? tracks[0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();

    let nextIndex = index;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tracks.length) % tracks.length;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tracks.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tracks.length - 1;

    const next = tracks[nextIndex];
    setActiveId(next.id);
    requestAnimationFrame(() => document.getElementById(`pathway-tab-${next.id}`)?.focus());
  }

  return (
    <section id="learning-pathways" className={styles.section} aria-labelledby="learning-tracks-title">
      <div className="container">
        <div className={styles.sectionHead}>
          <span className="eyebrow">Learning Pathways</span>
          <h2 id="learning-tracks-title">Choose a direction. <span className="gradient-text">See where it can lead.</span></h2>
          <p>Select a track to view its visual pathway. Each program shows its own representative outcome, tools and grade fit—without adding another course-card catalogue.</p>
        </div>

        <div className={styles.trackRail} role="tablist" aria-label="Robotronix learning tracks">
          {tracks.map((track, index) => {
            const Icon = trackIcon[track.tone];
            const active = activeTrack.id === track.id;
            return (
              <button
                key={track.id}
                id={`pathway-tab-${track.id}`}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls="learning-pathway-panel"
                tabIndex={active ? 0 : -1}
                className={`${styles.trackTab} ${styles[`tab${track.tone}`]} ${active ? styles.trackTabActive : ""}`}
                onClick={() => setActiveId(track.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <span className={styles.tabIcon}><Icon size={22} /></span>
                <span className={styles.tabCopy}>
                  <small>TRACK {track.number}</small>
                  <strong>{track.name}</strong>
                  <em>{track.typeLabel}</em>
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="learning-pathway-panel"
          role="tabpanel"
          aria-labelledby={`pathway-tab-${activeTrack.id}`}
          className={`${styles.infographicShell} ${styles[activeTrack.tone]}`}
        >
          <div className={styles.activeTrackBar}>
            <div>
              <span>TRACK {activeTrack.number}</span>
              <strong>{activeTrack.name}</strong>
              <small>{activeTrack.descriptor}</small>
            </div>
            <em>{activeTrack.typeLabel}</em>
          </div>

          <div className={styles.mobileHint}>Swipe horizontally to explore the full infographic.</div>

          <div className={styles.imageViewport}>
            <Image
              key={activeTrack.image}
              src={activeTrack.image}
              alt={activeTrack.alt}
              width={1672}
              height={987}
              className={styles.infographicImage}
              sizes="(max-width: 760px) 1000px, (max-width: 1200px) 94vw, 1672px"
              quality={95}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
