import { graphEdges, graphNodes, integrations, interactions, memories, profile, tasks } from "../src/data/seed";

const failures: string[] = [];
const memoryIds = new Set(memories.map((memory) => memory.id));
const graphNodeIds = new Set(graphNodes.map((node) => node.id));
const taskIds = new Set(tasks.map((task) => task.id));
const forbiddenTerms = ["password", "token", "api key", "secret", "oauth", "scrape", "cookie"];

function assert(condition: boolean, message: string) {
  if (!condition) failures.push(message);
}

assert(profile.name === "Mara Chen", "profile must use the synthetic demo user");
assert(profile.roles.length >= 4, "profile should demonstrate multiple roles");
assert(memories.length >= 5, "expected at least five synthetic memories");
assert(tasks.length >= 5, "expected at least five role-aware tasks");
assert(interactions.length >= 3, "expected at least three synthetic interactions");
assert(integrations.every((integration) => integration.name.toLowerCase().includes("mock")), "integrations must be clearly mocked");

for (const memory of memories) {
  assert(memory.confidence >= 0 && memory.confidence <= 1, `${memory.id} confidence must be within 0..1`);
  const searchable = `${memory.title} ${memory.detail} ${memory.source}`.toLowerCase();
  for (const term of forbiddenTerms) {
    assert(!searchable.includes(term), `${memory.id} contains forbidden private-data term: ${term}`);
  }
}

for (const task of tasks) {
  assert(profile.roles.includes(task.role), `${task.id} uses a role not present on the profile`);
  for (const memoryId of task.contextMemoryIds) {
    assert(memoryIds.has(memoryId), `${task.id} references missing memory ${memoryId}`);
  }
}

for (const interaction of interactions) {
  assert(interaction.safetyNote.length > 20, `${interaction.id} needs a safety note`);
  for (const memoryId of interaction.citedMemoryIds) {
    assert(memoryIds.has(memoryId), `${interaction.id} cites missing memory ${memoryId}`);
  }
}

for (const edge of graphEdges) {
  assert(graphNodeIds.has(edge.from), `graph edge references missing source ${edge.from}`);
  assert(graphNodeIds.has(edge.to), `graph edge references missing target ${edge.to}`);
}

for (const taskId of taskIds) {
  assert(graphNodeIds.has(taskId), `task ${taskId} should appear in the context graph`);
}

if (failures.length > 0) {
  console.error("Validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Validated ${memories.length} memories, ${tasks.length} tasks, ${graphNodes.length} graph nodes, and ${integrations.length} mock integrations.`);
