import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.raselinnovation.com";

  const routes = [
    "",
    "/about",
    "/achievements",
    "/apps",
    "/apps/railbondhu",
    "/contact",
    "/divisions",
    "/founder",
    "/gallery",
    "/hisab-khata/terms",
    "/media",
    "/news",
    "/partners",
    "/privacy",
    "/railbondhu/delete-account",
    "/railbondhu/privacy-policy",
    "/railbondhu/terms-of-service",
    "/projects",
    "/research",
    "/resources",
    "/search",
    "/services",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}