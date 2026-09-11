import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Robotronix™ – Future Ready Skills",
    short_name: "Robotronix™",
    description: "Coding, Robotics, AI, Design, Data and Maker learning for Grades 2–12.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/brand/robotronix-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/robotronix-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
