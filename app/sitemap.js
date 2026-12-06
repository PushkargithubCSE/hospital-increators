import { PROJECTS } from "./projects-data"; // not used in sitemap, just shown for reference if needed later

const BASE_URL = "https://www.thehospitalincreators.com"; // change to your real live domain

const SERVICE_SLUGS = [
  "business-case-planning",
  "hospital-operations",
  "healthcare-it-digital-transformation",
  "healthcare-marketing-branding-pr",
  "biomedical-engineering-infrastructure",
  "biomedical-equipment-planning-procurement",
  "healthcare-business-development-strategic-advisory",
  "hospital-relaunch-strategic-transformation",
  "nabh-accreditation-quality-excellence",
  "hospital-process-reengineering",
  ,];

const ABOUT_SLUGS = [
  "company-profile",
  "who-we-are",
  "what-we-do",
  "why-choose-us",
  "dr-arun-verma",
  "dr-nitin-garg",
  "team",
];

export default function sitemap() {
  const staticPages = [
    { url: `${BASE_URL}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/privacy-policy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];

  const aboutPages = ABOUT_SLUGS.map((slug) => ({
    url: `${BASE_URL}/about/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const servicePages = SERVICE_SLUGS.map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...aboutPages, ...servicePages];
}