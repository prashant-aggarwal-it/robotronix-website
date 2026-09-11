export type ProgramCurriculumModule = {
  number: string;
  title: string;
  sessions?: string;
  focus: string[];
  projects: string[];
};

export type ProgramBenefit = {
  title: string;
  text: string;
};

export type CurriculumDownload = {
  href?: string;
  label: string;
  note?: string;
  available?: boolean;
};

export type ProgramKit = {
  title: string;
  subtitle: string;
  items: string[];
  note?: string;
};

export type ProgramEnrichment = {
  stage: "Explorer" | "Builder" | "Creator" | "Innovator";
  idealFor: string[];
  canDo: string[];
  buildShowcase: string;
  nextStep: string;
  benefits?: ProgramBenefit[];
  curriculumModules?: ProgramCurriculumModule[];
  curriculumDownload?: CurriculumDownload;
  kit?: ProgramKit;
};

export const programEnrichment: Record<string, ProgramEnrichment> = {
  "scratch-coding-game-development": {
    stage: "Explorer",
    idealFor: [
      "Complete beginners in Grades 3-6 who want a friendly first step into coding",
      "Children who enjoy games, stories, animation, puzzles or creative digital projects",
      "Learners who benefit from immediate visual feedback before moving to text-based coding"
    ],
    canDo: [
      "Plan an interactive idea using events, sequences and clear step-by-step logic",
      "Use loops, conditions, variables and sensing in age-appropriate projects",
      "Test, debug and improve a project instead of stopping at the first working version",
      "Create and explain an original game, story, animation or puzzle"
    ],
    benefits: [
      { title: "Coding logic without syntax pressure", text: "Learners focus on sequencing, events, loops and conditions using visual blocks before worrying about typing code correctly." },
      { title: "Creativity with a purpose", text: "Games, stories and animations turn imagination into structured projects with rules, interactions and clear outcomes." },
      { title: "Debugging and persistence", text: "Students learn to test ideas, spot what went wrong and improve their work - a habit that matters far beyond coding." },
      { title: "Confidence to create independently", text: "The goal is to move from following steps to planning, building and explaining an original project of their own." }
    ],
    curriculumModules: [
      {
        number: "01",
        title: "Meet Scratch & Think in Sequences",
        focus: ["Scratch interface and sprites", "Events and sequencing", "Motion and coordinates", "Simple interactions"],
        projects: ["Interactive scene", "Mini story", "Character movement challenge"]
      },
      {
        number: "02",
        title: "Animation, Sound & Loops",
        focus: ["Costumes and animation", "Sound and timing", "Repeat and forever loops", "Patterns and rhythm"],
        projects: ["Animated story", "Dance / music scene", "Loop-based animation"]
      },
      {
        number: "03",
        title: "Interaction & Game Logic",
        focus: ["Sensing and collisions", "If / else conditions", "Broadcast messages", "Keyboard and mouse control"],
        projects: ["Maze game", "Chase game", "Interactive quiz"]
      },
      {
        number: "04",
        title: "Variables, Scores & Challenges",
        focus: ["Variables", "Score, timer and lives", "Operators and randomness", "Difficulty and game rules"],
        projects: ["Score-based game", "Math / GK quiz", "Reaction challenge"]
      },
      {
        number: "05",
        title: "Puzzles & School-Concept Projects",
        focus: ["Problem decomposition", "Reusable logic patterns", "Multiple sprites working together", "Turning a school idea into an interactive model"],
        projects: ["Logic puzzle", "Interactive school concept", "Simple simulation"]
      },
      {
        number: "06",
        title: "Original Capstone & Showcase",
        focus: ["Plan before building", "Build in small steps", "Test and debug", "Polish, explain and present"],
        projects: ["Original game", "Interactive story", "Animation / puzzle capstone"]
      }
    ],
    curriculumDownload: {
      label: "Curriculum PDF coming soon",
      note: "The download will be enabled as soon as the final curriculum PDF is added.",
      available: false
    },
    buildShowcase: "Demonstrate an original Scratch project and explain the logic behind an interaction, challenge or game mechanic - including what was tested, fixed and improved.",
    nextStep: "Mobile App Development, hands-on Maker learning, or Python when the learner is ready for text-based programming.",
  },
  "mobile-app-development": {
    stage: "Explorer",
    idealFor: [
      "Beginners in Grades 4–8 who want to create real mobile apps without starting with difficult text syntax",
      "Scratch learners ready to move from games and stories into more product-like digital projects",
      "Students who enjoy phones, interfaces, useful tools and solving everyday problems with technology"
    ],
    canDo: [
      "Plan a simple app around a user need and organise it into clear screens and interactions",
      "Use buttons, events, conditions and variables to control app behaviour",
      "Connect selected phone features or sensors to make apps more interactive",
      "Build, test, improve and confidently demonstrate an original mobile app"
    ],
    benefits: [
      { title: "From app user to app creator", text: "Learners begin to see mobile apps as systems they can design and build, not just products they consume every day." },
      { title: "Coding logic without a syntax barrier", text: "MIT App Inventor uses visual blocks so students can focus on events, conditions, variables and problem-solving before worrying about typed syntax." },
      { title: "Design with the user in mind", text: "Students learn that a useful app needs clear screens, sensible navigation and thoughtful interaction—not only working code." },
      { title: "Ideas become working prototypes", text: "Projects move from a simple problem or idea to a testable app, helping learners build confidence in planning, debugging and improving their own work." }
    ],
    curriculumModules: [
      {
        number: "01",
        title: "Think Like an App Creator",
        focus: ["What makes an app useful", "MIT App Inventor workspace", "Components and properties", "Simple screen layout and visual hierarchy"],
        projects: ["My first interactive app", "Greeting / profile app", "Simple information app"]
      },
      {
        number: "02",
        title: "Events & Interaction",
        focus: ["Buttons and user events", "Event-driven thinking", "Text, images and media", "Feedback and interaction states"],
        projects: ["Interactive quiz", "Sound / media app", "Tap-and-respond challenge"]
      },
      {
        number: "03",
        title: "Logic, Variables & Decisions",
        focus: ["Conditions and if / else", "Variables and values", "Operators and simple calculations", "Testing different user inputs"],
        projects: ["Calculator / utility app", "Score-based quiz", "Decision-making app"]
      },
      {
        number: "04",
        title: "Multi-Screen Apps & Better User Flow",
        focus: ["Multiple screens", "Navigation and user flow", "Passing information between interactions", "Reusable logic and cleaner projects"],
        projects: ["Multi-screen guide", "Student utility app", "Interactive learning tool"]
      },
      {
        number: "05",
        title: "Phone Features & Sensors",
        focus: ["Using selected device features", "Sensor input and app response", "Designing around real-world input", "Testing behaviour on a device"],
        projects: ["Sensor-based app", "Motion / orientation interaction", "Device-feature challenge"]
      },
      {
        number: "06",
        title: "Original App & Showcase",
        focus: ["Choose a useful problem or idea", "Sketch screens before building", "Build, test and debug in stages", "Polish the experience and present the final app"],
        projects: ["Original utility app", "Interactive tool", "Mobile app capstone"]
      }
    ],
    curriculumDownload: {
      label: "Curriculum PDF coming soon",
      note: "The download will be enabled as soon as the final curriculum PDF is added.",
      available: false
    },
    buildShowcase: "Present a working mobile app, explain who it is for, walk through the user flow and demonstrate how interface choices, events, logic or device features create the final experience.",
    nextStep: "Web Design & Development or Python Programming for deeper coding, AI Creator for digital creation, or robotics pathways for learners who want software to interact with physical systems.",
  },
  "3d-design-modelling": {
    stage: "Builder",
    idealFor: ["Students interested in design, products and physical making", "Hands-on learners who enjoy visual-spatial challenges", "Students who want to connect digital design with 3D printing"],
    canDo: ["Translate a sketch or idea into a digital 3D model", "Use dimensions and constraints more deliberately", "Improve a design after checking fit, shape or purpose", "Prepare selected models for physical prototyping"],
    buildShowcase: "Present a digital model and, where available, the printed prototype while explaining key design choices and revisions.",
    nextStep: "Maker Lab projects, Arduino / robotics, Onshape progression, or product-design challenges.",
  },
  "ai-creator-program": {
    stage: "Explorer",
    idealFor: ["Grades 6–9 students curious about creative AI tools", "Learners who want to make images, videos, slides, websites, games and stronger school projects", "Parents who want responsible AI habits—not blind dependence"],
    canDo: ["Turn an idea into clearer prompts and creative directions", "Iterate on AI-generated images, media and presentation content", "Use no-code / AI-assisted tools for simple websites or game concepts", "Verify information and explain what the student decided, changed and created"],
    buildShowcase: "Present a small AI-created portfolio—such as an image/video concept, presentation and digital prototype—and explain the prompts, edits, verification and final choices.",
    nextStep: "Python Programming, 3D Design, Web Development, Data Analytics or Generative AI & Automation when technically ready.",
  },
  "web-design-development": {
    stage: "Builder",
    idealFor: ["Students who enjoy visual design and digital products", "Beginners in Grades 5+ who want a concrete text-coding outcome", "Learners interested in how real websites are structured"],
    canDo: ["Structure pages with semantic HTML", "Style responsive layouts with CSS", "Add useful JavaScript interactions", "Build, test and present a multi-section website"],
    buildShowcase: "Walk through a completed website, explain the structure and styling choices, and demonstrate at least one interactive feature.",
    nextStep: "Advanced JavaScript / web projects, Python Programming, or databases depending on the learner's direction.",
  },
  "python-programming": {
    stage: "Builder",
    idealFor: ["Grades 6–12 learners starting or continuing text-based coding", "Students moving beyond block coding", "Learners who want one continuous Python pathway from fundamentals to advanced project work"],
    canDo: ["Write programs using variables, conditions, loops, functions and data structures", "Build practical games and real-world GUI applications", "Structure larger programs using files, modules and object-oriented programming", "Connect to selected APIs and work with returned data", "Read errors, debug systematically and improve projects more independently"],
    buildShowcase: "Demonstrate an original Python project appropriate to the learner’s level—from a game or GUI application to a structured multi-file or API-based project—and explain the logic, debugging process and improvements made.",
    nextStep: "Data Science, AI & automation, Raspberry Pi, SQL, Full-Stack Development or Data Structures & Algorithms depending on interests and readiness.",
  },
  "physical-computing-foundations": {
    stage: "Explorer",
    idealFor: ["Grades 4–5 learners who want their first structured robotics pathway", "Block-coding learners ready to make code control a real robot", "Students who enjoy movement, sensors, challenges and hands-on experimentation"],
    canDo: ["Program Quarky using PictoBlox block coding", "Control robot movement, lights, sound, sensors and servos", "Use conditions and sensor feedback to create autonomous behaviour", "Build, test and debug line-following and obstacle-avoidance challenges", "Explain how a robot senses, decides and responds"],
    buildShowcase: "Demonstrate a working Quarky robotics challenge—such as a line follower, obstacle avoider or capstone robot—and explain the block-code logic, sensor input, physical response and one improvement made during testing.",
    nextStep: "Arduino Robotics is the natural next hardware pathway; learners may also continue with Python, 3D Design or other coding programs based on interest.",
    kit: {
      title: "Quarky Robotics Kit",
      subtitle: "One hands-on platform for block coding, movement, sensors and robotics challenges.",
      items: ["Quarky controller & robot platform", "Motors & wheels", "Ultrasonic distance sensing", "Line / IR sensing", "Servo-based mechanisms", "LED matrix, sound & interactive outputs"],
      note: "The exact kit contents and activities used in class may be adapted by Robotronix™ for the learner’s age, batch and project plan.",
    },
    curriculumModules: [
      {
        number: "01",
        title: "Code & Meet Your Robot",
        sessions: "Sessions 1–8",
        focus: ["PictoBlox & block coding", "Events, sequences and loops", "Lights, sound and interactive outputs", "First robot movements"],
        projects: ["Animated robot face", "Light & sound robot", "First movement challenge"],
      },
      {
        number: "02",
        title: "Make It Move",
        sessions: "Sessions 9–16",
        focus: ["Motor direction and speed", "Turns and timed movement", "Movement algorithms", "Debugging robot behaviour"],
        projects: ["Robot maze challenge", "Movement patterns", "Remote / guided robot challenge"],
      },
      {
        number: "03",
        title: "Sense the World",
        sessions: "Sessions 17–24",
        focus: ["Input vs output", "Ultrasonic and line / IR sensing", "Conditions and if / else", "Sensor calibration"],
        projects: ["Distance detector", "Obstacle avoidance robot", "Edge / sensor challenge"],
      },
      {
        number: "04",
        title: "Autonomous Robots",
        sessions: "Sessions 25–32",
        focus: ["Sensor feedback", "Autonomous navigation", "Servo control", "Testing and calibration"],
        projects: ["Line follower robot", "Smart navigation challenge", "Gripper / pick-and-place activity"],
      },
      {
        number: "05",
        title: "AI Robotics & Capstone",
        sessions: "Sessions 33–40",
        focus: ["Age-appropriate AI recognition", "Robot decisions and responses", "Combine coding + sensors + movement", "Plan, test and present a capstone"],
        projects: ["AI-assisted robot challenge", "Smart response robot", "Final robotics capstone"],
      },
    ],
  },
  "arduino-innovators": {
    stage: "Builder",
    idealFor: ["Students who enjoy electronics and making things work", "Learners who want coding to control real hardware", "Grades 5–12 students interested in robotics, automation or IoT"],
    canDo: ["Build basic breadboard circuits safely", "Program common inputs and outputs", "Use sensors and actuators in working systems", "Debug both wiring and code when a project does not behave as expected"],
    buildShowcase: "Demonstrate a working Arduino system, explain the input-process-output logic and describe at least one wiring or coding fix.",
    nextStep: "IoT with ESP32, Raspberry Pi, advanced robotics, or 3D-designed enclosures and mechanisms.",
  },
  "iot-smart-devices": {
    stage: "Creator",
    idealFor: ["Arduino learners ready to connect devices", "Students interested in smart homes, monitoring and automation", "Older learners who want hardware + networking + dashboards"],
    canDo: ["Program ESP32 inputs, outputs and Wi-Fi features", "Collect or transmit sensor data", "Design simple connected-device workflows", "Test reliability and explain how devices communicate"],
    buildShowcase: "Present a connected smart-device prototype and show how data or commands move between the physical device and its interface.",
    nextStep: "Raspberry Pi, advanced IoT, data dashboards, automation or AI-integrated physical systems.",
  },
  "full-stack-development": {
    stage: "Innovator",
    idealFor: ["Students comfortable with HTML, CSS and JavaScript", "Older learners who want to understand how complete web applications work", "Grades 8–12 students ready for front-end + back-end development"],
    canDo: ["Build server-side routes with Node.js and Express", "Create and consume APIs", "Connect front-end interfaces to stored data", "Plan, debug and deploy a complete small web application"],
    buildShowcase: "Demonstrate a full-stack application and trace one user action from browser interface through server logic to stored data and back.",
    nextStep: "Advanced JavaScript, cloud deployment, databases, algorithms or independent software projects.",
  },
  "sql-database-fundamentals": {
    stage: "Creator",
    idealFor: ["Students who want to understand how apps store information", "Data learners preparing for analytics", "Older coding students ready to work with structured information"],
    canDo: ["Design simple tables and relationships", "Write SELECT, filter, sort and aggregate queries", "Use JOINs to combine related information", "Explain how a database supports a real application or analysis"],
    buildShowcase: "Demonstrate a small relational database and answer a set of practical questions using SQL queries.",
    nextStep: "Data Analytics, Data Science, advanced application development or school CS/IP database work.",
  },
  "data-analytics": {
    stage: "Creator",
    idealFor: ["Grades 8–12 students who like patterns and real-world information", "Learners interested in business, research or data-informed decisions", "Students preparing for deeper data science"],
    canDo: ["Clean and organise structured datasets", "Use formulas and SQL to answer practical questions", "Build useful charts and dashboards", "Present insights without confusing correlation with proof"],
    buildShowcase: "Present a dashboard or analysis, explain the questions asked of the data and defend the conclusions drawn.",
    nextStep: "Data Science with Python, SQL depth, AI / automation or domain-specific analytics projects.",
  },
  "data-science-python": {
    stage: "Innovator",
    idealFor: ["Students already comfortable with Python foundations", "Learners curious about datasets, prediction and machine learning", "Grades 8–12 students seeking a practical introduction to data science"],
    canDo: ["Explore and clean data using Python tools", "Visualise patterns and compare variables", "Build introductory predictive models where appropriate", "Explain limitations, assumptions and findings clearly"],
    buildShowcase: "Present a notebook-based data investigation, explain the analysis choices and discuss what the data can—and cannot—support.",
    nextStep: "Machine-learning projects, Generative AI & Automation, advanced analytics or further Python study.",
  },
  "java-oop": {
    stage: "Creator",
    idealFor: ["Older learners ready for strongly structured programming", "Students preparing for AP CSA or Java-based academics", "Python learners wanting object-oriented design experience"],
    canDo: ["Model problems with classes and objects", "Use methods, constructors and encapsulation", "Apply inheritance and polymorphism in appropriate examples", "Design a small multi-class application"],
    buildShowcase: "Walk through a Java application, explain the object model and show how classes collaborate to solve the problem.",
    nextStep: "AP Computer Science A, data structures, algorithms or larger Java applications.",
  },
  "data-structures-algorithms": {
    stage: "Innovator",
    idealFor: ["Grades 9–12 learners with prior coding experience", "Students preparing for deeper computer science", "Python or Java learners who want stronger problem-solving skills"],
    canDo: ["Use common data structures appropriately", "Implement and compare searching and sorting approaches", "Break complex problems into algorithmic steps", "Explain trade-offs between different solution strategies"],
    buildShowcase: "Solve and explain a set of algorithmic challenges, including why a chosen data structure or approach fits each problem.",
    nextStep: "Advanced Java / Python, AP CSA, university CS preparation or larger software projects.",
  },
  "raspberry-pi-physical-computing": {
    stage: "Innovator",
    idealFor: ["Arduino / Python learners ready for a fuller computing platform", "Students interested in Linux, cameras, automation and edge computing", "Advanced makers who want software and hardware in one system"],
    canDo: ["Work confidently with basic Raspberry Pi / Linux workflows", "Control GPIO using Python", "Integrate sensors, outputs or cameras", "Build a multi-part physical computing prototype"],
    buildShowcase: "Demonstrate a Raspberry Pi system and explain both the software workflow and the physical inputs/outputs involved.",
    nextStep: "Advanced IoT, computer vision, AI at the edge, automation or independent maker projects.",
  },
  "ai-robotics-computer-vision": {
    stage: "Innovator",
    idealFor: ["Grades 9–12 students with Python and physical-computing foundations", "Raspberry Pi learners interested in cameras and intelligent systems", "Advanced makers who want robotics to interpret visual input"],
    canDo: ["Capture and process image or camera input", "Apply introductory computer-vision operations", "Connect a visual detection result to physical-system behaviour", "Test accuracy and explain limitations of a vision-enabled prototype"],
    buildShowcase: "Demonstrate a camera-enabled robotics project and explain the visual pipeline, decision logic, physical response and known limitations.",
    nextStep: "Advanced computer vision, edge AI, independent robotics projects or deeper Python / AI study.",
  },
  "generative-ai-automation": {
    stage: "Innovator",
    idealFor: ["Older students who already use AI tools and need deeper capability", "Python / data learners interested in automation", "Students ready to think critically about AI-assisted workflows"],
    canDo: ["Design multi-step AI-assisted workflows", "Verify and improve model output", "Automate selected repetitive tasks responsibly", "Explain where human review, privacy and judgement remain essential"],
    buildShowcase: "Demonstrate an AI-assisted workflow and explain the prompt strategy, validation steps, automation logic and human checkpoints.",
    nextStep: "Python Programming, APIs, agentic workflows, data science or domain-specific AI projects.",
  },
  "class-11-12-cs-ip": {
    stage: "Innovator",
    idealFor: ["Class 11–12 CS/IP students who need stronger conceptual clarity", "Learners preparing for school practicals and examinations", "Students who want academic work to connect with genuine programming skill"],
    canDo: ["Solve curriculum-aligned programming problems more systematically", "Work with files, data handling and SQL where relevant", "Prepare practical work with stronger understanding", "Explain algorithms and debug under exam / practical conditions"],
    buildShowcase: "Complete and explain a curriculum-aligned practical project or problem set while demonstrating independent reasoning.",
    nextStep: "College-level programming, data analysis, Java / OOP, or advanced Python depending on the student's goals.",
  },
  "ap-computer-science-a": {
    stage: "Innovator",
    idealFor: ["Students preparing specifically for AP Computer Science A", "Learners with prior programming exposure who need Java fluency", "Students who want exam preparation grounded in actual CS understanding"],
    canDo: ["Read and write AP-level Java confidently", "Apply object-oriented concepts to exam-style problems", "Reason about arrays, ArrayLists and algorithms", "Practice timed questions while understanding why solutions work"],
    buildShowcase: "Solve and explain an AP-style programming challenge or mini application, including design choices and complexity considerations at an appropriate level.",
    nextStep: "Advanced Java, data structures and algorithms, university CS preparation or independent software projects.",
  },
};
