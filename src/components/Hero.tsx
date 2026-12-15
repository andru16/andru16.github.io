import { CV_HREF, SITE, hasPhoto, asset, yearsSinceOctober2021 } from "../config";
import { projects, stackGroups } from "../content";
import { useCycledText } from "../hooks/useCycledText";
import { useI18n } from "../i18n";

const TECH_COUNT = stackGroups.reduce((total, group) => total + group.items.length, 0);

export function Hero() {
  const { t } = useI18n();
  const typed = useCycledText(t.hero.roles);
  const years = yearsSinceOctober2021();

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-atmosphere" aria-hidden="true">
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
        <span className="hero-mesh" />
      </div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">{t.hero.kicker}</p>
          <h1 id="hero-title">
            {t.hero.titleA}
            <br />
            <em>{t.hero.titleB}</em>
          </h1>
          <p className="role-line">
            <span className="sr-only">{t.hero.roles.join(". ")}</span>
            <span aria-hidden="true" className="role-type">
              {typed}
              <span className="caret" />
            </span>
          </p>
          <p className="lede">{t.hero.lead}</p>
          <dl className="stats">
            <div>
              <dd>{years}</dd>
              <dt>{t.hero.statYears}</dt>
            </div>
            <div>
              <dd>{projects.length}</dd>
              <dt>{t.hero.statProjects}</dt>
            </div>
            <div>
              <dd>{TECH_COUNT}</dd>
              <dt>{t.hero.statTech}</dt>
            </div>
          </dl>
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
        <HeroStage />
      </div>
    </section>
  );
}

function HeroStage() {
  return (
    <div className="stage" aria-hidden="true">
      <div className="stage-card stage-code">
        <span className="stage-k">API</span>
        <span className="code-line" />
        <span className="code-line short" />
        <span className="code-line" />
      </div>
      <div className="stage-core">
        <span className="stage-ring" />
        <span className="stage-ring stage-ring-b" />
        {hasPhoto ? (
          <img className="stage-photo" src={asset(SITE.photo)} alt="" />
        ) : (
          <span className="stage-ae">AE</span>
        )}
      </div>
      <div className="stage-card stage-board">
        <span className="stage-k">UI</span>
        <span className="bars-mini">
          <i /><i /><i /><i /><i /><i />
        </span>
        <span className="code-line" />
      </div>
      <span className="stage-chip chip-sql">SQL</span>
      <span className="stage-chip chip-node">Node</span>
    </div>
  );
}
