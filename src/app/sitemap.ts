import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.alkotaworx.com";

  // 1. Primary Pages
  const routes = [
    "",
    "/builds",
    "/process",
    "/components",
    "/configure",
    "/about",
    "/journal",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // 2. Case Studies pre-rendered
  const builds = [
    "land-nomad",
    "stealth-voyager",
    "peak-edition",
    "overland-tourer",
    "alpine-horizon",
    "cotswold-minimalist",
  ].map((slug) => ({
    url: `${baseUrl}/builds/${slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // 3. Journal posts pre-rendered
  const articles = [
    "victron-energy-design-guide",
    "hydrophobic-wool-insulation-analysis",
    "sprinter-4x4-suspension-falcon",
  ].map((slug) => ({
    url: `${baseUrl}/journal/${slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // 4. Programmatic SEO Landing bases
  const conversions = [
    "mercedes-sprinter",
    "ford-transit",
    "volkswagen-crafter",
    "man-tge",
    "chesterfield",
    "derbyshire",
    "yorkshire",
    "uk",
  ].map((base) => ({
    url: `${baseUrl}/van-conversions/${base}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  // 5. Programmatic SEO Systems bases
  const systems = [
    "victron-energy-van-conversion",
    "webasto-diesel-heater-van",
    "fogstar-lithium-battery-van",
  ].map((system) => ({
    url: `${baseUrl}/systems/${system}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...routes, ...builds, ...articles, ...conversions, ...systems];
}
