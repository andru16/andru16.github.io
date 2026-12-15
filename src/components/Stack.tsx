import { stackGroups } from "../content";
import { useI18n } from "../i18n";

export function Stack() {
  const { t } = useI18n();

  return (
    <section className="section reveal" id="stack" aria-labelledby="stack-title">
      <div className="wrap">
        <p className="kicker">{t.stack.kicker}</p>
        <h2 id="stack-title">{t.stack.title}</h2>
        <p className="lede">{t.stack.lead}</p>
        <div className="stack-groups">
          {stackGroups.map((group) => (
            <article className="stack-card" key={group.id}>
              <h3>{t.stack.groups[group.id]}</h3>
              <ul className="marks">
                {group.items.map((item) => (
                  <li className="mark" key={item.name}>
                    <span className="mark-glyph" aria-hidden="true">
                      {item.mark}
                    </span>
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
