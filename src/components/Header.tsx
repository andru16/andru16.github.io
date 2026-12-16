import { useEffect, useState } from "react";
import type { Lang } from "../content";
import { useI18n } from "../i18n";

const LINKS = [
  ["about", "#sobre"],
  ["services", "#especialidades"],
  ["stack", "#stack"],
  ["projects", "#proyectos"],
  ["experience", "#experiencia"],
  ["education", "#formacion"],
  ["contact", "#contacto"],
] as const;

export function Header() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("lock", open);
    const background = document.querySelectorAll("main, .site-footer, .spine");
    background.forEach((node) => {
      if (open) node.setAttribute("inert", "");
      else node.removeAttribute("inert");
    });
    return () => {
      document.body.classList.remove("lock");
      background.forEach((node) => node.removeAttribute("inert"));
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap header-inner">
        <a className="brand" href="#inicio">
          <span className="brand-mark" aria-hidden="true">
            AE
          </span>
          <span className="brand-name">Andrés Escobar</span>
        </a>
        <nav className="nav" aria-label={t.sectionsLabel}>
          {LINKS.map(([key, href]) => (
            <a key={key} href={href}>
              {t.nav[key]}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <LangSwitch lang={lang} setLang={setLang} label={t.langLabel} />
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span className="sr-only">{open ? t.menuClose : t.menuOpen}</span>
          </button>
        </div>
      </div>
    </header>
    {open ? (
      <nav id="menu-movil" className="nav-panel" aria-label={t.sectionsLabel}>
        {LINKS.map(([key, href]) => (
          <a key={key} href={href} onClick={() => setOpen(false)}>
            {t.nav[key]}
          </a>
        ))}
      </nav>
    ) : null}
    </>
  );
}

function LangSwitch({
  lang,
  setLang,
  label,
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
  label: string;
}) {
  return (
    <div className="lang" role="group" aria-label={label}>
      <button type="button" aria-pressed={lang === "es"} onClick={() => setLang("es")}>
        ES
      </button>
      <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
        EN
      </button>
    </div>
  );
}
