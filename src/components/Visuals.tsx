import { useI18n } from "../i18n";

const BARS = [28, 46, 70, 88, 54, 36, 64, 92, 48, 34, 60, 76];

function heat(x: number, y: number): string {
  const n = Math.sin(x * 0.9 + y * 0.55) * Math.cos(y * 0.8 - x * 0.32);
  const mix = (n + 1) / 2;
  const r = Math.round(48 + mix * 176);
  const g = Math.round(86 + mix * 70);
  const b = Math.round(72 + (1 - mix) * 40);
  return `rgba(${r}, ${g}, ${b}, ${0.28 + mix * 0.72})`;
}

export function Visual({ kind }: { kind: "viaje" | "heatmap" | "signals" | "store" }) {
  const { lang } = useI18n();
  const es = lang === "es";

  if (kind === "viaje") {
    const steps = es
      ? ["País y ciudad", "Presupuesto", "Resumen", "Historial"]
      : ["Country and city", "Budget", "Summary", "History"];
    const chips = es ? ["Clima", "Moneda", "Destino"] : ["Weather", "Currency", "Destination"];
    return (
      <div className="visual">
        <div className="viaje-steps">
          {steps.map((step, index) => (
            <div className={`viaje-step${index === 1 ? " is-on" : ""}`} key={step}>
              <span className="viaje-num">0{index + 1}</span>
              <span>{step}</span>
            </div>
          ))}
        </div>
        <div className="viaje-chips">
          {chips.map((chip) => (
            <span key={chip}>{chip}</span>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "heatmap") {
    const sessions = es
      ? ["Asia", "Londres", "Nueva York", "Audio"]
      : ["Asia", "London", "New York", "Audio"];
    return (
      <div className="visual">
        <div className="heat">
          <div className="heat-grid">
            {Array.from({ length: 14 * 8 }, (_, i) => {
              const x = i % 14;
              const y = Math.floor(i / 14);
              return <span className="heat-cell" key={i} style={{ background: heat(x, y) }} />;
            })}
          </div>
          <div className="bars" aria-hidden="true">
            {BARS.map((width, i) => (
              <i key={i} style={{ width: `${width}%` }} />
            ))}
          </div>
        </div>
        <div className="heat-foot">
          {sessions.map((session) => (
            <span className="session" key={session}>
              {session}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "signals") {
    return (
      <div className="visual">
        {["BTC", "ETH", "SOL"].map((symbol) => (
          <div className="signal-row" key={symbol}>
            <span className="pulse" />
            <strong>{symbol}</strong>
            <span>{es ? "Señal" : "Signal"}</span>
          </div>
        ))}
        <div className="alert-card">
          <strong>Telegram</strong>
          <span>{es ? "Alerta en el momento" : "Alert in the moment"}</span>
        </div>
        <div className="replay" aria-hidden="true">
          <span className="replay-knob" />
        </div>
        <p className="caption" style={{ marginTop: "0.55rem" }}>
          {es ? "Replay" : "Replay"}
        </p>
      </div>
    );
  }

  const side = es
    ? ["Productos", "Stock", "Ventas", "Compras", "Pedidos"]
    : ["Products", "Stock", "Sales", "Purchases", "Orders"];

  return (
    <div className="visual" style={{ padding: 0 }}>
      <div className="store">
        <div className="store-side">
          {side.map((item, index) => (
            <span className={index === 0 ? "is-on" : ""} key={item}>
              {item}
            </span>
          ))}
        </div>
        <div>
          <div className="store-main">
            <span className="skel-line" />
            <span className="skel-line short" />
            <span className="skel-line" />
            <span className="skel-line" />
            <span className="skel-line short" />
          </div>
          <div className="phone">
            <div className="bubble">
              WhatsApp
              <br />
              {es ? "Contra entrega" : "Cash on delivery"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
