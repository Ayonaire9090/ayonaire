import type { SpotlightOptinContent } from "@/components/masterclass-optin/spotlight/types";

// Copy for the AI Forward Deployed Engineering masterclass opt-in page.
// Markup: **bold**, [d] desktop-only break, [m] mobile-only break (see components/masterclass-optin/shared/rich-text.tsx).
export const aiFdeMasterclass: SpotlightOptinContent = {
  formName: "AI Forward Deployed Engineering Masterclass",
  event: {
    // TODO: fill in once confirmed. Until then the page shows "To be announced".
    date: "",
    time: "",
    venue: "Live on YouTube",
    admission: "100% Free",
  },
  hero: {
    headline:
      "How to Break Into AI[m] Forward Deployed Engineering[d][m] and Position Yourself for[m] International Roles[d] Paying[m] $5,000–$12,000+ Per Month…",
    sub: "I’ll show you how to get started, too… even if you’re **completely new to tech** or have **never written a single line of code**.",
    cardTitle: "AI Forward\nDeployed\nEngineer",
    cardAriaLabel: "Reserve your free spot: AI Forward Deployed Engineer, live and hands-on masterclass",
  },
  learn: {
    ctaLabel: "Yes! I Want to Learn All of These for Free",
    lessons: [
      {
        tone: "white",
        title: "What an AI Forward Deployed Engineer (AIFDE) actually does…",
        body: "The role, responsibilities, day-to-day work and how these engineers **combine AI Engineering, business consulting and client-facing problem-solving** to help companies deploy AI solutions.",
      },
      {
        tone: "orange",
        title: "Why AI Forward Deployed Engineering is becoming one of the hottest AI careers to watch in 2027…",
        body: "And why companies like **OpenAI, Anthropic and Palantir** need engineers who can **turn AI products into working business solutions**.",
      },
      {
        tone: "peach",
        title: "The 8 technical and consulting skills you need to become an AI Forward Deployed Engineer…",
        body: "And **which skills to start learning first**, even if you have **zero technical background**.",
      },
      {
        tone: "dark",
        title: "Why knowing Python, building chatbots and creating AI Agents isn’t enough…",
        body: "And what separates an AI Engineer from a Forward Deployed Engineer **companies trust to solve business problems**.",
      },
      {
        tone: "peach",
        title: "The complete lifecycle of an AI Forward Deployed Engineer, from client discovery to production deployment…",
        body: "How FDEs **identify business problems**, scope requirements, design solutions, **build prototypes**, integrate systems, deploy AI applications and **measure business impact**.",
      },
      {
        tone: "white",
        title: "How AI Forward Deployed Engineers work directly with clients to solve real business problems…",
        body: "From conducting **discovery meetings** and gathering requirements to **managing stakeholders**, presenting solutions and **delivering measurable results**.",
      },
      {
        tone: "dark",
        title: "How to build enterprise AI Agents and integrate them into existing business systems…",
        body: "Connecting **databases, APIs and CRMs**, and taking AI applications from simple prototypes to **production-ready solutions**.",
      },
      {
        tone: "white",
        title: "The step-by-step roadmap to becoming a globally competitive AI Forward Deployed Engineer in 2027…",
        body: "Including the technical skills, **industry-grade projects**, client simulations and practical experience you need **(no more guessing what to learn next)**.",
      },
      {
        tone: "orange",
        title: "How complete beginners, Software Engineers and professionals from other industries can break into AI Forward Deployed Engineering…",
        body: "And position themselves for **international opportunities**, even from **Nigeria or outside the US/EU**.",
      },
      {
        tone: "peach",
        title: "Plus, what international employers look for when hiring AI Forward Deployed Engineers…",
        body: "The portfolio projects, **system design interviews**, client-facing assessments and **common mistakes that could quietly cost you** high-paying job opportunities.",
      },
    ],
  },
  audience: {
    visibleCount: 6,
    ctaLabel: "Yes! Count Me In",
    items: [
      "Want to **break into AI Engineering**, even as a complete newbie with zero technical background.",
      "Desire to **work for international companies** and pursue opportunities that pay in dollars.",
      "Are a **student, graduate or career switcher** looking for a clear roadmap into AI.",
      "Are a **Software Engineer or Backend Developer** looking to transition into AI Forward Deployed Engineering.",
      "Already work in **AI/ML, Data Engineering, Cloud or DevOps** and want to build enterprise AI solutions.",
      "Have started learning Python, Machine Learning or Generative AI but **don’t know how to turn those skills into real business projects**.",
      "Want to learn how AI Forward Deployed Engineers **work with clients, manage stakeholders** and solve business problems.",
      "Want to **build industry-grade projects**, gain practical experience and prepare for international AI engineering opportunities.",
      "Want to understand the **skills, portfolio and interview requirements** companies look for when hiring AIFDE professionals.",
    ],
  },
  register: {
    intro: [
      "Join me for this **free, live and hands-on masterclass**. Discover the AIFDE career roadmap, explore **real business use cases** and experience how AI solutions are built for companies.",
    ],
    formTitle: "Reserve Your Free Spot",
    closing: "Come with your laptop and **come ready to learn and build.**",
  },
  host: {
    // TODO: add name, title, years and photo once the instructor is confirmed.
    intro: [
      "During this masterclass, I’ll be showing you **what AI Forward Deployed Engineers actually do**, how they solve business problems and why companies need professionals who can **turn AI into working solutions**.",
    ],
    moreLabel: "What we’ll cover together",
    more: [
      "We’ll walk through a **practical business use case**, examine how AI Agents connect to existing systems and explore the process of taking an AI solution **from client requirements to deployment**.",
      "I’ll also show you **where to start**, the skills to develop, the projects to build and how to prepare for **international AIFDE opportunities in 2027**.",
    ],
  },
  dialogThumbnail: { title: "AI Forward\nDeployed Engineer" },
};
