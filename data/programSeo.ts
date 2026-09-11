export type ProgramSeoEntry = {
  title: string;
  description: string;
};

// Search-focused metadata for individual course pages. Keep titles concise and
// descriptions human-readable; these phrases reflect how parents and students
// commonly search for age-appropriate coding, robotics, AI and STEM programs.
export const programSeo: Record<string, ProgramSeoEntry> = {
  "scratch-coding-game-development": {
    title: "Scratch Coding Classes for Kids | Games & Animation",
    description: "Live Scratch coding classes for kids in Grades 3–6. Build games, stories, animations and puzzles while learning block coding, logic, debugging and problem-solving.",
  },
  "mobile-app-development": {
    title: "Mobile App Development for Kids | MIT App Inventor",
    description: "Live mobile app development course for Grades 4–8 using MIT App Inventor. Students design interfaces, code interactions and build working mobile apps with block coding.",
  },
  "3d-design-modelling": {
    title: "3D Design & Modelling Course for Kids | Tinkercad",
    description: "Project-based 3D design and modelling course for school students using Tinkercad and Onshape, with spatial thinking, product design and 3D printing concepts.",
  },
  "ai-creator-program": {
    title: "AI Classes for Kids | Generative AI Creator Program",
    description: "Creative AI classes for Grades 6–9 covering prompting, images, video, presentations, websites, games, verification and responsible generative AI use.",
  },
  "web-design-development": {
    title: "Web Development Course for Kids | HTML, CSS & JavaScript",
    description: "Live web development course for Grades 5–12. Learn HTML, CSS and JavaScript by building responsive websites, interactive pages and portfolio projects.",
  },
  "python-programming": {
    title: "Python Coding Classes for Kids & Teens",
    description: "Live Python coding classes for Grades 6–12, from fundamentals to GUI apps, files, OOP, APIs and structured real-world projects with mentor guidance.",
  },
  "physical-computing-foundations": {
    title: "Robotics & Block Coding for Kids | Quarky & PictoBlox",
    description: "Hands-on robotics and block coding for Grades 4–5 using Quarky and PictoBlox. Build sensor projects, autonomous robot behaviour and introductory AI challenges.",
  },
  "arduino-innovators": {
    title: "Arduino Robotics Course for Kids & School Students",
    description: "Hands-on Arduino robotics course for Grades 5–12 covering electronics, sensors, actuators, circuits, block coding and C++ through real working projects.",
  },
  "iot-smart-devices": {
    title: "IoT & ESP32 Course for School Students",
    description: "Project-based IoT course for Grades 8–12 using ESP32, sensors, Wi-Fi, dashboards and automation to build connected smart systems.",
  },
  "full-stack-development": {
    title: "Full-Stack Web Development for School Students",
    description: "Full-stack web development course for Grades 9–12 covering front-end interfaces, Node.js, Express, APIs and databases through complete web applications.",
  },
  "sql-database-fundamentals": {
    title: "SQL & Database Course for School Students",
    description: "Learn database design and SQL through tables, relationships, filtering, sorting, JOINs and practical query challenges for Grades 8–12.",
  },
  "data-analytics": {
    title: "Data Analytics Course for Students | Excel, SQL & Power BI",
    description: "Data analytics course for Grades 8–12 using Excel, SQL and Power BI to clean data, analyse patterns, build dashboards and communicate insights.",
  },
  "data-science-python": {
    title: "Data Science with Python Course for Students",
    description: "Data science course for Grades 8–12 using Python, Pandas and Jupyter to explore datasets, visualise patterns and build analytical thinking.",
  },
  "java-oop": {
    title: "Java Programming & OOP Course for Students",
    description: "Java programming course for Grades 8–12 covering classes, objects, methods, inheritance, encapsulation and structured problem-solving through practical projects.",
  },
  "data-structures-algorithms": {
    title: "Data Structures & Algorithms Course for Students",
    description: "Advanced DSA course for Grades 9–12 covering arrays, lists, stacks, queues, searching, sorting and algorithmic problem-solving in Python or Java.",
  },
  "raspberry-pi-physical-computing": {
    title: "Raspberry Pi & Python Course for Students",
    description: "Hands-on Raspberry Pi course for Grades 8–12 combining Python, Linux, GPIO, sensors and electronics to build physical-computing and automation projects.",
  },
  "ai-robotics-computer-vision": {
    title: "AI Robotics & Computer Vision Course for Students",
    description: "Advanced AI robotics course for Grades 9–12 combining Python, OpenCV, cameras and physical systems to build computer-vision robotics projects.",
  },
  "generative-ai-automation": {
    title: "Generative AI & Automation Course for Students",
    description: "Generative AI and automation course for Grades 9–12 focused on prompting, connected workflows, practical AI applications, verification and responsible automation.",
  },
  "class-11-12-cs-ip": {
    title: "Class 11–12 Computer Science & IP | Python & SQL",
    description: "Computer Science and Informatics Practices support for Class 11–12 with Python, SQL, practical preparation, concept clarity, revision and exam-focused practice.",
  },
  "ap-computer-science-a": {
    title: "AP Computer Science A Java Course for Students",
    description: "Focused AP Computer Science A preparation with Java, object-oriented programming, algorithms and structured AP-style problem-solving for school students.",
  },
};
