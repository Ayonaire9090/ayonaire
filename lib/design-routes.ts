/**
 * Where links inside the converted design pages go (homepage, course pages, and later the company pages).
 * Every internal link in the designs carries a route, e.g. data-route="/about".
 * A route listed here with a value becomes a real link. A missing or null route keeps the design's
 * "page coming soon" message until that page is built. Add each new page here as it is converted.
 */
export const COURSE_KEYS = [
  "fs-aiml",
  "agentic",
  "genai-cloud",
  "adv-prod-ai",
  "aifde",
  "ai-to-aifde",
  "swe-to-ai",
  "ai-sysdesign",
  "ai-pm",
  "data-analytics",
  "data-eng",
  "swe",
  "devops",
  "cyber",
  "uiux-pm",
  "genai-leaders",
] as const;

export type CourseKey = (typeof COURSE_KEYS)[number];

export const designRoutes: Record<string, string | null> = {
  // New homepage (preview until the CTO switches it to "/")
  "/": "/home-preview",

  // Company pages that already exist in this repo
  "/about": "/about",
  "/become-an-instructor": "/become-an-instructor",
  "/blog": "/blog",
  "/contact": "/contact",

  // Course pages (new designs)
  ...Object.fromEntries(COURSE_KEYS.map((key) => [`/programmes/${key}`, `/programmes/${key}`])),

  // Not built yet: programmes list, schools, our story, our process, corporate training, business professionals,
  // the nucleus, industry projects, hackathons, alumni, scholarship, enrol/brochure pages…
  "/programmes": null,
};
