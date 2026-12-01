import {
  HERO_TAGS,
  PROFILE,
  PROJECTS,
  STATS,
  STATUS_LINES,
} from "@/lib/data";

export default function Hero() {
  const stats = STATS.map((s, i) =>
    i === 0 && s.value === null ? { ...s, value: String(PROJECTS.length) } : s
  ).filter((s) => s.value !== null);

  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-hello">
            <span className="wave" aria-hidden="true">
              👋
            </span>{" "}
            Olá, eu sou
          </p>
          <h1>
            {PROFILE.name}
            <span className="h1-role">{PROFILE.role}</span>
          </h1>
          <p className="hero-lead">{PROFILE.headline}</p>
          <ul className="tags" aria-label="Áreas de atuação">
            {HERO_TAGS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <a href="#projetos" className="btn">
              Ver projetos
            </a>
            <a href="#contato" className="btn btn-ghost">
              Falar comigo
            </a>
            {PROFILE.cv && (
              <a href={PROFILE.cv} className="btn btn-ghost" download>
                Baixar currículo
              </a>
            )}
          </div>
        </div>

        <aside className="status-card" aria-label="Resumo">
          <div className="status-top">
            <span className="status-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="status-title">status.ts</span>
          </div>
          <p className="status-avail">
            <span className="pulse" aria-hidden="true" /> {PROFILE.availability}
          </p>
          <ul className="status-list">
            {STATUS_LINES.map((l) => (
              <li key={l}>
                <span aria-hidden="true">›</span> {l}
              </li>
            ))}
          </ul>
          {stats.length > 0 && (
            <div className="stats">
              {stats.map((s) => (
                <div key={s.label} className="stat">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
