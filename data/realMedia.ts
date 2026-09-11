export type RealMediaItem = {
  src: string;
  alt: string;
  label?: string;
  caption?: string;
  objectPosition?: string;
};

/**
 * V6.9 media refresh notes
 * ------------------------
 * This refresh uses a wider spread of the uploaded Robotronix™ photographs,
 * adds cleaned / enhanced web assets, reduces repetition across the site and
 * prioritises faces, working projects and clearer learning context.
 */

export const homeHeroMedia: RealMediaItem[] = [
  {
    src: "/real-images/home-hero-main-v69.webp",
    alt: "A group of students building and exploring hands-on models together during a Robotronix™ session",
    label: "HANDS-ON LEARNING",
    caption: "Real students building together",
    objectPosition: "center 44%",
  },
  {
    src: "/real-images/home-hero-digital-v69.webp",
    alt: "A student smiling beside a laptop showing a creative digital project",
    label: "DIGITAL CREATION",
    caption: "Create, not just consume",
    objectPosition: "center 45%",
  },
  {
    src: "/real-images/home-hero-3d-v69.webp",
    alt: "A student standing beside a 3D printer and a digital 3D design",
    label: "3D MAKING",
    caption: "Designs become real objects",
    objectPosition: "center 47%",
  },
  {
    src: "/real-images/home-hero-competition-v69.webp",
    alt: "A student team standing beside a robotics competition display",
    label: "COMPETITIONS",
    caption: "Build, test and present",
    objectPosition: "center 45%",
  },
];

export const realLearningContexts: RealMediaItem[] = [
  {
    src: "/real-images/home-evidence-code-v69.webp",
    alt: "Students working with a laptop and electronics during a physical-computing activity",
    label: "CODE + HARDWARE",
    caption: "Programming connected to real devices",
    objectPosition: "center 52%",
  },
  {
    src: "/real-images/maker-robotics-v69.webp",
    alt: "A student working with a robotics vehicle inside the Robotronix™ Maker Lab",
    label: "ROBOTICS",
    caption: "Mechanics, motion and making",
    objectPosition: "center 46%",
  },
  {
    src: "/real-images/home-evidence-school-coding-v69.webp",
    alt: "Two students using a computer during a digital-creation session",
    label: "DIGITAL SKILLS",
    caption: "Technology used for purposeful creation",
    objectPosition: "center 42%",
  },
  {
    src: "/real-images/home-evidence-ai-v69.webp",
    alt: "A prompt engineering workshop slide displayed during a Robotronix™ future-skills class",
    label: "AI SKILLS",
    caption: "AI introduced in a structured learning context",
    objectPosition: "center 44%",
  },
  {
    src: "/real-images/home-evidence-exhibition-v69.webp",
    alt: "Students demonstrating a project during a school exhibition",
    label: "EXHIBITIONS",
    caption: "Build, demonstrate and explain",
    objectPosition: "center 48%",
  },
  {
    src: "/real-images/home-evidence-arena-v69.webp",
    alt: "Students testing robots in a competition arena",
    label: "CHALLENGES",
    caption: "Projects tested beyond regular class time",
    objectPosition: "center 48%",
  },
];

export const makerLabMedia: RealMediaItem[] = [
  {
    src: "/real-images/maker-robotics-v69.webp",
    alt: "A student working with a robotics build inside the Robotronix™ Maker Lab",
    label: "ROBOTICS + MECHANICS",
    caption: "Build, test and understand movement",
    objectPosition: "center 46%",
  },
  {
    src: "/real-images/maker-build-v69.webp",
    alt: "A student assembling a model while using a laptop for guidance",
    label: "BUILD + LEARN",
    caption: "Hands-on making with guided exploration",
    objectPosition: "center 48%",
  },
  {
    src: "/real-images/maker-3d-v69.webp",
    alt: "A student with a 3D printer and a digital design visible nearby",
    label: "3D DESIGN + PRINTING",
    caption: "From idea to prototype",
    objectPosition: "center 47%",
  },
  {
    src: "/real-images/maker-mechanics-v69.webp",
    alt: "A student presenting a mechanical model with visible gears",
    label: "MECHANICS",
    caption: "Gears, motion and engineering thinking",
    objectPosition: "center 44%",
  },
  {
    src: "/real-images/maker-propeller-v69.webp",
    alt: "A student holding a propeller-based build during a maker activity",
    label: "MODEL BUILDING",
    caption: "Simple machines and working models",
    objectPosition: "center 42%",
  },
  {
    src: "/real-images/maker-group-v69.webp",
    alt: "A group of students working together around a table during a maker session",
    label: "GROUP MAKING",
    caption: "Create together, compare ideas and iterate",
    objectPosition: "center 50%",
  },
];

export const schoolMedia: RealMediaItem[] = [
  {
    src: "/real-images/schools-hands-on-v69.webp",
    alt: "School students doing hands-on model building together",
    label: "HANDS-ON STEM",
    caption: "Students learn by making and experimenting",
    objectPosition: "center 44%",
  },
  {
    src: "/real-images/schools-coding-v69.webp",
    alt: "Students taking part in a hands-on classroom technology activity",
    label: "CLASSROOM STEM",
    caption: "Interactive sessions inside the school environment",
    objectPosition: "center 47%",
  },
  {
    src: "/real-images/schools-digital-v69.webp",
    alt: "Two students using a computer during a school digital creation session",
    label: "CODING + DIGITAL CREATION",
    caption: "Students create on screen, not only watch",
    objectPosition: "center 42%",
  },
  {
    src: "/real-images/schools-electronics-v69.webp",
    alt: "Students testing a breadboard circuit during an electronics session",
    label: "ELECTRONICS",
    caption: "Components become working circuits",
    objectPosition: "center 56%",
  },
  {
    src: "/real-images/schools-circuit-team-v69.webp",
    alt: "Two school students working together on a glowing LED circuit",
    label: "CIRCUITS",
    caption: "Concepts become visible through working outcomes",
    objectPosition: "center 45%",
  },
  {
    src: "/real-images/schools-presentation-v69.webp",
    alt: "Students presenting a project in front of a classroom display",
    label: "STUDENT PRESENTATION",
    caption: "Communication is part of learning",
    objectPosition: "center 40%",
  },
  {
    src: "/real-images/schools-exhibition-v69.webp",
    alt: "Students explaining a project setup during an exhibition",
    label: "EXHIBITION",
    caption: "Students explain what they have built",
    objectPosition: "center 48%",
  },
  {
    src: "/real-images/schools-exhibition-visitor-v69.webp",
    alt: "Students demonstrating a project to a visitor during a school exhibition",
    label: "SHOWCASE",
    caption: "Real audience, real confidence building",
    objectPosition: "center 48%",
  },
];

export const schoolMilestoneMedia: RealMediaItem[] = [
  {
    src: "/real-images/schools-exhibition-visitor-v69.webp",
    alt: "Students demonstrating a technology project to a visitor during a school showcase",
    label: "EXHIBITION",
    caption: "Working ideas presented to a real audience",
    objectPosition: "center 48%",
  },
  {
    src: "/real-images/showcase-team-v69.webp",
    alt: "A school team standing beside a competition display",
    label: "COMPETITION TEAM",
    caption: "Student work taken into an external challenge setting",
    objectPosition: "center 46%",
  },
  {
    src: "/real-images/showcase-award-v69.webp",
    alt: "A student with a certificate beside completed robotics builds",
    label: "ACHIEVEMENT",
    caption: "Effort and completed work made visible",
    objectPosition: "center 40%",
  },
  {
    src: "/real-images/showcase-arena-v69.webp",
    alt: "Students operating robots inside a challenge arena",
    label: "CHALLENGE ARENA",
    caption: "Testing and decision-making under pressure",
    objectPosition: "center 48%",
  },
];

export const showcaseMedia: RealMediaItem[] = [
  {
    src: "/real-images/showcase-award-v69.webp",
    alt: "A student holding a certificate beside assembled robotics models",
    label: "ROBOTICS + ACHIEVEMENT",
    caption: "Built work that can be demonstrated and celebrated",
    objectPosition: "center 40%",
  },
  {
    src: "/real-images/showcase-arena-v69.webp",
    alt: "Students operating robots in a competition arena",
    label: "COMPETITION ARENA",
    caption: "Real testing under challenge conditions",
    objectPosition: "center 48%",
  },
  {
    src: "/real-images/showcase-water-wheel-v69.webp",
    alt: "A student demonstrating a working project during an exhibition",
    label: "PROJECT EXHIBITION",
    caption: "Hands-on science and explanation in action",
    objectPosition: "center 44%",
  },
  {
    src: "/real-images/showcase-3d-v69.webp",
    alt: "A 3D printer displayed during a hands-on technology setting",
    label: "3D PROTOTYPING",
    caption: "Digital design turned into a physical print",
    objectPosition: "center 46%",
  },
  {
    src: "/real-images/showcase-drone-v69.webp",
    alt: "A student holding a small drone during a technology session",
    label: "DRONE EXPLORATION",
    caption: "Technology explored through real devices",
    objectPosition: "center 42%",
  },
  {
    src: "/real-images/showcase-led-v69.webp",
    alt: "A student holding a small electronics build during a hands-on activity",
    label: "ELECTRONICS",
    caption: "Small circuits with visible outcomes",
    objectPosition: "center 46%",
  },
  {
    src: "/real-images/showcase-code-hardware-v69.webp",
    alt: "Students combining laptop work with a hands-on physical-computing project",
    label: "CODE + HARDWARE",
    caption: "Programming becomes a real-world outcome",
    objectPosition: "center 52%",
  },
  {
    src: "/real-images/showcase-school-exhibition-v69.webp",
    alt: "Students discussing project work during a school exhibition",
    label: "SCHOOL EXHIBITION",
    caption: "Explain concepts to visitors, not only to a teacher",
    objectPosition: "center 48%",
  },
  {
    src: "/real-images/showcase-team-v69.webp",
    alt: "Students standing beside a robotics competition banner",
    label: "COMPETITION TEAM",
    caption: "Projects taken beyond the regular classroom",
    objectPosition: "center 46%",
  },
  {
    src: "/real-images/showcase-ai-v69.webp",
    alt: "Prompt engineering material shown during an AI learning workshop",
    label: "AI & FUTURE SKILLS",
    caption: "Future skills are part of the learning ecosystem",
    objectPosition: "center 44%",
  },
];

export const aboutMedia: RealMediaItem[] = [
  {
    src: "/real-images/about-learning-main-v69.webp",
    alt: "Students building and learning together during a Robotronix™ session",
    label: "LEARNING IN ACTION",
    caption: "Students build, test and make decisions",
    objectPosition: "center 44%",
  },
  {
    src: "/real-images/maker-robotics-v69.webp",
    alt: "A student working on a robotics build inside the Maker Lab",
    label: "MAKER LAB",
    caption: "Hands-on technology learning",
    objectPosition: "center 46%",
  },
  {
    src: "/real-images/schools-hands-on-v69.webp",
    alt: "School students learning through hands-on model building",
    label: "SCHOOLS",
    caption: "Practical learning inside classrooms",
    objectPosition: "center 44%",
  },
  {
    src: "/real-images/about-digital-v69.webp",
    alt: "A student showing a digital creation on a laptop",
    label: "DIGITAL CREATION",
    caption: "Coding and creativity can grow together",
    objectPosition: "center 45%",
  },
  {
    src: "/real-images/about-showcase-v69.webp",
    alt: "Students explaining project work during an exhibition",
    label: "SHOWCASE + EXPLAIN",
    caption: "Students learn to communicate what they built",
    objectPosition: "center 48%",
  },
];

export const mentorContextMedia: RealMediaItem[] = [
  {
    src: "/real-images/mentor-guided-v69.webp",
    alt: "An instructor guiding students while they work around a table",
    label: "GUIDED LEARNING",
    caption: "Explain the idea, then help students work through it",
    objectPosition: "center 50%",
  },
  {
    src: "/real-images/mentor-dialogue-v69.webp",
    alt: "Students discussing their work with an adult during an exhibition",
    label: "PROJECT DIALOGUE",
    caption: "Students answer questions about their own work",
    objectPosition: "center 48%",
  },
  {
    src: "/real-images/mentor-making-v69.webp",
    alt: "Students building together during a hands-on maker session",
    label: "LEARNING BY DOING",
    caption: "Mentoring supports action, testing and reflection",
    objectPosition: "center 50%",
  },
];

export const programEvidence: RealMediaItem[] = [
  {
    src: "/real-images/home-hero-digital-v69.webp",
    alt: "A student showing a digital creation on a laptop",
    label: "DIGITAL CREATION",
    caption: "Create with technology",
    objectPosition: "center 45%",
  },
  {
    src: "/real-images/program-school-v69.webp",
    alt: "Students presenting a physical-computing style project in a school setting",
    label: "CODE + HARDWARE",
    caption: "Programming connected to the real world",
    objectPosition: "center 40%",
  },
  {
    src: "/real-images/maker-build-v69.webp",
    alt: "A student assembling a model while using a laptop as support",
    label: "MAKER LEARNING",
    caption: "Build with guidance, then work independently",
    objectPosition: "center 48%",
  },
  {
    src: "/real-images/maker-3d-v69.webp",
    alt: "A student beside a 3D printer and a digital design",
    label: "3D DESIGN",
    caption: "From CAD to a printed prototype",
    objectPosition: "center 47%",
  },
  {
    src: "/real-images/showcase-ai-v69.webp",
    alt: "Prompt engineering content shown during a Robotronix™ future-skills workshop",
    label: "AI SKILLS",
    caption: "Use AI thoughtfully and purposefully",
    objectPosition: "center 44%",
  },
  {
    src: "/real-images/schools-electronics-v69.webp",
    alt: "Students assembling and testing electronics on a breadboard",
    label: "ELECTRONICS",
    caption: "Turn concepts into working circuits",
    objectPosition: "center 56%",
  },
];

export const contactMedia: RealMediaItem = {
  src: "/real-images/maker-mechanics-v69.webp",
  alt: "A student with a large mechanical model inside the Robotronix™ Maker Lab",
  label: "ROBOTRONIX™ MAKER LAB",
  caption: "Laxmi Nagar • Delhi",
  objectPosition: "center 44%",
};

export const demoMedia: RealMediaItem = {
  src: "/real-images/demo-learning-v69.webp",
  alt: "Students working with a laptop and a real electronics setup during a Robotronix™ session",
  label: "PROJECT-LED LEARNING",
  caption: "Code, circuits and visible outcomes",
  objectPosition: "center 52%",
};

export const programDetailEvidence: Record<string, RealMediaItem> = {
  "scratch-coding-game-development": {
    src: "/real-images/schools-digital-v69.webp",
    alt: "Students using a computer during a school digital creation session",
    label: "REAL LEARNING",
    caption: "Digital creation in a classroom setting",
    objectPosition: "center 42%",
  },
  "3d-design-modelling": {
    src: "/real-images/maker-3d-v69.webp",
    alt: "A student beside a 3D printer and digital 3D work",
    label: "REAL LEARNING",
    caption: "Design to physical prototype",
    objectPosition: "center 47%",
  },
  "arduino-innovators-program": {
    src: "/real-images/home-evidence-code-v69.webp",
    alt: "Students combining a laptop, electronics and a hands-on hardware build",
    label: "REAL LEARNING",
    caption: "Code + electronics + teamwork",
    objectPosition: "center 52%",
  },
  "ai-creator-program": {
    src: "/real-images/showcase-ai-v69.webp",
    alt: "Prompt engineering material displayed during a Robotronix™ AI workshop",
    label: "REAL LEARNING",
    caption: "AI tools used as part of structured learning",
    objectPosition: "center 44%",
  },
};

export const demoGalleryMedia: RealMediaItem[] = [
  {
    src: "/real-images/demo-learning-v69.webp",
    alt: "Students combining laptop work with electronics during a Robotronix™ learning session",
    label: "CODE + BUILD",
    caption: "Programming connected to real hardware.",
    objectPosition: "center 52%",
  },
  {
    src: "/real-images/maker-mechanics-v69.webp",
    alt: "A student presenting a large mechanical build inside the Robotronix™ Maker Lab",
    label: "MAKER LAB",
    caption: "Ideas become working mechanisms and models.",
    objectPosition: "center 44%",
  },
  {
    src: "/real-images/schools-digital-v69.webp",
    alt: "Students creating on a computer during a Robotronix™ school technology session",
    label: "DIGITAL CREATION",
    caption: "Technology used to create, not only consume.",
    objectPosition: "center 42%",
  },
  {
    src: "/real-images/schools-electronics-v69.webp",
    alt: "Students testing electronics and a breadboard circuit during a school session",
    label: "ELECTRONICS",
    caption: "Concepts become visible through working circuits.",
    objectPosition: "center 56%",
  },
  {
    src: "/real-images/showcase-team-v69.webp",
    alt: "A student team standing beside a robotics competition display",
    label: "COMPETE + PRESENT",
    caption: "Projects move beyond the classroom.",
    objectPosition: "center 46%",
  },
];
