import { jobs } from "../content";
import { useI18n } from "../i18n";

export function Experience() {
  const { t, lang } = useI18n();

  return (
    <section className="section reveal" id="experiencia" aria-labelledby="experiencia-title">
      <div className="wrap">
        <p className="kicker">{t.experience.kicker}</p>
        <h2 id="experiencia-title">{t.experience.title}</h2>
        <p className="lede">{t.experience.lead}</p>
        <ol className="timeline">
          {jobs.map((job, index) => (
            <li key={job.place}>
              <p className="when">{job.when[lang]}</p>
              <div className="job-body">
                <span className="job-mark" aria-hidden="true">
                  0{index + 1}
                </span>
                <div>
                  <h3>{job.role[lang]}</h3>
                  <p className="place">{job.place}</p>
                  {job.link ? (
                    <a
                      className="btn btn-ghost job-link"
                      href={job.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.experience.viewApp}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  ) : null}
                  <ul className="job-points">
                    {job.points[lang].map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
