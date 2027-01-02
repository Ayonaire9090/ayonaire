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
  // Homepage
  "/": "/",

  // Company pages
  "/about": "/about",
  "/become-an-instructor": "/become-an-instructor",
  "/blog": "/blog",
  "/contact": "/contact",

  // Course pages (new designs)
  ...Object.fromEntries(COURSE_KEYS.map((key) => [`/programmes/${key}`, `/programmes/${key}`])),
  // Homepage card buttons: "Enroll Now" goes to the course's application section.
  // "Download Brochure" opens the course page until brochure PDFs exist; point these at the PDFs then.
  ...Object.fromEntries(COURSE_KEYS.map((key) => [`/programmes/${key}/enrol`, `/programmes/${key}#apply`])),
  ...Object.fromEntries(COURSE_KEYS.map((key) => [`/programmes/${key}/brochure`, `/programmes/${key}`])),

  // Homepage buttons whose own page doesn't exist yet: send them to the closest live page
  "/talk-to-an-advisor": "/contact",
  "/masterclasses": "/masterclasses",
  "/labs": "/masterclasses?tab=workshops",
  "/reviews": "/alumni",

  // Company pages (new designs)
  "/programmes": "/programmes",
  "/our-story": "/our-story",
  "/our-process": "/our-process",
  "/corporate-training": "/corporate-training",
  "/business-professionals": "/business-professionals",
  "/the-nucleus": "/the-nucleus",
  "/industry-projects": "/industry-projects",
  "/hackathons": "/hackathons",
  "/alumni": "/alumni",
  "/scholarship": "/scholarship",

  // Fellowship sales pages and masterclasses
  "/ai-engineering-3": "/ai-engineering-3",
  "/ai-product-management-fellowship": "/ai-product-management-fellowship",
  "/ai-fde-fellowship": "/ai-fde-fellowship",
  "/data-analytics-fellowship": "/data-analytics-fellowship",
  "/ai-engineering-3-old": "/ai-engineering-3-old",
  "/ai-engineering-3-new": "/ai-engineering-3-new",
  "/ai-product-management-fellowship-old": "/ai-product-management-fellowship-old",
  "/ai-fde-fellowship-old": "/ai-fde-fellowship-old",
  "/data-analytics-fellowship-old": "/data-analytics-fellowship-old",
  "/ai-forward-deployed-engineering-masterclass": "/ai-forward-deployed-engineering-masterclass",

  // Other names the designs use for the same pages
  "/schools/ai": "/programmes#ai",
  "/schools/data": "/programmes#data",
  "/schools/soft": "/programmes#soft",
  "/schools/eng": "/programmes#eng",
  "/schools/prod": "/programmes#prod",
  "/career-transition-process": "/our-process",
  "/learning-approach": "/our-process",
  "/hackathon": "/hackathons",
  "/data-challenges": "/hackathons",
  "/career-transition-stories": "/alumni",
  "/success-stories": "/alumni",
  "/alumni-achievements": "/alumni",
  "/learner-projects": "/industry-projects",
  "/learner-projects/*": "/industry-projects",

  // Not built yet (keep the design's "coming soon" message): enrol and brochure pages, career quiz, roadmaps,
  // career paths, Cavaliers OS services, refer & earn, community, reviews, privacy, terms, refund policy…
};
