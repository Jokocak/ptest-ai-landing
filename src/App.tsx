import { useEffect, useRef, useState } from "react";
import {
  site,
  nav,
  hero,
  how,
  whatYouGet,
  report,
  markerLabels,
  fit,
  pricing,
  privacy,
  faq,
  form,
  footer,
} from "./copy";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

function Mascot({
  pose,
  alt,
  eager,
}: {
  pose: "waving" | "standing";
  alt: string;
  eager?: boolean;
}) {
  const size =
    pose === "waving"
      ? { width: 1254, height: 1254 }
      : { width: 1536, height: 1024 };
  return (
    <picture>
      <source srcSet={`/mascot/mascot-${pose}.webp`} type="image/webp" />
      <img
        className={`mascot mascot--${pose}`}
        src={`/mascot/mascot-${pose}.png`}
        alt={alt}
        {...size}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}

/** The mascot's little "//" tick marks, used as a heading accent. */
function Ticks() {
  return (
    <svg
      className="ticks"
      viewBox="0 0 44 28"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 22 16 6M24 22 32 6" />
    </svg>
  );
}

function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="section-heading">
      <Ticks />
      {children}
    </h2>
  );
}

function ReportPreview() {
  const [active, setActive] = useState(0);
  const current = report.markers[active];
  const position = (current.seconds / report.sessionLength) * 100;
  return (
    <figure className="report" aria-labelledby="report-caption">
      <figcaption id="report-caption" className="report__label">
        {report.exampleLabel}
      </figcaption>

      <div className="report__body">
        <header className="report__head">
          <p className="report__title">{report.title}</p>
          <p className="report__meta">
            {report.study}
            <br />
            {report.meta}
          </p>
        </header>

        <div className="report__cols">
          <div className="report__col">
            <section aria-label={report.themesHeading}>
              <h3 className="report__h">{report.themesHeading}</h3>
              <ol className="themes">
                {report.themes.map((t) => (
                  <li key={t.title} className="theme">
                    <p className="theme__title">{t.title}</p>
                    <p className="theme__summary">{t.summary}</p>
                    <ul className="chips" aria-label="Supporting moments">
                      {t.evidence.map((e) => (
                        <li key={e} className="chip">
                          {e}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-label={report.ratingsHeading}>
              <h3 className="report__h">{report.ratingsHeading}</h3>
              <dl className="ratings">
                {report.ratings.map((r) => (
                  <div key={r.label} className="rating">
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <section className="session" aria-label={report.sessionHeading}>
            <h3 className="report__h">
              {report.sessionHeading}{" "}
              <span className="report__sub">{report.sessionMeta}</span>
            </h3>
            <div className="session__grid">
              <div>
                {/* Decorative for screen readers: the marker buttons below do the same job. */}
                <div className="video" aria-hidden="true">
                  <span className="video__play" />
                  <span className="video__label">{report.videoLabel}</span>
                  <span className="video__time">
                    {current.at} / {report.sessionLengthLabel}
                  </span>
                  <div className="timeline">
                    <span
                      className="timeline__played"
                      style={{ width: `${position}%` }}
                    />
                    {report.markers.map((m, i) => (
                      <button
                        key={m.at}
                        type="button"
                        tabIndex={-1}
                        className={`timeline__dot${i === active ? " is-active" : ""}`}
                        style={{
                          left: `${(m.seconds / report.sessionLength) * 100}%`,
                        }}
                        onClick={() => setActive(i)}
                      >
                        <span className={`marker--${m.kind}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <h4 className="report__h4">{report.markersHeading}</h4>
                <p className="markers__hint">{report.markersHint}</p>
                <ul className="markers">
                  {report.markers.map((m, i) => (
                    <li key={m.at}>
                      <button
                        type="button"
                        className={`marker${i === active ? " is-active" : ""}`}
                        aria-pressed={i === active}
                        onClick={() => setActive(i)}
                      >
                        <span className="marker__time">{m.at}</span>
                        <span className={`marker__kind marker--${m.kind}`}>
                          {markerLabels[m.kind]}
                        </span>
                        <span className="marker__note">{m.note}</span>
                        {m.quote && (
                          <span className="marker__quote">
                            <span lang="es">“{m.quote.original}”</span>
                            <span>“{m.quote.english}”</span>
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="sr-only" aria-live="polite">
                  {report.jumpedTo} {current.at}
                </p>
              </div>
              <div>
                <h4 className="report__h4">{report.surveyHeading}</h4>
                <dl className="survey">
                  {report.survey.map((s) => (
                    <div key={s.q}>
                      <dt>{s.q}</dt>
                      <dd>{s.a}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>
        </div>
      </div>
    </figure>
  );
}

function RequestForm() {
  const frame = useRef<HTMLIFrameElement>(null);
  const embedSrc = `https://tally.so/embed/${site.formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;

  useEffect(() => {
    // Tally's small embed script resizes the iframe to fit the form.
    // If it fails to load, fall back to a plain fixed-height iframe.
    const fallback = () => {
      if (frame.current && !frame.current.src) frame.current.src = embedSrc;
    };
    if (window.Tally) {
      window.Tally.loadEmbeds();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://tally.so/widgets/embed.js";
    script.async = true;
    script.onload = () =>
      window.Tally ? window.Tally.loadEmbeds() : fallback();
    script.onerror = fallback;
    document.body.appendChild(script);
  }, [embedSrc]);

  return (
    <div className="form-card">
      <iframe
        ref={frame}
        data-tally-src={embedSrc}
        title={form.iframeTitle}
        loading="lazy"
      />
      <p className="form-card__fallback">
        {form.fallback}{" "}
        <a href={site.formUrl} target="_blank" rel="noreferrer">
          {form.fallbackLink}
        </a>
        .
      </p>
    </div>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        {nav.skipLink}
      </a>

      <header className="topbar">
        <div className="wrap topbar__inner">
          <a className="wordmark" href="#top" aria-label={`${site.name} home`}>
            {site.name}
          </a>
          <a className="btn btn--small" href="#early-access">
            {nav.cta}
          </a>
        </div>
      </header>

      <main id="main">
        <section id="top" className="hero wrap" aria-labelledby="hero-heading">
          <div className="hero__text">
            <p className="status">{hero.status}</p>
            <h1 id="hero-heading">{hero.headline}</h1>
            <p className="hero__sub">{hero.subline}</p>
            <dl className="terms">
              {hero.terms.map((t) => (
                <div key={t.label} className="terms__row">
                  <dt>{t.label}</dt>
                  <dd>{t.text}</dd>
                </div>
              ))}
            </dl>
            <a className="btn" href="#early-access">
              {hero.cta}
            </a>
            <p className="hero__note">{hero.note}</p>
          </div>
          <div className="hero__art">
            <Mascot pose="waving" alt={hero.mascotAlt} eager />
          </div>
        </section>

        <section className="wrap section" aria-labelledby="how">
          <SectionHeading id="how">{how.heading}</SectionHeading>
          <p className="section-note">{how.status}</p>
          <ol className="steps">
            {how.steps.map((s, i) => (
              <li key={s.title} className="card step">
                <span className="step__num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap section" aria-labelledby="what">
          <SectionHeading id="what">{whatYouGet.heading}</SectionHeading>
          <p className="lead">{whatYouGet.intro}</p>
          <div className="what">
            <ul className="points">
              {whatYouGet.points.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
              <li className="points__foot">{whatYouGet.footnote}</li>
            </ul>
            <ReportPreview />
          </div>
        </section>

        <section className="wrap section" aria-labelledby="fit">
          <SectionHeading id="fit">{fit.heading}</SectionHeading>
          <div className="fit">
            <div className="card">
              <h3>{fit.forHeading}</h3>
              <ul className="list list--yes">
                {fit.forItems.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="card card--shade">
              <h3>{fit.notHeading}</h3>
              <ul className="list list--no">
                {fit.notItems.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="limits">
            <h3>{fit.limitsHeading}</h3>
            <ul>
              {fit.limits.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap section" aria-labelledby="pricing">
          <SectionHeading id="pricing">{pricing.heading}</SectionHeading>
          <p className="section-note">{pricing.status}</p>
          <p className="lead">{pricing.lead}</p>
          <ul className="plans">
            {pricing.plans.map((plan) => (
              <li
                key={plan.name}
                className={`card plan${plan.highlight ? " plan--highlight" : ""}`}
              >
                <h3 className="plan__name">{plan.name}</h3>
                <p className="plan__price">
                  {plan.price && <strong>{plan.price}</strong>}
                  <span className={plan.price ? "" : "plan__tba"}>
                    {plan.unit}
                  </span>
                </p>
                <p>{plan.body}</p>
                {plan.note && <p className="plan__note">{plan.note}</p>}
              </li>
            ))}
          </ul>
          <div className="example">
            <p>
              <strong>{pricing.exampleLabel}</strong> {pricing.example}
            </p>
            <a className="btn" href="#early-access">
              {pricing.cta}
            </a>
          </div>
        </section>

        <section className="wrap section" aria-labelledby="privacy">
          <SectionHeading id="privacy">{privacy.heading}</SectionHeading>
          <p className="lead">{privacy.intro}</p>
          <ul className="privacy">
            {privacy.items.map((p) => (
              <li key={p.title} className="card">
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap section" aria-labelledby="faq">
          <SectionHeading id="faq">{faq.heading}</SectionHeading>
          <div className="faq">
            {faq.items.map((item) => (
              <details key={item.q} className="faq__item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          id="early-access"
          className="wrap section"
          aria-labelledby="form-heading"
        >
          <SectionHeading id="form-heading">{form.heading}</SectionHeading>
          <div className="form">
            <div className="form__side">
              <p className="lead">{form.intro}</p>
              <h3>{form.recapHeading}</h3>
              <ul className="list list--yes form__recap">
                {form.recap.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Mascot pose="standing" alt={form.mascotAlt} />
            </div>
            <RequestForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <span className="wordmark">{footer.rights}</span>
          <span>
            {footer.contactLabel}:{" "}
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </span>
          <a href={site.url}>{site.domain}</a>
        </div>
      </footer>
    </>
  );
}
