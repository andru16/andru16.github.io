import { CV_HREF } from "../config";
import { useI18n } from "../i18n";

export function Hero() {
  const { t } = useI18n();
  const [a, b, c] = t.hero.orbit;

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">{t.hero.kicker}</p>
          <h1 id="hero-title">
            {t.hero.titleA}
            <br />
            <em>{t.hero.titleB}</em>
          </h1>
          <p className="lede">{t.hero.lead}</p>
          <div className="actions">
            <a className="btn" href="#proyectos">
              {t.hero.projects}
            </a>
            <a className="btn btn-ghost" href="#contacto">
              {t.hero.contact}
            </a>
            <a className="btn btn-ghost" href={CV_HREF} download="andres-escobar-cv.pdf">
              {t.hero.cv}
            </a>
          </div>
        </div>
        <div className="orbit" aria-hidden="true">
          <svg viewBox="0 0 420 420">
            <circle className="ring" cx="210" cy="210" r="168" />
            <circle className="ring ring-b" cx="210" cy="210" r="112" />
            <path className="draw" d="M210 42 C300 70 348 140 348 210" />
            <path className="draw" d="M78 250 C110 320 170 360 230 348" />
            <circle className="node" cx="210" cy="42" r="5" />
            <circle className="node" cx="348" cy="210" r="5" />
            <circle className="node" cx="92" cy="286" r="5" />
          </svg>
          <div className="orbit-core">AE</div>
          <span className="sat sat-a">{a}</span>
          <span className="sat sat-b">{b}</span>
          <span className="sat sat-c">{c}</span>
        </div>
      </div>
    </section>
  );
}
