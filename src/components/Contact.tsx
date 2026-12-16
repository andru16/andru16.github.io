import { useState, type FormEvent } from "react";
import { CV_HREF, SITE, hasLinkedIn } from "../config";
import { useI18n } from "../i18n";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** FormSubmit: static-site form-to-email, no account or key. Delivers to SITE.email. */
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${SITE.email}`;

export function Contact() {
  const { t } = useI18n();
  const [note, setNote] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const trap = String(data.get("_honey") ?? "").trim();

    if (!name) {
      setInvalid(true);
      setNote(t.contact.errName);
      return;
    }
    if (!EMAIL_RE.test(email)) {
      setInvalid(true);
      setNote(t.contact.errEmail);
      return;
    }
    if (!message) {
      setInvalid(true);
      setNote(t.contact.errMessage);
      return;
    }

    // Honeypot: only bots fill this hidden field. Pretend it worked and send nothing.
    if (trap) {
      setInvalid(false);
      setNote(t.contact.sent);
      form.reset();
      return;
    }

    setInvalid(false);
    setSending(true);
    setNote(t.contact.sending);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `${t.contact.subject} — ${name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { success?: unknown };
      // FormSubmit answers HTTP 200 even on errors; success is the string "true" only when delivered.
      if (!response.ok || String(result.success) !== "true") throw new Error("not delivered");
      setNote(t.contact.sent);
      form.reset();
    } catch {
      setInvalid(true);
      setNote(`${t.contact.sendError} ${SITE.email}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section reveal band band-contact" id="contacto" aria-labelledby="contacto-title">
      <div className="wrap">
        <p className="kicker">{t.contact.kicker}</p>
        <h2 id="contacto-title">{t.contact.title}</h2>
        <p className="lede">{t.contact.lead}</p>
        <ul className="contact-blocks">
          <li>
            <a href={`mailto:${SITE.email}`}>
              <ContactGlyph kind="mail" />
              <span>{t.contact.email}</span>
              <strong>{SITE.email}</strong>
            </a>
          </li>
          <li>
            <a href={SITE.github}>
              <ContactGlyph kind="github" />
              <span>{t.contact.github}</span>
              <strong>{SITE.githubHandle}</strong>
            </a>
          </li>
          {hasLinkedIn ? (
            <li>
              <a href={SITE.linkedin}>
                <ContactGlyph kind="linkedin" />
                <span>{t.contact.linkedin}</span>
                <strong>LinkedIn</strong>
              </a>
            </li>
          ) : null}
          <li>
            <div className="contact-static">
              <ContactGlyph kind="pin" />
              <span>{t.about.facts[0][0]}</span>
              <strong>{SITE.location}</strong>
            </div>
          </li>
        </ul>
        <div className="actions">
          <a className="btn btn-ghost" href={CV_HREF} download="andres-escobar-cv.pdf">
            {t.contact.cv}
          </a>
        </div>
        <form className="form contact-form" onSubmit={onSubmit} noValidate>
          <input
            className="hp-field"
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <label className="field">
            <span>{t.contact.name}</span>
            <input name="name" type="text" autoComplete="name" maxLength={120} required />
          </label>
          <label className="field">
            <span>{t.contact.email}</span>
            <input name="email" type="email" autoComplete="email" maxLength={160} required />
          </label>
          <label className="field">
            <span>{t.contact.message}</span>
            <textarea name="message" maxLength={4000} required />
          </label>
          <button className="btn" type="submit" disabled={sending} aria-busy={sending}>
            {sending ? t.contact.sending : t.contact.send}
          </button>
          <p className="form-note" role="status" data-error={invalid ? "true" : "false"}>
            {note}
          </p>
        </form>
      </div>
    </section>
  );
}

function ContactGlyph({ kind }: { kind: "mail" | "github" | "linkedin" | "pin" }) {
  if (kind === "mail") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  if (kind === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2z"
        />
      </svg>
    );
  }
  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3.5 9h3v12h-3zM10 9h2.9v1.64h.04A3.18 3.18 0 0 1 15.8 9c3.06 0 3.62 2.01 3.62 4.63V21h-3v-6.3c0-1.5-.03-3.43-2.09-3.43-2.09 0-2.41 1.63-2.41 3.32V21H9V9z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="10" r="2.2" fill="currentColor" />
    </svg>
  );
}
