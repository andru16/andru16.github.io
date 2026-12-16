import { useI18n } from "../i18n";

export function Services() {
  const { t } = useI18n();

  return (
    <section className="section reveal" id="especialidades" aria-labelledby="especialidades-title">
      <div className="wrap">
        <p className="kicker">{t.services.kicker}</p>
        <h2 id="especialidades-title">{t.services.title}</h2>
        <p className="lede">{t.services.lead}</p>
        <ol className="pillar-grid">
          {t.services.items.map((item, index) => (
            <li className="pillar" key={item.title}>
              <p className="pillar-index">0{index + 1}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
