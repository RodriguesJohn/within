// Onsite discovery, merged from two sources:
//  - FigJam "Design Within" → Discovery page (node 49:179)
//  - Within Onsite/discovery.md (interview notes and synthesis)
// Edit here; the Onsite → "Brief & discovery" page renders it.

export const discoveryIntro =
  "Everything we learned before designing the companion: the product, what users told us, what it adds up to, what people get out of it, and what we decided."

/** Headline numbers. */
export const stats = [
  { value: "50%", label: "of users asked “What do I get out of it?”" },
  { value: "~20%", label: "of experts’ time goes to helping teammates" },
  { value: "29", label: "quotes in the affinity map, from users, managers and IT" },
  { value: "79%", label: "kept using AI when it offered guided options (vs. a blank chat)" },
]

export const problem = {
  headline:
    "The organization gets what it needs, but users can’t see what they get out of it, and that is breaking their trust.",
  points: [
    "A couple of people turned Companion off because they felt it was watching them.",
    "Users don’t see a clear benefit for themselves.",
    "The description and timeline the AI writes can be wrong or vague.",
    "Trust is hard: it runs on their screen and voice, but they can’t see what happens.",
  ],
}

/** How the product works today. */
export const product = [
  {
    name: "Work brain",
    body: "A living map of how work gets done: every process broken into steps, linked to people, systems and decisions.",
  },
  {
    name: "Process Index",
    body: "The capture layer. People organize captured processes into folders and sessions.",
  },
  {
    name: "Companion",
    body: "Runs in the background with consent, turns screen and audio into a text timeline. Images and audio aren’t kept.",
  },
  {
    name: "Advisor",
    body: "“Your AI analyst.” Answers questions about the Work brain, also through MCP for Claude.",
  },
]

export const productFlow = [
  "Person starts a session",
  "Agent writes what happened",
  "Timeline updates",
  "Added to the Work brain",
]

/** Affinity map clusters ("What we're hearing", FigJam). Roles only; quotes stay on the board. */
export const clusters = [
  {
    title: "Privacy and surveillance",
    tone: "pain",
    roles: [
      "AR associate",
      "Process analyst",
      "Finance lead",
      "Operations (2)",
      "Finance manager",
      "Finance executive",
      "Operations manager",
      "IT security lead",
      "Senior leader",
    ],
    count: 10,
  },
  {
    title: "Struggles and confusion",
    tone: "pain",
    roles: [
      "Content editor",
      "Finance team",
      "HR business partner",
      "AP specialist",
      "Accounting team",
      "Employees (2)",
    ],
    count: 7,
  },
  {
    title: "What customers like",
    tone: "value",
    roles: [
      "Tax managers (2)",
      "Account manager",
      "Marketing coordinator",
      "Finance team",
      "Corporate accountant",
      "Web PM",
    ],
    count: 7,
  },
  {
    title: "What customers want",
    tone: "value",
    roles: [
      "Account manager",
      "RevOps analyst",
      "Managing director",
      "Team manager",
      "Field ops manager",
    ],
    count: 5,
  },
] as const

/** What they said vs. what they likely mean. */
export const subtext = [
  { said: "I don’t see the value.", meant: "This helps my manager, not me." },
  { said: "It’s not mandatory.", meant: "I’ll only use it if it saves me time today." },
  { said: "Processes change, we get training.", meant: "Training is always behind reality." },
  { said: "I help others ~20% of the time.", meant: "It’s eating my day, and nobody sees it." },
  { said: "What gets captured?", meant: "Am I being watched? Will this judge me?" },
  { said: "We already have privacy videos.", meant: "Telling me once isn’t trust. Show me every time." },
]

/** Concerns users raised in interviews. */
export const concerns = [
  "Is it capturing my music or personal messages?",
  "Is the number of hours I work captured?",
  "Is it recording me talking to myself?",
  "Where does this data go, and how does it affect me?",
  "I wasn’t sure when it was paused.",
  "It only seems to notice clicks, not reading.",
  "It made my computer slow.",
  "I got transcripts of calls with external people.",
]

export const coreTension =
  "The company sees capture as visibility. The person experiences it as surveillance, unless it clearly gives something back."

export const principles = [
  {
    title: "Privacy and transparency build trust",
    body: "Show what’s captured as it happens. Pause, review and delete. People see captures before anyone else.",
  },
  {
    title: "Fit current workflows and incentives",
    body: "No extra steps or separate tool. Give something back right away: time saved and credit for what people know.",
  },
  {
    title: "Guide clearly and proactively",
    body: "Nudge at the right step, flag when a process changed, and be clear about what the AI knows and doesn’t.",
  },
]

export const indicators = [
  { quote: "I feel less watched and more assisted.", reverses: "Fear of surveillance" },
  { quote: "I feel this is helping me improve my work.", reverses: "“I don’t see the value.”" },
  { quote: "I don’t feel like I’m learning the software.", reverses: "Training as a separate chore" },
]

/** Privacy across the session (FigJam). */
export const privacyJourney = [
  {
    phase: "Before",
    items: [
      "Surface privacy objections up front",
      "Show what’s captured, kept and deleted",
      "Show what’s never captured: music, YouTube, personal apps",
      "A plain promise from the org: never used to score people",
    ],
  },
  {
    phase: "During",
    items: [
      "A clear status in the menu bar",
      "Pause in one click; nothing captured while paused",
      "Auto-pause on private apps, and say why",
      "Live preview of the text, so it reads as steps, not a recording",
    ],
  },
  {
    phase: "After",
    items: [
      "Saved for you; no one else sees it",
      "A receipt: screen and voice deleted, names removed",
      "Review before sharing, remove any step",
      "Preview what a manager would see",
      "Keep it private or delete it, anytime",
    ],
  },
]

export const problems = [
  {
    id: "P1",
    title: "The hidden 20%",
    body: "Experts answer the same questions over and over. Turn their know-how into an on-demand helper, and give them credit.",
  },
  {
    id: "P2",
    title: "Training is always out of date",
    body: "Processes change and training lags. Training that updates itself from how work is actually done.",
  },
  {
    id: "P3",
    title: "New employee ramp-up",
    body: "New hires depend on busy teammates and stale docs. Guide them step by step through real processes.",
  },
  {
    id: "P4",
    title: "Privacy and trust",
    body: "Without trust, nothing else gets adopted. Communicate privacy inside the process, not just on day one.",
  },
]

export const coFounders =
  "People should have agency and visibility over how the company works. Each person can see their own processes, spot the gaps, and share them. The process map that serves the company becomes something each person owns."

export const valueIdeas = [
  "Write my weekly status",
  "Remember repetitive workflows",
  "Help me fix my steps",
  "Show new teammates what to do next",
  "Give me evidence of inefficient processes",
  "Show me the systems behind my day",
]

/** Desk research (FigJam "Findings"). */
export const findingsQuestion =
  "Is work moving from clicking through software to chatting with agents, and is guidance still needed?"

export const findings = [
  {
    title: "People click less and get answers from AI",
    stat: "8% vs 15%",
    body: "Pew, 2025: with an AI summary on Google, people clicked a result about half as often. Gallup: 45% of US workers use AI at work.",
  },
  {
    title: "Interfaces are giving way to agents",
    stat: "40%",
    body: "Gartner: 40% of enterprise apps will have task-specific agents by 2026, up from under 5% in 2025.",
  },
  {
    title: "Guidance is still needed",
    stat: "79%",
    body: "A blank chat box leaves people stuck. With guided options, 11 of 14 kept using them (arXiv, 2026). NN/g calls it the articulation barrier.",
  },
]

/** Decision: widget, not OS-level nudges (discovery.md §9). */
export const decision = {
  date: "Nov 30, 2026",
  title: "The companion is a widget, not OS-level nudges",
  why: "It earns trust first, fits current workflows, is faster to build, and the person controls what it sees. OS level is something to earn later.",
  compare: [
    { label: "Build effort", os: "Very high", panel: "Low to medium" },
    { label: "Trust", os: "“It sees my whole screen”", panel: "Only what I share" },
    { label: "Who starts it", os: "The system", panel: "The person" },
    { label: "Proactive guidance", os: "Strong", panel: "Medium" },
  ],
  stages: ["Prove value narrow", "Earn trust", "Side-panel companion", "Expand to OS level"],
}

export const nextSteps = [
  "Validate the 20% number: who are the helpers, and what do they get asked most?",
  "Test the “what’s in it for me” line with users.",
  "Ask what exactly people fear about capture.",
  "Would people opt in to a training companion without it being mandatory?",
  "Map account setup for new employees.",
  "Pick one process to pilot the companion on.",
]

/** Value for users: every benefit we pulled out of discovery, and where it shows up in the prototype. */
export const valueAdds = [
  {
    group: "Time back",
    items: [
      { title: "Fewer repeat questions", body: "The companion answers the “how do I” questions experts get asked all week.", where: "Guide · Ask" },
      { title: "Standup notes drafted for you", body: "Yesterday, today and blockers, written from the day’s sessions.", where: "For you · Standup" },
      { title: "Weekly status, ready to send", body: "Turns sessions into a status update instead of writing it from memory.", where: "For you" },
      { title: "Explain it once, out loud", body: "A two-minute voice interview replaces writing the doc. You get a draft process and next steps.", where: "Interview" },
    ],
  },
  {
    group: "Credit and growth",
    items: [
      { title: "Credit for what you know", body: "Tips you teach show up as “Tip from you” when teammates run the process.", where: "Guide · Teach" },
      { title: "Your wins, surfaced", body: "Requests closed and steps you taught, ready to share with your manager.", where: "For you · Wins" },
      { title: "Fix your own steps", body: "Where time goes, and what would save it: approvals take ~40% of a request.", where: "For you · Efficiency" },
      { title: "See overlap with teammates", body: "Spot when someone else did the same check today, and split the work.", where: "For you · Overlap" },
    ],
  },
  {
    group: "Learning in the flow",
    items: [
      { title: "“Show me” walkthroughs", body: "Step-by-step guidance on the real screens, with an optional voice that talks you through it.", where: "Guide · Show me" },
      { title: "Always-current processes", body: "Flags when a process changed, so training is never out of date.", where: "Guide · Updated" },
      { title: "Faster ramp for new hires", body: "Processes that are new for you, without waiting on a busy teammate.", where: "Guide · New for you" },
    ],
  },
  {
    group: "Trust and control",
    items: [
      { title: "Choose what it can see", body: "Pick the windows. Messages and Gmail are never captured.", where: "Start a session" },
      { title: "Pause in one click", body: "Nothing is captured while paused, and you always see when it’s on.", where: "Companion · menu bar" },
      { title: "You see it first", body: "Review the draft and remove any step before anyone else sees it.", where: "Review · Share" },
    ],
  },
]

/** FigJam: "Key experience indicators" section on the Discovery board. */
export const boardEmbed = {
  title: "Key experience indicators · FigJam",
  url: "https://www.figma.com/board/fR4r1M1AzABGOEjGYV82wa/Design-Within?node-id=55-616&t=M43UxJwgBSwe2T4a-1",
}
