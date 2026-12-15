import { SITE } from "../config";
import { useI18n } from "../i18n";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          © {new Date().getFullYear()} {SITE.name}
        </p>
        <p>
          <a href={SITE.github}>GitHub</a>
          {" · "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          {" · "}
          {t.footer}
        </p>
      </div>
    </footer>
  );
}
