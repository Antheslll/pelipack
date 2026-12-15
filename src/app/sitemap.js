import { siteUrl } from "@/data/site.data";

const ROUTES = [
  { path: "", priority: 1 },
  { path: "/products", priority: 0.9 },
  { path: "/products/finishing", priority: 0.8 },
  { path: "/portfolio", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
  { path: "/faq", priority: 0.6 },
];

export default function sitemap() {
  return ROUTES.map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
