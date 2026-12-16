import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { projects, sideProjects, type Project } from "../content";
import { useI18n } from "../i18n";
import { Visual } from "./Visuals";

function readCase(): string | null {
  if (!window.location.hash.startsWith("#caso-")) return null;
  const id = window.location.hash.slice("#caso-".length);
  return projects.some((project) => project.id === id) ? id : null;
}

export function Projects() {
  const { t, lang } = useI18n();
  const [openId, setOpenId] = useState<string | null>(() =>
    typeof window === "undefined" ? null : readCase(),
  );
  const openProject = projects.find((project) => project.id === openId) ?? null;

  useEffect(() => {
    const onPop = () => setOpenId(readCase());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function open(id: string) {
    setOpenId(id);
    history.pushState({ caseId: id }, "", `#caso-${id}`);
  }

  function close() {
    setOpenId(null);
    if (!window.location.hash.startsWith("#caso-")) return;
    const state = history.state as { caseId?: string } | null;
    if (state && typeof state === "object" && state.caseId) history.back();
    else history.replaceState(null, "", "#proyectos");
  }

  return (
    <section className="section reveal band band-warm" id="proyectos" aria-labelledby="proyectos-title">
      <div className="wrap">
        <p className="kicker">{t.projects.kicker}</p>
        <h2 id="proyectos-title">{t.projects.title}</h2>
        <p className="lede">{t.projects.lead}</p>
        <div>
          {projects.map((project, index) => {
            const demo = demoLink(project);
            return (
            <article
              className={`project${index % 2 === 1 ? " is-flip" : ""}`}
              key={project.id}
              data-demo={demo ? "true" : undefined}
              id={`proyecto-${project.id}`}
            >
              <div className="project-copy">
                <p className="project-index">
                  {project.index}
                  <span>{project.status[lang]}</span>
                </p>
                <h3>{project.title}</h3>
                <p className="role">{project.role[lang]}</p>
                <p>{project.summary[lang]}</p>
                <ul className="chips">
                  {project.stack.slice(0, 6).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="project-actions">
                  {demo ? (
                    <>
                      <a
                        className="btn"
                        href={demo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t.projects.demo}
                        <span aria-hidden="true"> ↗</span>
                      </a>
                      <button type="button" className="btn btn-ghost" onClick={() => open(project.id)}>
                        {t.projects.case}
                      </button>
                    </>
                  ) : (
                    <button type="button" className="btn" onClick={() => open(project.id)}>
                      {t.projects.case}
                    </button>
                  )}
                  {project.links
                    .filter((link) => link !== demo)
                    .slice(0, demo ? 1 : 2)
                    .map((link) => (
                      <a
                        key={link.href}
                        className="btn btn-ghost"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label[lang]}
                      </a>
                    ))}
                </div>
              </div>
              <figure className="project-visual">
                {project.shots?.[0] ? (
                  <Frame>
                    <img
                      src={project.shots[0].src}
                      width={project.shots[0].width}
                      height={project.shots[0].height}
                      alt={project.shots[0].alt[lang]}
                      loading="lazy"
                      decoding="async"
                    />
                  </Frame>
                ) : (
                  <Frame label={project.title}>
                    <div aria-hidden="true">
                      <Visual kind={project.visual === "parking" ? "viaje" : project.visual} />
                    </div>
                  </Frame>
                )}
                <figcaption className="caption">{project.caption[lang]}</figcaption>
              </figure>
            </article>
            );
          })}
        </div>

        <div style={{ marginTop: "3.5rem" }}>
          <h3 className="subhead">{t.projects.others}</h3>
          <p className="lede">{t.projects.othersLead}</p>
          <ul className="side-grid">
            {sideProjects.filter((item) => !item.hidden).map((item) => (
              <li className="side" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.summary[lang]}</p>
                <p className="side-meta">{item.stack}</p>
                <div className="side-links">
                  {item.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label[lang]}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {openProject ? (
        <CaseStudy project={openProject} onClose={close} />
      ) : null}
    </section>
  );
}

/** The public demo of a project, if it has one (link labelled "Demo"). */
function demoLink(project: Project) {
  return project.links.find((link) => link.label.es === "Demo");
}

function Frame({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="frame">
      <div className="frame-bar" aria-hidden="true">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        {label ? <span className="frame-url">{label}</span> : null}
      </div>
      {children}
    </div>
  );
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t, lang } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const previously = document.activeElement as HTMLElement | null;
    const selector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const focusable = () =>
      Array.from(panel.querySelectorAll<HTMLElement>(selector)).filter(
        (el) => !el.hasAttribute("disabled"),
      );
    focusable()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const list = focusable();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const background = document.querySelectorAll("header, main, .site-footer, .spine");
    background.forEach((node) => node.setAttribute("inert", ""));
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      background.forEach((node) => node.removeAttribute("inert"));
      previously?.focus();
    };
  }, [project.id]);

  const illustration = project.visual === "parking" ? null : project.visual;
  const demo = demoLink(project);

  return createPortal(
    <div className="modal-root">
      <button type="button" className="modal-backdrop" aria-label={t.projects.close} onClick={onClose} />
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={panelRef}
      >
        <div className="modal-top">
          <div>
            <p className="kicker">
              {project.index} — {project.status[lang]}
            </p>
            <h2 id={titleId}>{project.title}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.projects.close}>
            ×
          </button>
        </div>
        <p className="lede" style={{ marginTop: "0.8rem" }}>
          {project.role[lang]}
        </p>
        {project.shots ? (
          <div className="shots">
            {project.shots.map((shot) => (
              <figure key={shot.src}>
                <Frame>
                  <img
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.alt[lang]}
                  />
                </Frame>
              </figure>
            ))}
          </div>
        ) : null}
        {illustration ? (
          <div style={{ marginTop: "1rem" }}>
            <Frame label={project.title}>
              <div aria-hidden="true">
                <Visual kind={illustration} />
              </div>
            </Frame>
          </div>
        ) : null}
        <p className="caption">{project.caption[lang]}</p>
        <div className="case">
          <section>
            <h3>{t.projects.problem}</h3>
            <p>{project.problem[lang]}</p>
          </section>
          <section>
            <h3>{t.projects.solution}</h3>
            <p>{project.solution[lang]}</p>
          </section>
          <section>
            <h3>{t.projects.stack}</h3>
            <ul className="chips">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3>{t.projects.highlights}</h3>
            <ul className="job-points">
              {project.highlights[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          {project.links.length ? (
            <section>
              <h3>{t.projects.links}</h3>
              <ul className="case-links">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a
                      className={link === demo ? "btn" : "btn btn-ghost"}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link === demo ? t.projects.demo : link.label[lang]}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}
