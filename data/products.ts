// Change published to true when a kit is ready. Categories appear automatically.
// Keep slugs stable so older ad links still work when categories change.
export const categories = {
  "science-kits": "Science Kits",
  "building-kits": "Building Kits",
  "robotics-coding-kits": "Robotics & Coding Kits",
};
export type Kit = {
  slug: string;
  name: string;
  category: keyof typeof categories;
  published: boolean;
  intro: string;
  challenge: string;
  choices?: string[];
  price?: number; // Confirmed retail INR only. Leave unset for quotes.
  video?: string; // Approved, captioned MP4
  review?: { quote: string; by: string };
};

export const kits: Kit[] = [
  {
    slug: "paper-circuit-kit",
    name: "Paper Circuit Kit",
    category: "science-kits",
    published: true,
    intro:
      "Draw a robot. Give it glowing eyes. Follow a copper path across paper to discover what makes an LED light up.",
    challenge: "Can you make both eyes light up?",
  },
  {
    slug: "9656-early-simple-machines",
    name: "9656 · Early Simple Machines",
    category: "building-kits",
    published: false,
    intro:
      "Turn a handle and watch a model move. Explore how wheels, axles and gears work together.",
    challenge:
      "Build a spinning scarecrow. What changes when you swap the gears?",
    choices: ["Standard", "With motor set"],
  },
  {
    slug: "9686-simple-powered-machines",
    name: "9686 · Simple & Powered Machines",
    category: "building-kits",
    published: false,
    intro: "Explore how machines lift, pull and turn with gears and pulleys.",
    challenge:
      "Design a crane and compare how many turns it takes to lift a load.",
  },
  {
    slug: "wedo-2-robotics-kit",
    name: "WeDo 2.0 Compatible Kit",
    category: "building-kits",
    published: false,
    intro:
      "Combine a model with a block program to explore how code controls movement.",
    challenge: "Program a model to stop when it detects an object.",
  },
  {
    slug: "ev3-robotics-kit",
    name: "EV3 Compatible Kit",
    category: "building-kits",
    published: false,
    intro: "Combine sensors, motors and code to test a robot on a course.",
    challenge: "Can your robot follow a curved line without drifting away?",
  },
  {
    slug: "arduino-kit",
    name: "Arduino Kit",
    category: "robotics-coding-kits",
    published: false,
    intro:
      "Start with a blinking light, then explore how a microcontroller reads inputs and controls outputs.",
    challenge: "Write a traffic light sequence and adjust each delay.",
  },
  {
    slug: "iot-kit",
    name: "IoT Kit",
    category: "robotics-coding-kits",
    published: false,
    intro:
      "Connect a sensor to a network and explore how devices share measurements.",
    challenge:
      "Build a dashboard that changes when a sensor reading crosses a limit.",
  },
];

export const visibleKits = kits.filter((kit) => kit.published);
export const collections = Object.entries(categories)
  .map(([slug, name]) => ({
    slug,
    name,
    items: visibleKits.filter((kit) => kit.category === slug),
  }))
  .filter((group) => group.items.length);
export const productPages = [...collections, ...visibleKits];
