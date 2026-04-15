import { Link, useParams } from "react-router-dom";
import { levelsData } from "../data/levels";

export default function LessonsPage() {
  const { levelCode } = useParams();
  const level = levelsData[levelCode] || levelsData.PK;

  return (
    <section className="page-shell">
      <div className="page-header">
        <h2 className="page-title">{level.title}</h2>
        <p className="page-subtitle">{level.description}</p>
        <div className="page-meta">{level.activities.length} actividades disponibles</div>
      </div>

      <div className="lesson-list-wrap">
        <div className="lesson-list">
          {level.activities.map((activity, index) => (
            <article className="lesson-row" key={activity.id}>
              <div className="lesson-row-left">
                <h3 className="lesson-row-title">{activity.title}</h3>
                <p className="lesson-row-desc">
                  Dificultad: <strong>{activity.difficulty}</strong>
                </p>
              </div>

              <div className="lesson-row-right">
                <div className="lesson-index">{index + 1}</div>
                <Link
                  to={`/activity/${level.code}/${activity.id}`}
                  className="btn btn-primary"
                >
                  Comenzar
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}