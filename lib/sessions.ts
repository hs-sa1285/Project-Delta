export type Session = {
  id: number;
  week: number;
  code: string; // system-style index, e.g. "W1·S01"
  title: string;
  focus: string;
  covers: string[];
  outcome: string;
  insight: string;
};

export type WeekMeta = {
  week: number;
  theme: string;
};

export const WEEKS: WeekMeta[] = [
  { week: 1, theme: "Foundation" },
  { week: 2, theme: "Extracurriculars" },
  { week: 3, theme: "Positioning" },
  { week: 4, theme: "Execution" },
];

export const SESSIONS: Session[] = [
  {
    id: 1,
    week: 1,
    code: "W1·S01",
    title: "The System, Decoded",
    focus: "How admissions actually works — and how to plan around it",
    covers: [
      "Admissions system overview: what gets evaluated, and in what order",
      "Academic strategy for O Levels and A Levels",
      "Time management and balance across subjects and applications",
    ],
    outcome: "Clarity of the system — you know exactly what you're playing for.",
    insight:
      "Most students optimise effort. The system rewards students who optimise direction first.",
  },
  {
    id: 2,
    week: 1,
    code: "W1·S02",
    title: "Direction Before Effort",
    focus: "SAT strategy and the start of your application theme",
    covers: [
      "SAT strategy: structure, scoring logic, and preparation sequencing",
      "Introduction to the application \u201ctheme\u201d",
      "Early positioning: decisions that compound over the next two years",
    ],
    outcome: "Understanding direction — a working sense of where you're headed and why.",
    insight:
      "A theme chosen early turns every later decision into a smaller, easier one.",
  },
  {
    id: 3,
    week: 2,
    code: "W2·S03",
    title: "What Actually Counts",
    focus: "The value hierarchy of extracurriculars",
    covers: [
      "EC types and where each sits in the value hierarchy",
      "Depth vs leadership vs initiative — what each signals",
      "Reading your current activities through an evaluator's eyes",
    ],
    outcome: "Understanding impact — you can rank your own activities honestly.",
    insight:
      "Ten activities at surface depth read as one activity. One activity at real depth reads as ten.",
  },
  {
    id: 4,
    week: 2,
    code: "W2·S04",
    title: "The Hidden Layer",
    focus: "What top applicants do that nobody publishes",
    covers: [
      "Hidden opportunities: programs, competitions, and channels most students never find",
      "What top applicants actually do with their time",
      "Building credibility before you have credentials",
    ],
    outcome: "Strategic advantage — you know moves your competition doesn't.",
    insight:
      "The opportunity gap isn't about access to resources. It's about access to information.",
  },
  {
    id: 5,
    week: 3,
    code: "W3·S05",
    title: "Essays That Land",
    focus: "Personal statement strategy and structure",
    covers: [
      "Personal statement strategy: what the essay is actually for",
      "Essay structure: openings, arcs, and endings that hold attention",
      "Common mistakes — and why strong students make them most",
    ],
    outcome: "Essay clarity — you know what your essay must do before you write a word.",
    insight:
      "Admissions officers don't remember impressive essays. They remember specific ones.",
  },
  {
    id: 6,
    week: 3,
    code: "W3·S06",
    title: "Your Angle",
    focus: "Narrative building and application identity",
    covers: [
      "Unique angle development: finding the through-line in your profile",
      "Narrative building across essays, activities, and recommendations",
      "Turning extracurriculars into a story instead of a list",
    ],
    outcome: "Application identity — one coherent answer to \u201cwho is this person?\u201d",
    insight:
      "A profile is a set of facts. An identity is what those facts mean together.",
  },
  {
    id: 7,
    week: 4,
    code: "W4·S07",
    title: "The Audit",
    focus: "Comparing profiles and repairing weak points",
    covers: [
      "Profile comparison logic: how to benchmark yourself accurately",
      "Diagnosing weak profiles — and the order in which to fix them",
      "Separating fixable gaps from sunk costs",
    ],
    outcome: "Self-assessment ability — you can evaluate your profile like an outsider.",
    insight:
      "You can't fix a profile you can't see clearly. Honest diagnosis is half the repair.",
  },
  {
    id: 8,
    week: 4,
    code: "W4·S08",
    title: "The Roadmap",
    focus: "Your personal plan, from today to submission",
    covers: [
      "Personal roadmap creation: milestones from now to application season",
      "Targeting universities strategically: reach, match, and fit logic",
      "Sequencing the next 12 months so nothing important is left late",
    ],
    outcome: "Full direction — a complete, written plan you can execute alone.",
    insight:
      "The program ends here. The system you leave with doesn't.",
  },
];

export const WHATSAPP_URL = "#join"; // TODO: replace with the WhatsApp invite link
