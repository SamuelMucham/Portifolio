import Image from "next/image";
import { ABOUT, PROFILE } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Sobre</p>
          <h2>{ABOUT.title}</h2>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-intro">
            <div className="avatar">
              {PROFILE.photo ? (
                <Image
                  src={PROFILE.photo}
                  alt={`Foto de ${PROFILE.name}`}
                  fill
                  sizes="(max-width: 800px) 70vw, 280px"
                />
              ) : (
                <span aria-hidden="true">{PROFILE.initials}</span>
              )}
            </div>
            <div className="about-text">
              {ABOUT.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="about-loc">📍 {PROFILE.location}</p>
            </div>
          </Reveal>

          <div className="about-cards">
            {ABOUT.cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 90}>
                <article className="card">
                  <span className="card-icon" aria-hidden="true">
                    {c.icon}
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
