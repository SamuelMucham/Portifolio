"use client";

import { useState } from "react";
import {
  SKILLS,
  SKILLS_VISIBLE,
  SKILL_CATEGORIES,
  type SkillCategory,
} from "@/lib/data";

export default function Skills() {
  const [filter, setFilter] = useState<"Todas" | SkillCategory>("Todas");
  const [expanded, setExpanded] = useState(false);

  const filtered = SKILLS.filter((s) => filter === "Todas" || s.category === filter);
  const visible = expanded ? filtered : filtered.slice(0, SKILLS_VISIBLE);

  return (
    <>
      <div className="filters" role="group" aria-label="Filtrar habilidades">
        {SKILL_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === filter}
            className={`chip ${c === filter ? "active" : ""}`}
            onClick={() => {
              setFilter(c);
              setExpanded(false);
            }}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {visible.map((s) => (
          <article key={s.name} className="skill">
            <span className="skill-cat">{s.category}</span>
            <h3>{s.name}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>

      {filtered.length > SKILLS_VISIBLE && (
        <div className="center">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "Mostrar menos" : "Mostrar mais"}
          </button>
        </div>
      )}
    </>
  );
}
