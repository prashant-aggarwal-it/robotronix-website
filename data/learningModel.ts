export const capabilityStages = [
  {
    id: "explorer",
    number: "01",
    title: "Explorer",
    statement: "I can turn an idea into an interactive creation.",
    text: "Build confidence with visual feedback, simple logic, design and hands-on experimentation before complexity takes over.",
    programs: ["Scratch", "App Development", "AI Creator", "Maker Learning"],
    tone: "purple",
  },
  {
    id: "builder",
    number: "02",
    title: "Builder",
    statement: "I can write code and make real systems respond.",
    text: "Move into text-based programming, web creation, circuits and physical computing while learning to debug independently.",
    programs: ["Python", "Web", "Arduino", "3D Design"],
    tone: "teal",
  },
  {
    id: "creator",
    number: "03",
    title: "Creator",
    statement: "I can carry a project from idea to working prototype.",
    text: "Combine tools and concepts in larger projects that require planning, iteration, decisions and explanation—not just following steps.",
    programs: ["IoT", "Raspberry Pi", "Data Analytics", "Java"],
    tone: "orange",
  },
  {
    id: "innovator",
    number: "04",
    title: "Innovator",
    statement: "I can use technology, data and AI to solve open-ended problems.",
    text: "Work with more advanced systems, data and AI while developing judgement about what to automate, verify, improve and communicate.",
    programs: ["Data Science", "GenAI Automation", "Advanced CS", "AP CSA"],
    tone: "pink",
  },
] as const;

export const recommendedTracks = [
  {
    title: "Creative Coding Track",
    forWhom: "For younger beginners and students who enjoy games, apps and digital creation.",
    steps: ["Scratch", "App Development", "Python / Web", "Independent Digital Project"],
    outcome: "Move from visual logic to building original digital products.",
    tone: "purple",
  },
  {
    title: "Robotics & Maker Track",
    forWhom: "For students who enjoy building, wiring, experimenting and understanding how things work.",
    steps: ["Maker Foundations", "Arduino", "IoT with ESP32", "Raspberry Pi / Advanced Build"],
    outcome: "Progress from circuits and sensors to connected physical systems.",
    tone: "teal",
  },
  {
    title: "AI & Data Track",
    forWhom: "For students interested in AI tools, information, patterns and smarter workflows.",
    steps: ["AI Creator", "Python", "Data Analytics / Science", "GenAI Automation"],
    outcome: "Grow from responsible AI use to data-informed creation and automation.",
    tone: "pink",
  },
  {
    title: "Advanced CS Track",
    forWhom: "For older learners building stronger academic and computer-science foundations.",
    steps: ["Python / Java", "SQL", "Class 11–12 CS/IP", "AP CSA / Advanced Projects"],
    outcome: "Build deeper programming, problem-solving and academic readiness.",
    tone: "orange",
  },
] as const;

export const aiLearningFramework = [
  { step: "01", title: "USE", text: "Use AI tools productively for research, summaries, creative work and learning." },
  { step: "02", title: "QUESTION", text: "Write clearer prompts, challenge responses and ask for evidence instead of accepting outputs blindly." },
  { step: "03", title: "CREATE", text: "Turn AI assistance into presentations, media, research artefacts, code and useful projects." },
  { step: "04", title: "BUILD", text: "Connect AI with programming, data and workflows as students become technically ready." },
  { step: "05", title: "THINK", text: "Develop judgement about accuracy, bias, sources, privacy, ethics and when human reasoning matters more." },
] as const;

export const parentVisibility = [
  { title: "During the program", text: "Know the concepts being covered and the kinds of projects the student is working on." },
  { title: "At meaningful milestones", text: "Use mentor observations to understand strengths, sticking points and where support is useful." },
  { title: "Through student work", text: "See visible evidence in code, circuits, prototypes, presentations, dashboards or digital creations." },
  { title: "At a Build Showcase", text: "Students explain what they created, what failed, what they changed and what they would improve next." },
  { title: "At the next-step discussion", text: "Choose the next level or related skill based on readiness and interest—not simply age." },
] as const;

export const fitSignals = {
  good: [
    "Your child enjoys creating rather than only consuming technology.",
    "They learn better when concepts lead to projects, experiments or visible outcomes.",
    "They ask how things work—or need a structured pathway to start asking those questions.",
    "You want mentor guidance with room for the student to think, debug and make decisions independently.",
    "You value progression and real skill development more than collecting quick certificates.",
  ],
  notIdeal: [
    "You are looking only for passive video lessons with minimal interaction.",
    "The primary goal is a quick certificate without project work or practice.",
    "You want a mentor to build a competition or school project on the student's behalf.",
  ],
} as const;
