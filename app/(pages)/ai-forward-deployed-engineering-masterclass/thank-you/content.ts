import type { ThankYouEvent } from "@/components/masterclass-optin/shared/thank-you/types";

export type FdeGiftTone = "white" | "orange" | "dark" | "peach" | "rust";

export const fdeThankYou = {
  // TODO: paste the AI FDE masterclass WhatsApp community invite link.
  whatsappUrl: "https://chat.whatsapp.com/Ctd3zPRWbTY7MFGtGiwbSl?s=cl&p=a&iam=2",
  event: {
    // Leave empty to show "To be announced" and hide the countdown. Example: "2027-01-17T19:00:00+01:00"
    startsAt: "",
    hours: 2,
    calendarTitle: "Free AI Forward Deployed Engineering Masterclass – Ayonaire Academy",
    calendarDetails: "Live on YouTube. Your access link is shared in the Ayonaire WhatsApp community.",
  } satisfies ThankYouEvent,
  /** The first six show; the rest sit behind "Show N more". "rust" is the wide highlight card. */
  gifts: [
    { tone: "white", text: "Exclusive AI Forward Deployed Engineering **freebies and bonuses**." },
    { tone: "orange", text: "The complete **AIFDE career and learning roadmap for 2027**, including where to start as a beginner." },
    { tone: "dark", text: "The **8 technical and consulting skills** required to become an AI Forward Deployed Engineer." },
    { tone: "peach", text: "Valuable resources on **Python, Generative AI, Agentic AI, RAG**, AI Coding Agents and AI System Design." },
    { tone: "dark", text: "**Industry-grade enterprise AI project ideas**, client simulations and portfolio-building resources." },
    { tone: "white", text: "Resources explaining the **complete AIFDE lifecycle**, from client discovery and solution design to production deployment." },
    { tone: "orange", text: "Practical guides on **client meetings**, business problem-solving, **stakeholder management** and requirements gathering." },
    { tone: "peach", text: "AI Forward Deployed Engineering **interview preparation resources**, system design case studies and real-world business use cases." },
    { tone: "dark", text: "Exclusive career insights, **international job opportunities** and strategies for positioning yourself for high-paying AIFDE roles." },
    { tone: "rust", text: "Your **live masterclass access link**, important updates and reminders." },
    { tone: "white", text: "Opportunities to **network** with aspiring and practising AI Engineers, Software Developers and Forward Deployed Engineers." },
  ] satisfies { tone: FdeGiftTone; text: string }[],
};
