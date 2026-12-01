import { links } from "./site";

/**
 * Case studies. Every page uses the same template, so a reader learns it once
 * and compares your thinking across projects.
 */

export type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "cards"; items: { title: string; body: string }[] }
  | { kind: "flow"; steps: string[] }
  | { kind: "funnel"; northStar: string; steps: string[] }
  | { kind: "figure"; name: "maker-checker" };

export type Section = {
  label: string; // template label, small
  heading: string; // a heading that states a point
  blocks: Block[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  kicker: string;
  numeral: string;
  numeralLabel: string;
  summary: string; // home-page card summary
  featured: boolean; // shown as a project card on the home page
  tags: string[];
  period: string;
  card: { problem: string; decisions: string; tradeoff: string; metrics: string };
  tldr: { problem: string; shipped: string; result: string };
  context: { label: string; value: string }[];
  links: { tryIt?: string; prd?: string; devpost?: string };
  sections: Section[];
  readMinutes: number;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "subsense",
    title: "SubSense",
    kicker: "Consumer fintech · Lead case study",
    numeral: "7",
    numeralLabel: "types of savings recommendation",
    summary:
      "Turning forgotten streaming, music and fitness subscriptions into savings actions.",
    featured: true,
    tags: ["Product discovery", "Scoping", "Metrics"],
    period: "Nov 2026",
    card: {
      problem: "Young Indians lose money to subscriptions they forgot to cancel.",
      decisions: "7 savings-recommendation types and a 5-level Action Center that ranks what to do first.",
      tradeoff: "Cut family plans from v1 to keep the core loop simple.",
      metrics: "North Star: rupees saved per active user per month.",
    },
    tldr: {
      problem: "Young Indians lose money to forgotten streaming, music and fitness subscriptions.",
      shipped: "I scoped, built and shipped an MVP that turns forgotten subscriptions into clear savings actions.",
      result: "Sign-ups, activation and weekly actives are tracked in SQL from day one.",
    },
    context: [
      { label: "Role", value: "Product owner and builder" },
      { label: "Shipped", value: "November 2026, live" },
      { label: "Stack", value: "React, TypeScript, Supabase (PostgreSQL)" },
      { label: "Built with", value: "Claude Code" },
    ],
    links: { tryIt: links.subsenseApp, prd: links.subsensePrd },
    readMinutes: 5,
    sections: [
      {
        label: "Problem and users",
        heading: "Recurring charges are easy to start and easy to forget",
        blocks: [
          {
            kind: "p",
            text: "A free trial turns into a monthly charge. A gym plan keeps renewing after the habit stops. Each charge is small, so nobody notices it on its own, but together they add up, and no single screen shows what you're paying for or what you could stop.",
          },
        ],
      },
      {
        label: "Discovery",
        heading: "The problem isn't paying. It's not noticing.",
        blocks: [
          {
            kind: "p",
            text: "People don't need another tracker that lists charges. They need to be told what to do about each one. That shaped the product: every subscription you add ends in a concrete savings action, not a chart.",
          },
        ],
      },
      {
        label: "Options and trade-offs",
        heading: "Cutting family plans kept v1 shippable",
        blocks: [
          {
            kind: "list",
            items: [
              "Family plans were cut from v1. Shared subscriptions bring splitting, ownership and invites, which would have doubled the core loop before it was proven.",
              "After hands-on review, I moved recommendations into the main navigation. They were the reason to open the app, so they shouldn't sit one level down.",
              "I simplified crowded screens, so each one asks for one decision.",
            ],
          },
        ],
      },
      {
        label: "Solution",
        heading: "Seven ways to save, ranked by what to do first",
        blocks: [
          {
            kind: "p",
            text: "SubSense suggests one of 7 savings-recommendation types for each subscription, such as cancel or downgrade. A 5-level Action Center then ranks those actions, so the user starts with the one that saves the most for the least effort.",
          },
          {
            kind: "flow",
            steps: [
              "Add a subscription",
              "Get a savings recommendation",
              "Act on it in the Action Center",
              "Come back weekly",
            ],
          },
        ],
      },
      {
        label: "Execution",
        heading: "A written out-of-scope list made the build fast",
        blocks: [
          {
            kind: "p",
            text: "Before building, I wrote down the personas, success metrics, the v1 scope and an explicit list of what was out. With that fixed, I built the MVP with AI coding agents, then used it myself as the target user. The navigation change and the simpler screens came from that dogfooding.",
          },
        ],
      },
      {
        label: "Metrics",
        heading: "Rupees saved is the number that matters",
        blocks: [
          {
            kind: "funnel",
            northStar: "Rupees saved per active user per month",
            steps: ["Sign-up", "Activation: first subscription added", "First action taken", "Weekly active"],
          },
          {
            kind: "p",
            text: "Each step is tracked in SQL. Activation is the first subscription added because a user with nothing added gets no value; the first action taken is the moment SubSense actually saves money.",
          },
        ],
      },
      {
        label: "What I'd do next",
        heading: "Family plans come back once the solo loop works",
        blocks: [
          {
            kind: "p",
            text: "Family plans are the first v2 candidate, once the single-user loop shows people come back weekly.",
          },
        ],
      },
    ],
  },
  {
    slug: "pm-prep-quest",
    title: "PM Prep Quest",
    kicker: "AI product · EdTech",
    numeral: "9",
    numeralLabel: "phases in the roadmap",
    summary:
      "Realistic, affordable PM interview practice with AI text and voice mock interviews.",
    featured: true,
    tags: ["LLM integration", "Gamification", "Dogfooding"],
    period: "Oct 2026",
    card: {
      problem: "Aspiring PMs can't get affordable, realistic interview practice.",
      decisions: "Scored feedback, model answers and résumé rewrites in one flow. Free, no sign-up.",
      tradeoff: "Bet on XP, badges and streaks, because interview prep is a habit.",
      metrics: "D7 retention and sessions per user test the habit bet.",
    },
    tldr: {
      problem: "Aspiring PMs can't get affordable, realistic interview practice.",
      shipped: "I planned a 9-phase roadmap, then shipped AI text and voice mock interviews tailored to the job description, résumé and experience level.",
      result: "Free with no sign-up. Retention is the bet I'm measuring.",
    },
    context: [
      { label: "Role", value: "Product owner and builder" },
      { label: "Shipped", value: "October 2026, live and free" },
      { label: "Stack", value: "Next.js, TypeScript, Groq LLM, Web Speech API" },
      { label: "Built with", value: "Claude Code" },
    ],
    links: { tryIt: links.pmPrepApp, prd: links.pmPrepPrd },
    readMinutes: 5,
    sections: [
      {
        label: "Problem and users",
        heading: "Good mock interviews are expensive and hard to find",
        blocks: [
          {
            kind: "p",
            text: "Candidates preparing for PM roles need practice with realistic questions and honest feedback. Paid coaching is costly, and peer mocks depend on finding someone who knows what a good answer looks like.",
          },
        ],
      },
      {
        label: "Discovery",
        heading: "Practice only helps if it matches the role you're applying for",
        blocks: [
          {
            kind: "p",
            text: "Generic question banks don't prepare you for a specific job. So the AI interviewer is tailored to the job description or PM programme, the candidate's résumé and their experience level.",
          },
        ],
      },
      {
        label: "Options and trade-offs",
        heading: "No sign-up, because the first session decides everything",
        blocks: [
          {
            kind: "list",
            items: [
              "Free with no sign-up, to remove friction for first-time users. The trade-off: less data to personalise and to bring people back.",
              "Scored feedback, model answers and résumé rewrites sit in one flow instead of three separate tools.",
              "Retention bet: XP, badges and streaks, because interview prep is a habit, not a one-off.",
            ],
          },
        ],
      },
      {
        label: "Solution",
        heading: "A 12-level path with an interviewer that knows the job",
        blocks: [
          {
            kind: "flow",
            steps: [
              "Paste a job description and résumé",
              "Take a text or voice mock interview",
              "Get a score, a model answer and résumé rewrites",
              "Level up the 12-level path",
            ],
          },
        ],
      },
      {
        label: "Execution",
        heading: "I used it for my own PM interview prep",
        blocks: [
          {
            kind: "p",
            text: "I planned the roadmap first, built the MVP with AI coding agents, then went through the full journey myself as a PM candidate and fixed friction before adding features.",
          },
        ],
      },
      {
        label: "Metrics",
        heading: "The habit bet is tested by whether people come back",
        blocks: [
          {
            kind: "funnel",
            northStar: "Practice sessions completed per user per week",
            steps: ["First interview started", "First feedback viewed", "Second session", "Returning on day 7"],
          },
          {
            kind: "p",
            text: "D7 retention and sessions per user show whether XP, badges and streaks actually build a habit, or are just decoration.",
          },
        ],
      },
    ],
  },
  {
    slug: "vibeshelf",
    title: "Vibeshelf",
    kicker: "Consumer AI · Hackathon",
    numeral: "547",
    numeralLabel: "books, films and games matched to moods",
    summary: "One search box that turns a mood into ranked books, films and games, and learns from feedback.",
    featured: true,
    tags: ["Recommendations", "LLM integration", "Feedback loops"],
    period: "Jun 2026",
    card: {
      problem: "Finding something to read, watch or play that matches your mood.",
      decisions: "One search box across three media, ranked by an LLM-backed engine.",
      tradeoff: "Learn from thumbs up and down without letting one rating take over.",
      metrics: "Built and shipped live at a 2-person hackathon.",
    },
    tldr: {
      problem: "Choosing what to read, watch or play next means searching three different places, none of which understands a mood.",
      shipped:
        "At Mind the Product's World Product Day hackathon, our 2-person team shipped a live engine matching moods to 547 books, films and games. I led the backend and the re-ranker.",
      result: "Live, with a feedback-weighted re-ranker tuned against overcorrection.",
    },
    context: [
      { label: "Role", value: "Backend and re-ranker lead" },
      { label: "Team", value: "2 people, hackathon" },
      { label: "Shipped", value: "June 2026, live" },
      { label: "Stack", value: "Express.js, React, Llama 3.3-70B (Groq)" },
    ],
    links: { tryIt: links.vibeshelfApp, devpost: links.vibeshelfDevpost },
    readMinutes: 3,
    sections: [
      {
        label: "Problem and users",
        heading: "People choose by mood, but catalogues are sorted by genre",
        blocks: [
          {
            kind: "p",
            text: "When you want something cosy, tense or uplifting, genre filters don't help, and books, films and games live in separate apps. Vibeshelf gives you one search box: describe the mood, get one ranked list across all three.",
          },
        ],
      },
      {
        label: "Options and trade-offs",
        heading: "One rating shouldn't hijack the next search",
        blocks: [
          {
            kind: "p",
            text: "The re-ranker learns from thumbs up and down. The hard part was calibration: learn too slowly and feedback feels ignored; learn too fast and a single rating takes over every future result. I tuned the feedback weighting against overcorrection.",
          },
        ],
      },
      {
        label: "Solution",
        heading: "Describe a mood, get a shelf, teach it as you go",
        blocks: [
          {
            kind: "flow",
            steps: ["Describe your mood", "Get ranked books, films and games", "Thumbs up or down", "Results re-rank"],
          },
        ],
      },
      {
        label: "Execution",
        heading: "Two people, one hackathon, a live product",
        blocks: [
          {
            kind: "p",
            text: "I led the Express.js backend, building auth and the shelf and list APIs, and built the feedback-weighted re-ranker on an LLM API.",
          },
        ],
      },
      {
        label: "What I'd do next",
        heading: "Measure whether re-ranking actually helps",
        blocks: [
          {
            kind: "p",
            text: "The next step is measuring it: the share of searches that get a thumbs up, and whether that share rises after feedback.",
          },
        ],
      },
    ],
  },
  {
    slug: "npst-access-control",
    title: "Banking access control",
    kicker: "Payments · Shipped at NPST",
    numeral: "54",
    numeralLabel: "features on the platform",
    summary:
      "Authentication and role-based access control for a bank on NPST's platform.",
    featured: false,
    tags: ["Payments", "Access control", "Compliance"],
    period: "Jul – Nov 2026",
    card: {
      problem: "A banking platform needed secure, auditable roles.",
      decisions: "OTP and biometric login, 3 admin roles, early maker-checker approval.",
      tradeoff: "Every extra check adds friction for users and bank staff.",
      metrics: "Compliance traceability and payment controls other features reuse.",
    },
    tldr: {
      problem: "A bank on NPST's platform needed secure, auditable access across a 54-feature product.",
      shipped: "I designed authentication and role-based access control across mobile, web and backend teams: OTP and biometric login, 3 admin roles and early maker-checker approval.",
      result: "The bank gained compliance traceability and payment controls other features can reuse.",
    },
    context: [
      { label: "Role", value: "Associate Software Developer, NPST" },
      { label: "Timeline", value: "Jul – Nov 2026" },
      { label: "Teams", value: "Mobile, web and backend" },
      { label: "Scope", value: "Auth and RBAC for 54 features" },
    ],
    links: {},
    readMinutes: 4,
    sections: [
      {
        label: "Problem and users",
        heading: "In banking, who did what matters as much as what was done",
        blocks: [
          {
            kind: "p",
            text: "Two groups use the platform: customers, who need to log in quickly and safely, and bank staff, whose actions must be limited by role and traceable for compliance.",
          },
        ],
      },
      {
        label: "Solution",
        heading: "Three admin roles, and no sensitive change goes live on one person's say",
        blocks: [
          {
            kind: "list",
            items: [
              "OTP and biometric login for customers.",
              "Role-based access with 3 admin roles, so staff only see and change what their role needs.",
              "Early maker-checker approval: one person proposes a change, a second approves it, and both are logged.",
            ],
          },
          { kind: "figure", name: "maker-checker" },
        ],
      },
      {
        label: "Options and trade-offs",
        heading: "Every extra check costs someone time",
        blocks: [
          {
            kind: "p",
            text: "Security and auditability pull against speed. Each additional approval or verification step protects the bank but slows down customers and staff.",
          },
        ],
      },
      {
        label: "Why it mattered",
        heading: "Controls built once, reused by every payment feature",
        blocks: [
          {
            kind: "p",
            text: "The work gave the bank compliance traceability, plus payment controls that other features could reuse instead of rebuilding.",
          },
        ],
      },
      {
        label: "Also at NPST",
        heading: "Six departments, one problem statement, one 2-day build",
        blocks: [
          {
            kind: "cards",
            items: [
              {
                title: "6-department rotation",
                body: "Led problem framing for a 22-member cross-functional team, turning conflicting stakeholder views into one problem statement and recommendation.",
              },
              {
                title: "2-day bill-splitting assessment",
                body: "Met all 6 core requirements, prioritising automatic per-member balances and clear error handling.",
              },
            ],
          },
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
