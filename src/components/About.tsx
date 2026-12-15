import { SITE } from "../config";
import { useI18n } from "../i18n";

export function About() {
  const { t } = useI18n();

  return (
    <section className="section reveal band band-lift" id="sobre" aria-labelledby="sobre-title">
      <div className="wrap about-grid">
        <div className="about-copy">
          <p className="kicker">{t.about.kicker}</p>
          <h2 id="sobre-title">{t.about.title}</h2>
          <p className="lede">{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>
        </div>
        <dl className="facts" aria-label={t.about.factsTitle}>
          {t.about.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {value.includes("github.com") ? (
                  <a href={SITE.github}>{value}</a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
