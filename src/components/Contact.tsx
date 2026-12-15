import { useState, type FormEvent } from "react";
import { CV_HREF, SITE, hasLinkedIn } from "../config";
import { useI18n } from "../i18n";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { t } = useI18n();
  const [note, setNote] = useState("");
  const [invalid, setInvalid] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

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

    const subject = encodeURIComponent(`${t.contact.subject} — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    setInvalid(false);
    setNote(`${t.contact.sent} ${SITE.email}.`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="section reveal" id="contacto" aria-labelledby="contacto-title">
      <div className="wrap contact-grid">
        <div>
          <p className="kicker">{t.contact.kicker}</p>
          <h2 id="contacto-title">{t.contact.title}</h2>
          <p className="lede">{t.contact.lead}</p>
          <a className="mail" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          <div className="contact-links">
            <a className="btn btn-ghost" href={SITE.github}>
              {t.contact.github}
            </a>
            {hasLinkedIn ? (
              <a className="btn btn-ghost" href={SITE.linkedin}>
                {t.contact.linkedin}
              </a>
            ) : null}
            <a className="btn btn-ghost" href={CV_HREF} download="andres-escobar-cv.pdf">
              {t.contact.cv}
            </a>
          </div>
        </div>
        <form className="form" onSubmit={onSubmit} noValidate>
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
          <button className="btn" type="submit">
            {t.contact.send}
          </button>
          <p className="form-note" role="status" data-error={invalid ? "true" : "false"}>
            {note}
          </p>
        </form>
      </div>
    </section>
  );
}
