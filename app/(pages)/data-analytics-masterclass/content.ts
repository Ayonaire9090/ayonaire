import type { ClassicOptinContent } from "@/components/masterclass-optin/classic/types";

// Copy for the Data Analytics masterclass opt-in page.
// Markup: **bold**, ==highlight==, __underline__ (see components/masterclass-optin/shared/rich-text.tsx).
export const dataAnalyticsMasterclass: ClassicOptinContent = {
  formName: "Data Analytics Masterclass",
  event: {
    date: "Sunday, 20th December 2026",
    time: "7 PM WAT",
    venue: "Live on YouTube",
    admission: "100% Free",
  },
  hero: {
    headline: "Learn How to Solve Real Business Problems With Data Analytics & ==Build Your Own AI Analyst Agents…==",
    sub: "I’ll show you how to do it, too… even if you’re completely new to tech or have never written a single line of code.",
    thumbnailSrc: "/images/masterclass/data-analytics-thumbnail.jpg",
  },
  why: {
    showRegisterCta: false,
    headline:
      "International Companies ==Pay Data Analysts $2K–$5K+ per Month== to Solve Business Problems and Help Them Make Better Decisions With Data.",
    lead: "And with AI, you can deliver **even more value** to these businesses.",
    body: "Imagine earning **$3,000 per month** working remotely as a Data Analyst. That’s **$36,000 per year** solving business problems, uncovering insights and building intelligent AI Analyst Agents.",
  },
  learn: {
    kicker: "in this free live masterclass…",
    lessonValue: "$45",
    totalValue: "$225",
    ctaLabel: "Yes! Count Me In",
    lessons: [
      {
        title: "How to Think Like a Professional Data Analyst.",
        body: "Discover how professional Data Analysts **approach real business problems**, **ask the right questions**, investigate data, uncover valuable insights and **make informed business recommendations**.",
      },
      {
        title: "How to Leverage AI Across the Entire Data Analytics Lifecycle.",
        body: "Discover how to leverage AI to **connect to business databases**, build data pipelines, clean and transform data, define business metrics, perform analysis and **generate dashboards**.",
      },
      {
        title: "How to Identify and Correct AI-Generated Analytical Errors.",
        body: "Discover how to **identify AI-generated errors**, validate analytical results, verify business metrics and ensure your findings are **accurate, reliable and suitable for business decision-making**.",
      },
      {
        title: "How to Build Your Own AI Analyst Agents From Scratch.",
        body: "Discover how to build intelligent agents that **retrieve data**, **execute SQL queries**, answer business questions, generate visualisations, validate findings, recommend business actions and **prepare stakeholder reports**.",
      },
      {
        title: "How to Position Yourself for High-Paying Data Analytics Career Opportunities in the Age of AI.",
        body: "Discover **the skills to develop**, the projects to build, **the mistakes to avoid** and how to position yourself for **high-paying local and international Data Analytics opportunities**.",
      },
    ],
  },
  audience: {
    ctaLabel: "Yes! Count Me In",
    items: [
      "Want to **break into tech as a Data Analyst**, even as a complete newbie.",
      "Desire to **work remotely for international companies** and earn in dollars.",
      "Have taken Data Analytics courses but **still struggle to solve real business problems**.",
      "Want to **combine your existing professional experience** with Data Analytics and AI.",
      "Are already a Data Analyst and want to **build AI Analyst Agents that automate analytical tasks**.",
      "Want to become the kind of Data Analyst **companies actually want to hire**.",
      "Desire to **help businesses solve problems** and make better decisions using data and AI.",
    ],
  },
  gift: {
    body: "Show you how to __build your own AI Analyst Agents from scratch__ and position yourself as the kind of Data Analyst high-paying companies want to hire.",
    note: "You won’t just watch me do it. You’ll be building your own AI Analyst Agent alongside me.",
    ctaLabel: "Yes! Give Me Access",
  },
  details: {
    intro:
      "Join me for this **free, live and hands-on masterclass**, where you’ll learn, **analyse real business data** and **build your own AI Analyst Agent** alongside me.",
    closing: "Come with your laptop and come ready to build.",
    ctaLabel: "Yes! Reserve My Free Spot",
  },
  host: {
    name: "Muhammad Jamilu",
    role: "Financial Data Analyst & Analytics Engineering Professional",
    experience: "8 years of industry experience",
    photo: { src: "/images/masterclass/muhammad-jamilu.webp", alt: "Muhammad Jamilu", width: 720, height: 691 },
    paragraphs: [
      "Over the years, I’ve worked with data to **solve business problems**, **uncover valuable insights** and support business decision-making.",
      "During this masterclass, I’ll be taking you behind the scenes to show you **how professional Data Analysts approach real business problems**, how AI fits into the analytical process and **how you can build your own AI Analyst Agents**.",
      "We’ll be working with real business problems, **writing queries, performing analysis, validating results and building together**.",
    ],
  },
  dialogThumbnail: { imageSrc: "/images/masterclass/data-analytics-thumbnail.jpg" },
};
