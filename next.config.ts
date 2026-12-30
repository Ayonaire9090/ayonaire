import type { NextConfig } from "next";

/* Old pages from the previous site -> their new versions (permanent redirects, so old links in ads,
   emails and WhatsApp still land on the right page and Google moves its listing to the new address). */
const OLD_COURSES: Record<string, string> = {
  "ai-engineering": "fs-aiml",
  "generative-ai-engineering": "genai-cloud",
  "agentic-ai-engineering": "agentic",
  "certified-nlp-specialist": "adv-prod-ai",
  "certified-ml-for-ai": "fs-aiml",
  "deep-learning-specialist": "fs-aiml",
  "mathematics-and-statistics-for-ai": "fs-aiml",
  "prompt-engineering": "genai-leaders",
  "certified-data-science": "data-analytics",
  "certified-data-analytics": "data-analytics",
  "certified-data-engineering": "data-eng",
  "power-bi-analytics": "data-analytics",
  "tableau-analytics": "data-analytics",
  "ml-for-data-analytics": "data-analytics",
  "math-and-stats-for-data-science": "data-analytics",
  "sql-for-data-analytics": "data-analytics",
  "python-for-data-analytics": "data-analytics",
  "big-data-for-apache-spark": "data-eng",
  "full-stack-development": "swe",
  "front-end-development": "swe",
  "back-end-development": "swe",
  "certified-python-expert": "swe",
  "software-engineering-with-python": "swe",
  "software-engineering-with-java": "swe",
  "certified-cybersecurity": "cyber",
  "certified-ethical-hacking": "cyber",
  "certified-cloud-engineering": "devops",
  "certified-devops-engineering": "devops",
  "ai-in-digital-marketing": "genai-leaders",
  "ai-seo-and-geo": "genai-leaders",
  "ai-in-social-media-marketing": "genai-leaders",
  "ai-in-search-marketing": "genai-leaders",
  "product-design": "uiux-pm",
  "product-development": "ai-pm",
  "product-management": "ai-pm",
};

async function redirects() {
  return [
    ...Object.entries(OLD_COURSES).flatMap(([slug, key]) => [
      { source: `/courses/${slug}`, destination: `/programmes/${key}`, permanent: true },
      { source: `/courses/${slug}/:path*`, destination: `/programmes/${key}`, permanent: true },
    ]),
    // any other old course address, and the old courses index
    { source: "/courses", destination: "/programmes", permanent: true },
    { source: "/courses/:path*", destination: "/programmes", permanent: true },
    { source: "/full-stack-ai-engineering/:path*", destination: "/programmes/fs-aiml", permanent: true },
    { source: "/full-stack-ai-engineering", destination: "/programmes/fs-aiml", permanent: true },
    { source: "/get-started", destination: "/programmes", permanent: true },
    // old masterclass pages
    { source: "/ai-engineering-masterclass", destination: "/ai-ml-engineering-masterclass", permanent: true },
    { source: "/ai-engineering-master-ai", destination: "/ai-ml-engineering-masterclass", permanent: true },
    { source: "/ai-engineering-thank-you", destination: "/ai-ml-engineering-masterclass/thank-you", permanent: true },
    { source: "/data-analytics-masterclass-02", destination: "/data-analytics-masterclass", permanent: true },
    { source: "/data-analytics-masterclass-02/:path*", destination: "/data-analytics-masterclass", permanent: true },
    { source: "/data-analytics-thank-you-02", destination: "/data-analytics-masterclass/thank-you", permanent: true },
    { source: "/data-analytics/ai-powered-data-analysis", destination: "/data-analytics-masterclass", permanent: true },
    // old blog
    { source: "/data-analysis-blog", destination: "/blog", permanent: true },
    // was a temporary redirect in app/(pages)/labs; make it permanent here
    { source: "/labs", destination: "/masterclasses?tab=workshops", permanent: true },
  ];
}

const nextConfig: NextConfig = {
  redirects,
  // The design pages read their HTML from content/ with fs, which makes Next.js trace the
  // whole project (including .git and every image in public/) into each serverless function,
  // pushing them past Vercel's size limit. public/ is served by the CDN, so keep it out and
  // include only the files the server actually reads.
  outputFileTracingExcludes: {
    "*": [".git/**", "public/**", "app/fonts/**", "**/*.map", ".next/cache/**"],
  },
  outputFileTracingIncludes: {
    "*": ["./content/**", "./public/site/masterclasses/sessions.json"],
  },
  experimental: {
    optimizePackageImports: ["@hugeicons/core-free-icons"],
  },
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*",
      },
      {
        protocol: "http",
        hostname: "*",
      },
    ],
  },
};

export default nextConfig;
