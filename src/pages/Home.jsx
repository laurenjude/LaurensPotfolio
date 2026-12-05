import { useEffect } from "react";
import portrait from "../assets/lauren-jude-portrait.webp";
import portraitSmall from "../assets/lauren-jude-portrait-560.webp";
import Nav from "../components/Nav";
import Mascot from "../components/Mascot";
import Skyline from "../components/Skyline";
import Flow from "../components/Flow";
import ContactForm from "../components/ContactForm";
import { CountUp, useRevealAll } from "../lib/motion";
import {
  LINKS,
  PROOF,
  CASES,
  QUOTES,
  STEPS,
  TOOLKIT,
  HIRING_POINTS,
  FAQ,
} from "../content";

const ext = { target: "_blank", rel: "noopener noreferrer" };

function Label({ n, children }) {
  return (
    <p className="label" data-reveal>
      <span className="label-n">{n}</span>
      {children}
    </p>
  );
}

export default function Home() {
  useRevealAll();

  useEffect(() => {
    // Old links to /portfolio and to #section anchors land on the right place.
    const id = window.location.hash.replace("#", "");
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        {/* ---------- HERO ---------- */}
        <section className="hero wrap" id="top">
          <div className="hero-copy">
            <p className="label hero-kicker" data-reveal style={{ "--i": 0 }}>
              Lauren Jude · AI Automation Engineer · Lagos, Nigeria
            </p>
            <h1 className="hero-title" data-reveal style={{ "--i": 1 }}>
              Every missed call, late invoice and lost booking is a system that doesn't exist yet.
            </h1>
            <p className="hero-sub" data-reveal style={{ "--i": 2 }}>
              I build those systems: the dashboards your team logs into, the databases behind them, the n8n
              workflows that move the work and the AI voice agents that answer the phone. Founder and Technical Lead
              of{" "}
              <a href={LINKS.apa} {...ext}>
                Automation Prime Africa
              </a>
              .
            </p>
            <div className="hero-ctas" data-reveal style={{ "--i": 3 }}>
              <a className="btn btn-solid" href={LINKS.calendly} {...ext}>
                Book a 30 minute intro call
              </a>
              <a className="btn btn-line" href={LINKS.cv} download>
                Hiring? Download my CV
              </a>
            </div>
            <p className="hero-note" data-reveal style={{ "--i": 4 }}>
              <span className="dot" aria-hidden="true" /> Taking new projects and open to remote roles.
            </p>
          </div>

          <div className="hero-portrait" data-reveal style={{ "--i": 2 }}>
            <Mascot />
            <figure className="portrait">
              <img
                src={portrait}
                srcSet={`${portraitSmall} 560w, ${portrait} 853w`}
                sizes="(max-width: 860px) 70vw, 380px"
                width="853"
                height="1280"
                alt="Portrait of Lauren Jude in a navy blazer and white shirt"
                fetchpriority="high"
              />
              <figcaption className="label">Lauren Jude · Lagos</figcaption>
            </figure>
          </div>
        </section>

        <Skyline />

        {/* ---------- PROOF ---------- */}
        <section className="proof wrap" aria-label="Track record">
          {PROOF.map((p, i) => (
            <div className="proof-item" key={p.label} data-reveal style={{ "--i": i }}>
              <p className="proof-num">
                <CountUp to={p.value} suffix={p.suffix} />
              </p>
              <p className="proof-label">{p.label}</p>
            </div>
          ))}
        </section>

        {/* ---------- WORK ---------- */}
        <section className="section wrap" id="work">
          <Label n="01">Selected work</Label>
          <h2 className="section-title" data-reveal>
            Systems running for real businesses
          </h2>
          <p className="section-lead" data-reveal>
            Each one started with a problem an owner was tired of handling by hand. Here is what I built and what
            changed.
          </p>

          <div className="cases">
            {CASES.map((c) => (
              <article className="case" key={c.id} id={c.id}>
                <header className="case-head" data-reveal>
                  <p className="case-meta label">
                    <span>{c.sector}</span>
                    <span>{c.place}</span>
                    <span className="case-status">{c.status}</span>
                  </p>
                  <h3 className="case-title">{c.title}</h3>
                  <p className="case-tagline">{c.tagline}</p>
                </header>

                <div className="case-flow" data-reveal>
                  <Flow steps={c.flow} label={`How ${c.title} works, step by step`} />
                </div>

                <div className="case-body">
                  <div data-reveal style={{ "--i": 0 }}>
                    <h4 className="label">The problem</h4>
                    <p>{c.problem}</p>
                  </div>
                  <div data-reveal style={{ "--i": 1 }}>
                    <h4 className="label">What I built</h4>
                    <p>{c.built}</p>
                  </div>
                  <div data-reveal style={{ "--i": 2 }}>
                    <h4 className="label">What changed</h4>
                    <p>{c.result}</p>
                  </div>
                </div>

                <footer className="case-foot" data-reveal>
                  <ul className="chips" aria-label="Built with">
                    {c.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <div className="case-links">
                    {c.links.map((l) => (
                      <a key={l.href} className="link-arrow" href={l.href} {...ext}>
                        {l.label}
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    ))}
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- QUOTES ---------- */}
        <section className="quotes wrap" aria-label="What clients say">
          {QUOTES.map((q, i) => (
            <figure className="quote" key={q.who} data-reveal style={{ "--i": i }}>
              <blockquote>
                <p>“{q.text}”</p>
              </blockquote>
              <figcaption className="label">
                {q.who} · {q.where}
              </figcaption>
            </figure>
          ))}
        </section>

        {/* ---------- APPROACH ---------- */}
        <section className="section wrap" id="approach">
          <Label n="02">How I work</Label>
          <h2 className="section-title" data-reveal>
            From a messy process to a system you own
          </h2>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li className="step" key={s.n} data-reveal style={{ "--i": i }}>
                <span className="step-n label">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="toolkit" data-reveal>
            <h3 className="label">Toolkit</h3>
            <dl>
              {TOOLKIT.map((t) => (
                <div className="tool-row" key={t.group}>
                  <dt>{t.group}</dt>
                  <dd>
                    <ul className="chips">
                      {t.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- ABOUT ---------- */}
        <section className="section wrap about" id="about">
          <div className="about-text">
            <Label n="03">The builder</Label>
            <h2 className="section-title" data-reveal>
              Build, don't apply.
            </h2>
            <p data-reveal>
              I'm Lauren Jude, an AI automation engineer based in Lagos. I started out as a frontend developer and a
              digital strategist at GDM Group. In early 2025 I built my first automation as a complete beginner.
              Today I have sixteen systems in production, a paying client in the United Kingdom, a school pilot in
              Cameroon, and I lead the technical side of the company I founded.
            </p>
            <p data-reveal>
              My rule is the one on this page. I learn by shipping real systems for real businesses, and I share the
              process with more than 3,000 people on LinkedIn while I do it.
            </p>
            <p data-reveal>
              Away from client work I'm studying product marketing at TS Academy, recording demo videos of what I
              ship, and planning the next build.
            </p>
          </div>
          <aside className="apa-card" data-reveal>
            <p className="label">Founder & Technical Lead</p>
            <h3>Automation Prime Africa</h3>
            <p>
              The automation company I lead with four partners. When a project needs more than one builder, I bring
              in the APA team, including our in-house cybersecurity team.
            </p>
            <a className="link-arrow" href={LINKS.apa} {...ext}>
              Visit automationprimeafrica.com<span aria-hidden="true"> ↗</span>
            </a>
          </aside>
        </section>

        {/* ---------- HIRING ---------- */}
        <section className="section wrap hiring" id="hiring">
          <Label n="04">For employers</Label>
          <h2 className="section-title" data-reveal>
            Hiring an automation engineer?
          </h2>
          <p className="section-lead" data-reveal>
            I'm open to full-time roles: remote anywhere in the world, or on-site and hybrid in Nigeria. Here is
            what you get.
          </p>
          <div className="hire-grid">
            {HIRING_POINTS.map((h, i) => (
              <div className="hire-point" key={h.title} data-reveal style={{ "--i": i }}>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            ))}
          </div>
          <div className="hero-ctas" data-reveal>
            <a className="btn btn-solid" href={LINKS.cv} download>
              Download my CV (PDF)
            </a>
            <a className="btn btn-line" href={LINKS.linkedin} {...ext}>
              LinkedIn
            </a>
            <a className="btn btn-line" href={LINKS.github} {...ext}>
              GitHub
            </a>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="section wrap faq" id="faq">
          <Label n="05">Questions people ask</Label>
          <h2 className="section-title" data-reveal>
            The short answers
          </h2>
          <div className="faq-list">
            {FAQ.map((f, i) => (
              <details className="faq-item" key={f.q} data-reveal style={{ "--i": i }}>
                <summary>
                  <h3>{f.q}</h3>
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ---------- CONTACT ---------- */}
        <section className="section wrap contact" id="contact">
          <div className="contact-text">
            <Label n="06">Start here</Label>
            <h2 className="section-title" data-reveal>
              Tell me what keeps slipping through the cracks.
            </h2>
            <p data-reveal>
              The fastest way to start is a free 30 minute call. We'll map where work is getting lost and whether a
              system would pay for itself.
            </p>
            <div className="hero-ctas" data-reveal>
              <a className="btn btn-solid" href={LINKS.calendly} {...ext}>
                Book a 30 minute intro call
              </a>
            </div>
            <ul className="contact-list" data-reveal>
              <li>
                <span className="label">Email</span>
                <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
              </li>
              <li>
                <span className="label">WhatsApp</span>
                <a href={LINKS.whatsapp} {...ext}>
                  +234 903 558 6766
                </a>
              </li>
              <li>
                <span className="label">Based in</span>
                <span>Lagos, Nigeria (WAT, UTC+1)</span>
              </li>
            </ul>
          </div>
          <div data-reveal>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <p>© {new Date().getFullYear()} Lauren Jude</p>
        <nav aria-label="Elsewhere">
          <a href={LINKS.linkedin} {...ext}>
            LinkedIn
          </a>
          <a href={LINKS.github} {...ext}>
            GitHub
          </a>
          <a href={LINKS.apa} {...ext}>
            Automation Prime Africa
          </a>
          <a href={LINKS.cv} download>
            CV
          </a>
        </nav>
      </footer>
    </>
  );
}
