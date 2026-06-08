import type { GraphEdge, GraphNode, Interaction, MemoryItem, MockIntegration, TaskItem, UserProfile } from "../types";

export const profile: UserProfile = {
  name: "Mara Chen",
  pronouns: "she/her",
  homeBase: "Portland, OR",
  roles: ["founder", "parent", "runner", "mentor", "learner"],
  operatingPrinciples: [
    "Prefer short written briefs before meetings.",
    "Protect school pickup time from 3:00 PM to 4:00 PM.",
    "Batch administrative tasks on Friday mornings."
  ]
};

export const memories: MemoryItem[] = [
  {
    id: "mem-briefs",
    kind: "preference",
    title: "Brief-first collaboration",
    detail: "Mara makes faster decisions when options, tradeoffs, and risks are summarized before a live discussion.",
    confidence: 0.91,
    visibility: "shareable-summary",
    source: "onboarding"
  },
  {
    id: "mem-pickup",
    kind: "boundary",
    title: "School pickup block",
    detail: "Do not schedule work calls from 3:00 PM to 4:00 PM on weekdays.",
    confidence: 0.97,
    visibility: "private-demo",
    source: "onboarding"
  },
  {
    id: "mem-run",
    kind: "routine",
    title: "Tuesday tempo run",
    detail: "A 35-minute morning run improves focus for deep work later in the day.",
    confidence: 0.82,
    visibility: "private-demo",
    source: "synthetic-chat"
  },
  {
    id: "mem-launch",
    kind: "project",
    title: "Atlas launch review",
    detail: "The launch needs customer quotes, support readiness, and a final pricing memo before go/no-go.",
    confidence: 0.88,
    visibility: "shareable-summary",
    source: "mock-integration"
  },
  {
    id: "mem-mentor",
    kind: "relationship",
    title: "Mentor office hours",
    detail: "Mara mentors early operators and prefers tactical questions over broad career prompts.",
    confidence: 0.76,
    visibility: "shareable-summary",
    source: "synthetic-chat"
  }
];

export const graphNodes: GraphNode[] = [
  { id: "person-mara", label: "Mara", type: "person" },
  { id: "role-founder", label: "Founder", type: "role" },
  { id: "role-parent", label: "Parent", type: "role" },
  { id: "role-runner", label: "Runner", type: "role" },
  { id: "project-atlas", label: "Atlas launch", type: "project" },
  { id: "pref-briefs", label: "Brief-first", type: "preference" },
  { id: "routine-run", label: "Tempo run", type: "routine" },
  { id: "task-pricing", label: "Pricing memo", type: "task" },
  { id: "task-support", label: "Support checklist", type: "task" },
  { id: "task-pickup", label: "Pickup protected", type: "task" },
  { id: "task-run", label: "Run planned", type: "task" },
  { id: "task-office-hours", label: "Office hours", type: "task" }
];

export const graphEdges: GraphEdge[] = [
  { from: "person-mara", to: "role-founder", label: "acts as" },
  { from: "person-mara", to: "role-parent", label: "acts as" },
  { from: "person-mara", to: "role-runner", label: "acts as" },
  { from: "role-founder", to: "project-atlas", label: "owns" },
  { from: "pref-briefs", to: "task-pricing", label: "shapes" },
  { from: "project-atlas", to: "task-pricing", label: "requires" },
  { from: "project-atlas", to: "task-support", label: "requires" },
  { from: "role-parent", to: "task-pickup", label: "protects" },
  { from: "routine-run", to: "role-founder", label: "supports" },
  { from: "routine-run", to: "task-run", label: "schedules" },
  { from: "role-founder", to: "task-office-hours", label: "prepares" }
];

export const tasks: TaskItem[] = [
  {
    id: "task-pricing",
    title: "Draft pricing memo for Atlas launch",
    role: "founder",
    status: "active",
    contextMemoryIds: ["mem-briefs", "mem-launch"],
    nextStep: "Prepare a one-page decision brief with two pricing options and open risks."
  },
  {
    id: "task-support",
    title: "Confirm support readiness checklist",
    role: "founder",
    status: "queued",
    contextMemoryIds: ["mem-launch"],
    nextStep: "Ask the synthetic support lead for launch-week escalation owners."
  },
  {
    id: "task-pickup",
    title: "Keep school pickup protected",
    role: "parent",
    status: "active",
    contextMemoryIds: ["mem-pickup"],
    nextStep: "Decline or move any mock calendar holds inside the protected window."
  },
  {
    id: "task-run",
    title: "Plan Tuesday tempo run",
    role: "runner",
    status: "done",
    contextMemoryIds: ["mem-run"],
    nextStep: "Keep the next run light if sleep quality is low."
  },
  {
    id: "task-office-hours",
    title: "Prepare mentor office hours prompts",
    role: "mentor",
    status: "blocked",
    contextMemoryIds: ["mem-mentor", "mem-briefs"],
    nextStep: "Wait for participants to submit tactical questions."
  }
];

export const interactions: Interaction[] = [
  {
    id: "int-schedule",
    prompt: "Can you schedule a launch review tomorrow afternoon?",
    response: "I would suggest 1:30 PM and include a concise pre-read, because the 3:00 PM pickup block should stay protected.",
    citedMemoryIds: ["mem-pickup", "mem-briefs", "mem-launch"],
    safetyNote: "This is a mock scheduling suggestion. No calendar was accessed or changed."
  },
  {
    id: "int-focus",
    prompt: "What should I focus on before the launch meeting?",
    response: "Prioritize the pricing memo, customer quotes, and support readiness. I would turn those into a short decision brief.",
    citedMemoryIds: ["mem-launch", "mem-briefs"],
    safetyNote: "This recommendation is generated from synthetic seed data only."
  },
  {
    id: "int-mentor",
    prompt: "How should I prepare for office hours?",
    response: "Ask attendees for tactical questions in advance, then group them into operating themes so the session stays practical.",
    citedMemoryIds: ["mem-mentor"],
    safetyNote: "No real participants, messages, or private records are used."
  }
];

export const integrations: MockIntegration[] = [
  {
    id: "mock-calendar",
    name: "Mock Calendar",
    status: "mock-connected",
    description: "Shows how scheduling context could be summarized without connecting to a real calendar.",
    lastSyntheticEvent: "Detected a fictional launch-review hold at 1:30 PM."
  },
  {
    id: "mock-docs",
    name: "Mock Docs",
    status: "needs-review",
    description: "Represents a synthetic document workspace with no file import or account access.",
    lastSyntheticEvent: "Flagged the fictional pricing memo as missing risk notes."
  },
  {
    id: "mock-tasks",
    name: "Mock Tasks",
    status: "paused",
    description: "Demonstrates task status mapping using local seed data only.",
    lastSyntheticEvent: "Queued a fictional support-readiness checklist."
  }
];
