// Onsite → Ideas. Extracted from the Paper file "Within Design" → Ideas page.
// Images in public/ideas/ are exports of one frame per idea.

export const PAPER_IDEAS_URL = "https://app.paper.design/file/01M8K730YC95VZEGPSDR32GC48/p-1-0"

export const ideasFraming = {
  title: "Designing for trust and visibility",
  body: "People don’t know what Companion captures, when it’s on, or what they get back. So trust breaks, some turn it off, and the company loses the data it depends on. The problem to solve: make capture visible and in the person’s control, and give them clear value from their own work.",
}

export type Idea = {
  id: string
  label: string
  name: string
  oneLiner: string
  image: string
  imageAlt: string
  screens: string[]
  /** Smaller supporting screens shown under the main one. */
  more?: { src: string; label: string }[]
  /** The full note from Paper: an intro, then labelled points. */
  note: { intro: string[]; points: { label?: string; text: string }[]; verdict?: { title: string; text: string } }
  value: { title: string; body: string }[]
  picked?: boolean
}

export const ideas: Idea[] = [
  {
    id: "idea-1",
    label: "Idea 1",
    name: "A companion beside your work",
    oneLiner: "An assistant next to your work that never feels like it’s watching.",
    image: "/ideas/companion-panel.webp",
    imageAlt: "Companion panel next to a ServiceNow request, with activity, standup notes and what it can see",
    screens: ["Meet Companion", "Choose screens", "Session running", "Companion panel", "Advisor panel", "Process index panel"],
    note: {
      intro: ["A minimal version of the Within app today: a companion next to your work. It should never feel like it’s watching. It’s more of an assistant beside you."],
      points: [
        { label: "Nudges.", text: "Nudges trigger it to start a session and record the process. Not just that, it leads to adoption and gives a quick guided experience without having to learn the software." },
        { label: "Chat and voice.", text: "The companion expands into chat or voice. Less typing and clicking means less cognitive load, which is designed to improve adoption." },
        { label: "Out of the way.", text: "It stays out of the way when it’s not needed, and steps in when it is. After a break, it pops in to pause the session. In user research, people were confused about when a session was pausing or stopping, so it guides them: time to pause, time to start." },
        { label: "Ask the second brain.", text: "Questions get answers from work knowledge instead of scrambling for information. For example, how do I submit a ticket? Workflows other people created come from the Work brain, and employees can access or request them. Sharing workflows builds a community." },
      ],
      verdict: { title: "The one I’d pursue", text: "This would increase adoption, reduce the learning curve, and build trust over time. It brings together the three directions explored: onboarding, visibility, and value." },
    },
    value: [
      { title: "Help without learning the tool", body: "Guidance shows up in the flow of work." },
      { title: "Answers, not searching", body: "Questions get answered from the team’s own processes." },
      { title: "Always in control", body: "You see when it’s on and pause in one click." },
    ],
    picked: true,
  },
  {
    id: "idea-2",
    label: "Idea 2",
    name: "Trust-first onboarding: privacy, visibility, value",
    oneLiner: "Handle privacy objections at install, then keep showing what’s captured and give something back.",
    image: "/ideas/onboarding.webp",
    imageAlt: "Onboarding: Private by design, visible at every step",
    screens: ["First checks", "All checked", "Off", "Back from a pause", "Resumed", "Session ended", "Activity shown / hidden", "Review before sharing", "For you"],
    more: [
      { src: "/ideas/activity-shown.webp", label: "Visibility · Activity" },
      { src: "/ideas/review-before-sharing.webp", label: "Privacy · Review before sharing" },
      { src: "/ideas/for-you.webp", label: "Value · For you" },
    ],
    note: {
      intro: [
        "Customers are unsure of what gets recorded and what is left out. That creates a lot of privacy concerns.",
        "Privacy is handled in the onboarding itself, and also brought up at multiple touch points. The goal is to design for onboarding, but also bring privacy up in context, with a concrete example to explore.",
        "Three core focuses: privacy, visibility and value.",
      ],
      points: [
        { label: "Visibility.", text: "While recording, people can see what steps the agent is taking as it captures notes." },
        { label: "Privacy.", text: "Through sharing, the user stays in control of what leaves." },
        { label: "Value.", text: "Understand what their goals are. Assumptions: capturing their standups, sharing their processes, onboarding someone, or knowing what to do next. The For you page personalizes this to their needs, which is why it was added." },
      ],
    },
    value: [
      { title: "No surprises", body: "You know what’s captured before the first session." },
      { title: "You see it first", body: "Review and remove any step before it’s shared." },
      { title: "Your work gives back", body: "Standups, notes and wins, ready for you." },
    ],
  },
  {
    id: "idea-3",
    label: "Idea 3",
    name: "Companion joins the team",
    oneLiner: "Works like a teammate in Slack, not a piece of software.",
    image: "/ideas/standup-ready.webp",
    imageAlt: "Companion in Slack posting standup notes drafted from yesterday's sessions",
    screens: ["Joins the team", "Checks in by DM", "Standup ready", "Answers with process"],
    note: {
      intro: [
        "Companion as part of the team, almost like a team member. It doesn’t feel like using software, just working with a coworker.",
        "It proactively spots opportunities: where the process gaps are and what’s not documented. Then it follows up and asks people to surface that.",
        "This gives a guided experience, and if there are privacy or other concerns, people can ask it directly.",
      ],
      points: [
        { label: "Visibility.", text: "It surfaces gaps and undocumented steps in the open, in the team channel, so people see what it noticed and why it’s asking." },
        { label: "Value.", text: "Standups are ready before you are, and questions get answered with the team’s own process." },
        { label: "Trust.", text: "Privacy questions go straight to it, in plain words, and it brings concerns up to people instead of hiding them." },
      ],
    },
    value: [
      { title: "Standup ready before you are", body: "Drafted from yesterday’s sessions; edit, then post." },
      { title: "Answers with your team’s process", body: "No hunting through stale docs." },
      { title: "Concerns in the open", body: "It brings concerns up instead of hiding them." },
    ],
  },
  {
    id: "idea-4",
    label: "Idea 4",
    name: "Teach the agent",
    oneLiner: "Like a new hire learning from you, not a camera watching you.",
    image: "/ideas/showing-steps.webp",
    imageAlt: "Teaching the companion a process step by step",
    screens: ["Teach me", "Showing steps", "Review", "Maya follows", "Teach by voice"],
    note: {
      intro: [
        "This one is thought through because it doesn’t feel like the agent is monitoring. It’s like a new employee trying to learn from you.",
        "The idea: you teach the agent so you can automate your workflow. It feels like helping a coworker, not someone constantly watching. The agent proactively asks questions as it learns.",
      ],
      points: [
        { label: "It can go both ways.", text: "People may wonder: is it learning so it can do my work, or so it can assist me? The framing has to make clear it’s there to help." },
        { label: "Voice mode.", text: "Teaching by talking it through would be good. No voice visuals needed, a live transcription is enough." },
      ],
    },
    value: [
      { title: "Feels like helping a coworker", body: "Not like being monitored." },
      { title: "Credit for what you know", body: "Your steps guide teammates, with your name on them." },
      { title: "Automate the repetitive parts", body: "Teach it once, stop repeating yourself." },
    ],
  },
]

/** Key explorations: where the companion could live. */
export const placements = [
  {
    name: "Inside the Within app",
    body: "Sessions become your own process map, with what your team raised.",
    image: "/ideas/your-map.webp",
    screens: ["Home", "Your map", "Raised by your team"],
    value: "See your own work as a map you own and can share.",
  },
  {
    name: "Sidekick beside your work",
    body: "A small companion next to your work. Chat or talk, and it guides you through the task.",
    image: "/ideas/side-widget.webp",
    screens: ["Side widget", "Mini sidekick chat", "Voice"],
    value: "Help in context, without leaving the app you’re in.",
    picked: true,
  },
  {
    name: "In the macOS notch",
    body: "Companion lives in the notch. It nudges and offers actions right there.",
    image: "/ideas/notch-open.webp",
    screens: ["Notch start", "Notch recording", "Notch open"],
    value: "Always visible status, zero screen space.",
  },
]

export const pursued =
  "Idea 1, a companion beside your work, built as the sidekick widget. It brings together the three directions explored (onboarding, visibility and value) and should raise adoption, shorten the learning curve and build trust over time."
