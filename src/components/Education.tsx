import { courses, studies } from "../content";
import { useI18n } from "../i18n";

export function Education() {
  const { t, lang } = useI18n();

  return (
    <section className="section reveal band band-sage" id="formacion" aria-labelledby="formacion-title">
      <div className="wrap">
        <p className="kicker">{t.education.kicker}</p>
        <h2 id="formacion-title">{t.education.title}</h2>
        <div className="edu-grid">
          <div>
            <h3 className="subhead">{t.education.studies}</h3>
            <ul className="edu-list">
              {studies.map((study) => (
                <li className="study edu-card" key={study.title.es}>
                  <p className="when">
                    {t.education.graduated} {study.when}
                  </p>
                  <h3>{study.title[lang]}</h3>
                  <p>{study.place}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="subhead">{t.education.courses}</h3>
            <ul className="course-list">
              {courses.map((course) => (
                <li className="edu-card" key={course.title.es}>
                  <p className="when">{course.when}</p>
                  <h3>{course.title[lang]}</h3>
                  <p>{course.place}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
