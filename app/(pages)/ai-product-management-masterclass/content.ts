import type { SpotlightOptinContent } from "@/components/masterclass-optin/spotlight/types";

// Copy for the AI Product Management masterclass opt-in page.
// Markup: **bold**, [d] desktop-only break, [m] mobile-only break (see components/masterclass-optin/shared/rich-text.tsx).
export const aiPmMasterclass: SpotlightOptinContent = {
  formName: "AI Product Management Masterclass",
  event: {
    // TODO: fill in once confirmed. Until then the page shows "To be announced".
    date: "",
    time: "",
    venue: "Live on YouTube",
    admission: "100% Free",
  },
  hero: {
    headline:
      "Companies Are Spending[m] Millions on AI Applications.[d][m] Many Aren’t Delivering[m] Results. Here’s How to[m] Become[d] the AI Product[m] Manager Who Bridges[m] That Gap in 2027…",
    sub: "I’ll show you how to **break into AI Product Management**, manage AI-powered applications and **turn AI investments into measurable business results**… even if you’re **completely new to tech** or have never written a single line of code.",
    cardTitle: "AI Product\nManager",
    cardAriaLabel: "Reserve your free spot: AI Product Manager, live and hands-on masterclass",
  },
  learn: {
    ctaLabel: "Yes! I Want to Learn All of These for Free",
    lessons: [
      {
        tone: "dark",
        title: "Why companies are investing heavily in Generative AI but struggling to see measurable returns…",
        body: "And how AI Product Managers **bridge the gap** between expensive AI experiments and **products that actually deliver business value**.",
      },
      {
        tone: "white",
        title: "What an AI Product Manager actually does and why this isn’t conventional Product Management…",
        body: "The difference between managing **predictable software features** and managing AI applications whose **outputs, costs and behaviour can change**.",
      },
      {
        tone: "peach",
        title: "The 8 essential skills you need to become an AI Product Manager in 2027…",
        body: "Including **AI fluency, product strategy, data literacy**, AI evaluations, Agentic AI, model selection, responsible AI and **business problem-solving**.",
      },
      {
        tone: "orange",
        title: "Why building AI chatbots, writing prompts and adding AI features to an application isn’t enough…",
        body: "And how successful AI PMs decide **which business problems deserve AI**, when to use Generative AI and **when simpler technology works better**.",
      },
      {
        tone: "white",
        title: "The complete AI Product Management lifecycle, from business discovery to measurable ROI…",
        body: "How AI PMs **identify customer problems**, define product requirements, select AI approaches, **build prototypes**, test applications, launch products and **monitor business outcomes**.",
      },
      {
        tone: "dark",
        title: "How to manage Generative AI applications and Agentic AI products in the real world…",
        body: "Working with AI Engineers to **define agent behaviour**, choose models, manage data, **control operating costs** and handle complex AI workflows.",
      },
      {
        tone: "orange",
        title: "The AI evaluation skills that separate reliable AI products from expensive experiments…",
        body: "How to test **hallucinations, accuracy, latency, safety** and user experience before an AI application **damages customer trust** or wastes business resources.",
      },
      {
        tone: "peach",
        title: "How to turn an AI idea into a working product without becoming a Software Engineer…",
        body: "Using **AI-assisted prototyping tools** to develop a functional application, define its requirements and demonstrate **how it solves a real business problem**.",
      },
      {
        tone: "dark",
        title: "The step-by-step roadmap to becoming a globally competitive AI Product Manager in 2027…",
        body: "How **beginners, existing Product Managers** and professionals from finance, marketing, healthcare and other industries can **transition into AI Product Management**.",
      },
      {
        tone: "white",
        title: "Plus, how to build an AI Product Management portfolio and prepare for international AI PM interviews…",
        body: "The AI product case studies, **PRDs, evaluation reports, prototypes** and product-thinking mistakes that could **determine whether you get hired**.",
      },
    ],
  },
  audience: {
    visibleCount: 6,
    ctaLabel: "Yes! Count Me In",
    items: [
      "Want to **break into AI Product Management** but don’t know where to start.",
      "Are **completely new to tech** and want to understand how to build a career managing AI-powered products.",
      "**Already work as a Product Manager or Product Owner** and want to transition into AI Product Management.",
      "Are a **Business Analyst, Project Manager or Scrum Master** looking to move into AI product roles.",
      "Work in **Software Engineering, Data Analytics, AI/ML or UX Design** and want to transition into product leadership.",
      "Want to understand how **Generative AI and Agentic AI applications** are designed, managed, tested and launched.",
      "Have experience in **banking, finance, healthcare, marketing** or another industry and want to apply your knowledge to AI products.",
      "Want to learn how to **build AI product prototypes**, create product requirement documents and develop a solid portfolio.",
      "Want to understand **what international companies look for** when hiring AI Product Managers.",
    ],
  },
  register: {
    intro: [
      "Whether you’re **completely new to tech**, already managing products or looking to transition into AI, this masterclass will **show you where to start**.",
      "You’ll discover **what AI Product Managers actually do**, the skills you need to develop, how AI applications are managed and how to prepare for **AI Product Management opportunities in 2027**.",
    ],
    formTitle: "Secure Your Free Spot",
    closing: "Come with your laptop and **come ready to learn.**",
  },
  host: {
    // TODO: add name, title, years and photo once the instructor is confirmed.
    intro: [
      "One thing I want you to understand about AI Product Management is that companies don’t invest in AI simply because they want **an impressive chatbot** or another intelligent application.",
      "They invest because **there’s a business problem they want to solve**.",
    ],
    moreLabel: "Read the rest",
    more: [
      "They want to **reduce costs, improve customer experience**, automate operations, make better decisions or create new sources of revenue.",
      "But building the application **doesn’t automatically mean those results will follow**.",
      "Someone needs to understand the problem, define what the AI product should do, work with the engineering team, evaluate its behaviour and **measure whether the product is delivering value**.",
      "That’s where AI Product Management becomes important.",
      "During this masterclass, I’ll walk you through **the role of an AI Product Manager**, the skills you need, the AI product development lifecycle and the practical steps to prepare for opportunities in 2027.",
      "We’ll also examine **a realistic AI business case** so you can see how product decisions are made beyond the theory.",
    ],
  },
  dialogThumbnail: { title: "AI Product\nManager" },
};
