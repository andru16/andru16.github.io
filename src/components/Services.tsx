import { useI18n } from "../i18n";

const ICONS = [
  <svg key="web" viewBox="0 0 32 32" aria-hidden="true">
    <rect x="4" y="6" width="24" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M4 11h24M12 24v2M10 26h12" stroke="currentColor" strokeWidth="1.6" />
  </svg>,
  <svg key="api" viewBox="0 0 32 32" aria-hidden="true">
    <circle cx="8" cy="16" r="2.4" fill="currentColor" />
    <circle cx="24" cy="8" r="2.4" fill="currentColor" />
    <circle cx="24" cy="24" r="2.4" fill="currentColor" />
    <path d="M10.2 16H18M18 16l4.4-6.4M18 16l4.4 6.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>,
  <svg key="db" viewBox="0 0 32 32" aria-hidden="true">
    <ellipse cx="16" cy="8" rx="8" ry="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8 8v8c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2V8" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8 16v8c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2v-8" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>,
  <svg key="saas" viewBox="0 0 32 32" aria-hidden="true">
    <rect x="5" y="6" width="9" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <rect x="18" y="6" width="9" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <rect x="5" y="18" width="22" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>,
];

export function Services() {
  const { t } = useI18n();

  return (
    <section className="section reveal band band-violet" id="servicios" aria-labelledby="servicios-title">
      <div className="wrap">
        <p className="kicker">{t.services.kicker}</p>
        <h2 id="servicios-title">{t.services.title}</h2>
        <p className="lede">{t.services.lead}</p>
        <ul className="service-grid">
          {t.services.items.map((item, index) => (
            <li className="service-card" key={item.title}>
              <span className={`service-icon tone-${index}`}>{ICONS[index]}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
