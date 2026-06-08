import React from "react";
import { createRoot } from "react-dom/client";
import { graphEdges, graphNodes, integrations, interactions, memories, profile, tasks } from "./data/seed";
import type { MemoryItem, Role, TaskStatus } from "./types";
import "./styles.css";

const roleLabels: Record<Role, string> = {
  founder: "Founder",
  parent: "Parent",
  runner: "Runner",
  mentor: "Mentor",
  learner: "Learner"
};

const statusLabels: Record<TaskStatus, string> = {
  queued: "Queued",
  active: "Active",
  blocked: "Blocked",
  done: "Done"
};

function findMemory(id: string): MemoryItem | undefined {
  return memories.find((memory) => memory.id === id);
}

function App() {
  const activeTasks = tasks.filter((task) => task.status === "active").length;
  const protectedMemories = memories.filter((memory) => memory.kind === "boundary").length;

  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <p className="eyebrow">Clean-room public concept demo</p>
          <h1 id="hero-title">A personal AI memory workspace built from synthetic context.</h1>
          <p className="hero-copy">
            This app demonstrates how a personal assistant could onboard a user, organize memories, explain context-aware suggestions,
            and manage role-specific work without touching real accounts or private data.
          </p>
          <div className="hero-actions" aria-label="Demo highlights">
            <a href="#onboarding">Onboarding</a>
            <a href="#graph">Context graph</a>
            <a href="#tasks">Tasks</a>
          </div>
        </div>
        <aside className="profile-card" aria-label="Synthetic profile summary">
          <span className="avatar">MC</span>
          <h2>{profile.name}</h2>
          <p>{profile.pronouns} · {profile.homeBase}</p>
          <dl>
            <div><dt>Roles</dt><dd>{profile.roles.length}</dd></div>
            <div><dt>Active tasks</dt><dd>{activeTasks}</dd></div>
            <div><dt>Protected boundaries</dt><dd>{protectedMemories}</dd></div>
          </dl>
        </aside>
      </section>

      <section id="onboarding" className="panel grid-two">
        <div>
          <p className="eyebrow">Onboarding</p>
          <h2>Capture preferences, roles, and boundaries up front.</h2>
          <p>
            The demo starts with explicit user-provided context instead of scraping. Every item below is fictional seed data and has a
            visible source and confidence score.
          </p>
        </div>
        <div className="principles">
          {profile.operatingPrinciples.map((principle) => <span key={principle}>{principle}</span>)}
        </div>
      </section>

      <section className="panel" aria-labelledby="memory-title">
        <div className="section-heading">
          <p className="eyebrow">Memory workspace</p>
          <h2 id="memory-title">Inspectable memories with controls.</h2>
        </div>
        <div className="memory-grid">
          {memories.map((memory) => (
            <article className="memory-card" key={memory.id}>
              <div className="card-topline"><span>{memory.kind}</span><span>{Math.round(memory.confidence * 100)}%</span></div>
              <h3>{memory.title}</h3>
              <p>{memory.detail}</p>
              <footer>{memory.source} · {memory.visibility}</footer>
            </article>
          ))}
        </div>
      </section>

      <section id="graph" className="panel graph-panel" aria-labelledby="graph-title">
        <div className="section-heading">
          <p className="eyebrow">Context graph</p>
          <h2 id="graph-title">Connections make suggestions explainable.</h2>
        </div>
        <div className="graph-layout">
          <div className="node-cloud" aria-label="Graph nodes">
            {graphNodes.map((node) => <span className={`node node-${node.type}`} key={node.id}>{node.label}</span>)}
          </div>
          <div className="edge-list" aria-label="Graph relationships">
            {graphEdges.map((edge) => {
              const from = graphNodes.find((node) => node.id === edge.from)?.label ?? edge.from;
              const to = graphNodes.find((node) => node.id === edge.to)?.label ?? edge.to;
              return <p key={`${edge.from}-${edge.to}`}>{from} <strong>{edge.label}</strong> {to}</p>;
            })}
          </div>
        </div>
      </section>

      <section className="panel" aria-labelledby="interaction-title">
        <div className="section-heading">
          <p className="eyebrow">Synthetic interactions</p>
          <h2 id="interaction-title">Responses cite the memories they used.</h2>
        </div>
        <div className="interaction-list">
          {interactions.map((interaction) => (
            <article key={interaction.id} className="interaction-card">
              <h3>{interaction.prompt}</h3>
              <p>{interaction.response}</p>
              <div className="citation-row">
                {interaction.citedMemoryIds.map((id) => <span key={id}>{findMemory(id)?.title ?? id}</span>)}
              </div>
              <small>{interaction.safetyNote}</small>
            </article>
          ))}
        </div>
      </section>

      <section id="tasks" className="panel" aria-labelledby="task-title">
        <div className="section-heading">
          <p className="eyebrow">Role-aware status</p>
          <h2 id="task-title">Tasks adapt to the role and memories involved.</h2>
        </div>
        <div className="task-board">
          {tasks.map((task) => (
            <article key={task.id} className={`task-card status-${task.status}`}>
              <div className="card-topline"><span>{roleLabels[task.role]}</span><span>{statusLabels[task.status]}</span></div>
              <h3>{task.title}</h3>
              <p>{task.nextStep}</p>
              <footer>{task.contextMemoryIds.length} linked memories</footer>
            </article>
          ))}
        </div>
      </section>

      <section className="panel integrations" aria-labelledby="integration-title">
        <div className="section-heading">
          <p className="eyebrow">Mock integrations</p>
          <h2 id="integration-title">No credentials, scraping, or real API calls.</h2>
        </div>
        <div className="integration-grid">
          {integrations.map((integration) => (
            <article key={integration.id}>
              <span>{integration.status}</span>
              <h3>{integration.name}</h3>
              <p>{integration.description}</p>
              <small>{integration.lastSyntheticEvent}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="disclaimer" aria-labelledby="disclaimer-title">
        <h2 id="disclaimer-title">Clean-room and privacy limitations</h2>
        <p>
          This repository is an independent public demonstration based only on high-level public descriptions and the requested scope. It
          uses synthetic seed data, mock integrations, and original UI/code. It is not affiliated with, endorsed by, or connected to the
          referenced company. It is not for medical, legal, financial, employment, housing, credit, or other regulated decisions.
        </p>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
