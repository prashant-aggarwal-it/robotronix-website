import { productPages } from "@/data/products";
import type { MetadataRoute } from "next";
import { programs } from "@/data/programs";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    ["", 1, "weekly"],
    ["/programs", .9, "weekly"],
    ["/products", .9, "weekly"],
    ...productPages.map(({ slug }) => [`/products/${slug}`, .85, "weekly"] as const),
    ["/maker-lab", .85, "monthly"],
    ["/schools", .85, "monthly"],
    ["/preschools", .85, "monthly"],
    ["/csr-partnerships", .85, "monthly"],
    ["/showcase", .75, "monthly"],
    ["/about", .7, "monthly"],
    ["/team", .65, "monthly"],
    ["/resources", .8, "weekly"],
    ["/contact", .65, "monthly"],
    ["/privacy", .25, "yearly"],
    ["/terms", .25, "yearly"],
    ["/refund-policy", .25, "yearly"],
  ] as const;

  return [
    ...staticRoutes.map(([route, priority, changeFrequency]) => ({
      url: `${site.url}${route}`,
      changeFrequency,
      priority,
    })),
    ...programs.map((program) => ({
      url: `${site.url}/programs/${program.slug}`,
      changeFrequency: "monthly" as const,
      priority: .78,
    })),
  ];
}
