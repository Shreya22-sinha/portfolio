/**
 * All home-page content lives here. Components only .map() over these values,
 * so updating a number or a link never means touching a component.
 *
 * Fields marked TODO are empty on purpose: anything left empty is hidden on the
 * live site and shows as a dashed "To add" note when you run `npm run dev`.
 */

export const profile = {
  name: "Shreya Sinha",
  status: "Open to Associate Product Manager roles · Immediate joiner",
  headline: "A product builder who thinks like an engineer and starts with the customer.",
  subline:
    "I take unclear problems from framing to a shipped MVP, then measure whether they worked. My background spans fintech access control at NPST, applied AI, and published research.",
  pitch:
    "Product builder who thinks like an engineer and starts with the customer. Three live products, each built around a real user problem.",
  email: "shreyasinha22052003@gmail.com",
  emailSubject: "APM role",
  linkedin: "https://www.linkedin.com/in/shreya-sinha-927626225/",
  github: "https://github.com/Shreya22-sinha",
  resume: "/Shreya_Sinha_APM.pdf",
  siteUrl: "https://shreya-sinha.vercel.app",
  updated: "Updated November 2026",
};

/** Live product links (from the résumé). Leave "" to hide a button. */
export const links = {
  subsenseApp: "https://subsense-vert.vercel.app/",
  subsensePrd: "", // TODO: SubSense PRD (public Notion page or /prd/subsense.pdf)
  pmPrepApp: "https://pm-prep-quest.vercel.app/",
  pmPrepPrd: "", // TODO: PM Prep Quest PRD
  vibeshelfApp: "https://vibe-shelf.netlify.app/",
  vibeshelfDevpost: "https://devpost.com/software/vibeshelf",
};

export const nav = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Research", href: "/#research" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export type BoardRow = {
  product: string;
  href: string;
  external: boolean;
  problem: string;
  status: string;
  live: boolean; // filled "live" chip vs. outlined chip
  proof: string;
};

export const board: BoardRow[] = [
  {
    product: "SubSense",
    href: links.subsenseApp,
    external: true,
    problem: "Young Indians keep paying for subscriptions they forgot to cancel",
    status: "Live",
    live: true,
    proof: "7 recommendation types · 5-level Action Center",
  },
  {
    product: "PM Prep Quest",
    href: links.pmPrepApp,
    external: true,
    problem: "Aspiring PMs can't afford mock interviews",
    status: "Live",
    live: true,
    proof: "Text and voice AI interviews, scored feedback",
  },
  {
    product: "Vibeshelf",
    href: links.vibeshelfApp,
    external: true,
    problem: "Finding something to read, watch or play that matches your mood",
    status: "Live",
    live: true,
    proof: "547 titles · World Product Day hackathon",
  },
  {
    product: "Banking access control",
    href: "/work/npst-access-control",
    external: false,
    problem: "A banking platform needed secure, auditable roles",
    status: "Shipped at NPST",
    live: false,
    proof: "54 features · 3 admin roles · maker-checker",
  },
  {
    product: "SmartTraffic AI",
    href: "/projects#smarttraffic-ai",
    external: false,
    problem: "Fixed-timer signals waste time at junctions",
    status: "Accepted, ICIEM'26",
    live: false,
    proof: "30% lower simulated wait time · 25% more throughput",
  },
];

/** "How I work" strip on the home page: four steps, each with one line of real proof. */
export const howIWork = [
  { step: "Frame the problem", proof: "Led problem framing for a 22-person team at NPST" },
  { step: "Scope v1", proof: "Cut family plans from SubSense v1 to keep the core loop simple" },
  { step: "Build & dogfood", proof: "Shipped 3 live products and used them as the target user" },
  { step: "Measure & iterate", proof: "Tracked activation in SQL; moved SubSense recommendations into the main nav" },
];

export const proofNumbers = [
  { value: "3", label: "live products I've shipped" },
  { value: "7", label: "savings-recommendation types in SubSense" },
  { value: "54", label: "features on a banking platform" },
  { value: "22", label: "people aligned on one problem statement" },
  { value: "120+", label: "students taught, pass rate up 10%" },
  { value: "3", label: "research papers" },
];

/** Projects on the separate /projects page. */
export const moreProjects = [
  {
    id: "smarttraffic-ai",
    value: "87%",
    valueLabel: "operator confidence",
    title: "SmartTraffic AI",
    kicker: "Applied AI · Research",
    period: "Feb – Mar 2026",
    stack: "YOLOv8, PyTorch, Flask, LLaMA 3",
    tags: ["Deep RL", "Explainability", "Adoption"],
    problem: "Fixed-timer traffic signals waste time at junctions, and operators don't trust a model they can't understand.",
    decision:
      "A Deep Q-Network controller (about 90% detection accuracy) cut simulated wait time by 30% and raised throughput by 25% against a fixed timer. Instead of tuning further, I prioritised adoption: a locally hosted LLaMA 3 layer explains each signal decision in plain language.",
    outcome: "Operator confidence reached 87%, and the work was accepted at ICIEM'26.",
    links: [{ label: "Research papers", href: "/#research" }],
  },
  {
    id: "fraud-detection",
    value: "2%",
    valueLabel: "of transactions were fraud",
    title: "Fraud detection under constraints",
    kicker: "Payments · ML",
    period: "",
    stack: "Python, scikit-learn, FastAPI",
    tags: ["Anomaly detection", "Trade-off analysis", "REST API"],
    problem:
      "Fraud made up 2% of roughly 100K transactions, so a model that flags nothing still scores 98% accuracy. Accuracy was the wrong metric.",
    decision:
      "I compared Isolation Forest, One-Class SVM and an autoencoder on precision, recall, F1 and AUC-ROC, then set the threshold by weighing the cost of missed fraud against review capacity.",
    outcome: "Shipped as a documented REST API, with the threshold tied to what reviewers can handle.",
    links: [{ label: "GitHub", href: "https://github.com/Shreya22-sinha" }],
  },
  {
    id: "bill-splitting",
    value: "6/6",
    valueLabel: "core requirements met",
    title: "Bill-splitting app",
    kicker: "Fintech · NPST assessment",
    period: "2 days, 2026",
    stack: "Built in a 2-day assessment at NPST",
    tags: ["Prioritisation", "Scope", "Error handling"],
    problem: "Shared expenses lead to disputes about who owes whom.",
    decision:
      "With 2 days, I prioritised automatic per-member balances and clear error handling over extra features, because those two remove the arguments.",
    outcome: "All 6 core requirements met within the 2-day window.",
    links: [],
  },
];

/** Experience. Each highlight leads with the outcome, then the problem, what I did and the impact. */
export const experience = [
  {
    role: "Associate Software Developer",
    org: "Network People Services Technologies (NPST)",
    orgNote: "Fintech and digital payments",
    period: "Jul – Nov 2026",
    summary:
      "Worked on a 54-feature banking platform with mobile, web and backend teams, and rotated through 6 departments. The parts I'm proudest of are product calls: framing the problem, aligning people and cutting scope.",
    skills: ["Problem framing", "Stakeholder alignment", "Prioritisation", "Fintech compliance"],
    highlights: [
      {
        title: "Shipped secure, auditable access for a 54-feature banking platform",
        skill: "Cross-functional delivery · Compliance trade-offs",
        problem:
          "The bank needed customers to log in safely and every staff action to be traceable for compliance, without slowing either group down.",
        action:
          "Designed authentication and role-based access with mobile, web and backend teams: OTP and biometric login, 3 admin roles, and early maker-checker approval so no sensitive change goes live on one person's say.",
        impact: "Compliance traceability for the bank, and payment controls that other features reuse instead of rebuilding.",
        link: { label: "Read the case study", href: "/work/npst-access-control" },
      },
      {
        title: "Aligned a 22-person team on one problem statement",
        skill: "Problem framing · Stakeholder alignment",
        problem:
          "During a 6-department cross-functional rotation, a 22-member team held differing views on what the problem actually was.",
        action:
          "Led the problem framing: brought each stakeholder's view together and turned them into a single problem statement with a clear recommendation.",
        impact: "The whole team aligned on one problem statement and recommendation to act on.",
        link: null,
      },
      {
        title: "Scoped and shipped a bill-splitting product in 2 days",
        skill: "Prioritisation · Scope control",
        problem: "Shared expenses lead to disputes over who owes whom. The brief had 6 core requirements and a 2-day deadline.",
        action:
          "Prioritised what removes disputes, automatic per-member balances and clear error handling, ahead of nice-to-have features.",
        impact: "All 6 core requirements met within the 2 days.",
        link: { label: "See the project", href: "/projects#bill-splitting" },
      },
    ],
  },
  {
    role: "Volunteer Teacher",
    org: "School Mentorship Program, Patna Women's College",
    orgNote: "Government all-girls school, Patna",
    period: "",
    summary: "Owned instruction for 120+ students in Classes 7–11, treating each grade as a different user group.",
    skills: ["User empathy", "Iterating on feedback"],
    highlights: [
      {
        title: "Lifted the pass rate 10% by iterating on feedback",
        skill: "User empathy · Iteration",
        problem: "Each grade had different learning gaps, so one lesson plan didn't work for everyone.",
        action: "Adapted lesson plans to each grade's level and pace, then kept changing them based on classroom feedback.",
        impact: "The student pass rate rose by 10%.",
        link: null,
      },
    ],
  },
];

export const research = {
  intro:
    "Three papers on real-time adaptive traffic control. They're where I learned to make evidence-based decisions, and I bring the same rigor to product calls.",
  papers: [
    {
      title:
        "A Real-Time AI-Driven Traffic Management System using Deep Vision and Context-Aware AI",
      authors: "S. Sinha, L. Hota, K. K. Senapati, P. Paul",
      venue: "ICIEM 2026",
      status: "Accepted",
      accepted: true,
      pdf: "/papers/ai-traffic-management-iciem.pdf",
    },
    {
      title: "SmartTraffic AI: A Real-Time Adaptive Traffic Signal Control System",
      authors: "S. Sinha, L. Hota, K. K. Senapati, A. Kumar",
      venue: "IEEE Transactions on Networking, 2026",
      status: "Communicated",
      accepted: false,
      pdf: "/papers/smarttraffic-ai-ieee-ton.pdf",
    },
    {
      title: "SmartTraffic AI for a Real-Time Adaptive Traffic Signal Control System",
      authors: "S. Sinha, L. Hota, K. K. Senapati",
      venue: "IEEE Future Networks World Forum (FNWF), 2026",
      status: "Communicated",
      accepted: false,
      pdf: "/papers/smarttraffic-ai-fnwf.pdf",
    },
  ],
};

export const about = {
  intro:
    "I'm looking for Associate Product Manager role. I start with the user's problem, decide what's worth building, and ship it fast enough to learn from it.",
  introMore:
    "At NPST I worked on access control for a 54-feature banking platform and led problem framing for a 22-person team. On my own, I've taken three products from a user problem to a live launch. As an engineer I can talk to developers in their language and scope what's realistic, and my research background keeps my decisions grounded in evidence.",
  focus: [
    { title: "Product", body: "Problem framing, scoping v1, prioritisation and success metrics from day one." },
    { title: "Payments", body: "Authentication, role-based access and maker-checker on a banking platform." },
    { title: "Applied AI", body: "LLM features people trust: AI interviewers, re-rankers and explainable models." },
  ],
  education: [
    { degree: "MCA", school: "BIT Mesra", years: "2024–26", detail: "CGPA 8.23" },
    {
      degree: "BCA",
      school: "Patna Women's College",
      years: "2021–24",
      detail: "CGPA 9.01 · Platinum Jubilee Scholarship, all six semesters",
    },
  ],
  skills: [
    {
      group: "Product",
      items:
        "PRDs, user stories, customer journey mapping, roadmapping, problem framing, success metrics, trade-off analysis",
    },
    { group: "Data", items: "Excel, SQL, Python, Tableau, Power BI" },
    { group: "AI", items: "Claude Code, LLM APIs (Groq, Llama 3), AI prototyping" },
    {
      group: "Fintech",
      items: "Digital payments, banking platforms, OTP and biometric auth, role-based access, maker-checker, compliance",
    },
    {
      group: "Engineering",
      items: "TypeScript, Next.js, React, Express.js, FastAPI, PostgreSQL, Supabase, PyTorch",
    },
  ],
};

export const contact = {
  headline: "Hiring an APM? Let's talk.",
  line: "I can join immediately. I'm happy to walk you through a product decision, a trade-off I'd make differently now, or how I'd approach your product.",
};
