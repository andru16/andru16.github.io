import { CV_HREF, SITE, hasPhoto, asset, yearsSinceOctober2021 } from "../config";
import { jobs, projects } from "../content";
import { useI18n } from "../i18n";
import { BrandIcon } from "./Logos";

const CORE = [
  { id: "laravel", name: "Laravel" },
  { id: "php", name: "PHP" },
  { id: "vue", name: "Vue" },
  { id: "node", name: "Node" },
  { id: "express", name: "Express" },
  { id: "react", name: "React" },
  { id: "mongodb", name: "MongoDB" },
  { id: "mysql", name: "MySQL" },
] as const;

export function Hero() {
  const { t } = useI18n();
  const years = yearsSinceOctober2021();

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">{t.hero.kicker}</p>
          <h1 id="hero-title">{t.hero.title}</h1>
          <p className="stack-line">{t.hero.stackLine}</p>
          <p className="lede">{t.hero.lead}</p>
          <ul className="core-stack">
            {CORE.map((item) => (
              <li key={item.id}>
                <BrandIcon id={item.id} />
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
          <div className="actions">
            <a className="btn" href="#proyectos">
              {t.hero.projects}
            </a>
            <a className="btn btn-ghost" href={CV_HREF} download="andres-escobar-cv.pdf">
              {t.hero.cv}
            </a>
            <a className="btn btn-ghost" href="#contacto">
              {t.hero.contact}
            </a>
          </div>
          <p className="availability">{t.hero.availability}</p>
        </div>
        <aside className="spec" aria-label={t.hero.specLabel}>
          {hasPhoto ? (
            <img className="spec-photo" src={asset(SITE.photo)} alt="" />
          ) : null}
          <p className="spec-label">{t.hero.specLabel}</p>
          <ol>
            {t.hero.spec.map((row, index) => (
              <li key={row.k}>
                <span>0{index + 1}</span>
                <div>
                  <strong>{row.k}</strong>
                  <em>{row.v}</em>
                </div>
              </li>
            ))}
          </ol>
          <dl className="stats">
            <div>
              <dd>{years}+</dd>
              <dt>{t.hero.statYears}</dt>
            </div>
            <div>
              <dd>{jobs.length}</dd>
              <dt>{t.hero.statRoles}</dt>
            </div>
            <div>
              <dd>{projects.length}</dd>
              <dt>{t.hero.statProjects}</dt>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
