export type HomePresentationVideo = {
  youtubeId: string;
  title: string;
  category: "Scratch Programming" | "Python Programming" | "Mobile App Development";
  label: string;
  note?: string;
};

/**
 * Curated homepage proof from approved Robotronix YouTube videos.
 * Keep this intentionally short: one presentation from each core online area.
 */
export const homePresentationVideos: HomePresentationVideo[] = [
  {
    youtubeId: "wWYARokB4pY",
    title: "Deck of Cards",
    category: "Python Programming",
    label: "FEATURED STUDENT PRESENTATION",
    note: "A learner presents and explains a Python project during live online learning.",
  },
  {
    youtubeId: "5_8tlRrl0XU",
    title: "Amusement Park",
    category: "Scratch Programming",
    label: "STUDENT PRESENTATION",
    note: "A creative coding project demonstrated by a learner in a live online session.",
  },
  {
    youtubeId: "qllR5EUxWdg",
    title: "Graffiti Artist App",
    category: "Mobile App Development",
    label: "STUDENT PRESENTATION",
    note: "A learner walks through an app project and explains what was built.",
  },
];
