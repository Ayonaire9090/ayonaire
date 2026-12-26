// Copy for the AI/ML Engineering masterclass opt-in page.
// Text between ** ** is rendered bold by <RichText />.

export const masterclass = {
  date: "Sunday, 20th December 2026",
  time: "7 PM WAT",
  venue: "Live on YouTube",
  admission: "100% Free",
};

/** The host. Fill these in and the "Meet Me" section updates everywhere. */
export const instructor: { name: string; role: string; experience: string; photo: string | null } = {
  name: "[Instructor Name]",
  role: "AI/ML Engineering Professional",
  experience: "[years of industry experience]",
  /** Path inside /public, e.g. "/tutors/name.png". Portrait works best (about 646 x 900). */
  photo: null,
};

/** Footer links. A link only shows once it has a real href. */
export const policyLinks: { label: string; href: string | null }[] = [
  { label: "Privacy Policy", href: null },
  { label: "Terms & Conditions", href: null },
];

/** Steps drawn on the masterclass thumbnail, lowest to highest. */
export const thumbnailSteps = ["Data", "Model", "Agent", "Production"];

export const lessons: { title: string; body: string }[] = [
  {
    title: "The AI Engineering Roles Companies Are Hiring for in 2027… and How to Know Which One Is Right for You.",
    body: "From **AI/ML Engineering and Agentic AI** to **AI Forward Deployed Engineering and AI Platform Engineering** — what companies pay these professionals to do, what each role requires and **where you fit in**.",
  },
  {
    title: "The Exact Learning Roadmap to Becoming a Job-Ready AI/ML Engineer in 2027.",
    body: "**What to learn, in what order and how far you need to go** — from programming and Machine Learning to Generative AI, Agentic AI and Production AI Engineering. **No more guessing what to learn next.**",
  },
  {
    title: "What Employers Are Actually Looking for in AI Engineers… and Why Knowing AI Alone Won’t Get You Hired.",
    body: "The **technical skills, engineering competence, business understanding and practical experience** companies expect from AI Engineers — and why you could have **several certificates and still struggle to land a job**.",
  },
  {
    title: "Why Most AI Engineering Portfolio Projects Fail to Impress Employers… and What You Should Be Building Instead.",
    body: "The kind of **end-to-end AI projects** that demonstrate your ability to **solve real business problems**, build intelligent systems and take them into production — not another collection of basic chatbots and tutorial projects.",
  },
  {
    title: "How AI Coding Agents Are Changing the Way Engineers Work… and How to Use Them to Your Advantage.",
    body: "How professional Engineers use **Claude Code, Cursor and OpenAI Codex** to plan, write, review, debug and test code — **without losing control of the software they’re building** or compromising code quality.",
  },
  {
    title: "Why Knowing How to Build AI Agents Is No Longer Enough… and Why AI System Design Matters in 2027.",
    body: "What happens when **thousands of people start using your AI application**? I’ll show you what it takes to **design, secure, deploy and scale AI systems** that companies can actually depend on.",
  },
  {
    title: "What Happens Inside an AI Engineering Job Interview… and How to Prepare for It.",
    body: "We’ll work through **real-world interview use cases**, from fixing hallucinations and debugging failing AI Agents to designing AI systems and **defending your engineering decisions** — beyond memorising technical interview questions.",
  },
  {
    title: "How to Stay Ahead in AI in 2027 Without Having to Learn Every New Model, Framework or Tool.",
    body: "With something new coming out almost every week, how do you know what is worth learning? I’ll show you **where the industry is heading** and **what deserves your time and attention**.",
  },
  {
    title: "The AI Skills You Should Be Learning Today That Could Still Pay You Five Years From Now.",
    body: "Why **AI System Design, AI Infrastructure, Inference Engineering, AI Safety, LLM Security and Production AI Engineering** could matter far more to your **long-term career** than simply mastering today’s popular AI tools.",
  },
  {
    title: "How to Get an AI Engineering Job Without Relying Solely on Sending Your CV and Waiting for a Response.",
    body: "The **Build in Public strategy**, open-source contributions, portfolio positioning, referrals and **direct outreach to AI startup founders** that can help you get noticed and access **local and international job opportunities**.",
  },
];

export const lessonValue = "$45";
export const totalValue = "$450";

export const audience: string[] = [
  "Want to **break into tech as an AI/ML Engineer**, even as a complete newbie.",
  "Desire to **work remotely for international companies** and earn in dollars.",
  "Have taken AI/ML Engineering courses but **still struggle to build real-world AI systems**.",
  "Are a Doctor, Lawyer, Accountant, Banker, Engineer or other professional and want to **turn your existing domain knowledge into a competitive advantage** by building AI solutions that solve problems within your industry.",
  "Are a Software Engineer, Data Analyst, Data Scientist, Data Engineer or Cloud Engineer **looking to transition into AI Engineering**.",
  "Are already an AI/ML Engineer and want to **stay ahead of the changes happening in the industry**.",
  "Want to **move beyond building AI prototypes** to engineering production-ready AI systems.",
  "Want to become the kind of AI/ML Engineer **companies actually want to hire**.",
  "Desire to **build a sustainable career in AI** without constantly chasing new tools and technologies.",
];
