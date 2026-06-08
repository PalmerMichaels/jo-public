export type Role = "founder" | "parent" | "runner" | "mentor" | "learner";

export type MemoryKind = "preference" | "routine" | "boundary" | "relationship" | "project";

export type TaskStatus = "queued" | "active" | "blocked" | "done";

export type IntegrationStatus = "mock-connected" | "paused" | "needs-review";

export interface UserProfile {
  name: string;
  pronouns: string;
  homeBase: string;
  roles: Role[];
  operatingPrinciples: string[];
}

export interface MemoryItem {
  id: string;
  kind: MemoryKind;
  title: string;
  detail: string;
  confidence: number;
  visibility: "private-demo" | "shareable-summary";
  source: "onboarding" | "synthetic-chat" | "mock-integration";
}

export interface GraphNode {
  id: string;
  label: string;
  type: "person" | "role" | "project" | "preference" | "task" | "routine";
}

export interface GraphEdge {
  from: string;
  to: string;
  label: string;
}

export interface TaskItem {
  id: string;
  title: string;
  role: Role;
  status: TaskStatus;
  contextMemoryIds: string[];
  nextStep: string;
}

export interface Interaction {
  id: string;
  prompt: string;
  response: string;
  citedMemoryIds: string[];
  safetyNote: string;
}

export interface MockIntegration {
  id: string;
  name: string;
  status: IntegrationStatus;
  description: string;
  lastSyntheticEvent: string;
}
