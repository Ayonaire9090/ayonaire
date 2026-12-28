import type { ThankYouEvent } from "@/components/masterclass-optin/shared/thank-you/types";

export type GiftTone = "white" | "dark" | "orange" | "peach";

export type PmGift = {
  tone: GiftTone;
  /** Card text (RichText markup). Ends with "…" when there is more behind the +. */
  text: string;
  /** Rest of the sentence, revealed by the + button. */
  more?: string;
};

export const pmThankYou = {
  // TODO: paste the AI PM masterclass WhatsApp community invite link.
  whatsappUrl: "https://chat.whatsapp.com/DvtpDUEpcBX4VllsjU5IkO?s=cl&p=i&iam=2",
  event: {
    // Leave empty to show "Date to be announced" and hide the countdown. Example: "2027-01-17T19:00:00+01:00"
    startsAt: "",
    hours: 2,
    calendarTitle: "Free AI Product Management Masterclass – Ayonaire Academy",
    calendarDetails: "Live on YouTube. Your access link is in the Ayonaire WhatsApp community.",
  } satisfies ThankYouEvent,
  /** The first six show; the rest sit behind "Show N more". */
  gifts: [
    { tone: "dark", text: "Exclusive **AI Product Management freebies and bonuses.**" },
    { tone: "white", text: "The complete AI Product Management **career and learning roadmap for 2027**…", more: "Including **where to start** as a complete beginner." },
    { tone: "peach", text: "**The 8 essential skills** required to become a globally competitive AI Product Manager." },
    { tone: "white", text: "Valuable resources on **Generative AI, Agentic AI**…", more: "**Large Language Models (LLMs)**, RAG, AI Evaluations and Responsible AI." },
    { tone: "orange", text: "Industry-grade **AI product case studies**…", more: "**Hands-on project ideas** and portfolio-building resources." },
    { tone: "dark", text: "Resources explaining the **complete AI Product Management lifecycle**…", more: "From product discovery and AI strategy to **development, evaluation, launch** and measurable business ROI." },
    { tone: "peach", text: "Practical guides on AI **Product Requirements Documents (PRDs)**…", more: "**Product strategy**, stakeholder management, customer discovery and AI product decision-making." },
    { tone: "dark", text: "Resources on **managing AI-powered applications**…", more: "Evaluating AI Agents, **reducing hallucinations** and measuring product performance." },
    { tone: "white", text: "AI Product Management **interview preparation resources**…", more: "**Product sense questions**, AI case studies and real-world business scenarios." },
    { tone: "orange", text: "Exclusive career insights, **international job opportunities**…", more: "And strategies for positioning yourself for **high-paying AI Product Management roles**." },
    { tone: "white", text: "Your **live masterclass access link**, important updates and reminders." },
    { tone: "peach", text: "Opportunities to network with **aspiring and practising AI Product Managers**…", more: "**Product Owners, Business Analysts** and AI professionals." },
  ] satisfies PmGift[],
  discover: [
    "**Why companies are investing heavily in Generative AI** but struggling to achieve measurable returns.",
    "How AI Product Managers **bridge the gap between AI investments and business results**.",
    "The **skills, practical projects and career roadmap** you need to position yourself for international AI Product Management opportunities in 2027.",
  ],
};
