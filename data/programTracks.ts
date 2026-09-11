export type ProgramTrackTone = "code" | "developer" | "ai" | "creator" | "robotics";

export type TrackProgram = {
  number: string;
  slug: string;
  name: string;
  grades: string;
  ages: string;
  mode: string;
  tools: string[];
  build: string;
  note?: string;
  progression?: string[];
  cue?: string;
  summary?: string;
  actionLabel?: "BUILD" | "CREATE";
};

export type ProgramTrack = {
  id: string;
  number: string;
  name: string;
  descriptor: string;
  intro: string;
  grades: string;
  level: string;
  tone: ProgramTrackTone;
  programs: TrackProgram[];
  entryNote?: string;
  progressionLabels?: string[];
  nextTrack?: { label: string; href: string; text: string; eyebrow?: string };
  layout?: "roadmap" | "choice";
  choiceFooter?: { title: string; items: { label: string; text: string }[] };
};

export const programTracks: ProgramTrack[] = [
  {
    id: "code-build",
    number: "01",
    name: "Code & Build",
    descriptor: "Coding & Software Development",
    intro: "Start with visual coding, then progress towards real text-based programming and digital products. Each course can also be taken standalone based on grade, readiness and prior experience.",
    grades: "Grades 3–12",
    level: "Beginner → Intermediate",
    entryNote: "Suggested progression · Flexible entry · Standalone courses available",
    progressionLabels: ["EXPLORE", "BUILD", "CREATE", "PROGRAM"],
    tone: "code",
    programs: [
      {
        number: "01",
        slug: "scratch-coding-game-development",
        name: "Scratch Coding",
        grades: "Grades 3–6",
        ages: "Ages 8–12",
        mode: "Block Coding",
        tools: ["Scratch 3.0"],
        build: "Games · Stories · Animations · Puzzles · School Concepts",
      },
      {
        number: "02",
        slug: "mobile-app-development",
        name: "Mobile App Development",
        grades: "Grades 4–8",
        ages: "Ages 9–13",
        mode: "Block Coding",
        tools: ["MIT App Inventor"],
        build: "Mobile Apps · Interactive Tools",
      },
      {
        number: "03",
        slug: "web-design-development",
        name: "Web Design & Development",
        grades: "Grades 5–12",
        ages: "Ages 10–17",
        mode: "Text Coding",
        tools: ["HTML", "CSS", "JavaScript"],
        build: "Websites · Interactive Pages",
      },
      {
        number: "04",
        slug: "python-programming",
        name: "Python Programming",
        grades: "Grades 6–12",
        ages: "Ages 11–17",
        mode: "Text Coding",
        tools: ["Python", "Thonny", "VS Code"],
        build: "Games · Real-World GUI Applications",
      },
    ],
    nextTrack: {
      label: "Explore Developer Pro",
      href: "#developer-pro",
      text: "Optional next step for learners ready for deeper computer science.",
      eyebrow: "OPTIONAL NEXT PATH",
    },
  },
  {
    id: "developer-pro",
    number: "02",
    name: "Developer Pro",
    descriptor: "Advanced Computer Science & Development",
    intro: "Already comfortable with coding? Choose an advanced direction based on what you want to build or understand more deeply. These are independent programs, typically best after a coding foundation.",
    grades: "Grades 8–12",
    level: "Coding Foundation +",
    tone: "developer",
    layout: "choice",
    entryNote: "Independent programs · Recommended after a coding foundation · Choose by goal and readiness",
    programs: [
      {
        number: "01",
        slug: "sql-database-fundamentals",
        name: "Database Design & SQL",
        grades: "Grades 8–12",
        ages: "Ages 13–18",
        mode: "Data + Backend",
        cue: "DATABASES & BACKEND",
        summary: "Design structured databases, write useful queries and understand how applications work with stored data.",
        tools: ["SQL", "MySQL", "SQLite"],
        build: "Databases · Queries · Data-backed Apps",
      },
      {
        number: "02",
        slug: "java-oop",
        name: "Java Programming & OOP",
        grades: "Grades 8–12",
        ages: "Ages 13–18",
        mode: "Text Coding",
        cue: "JAVA & OOP",
        summary: "Go deeper into object-oriented programming and build structured, multi-class software projects.",
        tools: ["Java", "OOP", "IntelliJ", "VS Code"],
        build: "Multi-class Apps · OOP Projects",
      },
      {
        number: "03",
        slug: "full-stack-development",
        name: "Full-Stack Development",
        grades: "Grades 8–12",
        ages: "Ages 13–18",
        mode: "Web Development",
        cue: "FULL-STACK APPS",
        summary: "Connect front-end interfaces, APIs, backend logic and databases to build complete web applications.",
        tools: ["JavaScript", "Node.js", "Express", "Database"],
        build: "Full-stack Web Apps · APIs",
        note: "HTML, CSS & JavaScript recommended",
      },
      {
        number: "04",
        slug: "data-structures-algorithms",
        name: "Data Structures & Algorithms",
        grades: "Grades 9–12",
        ages: "Ages 14–18",
        mode: "Computer Science",
        cue: "ALGORITHMS & PROBLEM SOLVING",
        summary: "Strengthen computational thinking by choosing better data structures and designing efficient solutions.",
        tools: ["Python / Java", "Algorithms", "Problem Solving"],
        build: "Efficient Solutions · Coding Challenges",
        note: "Python or Java basics recommended",
      },
    ],
    choiceFooter: {
      title: "Choose by goal",
      items: [
        { label: "Work with Data", text: "Databases & backend" },
        { label: "Build Software", text: "Java & OOP" },
        { label: "Build Web Apps", text: "Full-stack development" },
        { label: "Solve Better", text: "Algorithms & problem solving" },
      ],
    },
  },
  {
    id: "ai-data-lab",
    number: "03",
    name: "AI & Data Lab",
    descriptor: "AI, Data & Automation",
    intro: "Choose the direction that matches your interest—from analysing data to programming with datasets or building with generative AI and automation. Each program can be taken independently.",
    grades: "Grades 8–12",
    level: "Independent Choices",
    tone: "ai",
    layout: "choice",
    entryNote: "3 independent specialisations · No fixed sequence · Choose by interest and readiness",
    programs: [
      {
        number: "01",
        slug: "data-analytics",
        name: "Data Analytics",
        grades: "Grades 8–12",
        ages: "Ages 13–18",
        mode: "Data & Visualisation",
        cue: "DATA & INSIGHTS",
        summary: "Turn raw data into clear insights, reports and visual dashboards.",
        tools: ["Excel", "SQL", "Power BI"],
        build: "Dashboards · Reports · Data Insights",
      },
      {
        number: "02",
        slug: "data-science-python",
        name: "Data Science with Python",
        grades: "Grades 8–12",
        ages: "Ages 13–18",
        mode: "Python + Data",
        cue: "PYTHON & DATA",
        summary: "Use Python to explore datasets, discover patterns and communicate findings.",
        tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter"],
        build: "Data Investigations · Visualisations · Python Projects",
        note: "Basic Python recommended",
      },
      {
        number: "03",
        slug: "generative-ai-automation",
        name: "Generative AI & Automation",
        grades: "Grades 9–12",
        ages: "Ages 14–18",
        mode: "AI + Automation",
        cue: "AI & AUTOMATION",
        summary: "Build practical AI-powered tools and automate useful digital workflows.",
        tools: ["Generative AI", "Python", "APIs", "Automation"],
        build: "AI Tools · Smart Workflows · Automated Applications",
        note: "Basic coding helpful",
      },
    ],
    choiceFooter: {
      title: "Choose by interest",
      items: [
        { label: "Analyse Data", text: "Understand & visualise" },
        { label: "Code with Data", text: "Explore with Python" },
        { label: "Build with AI", text: "Create & automate" },
      ],
    },
  },
  {
    id: "creator-studio",
    number: "04",
    name: "Creator Studio",
    descriptor: "Design, 3D & AI Creation",
    intro: "Turn ideas into digital creations, designs and prototypes. Choose a creative pathway in 3D design or AI-powered content creation—each program can be joined independently.",
    grades: "Grades 5–12",
    level: "Independent Choices",
    tone: "creator",
    layout: "choice",
    entryNote: "2 independent creative pathways · No fixed sequence · Choose by what you want to create",
    programs: [
      {
        number: "01",
        slug: "3d-design-modelling",
        name: "3D Design & Modelling",
        grades: "Grades 5–12",
        ages: "Ages 10–18",
        mode: "3D Design + Making",
        cue: "3D DESIGN & MAKING",
        summary: "Turn ideas into accurate digital models and prepare designs for real-world 3D printing.",
        tools: ["Tinkercad", "CAD", "3D Modelling", "3D Printing"],
        build: "3D Models · Product Ideas · Robot Parts · Printable Prototypes",
        actionLabel: "CREATE",
      },
      {
        number: "02",
        slug: "ai-creator-program",
        name: "AI Creators",
        grades: "Grades 6–9",
        ages: "Ages 11–15",
        mode: "AI + Creative Tools",
        cue: "AI & DIGITAL CREATION",
        summary: "Create with AI instead of only consuming it—across visual, presentation, web and no-code projects.",
        tools: ["Generative AI", "Canva", "Image AI", "Video AI", "No-Code"],
        build: "Images · Videos · Presentations · Websites · Games · School Projects",
        actionLabel: "CREATE",
        note: "Creative use of AI",
      },
    ],
    choiceFooter: {
      title: "Choose by what you enjoy",
      items: [
        { label: "Design & Make", text: "Objects, models & prototypes" },
        { label: "Create with AI", text: "Media, websites & digital content" },
      ],
    },
  },
  {
    id: "robotics-intelligent-systems",
    number: "05",
    name: "Robotics & Intelligent Systems",
    descriptor: "Electronics, Robotics & IoT",
    intro: "Build beyond the screen—from first block-coded robots to connected systems, Python-powered hardware and intelligent computer-vision projects. Learners can also enter directly at the right program based on grade and experience.",
    grades: "Grades 4–12",
    level: "Beginner → Specialisation",
    tone: "robotics",
    entryNote: "Suggested progression · Flexible entry · Standalone courses available based on grade and readiness",
    progressionLabels: ["BUILD", "CONTROL", "CONNECT", "COMPUTE", "THINK"],
    programs: [
      {
        number: "01",
        slug: "physical-computing-foundations",
        name: "Block Coding & Robotics with Quarky",
        grades: "Grades 4–5",
        ages: "Ages 9–11",
        mode: "Block Coding + Hands-On Robotics",
        tools: ["Quarky", "PictoBlox", "Sensors", "Robotics"],
        build: "Robots · Sensor Projects · Line Followers · Obstacle Avoiders",
        note: "40 Sessions · Kit-Based",
      },
      {
        number: "02",
        slug: "arduino-innovators",
        name: "Arduino Robotics",
        grades: "Grades 5–12",
        ages: "Ages 10–18",
        mode: "Hardware + Coding",
        tools: ["Arduino UNO", "Sensors", "Electronics", "C++"],
        build: "Alarms · Smart Systems · Robots · Automation",
        progression: ["Grades 5–6 · Block Coding", "Grade 7 · Block → C++", "Grades 8–12 · Arduino C++"],
      },
      {
        number: "03",
        slug: "iot-smart-devices",
        name: "IoT & Smart Systems with ESP32",
        grades: "Grades 8–12",
        ages: "Ages 13–18",
        mode: "C++ + IoT",
        tools: ["ESP32", "C++", "Wi-Fi", "Cloud / IoT"],
        build: "Smart Home · Monitoring Systems · Connected Devices",
      },
      {
        number: "04",
        slug: "raspberry-pi-physical-computing",
        name: "Raspberry Pi & Python",
        grades: "Grades 8–12",
        ages: "Ages 13–18",
        mode: "Python + Hardware",
        tools: ["Raspberry Pi", "Python", "GPIO", "Sensors"],
        build: "Python-Powered Hardware · Smart Devices · Physical Computing Systems",
      },
      {
        number: "05",
        slug: "ai-robotics-computer-vision",
        name: "AI Robotics & Computer Vision",
        grades: "Grades 9–12",
        ages: "Ages 14–18",
        mode: "AI + Robotics",
        tools: ["Python", "OpenCV", "Raspberry Pi", "Computer Vision"],
        build: "Vision-Enabled Robots · Camera-Based AI Projects",
      },
    ],
  },
];
