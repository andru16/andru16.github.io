import { jobs } from "../content";
import { useI18n } from "../i18n";

const MARKS = ["MZ", "CG", "EA", "PE"] as const;
const TONES = ["violet", "sage", "emerald", "amber"] as const;

export function Experience() {
  const { t, lang } = useI18n();

  return (
    <section className="section reveal band" id="experiencia" aria-labelledby="experiencia-title">
      <div className="wrap">
        <p className="kicker">{t.experience.kicker}</p>
        <h2 id="experiencia-title">{t.experience.title}</h2>
        <p className="lede">{t.experience.lead}</p>
        <ol className="timeline">
          {jobs.map((job, index) => (
            <li key={job.place} className={`tone-${TONES[index] ?? "amber"}`}>
              <p className="when">{job.when[lang]}</p>
              <div className="job-body">
                <span className="job-mark" aria-hidden="true">
                  {MARKS[index] ?? "AE"}
                </span>
                <div>
                <h3>{job.role[lang]}</h3>
                <p className="place">{job.place}</p>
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
