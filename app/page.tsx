import Image from "next/image";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Skills from "@/components/Skills";
import { GITHUB_URL, PROFILE, PROJECTS } from "@/lib/data";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#sobre">
        Pular para o conteúdo
      </a>
      <Header />

      <main>
        <Hero />
        <About />

        {/* HABILIDADES */}
        <section id="habilidades" className="section section-alt">
          <div className="container">
            <Reveal>
              <p className="eyebrow">Habilidades</p>
              <h2>Tecnologias que uso</h2>
              <p className="section-lead">
                Filtre por área para ver as ferramentas que fazem parte do meu
                dia a dia.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <Skills />
            </Reveal>
          </div>
        </section>

        {/* PROJETOS */}
        <section id="projetos" className="section">
          <div className="container">
            <div className="section-head">
              <Reveal>
                <p className="eyebrow">Projetos</p>
                <h2>Alguns trabalhos</h2>
              </Reveal>
              <Reveal delay={80}>
                <a
                  className="btn btn-ghost"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver GitHub
                </a>
              </Reveal>
            </div>

            <div className="projects-grid">
              {PROJECTS.map((p, i) => (
                <Reveal key={p.title} delay={i * 100}>
                  <article className="project">
                    <div className="project-thumb" aria-hidden="true">
                      <span>{p.title.slice(0, 1)}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <ul className="tags small">
                      {p.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <div className="project-links">
                      {p.href ? (
                        <a href={p.href} target="_blank" rel="noreferrer">
                          Ver site →
                        </a>
                      ) : (
                        <span className="soon">https://3fbebidas.vercel.app/</span>
                      )}
                      {p.repo && (
                        <a href={p.repo} target="_blank" rel="noreferrer">
                          Código →
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="section section-alt">
          <div className="container">
            <Reveal>
              <p className="eyebrow">Contato</p>
              <h2>Vamos conversar?</h2>
              <p className="section-lead">
                Copie o contato ou abra direto. Respondo o mais rápido possível.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <Contact />
            </Reveal>
            <Reveal delay={150}>
              <div className="cta-final">
                <h3>Tem um projeto em mente?</h3>
                <p>Me conte sua ideia e vamos tirá-la do papel.</p>
                <a href="#contato" className="btn">
                  Enviar mensagem
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong className="footer-brand">{PROFILE.name}</strong>
            <p>{PROFILE.role}</p>
          </div>
          <nav className="footer-nav" aria-label="Rodapé">
            <a href="#sobre">Sobre</a>
            <a href="#habilidades">Habilidades</a>
            <a href="#projetos">Projetos</a>
            <a href="#contato">Contato</a>
          </nav>
          <p className="copy">
            © {new Date().getFullYear()} {PROFILE.name}. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>
    </>
  );
}
