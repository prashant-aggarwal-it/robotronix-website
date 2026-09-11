import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Circuit, Code, Cube, Lightbulb, MapPin, Robot, Sparkles, Users, Wrench } from "@/components/Icons";
import { SectionHeader } from "@/components/SectionHeader";
import { RealMediaCard } from "@/components/RealMediaCard";
import { Reveal } from "@/components/Reveal";
import { makerLabMedia } from "@/data/realMedia";
import { BITSAlumniCredential } from "@/components/BITSAlumniCredential";

export const metadata: Metadata = {
  title: "Robotics & STEM Maker Lab in Delhi",
  description: "Hands-on robotics classes and STEM Maker Lab in Laxmi Nagar, Delhi with electronics, Arduino, sensors, IoT, coding, 3D design and real student projects.",
  alternates: { canonical: "/maker-lab" },
};

const makerAreas = [
  { number: "01", icon: Lightbulb, title: "Mechanics & Making", text: "Gears, structures, motion and simple machines that build engineering intuition.", image: "/images/makerlab/areas/mechanics-making-3d.webp", imageAlt: "3D illustration of a mechanics and making build with gears, wheels and simple machine parts.", tone: "orange" },
  { number: "02", icon: Circuit, title: "Electronics & Circuits", text: "Paper circuits, LEDs, breadboards and components that make electrical concepts visible.", image: "/images/makerlab/areas/electronics-circuits-3d.webp", imageAlt: "3D illustration of breadboard electronics, LEDs and a humanoid paper circuit project.", tone: "pink" },
  { number: "03", icon: Code, title: "Physical Computing", text: "Code real lights, sensors and motors—bringing programming off the screen.", image: "/images/makerlab/areas/physical-computing-3d.webp", imageAlt: "3D illustration of block coding controlling a small robot in a physical computing setup.", tone: "purple" },
  { number: "04", icon: Robot, title: "Arduino Robotics", text: "Build interactive systems with Arduino, sensors, motors and block coding or C++.", image: "/images/makerlab/areas/arduino-robotics-3d.webp", imageAlt: "3D illustration of an Arduino robotics toll gate project with ultrasonic sensor and servo barrier.", tone: "teal" },
  { number: "05", icon: Sparkles, title: "IoT & Smart Systems", text: "Connect ESP32, Wi-Fi and sensors to create smart, responsive systems.", image: "/images/makerlab/areas/iot-smart-systems-3d.webp", imageAlt: "3D illustration of an ESP32 smart home system with connected light, motion sensor and mobile app.", tone: "blue" },
  { number: "06", icon: Cube, title: "3D Design & Printing", text: "Model, prototype and print ideas to see how digital design becomes a physical product.", image: "/images/makerlab/areas/3d-design-printing-3d.webp", imageAlt: "3D illustration of a 3D printer making a prototype alongside a digital design preview.", tone: "orange" },
];

const makerProcess = [
  { icon: Wrench, title: "Build", text: "Turn an idea into a physical starting point." },
  { icon: Code, title: "Code", text: "Give the build logic, behaviour and control." },
  { icon: Circuit, title: "Test", text: "Observe what works, troubleshoot and debug." },
  { icon: Sparkles, title: "Improve", text: "Refine the solution and make it better." },
];

const signatureProjects = [
  { icon: Robot, title: "Smart Dustbin", meta: "Ultrasonic · Servo", tone: "purple" },
  { icon: Circuit, title: "Servo Toll Gate", meta: "Sensor · Automation", tone: "teal" },
  { icon: Wrench, title: "Line Follower", meta: "IR Sensors · Motion", tone: "orange" },
  { icon: Sparkles, title: "RFID Door", meta: "RFID · Access Control", tone: "pink" },
  { icon: Lightbulb, title: "Smart Irrigation", meta: "Soil Sensor · Control", tone: "blue" },
  { icon: Cube, title: "3D Product Prototype", meta: "Model · Print · Refine", tone: "violet" },
];

const makerStages = [
  { number: "01", title: "Explore & Make", focus: "Mechanics · Circuits · Block Coding", text: "Make cause-and-effect visible through mechanisms, simple circuits and playful physical computing.", tone: "orange" },
  { number: "02", title: "Build & Control", focus: "Sensors · Motors · Arduino", text: "Turn ideas into responsive systems and robots through guided building and coding.", tone: "teal" },
  { number: "03", title: "Smart Systems & Robotics", focus: "Text Coding · ESP32 · IoT", text: "Connect hardware, data and logic through more independent automation and smart-system projects.", tone: "purple" },
];

const offlineBenefits = [
  { icon: Wrench, title: "Real Tools", text: "Handle components and equipment." },
  { icon: Users, title: "Mentor Guidance", text: "Build and troubleshoot with support." },
  { icon: Robot, title: "Build Together", text: "Learn with peer energy and collaboration." },
  { icon: Lightbulb, title: "Working Projects", text: "Take ideas to something demonstrable." },
];

const makerGallery = makerLabMedia.slice(0, 6);

export default function MakerLabPage() {
  return (
    <>
      <section className="page-hero page-hero--maker page-hero--maker-v5 site-hero-v692 site-hero-v692--maker">
        <div className="container site-hero-v692__grid">
          <Reveal className="maker-hero-copy site-hero-v692__copy" variant="heading">
            <span className="eyebrow">Robotronix™ Maker Lab • Delhi</span>
            <h1>Offline hands-on learning where children <span className="gradient-text">build for real.</span></h1>
            <p>Hands-on robotics classes in Delhi bring mechanics, electronics, coding, Arduino, IoT and 3D design together through guided projects learners can touch, test, troubleshoot and improve.</p>
            <div className="hero-actions"><Link className="button button--primary" href="/contact?source=maker-lab&audience=Parent%20%2F%20Guardian&intent=Maker%20Lab%20visit&cta=Book%20a%20Lab%20Trial#enquiry">Book a Lab Trial <ArrowRight size={18}/></Link><Link className="button button--outline" href="#maker-projects">See What They Build</Link></div>
            <BITSAlumniCredential />
            <div className="hero-proof hero-proof--maker"><span>Offline · Laxmi Nagar, Delhi</span><i aria-hidden="true">•</i><span>Small batches</span><i aria-hidden="true">•</i><span>Hands-on mentoring</span></div>
          </Reveal>
          <div className="maker-hero-premium maker-hero-premium--single-v693 site-hero-v692__media" aria-label="Robotronix™ Maker Lab students building robotics, electronics and 3D printing projects">
            <div className="maker-hero-premium__frame maker-hero-premium__frame--single-v693">
              <Image
                src="/hero/makerlab-premium-hero-v6100.webp"
                alt="Students in a premium Robotronix Maker Lab building an Arduino robot, exploring electronics and paper circuits, mechanics, and 3D printing with mentor guidance"
                fill
                priority
                sizes="(max-width: 1100px) 100vw, 56vw"
                className="maker-hero-premium__single-image-v693"
              />
              <div className="maker-hero-premium__badge maker-hero-premium__badge--single-v693"><Robot size={18}/><span><b>REAL MAKER LAB</b><small>Build • Code • Test • Improve</small></span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section maker-experience-v5 maker-experience-v683">
        <div className="container">
          <SectionHeader eyebrow="Inside the lab" title={<>Build it. Code it. Test it. <span className="gradient-text">Make it better.</span></>} text="A simple project rhythm learners repeat across every capability in the Lab." />
          <div className="maker-process-v683 maker-process-v684" aria-label="Maker Lab project cycle">
            {makerProcess.map(({icon:Icon,title,text},index)=><article key={title}><span><Icon size={21}/></span><div><small>0{index+1}</small><strong>{title}</strong><p>{text}</p></div></article>)}
          </div>
          <div className="maker-capability-heading"><span className="eyebrow">Core Maker Lab capabilities</span><h3>Six ways learners turn ideas into working things.</h3></div>
          <div className="maker-experience-v5__grid">
            {makerAreas.map(({number,icon:Icon,title,text,image,imageAlt,tone}) => (
              <article className={`maker-experience-v5__card maker-experience-v5__card--${tone}`} key={title}>
                <div className="maker-experience-v5__media">
                  <div className="maker-experience-v5__image-frame"><Image src={image} alt={imageAlt} fill className="maker-experience-v5__image" sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw" /><span className="maker-experience-v5__image-overlay" aria-hidden="true" /></div>
                  <b className="maker-experience-v5__number">{number}</b><span className="maker-experience-v5__icon" aria-hidden="true"><Icon size={27}/></span>
                </div>
                <div className="maker-experience-v5__content"><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section real-gallery-section real-gallery-section--maker">
        <div className="container">
          <SectionHeader eyebrow="Students at work" title={<>Real students. Real builds. <span className="gradient-text">Real learning.</span></>} text="A glimpse inside the Robotronix™ Maker Lab—students assembling mechanisms, building robots, exploring 3D design and printing, testing ideas and creating together." />
          <div className="real-gallery-grid real-gallery-grid--six maker-gallery-grid-v688">{makerGallery.map((item,index)=><RealMediaCard key={item.src} item={item} className={`real-gallery-card real-gallery-card--${index+1}`} reveal revealDelay={index * 65} sizes="(max-width: 700px) 100vw, (max-width: 1080px) 50vw, 33vw" />)}</div>
          <div className="maker-gallery-action-v684"><Link href="/showcase" className="text-link">View Student Showcase <ArrowRight size={17}/></Link></div>
        </div>
      </section>

      <section className="section maker-projects-v5 maker-projects-v683 maker-projects-v684" id="maker-projects">
        <div className="container maker-projects-v684__grid">
          <div className="maker-projects-v684__intro"><span className="eyebrow">What learners actually build</span><h2>Projects make concepts stick.</h2><p>Signature builds span robotics, automation, sensing and 3D design—always with room to test, troubleshoot and improve.</p><Link href="/showcase" className="text-link">Explore Student Showcase <ArrowRight size={17}/></Link></div>
          <div className="maker-signature-projects-v684">{signatureProjects.map(({icon:Icon,title,meta,tone},index)=><article className={`maker-signature-project-v684 maker-signature-project-v684--${tone}`} key={title}><span className="maker-signature-project-v684__icon"><Icon size={22}/></span><div><small>{String(index+1).padStart(2,"0")} · {meta}</small><strong>{title}</strong></div></article>)}</div>
        </div>
      </section>

      <section className="section maker-stages-v683" id="maker-stages">
        <div className="container">
          <SectionHeader eyebrow="Learning by stage" title={<>Progress without a <span className="gradient-text">rigid age ladder.</span></>} text="Starting point depends on age, experience and readiness; the tools deepen as confidence grows." align="center" />
          <div className="maker-stages-v683__grid maker-stages-v684__grid">{makerStages.map((stage)=><article className={`maker-stages-v683__card maker-stages-v683__card--${stage.tone}`} key={stage.title}><span>{stage.number}</span><small>{stage.focus}</small><h3>{stage.title}</h3><p>{stage.text}</p></article>)}</div>
        </div>
      </section>

      <section className="section maker-offline-v683 maker-offline-v684">
        <div className="container maker-offline-v684__shell">
          <div className="maker-offline-v684__intro"><span className="eyebrow">Why the offline Lab matters</span><h2>Touch it. Test it. Build together.</h2><p>Real tools, immediate feedback and shared making add a physical layer that screens alone cannot provide.</p></div>
          <div className="maker-offline-v683__grid maker-offline-v684__grid">{offlineBenefits.map(({icon:Icon,title,text})=><article key={title}><span><Icon size={21}/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        </div>
      </section>

      <section className="section maker-location-v683">
        <div className="container maker-location-v683__shell">
          <div className="maker-location-v683__copy"><span className="eyebrow">Maker Lab • Laxmi Nagar, Delhi</span><h2>Come see hands-on learning <span className="gradient-text">in action.</span></h2><p>F-184/D, Laxmi Nagar, Delhi 110092 • Near V3S Mall</p><div className="maker-location-v683__meta"><span><MapPin size={17}/> Offline Maker Lab</span><span><Users size={17}/> Small batches</span><span><Robot size={17}/> Project-led learning</span></div><div className="maker-first-visit-v684"><strong>Your first visit</strong><span>Visit the lab · Meet the mentor · Explore the setup · Find the right starting level</span></div></div>
          <div className="maker-location-v683__actions"><Link className="button button--primary" href="/contact?source=maker-lab&audience=Parent%20%2F%20Guardian&intent=Maker%20Lab%20visit&cta=Book%20a%20Lab%20Trial#enquiry">Book a Lab Trial <ArrowRight size={18}/></Link><Link className="button button--outline" href="/contact?source=maker-lab&audience=Parent%20%2F%20Guardian&intent=Maker%20Lab%20visit&cta=Talk%20to%20Us#enquiry">Talk to Us</Link></div>
        </div>
      </section>
    </>
  );
}
