import { Link, useParams } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { levelsData } from "../data/levels";
import {
  trackActivityStarted,
  trackActivityCompleted,
} from "../services/api";

function DifficultyBadge({ value }) {
  const className =
    value === "Fácil"
      ? "difficulty easy"
      : value === "Media"
      ? "difficulty medium"
      : "difficulty hard";

  return <span className={className}>{value}</span>;
}

export default function ActivityPage() {
  const { levelCode, activityId } = useParams();
  const level = levelsData[levelCode] || levelsData.PK;

  const activity = useMemo(() => {
    return (
      level.activities.find((item) => String(item.id) === String(activityId)) ||
      level.activities[0]
    );
  }, [level, activityId]);

  const [message, setMessage] = useState("");
  const [isCorrect, setIsCorrect] = useState(null);
  const [trackingError, setTrackingError] = useState("");
  const startedRef = useRef(false);
  const completedRef = useRef(false);

  useEffect(() => {
    const sendStarted = async () => {
      if (startedRef.current) return;
      startedRef.current = true;
      setTrackingError("");

      try {
        await trackActivityStarted({
          level_code: level.code,
          activity_index: activity.id,
          activity_title: activity.title,
          event_type: "started",
        });
      } catch (error) {
        console.error("Error al registrar inicio de actividad:", error);
        setTrackingError("No se pudo registrar el inicio de la actividad.");
      }
    };

    sendStarted();
  }, [level.code, activity.id, activity.title]);

  const validateAnswer = async (value) => {
    const ok = String(value) === String(activity.correct);

    setIsCorrect(ok);
    setMessage(
      ok
        ? "¡Correcto! Muy bien hecho."
        : "Respuesta incorrecta. Inténtalo otra vez."
    );

    setTrackingError("");

    try {
      await trackActivityCompleted({
        level_code: level.code,
        activity_index: activity.id,
        activity_title: activity.title,
        event_type: ok ? "completed" : "failed",
        is_correct: ok,
        selected_answer: String(value),
        expected_answer: String(activity.correct),
      });

      if (ok) {
        completedRef.current = true;
      }
    } catch (error) {
      console.error("Error al registrar resultado de actividad:", error);
      setTrackingError("No se pudo guardar el resultado de la actividad.");
    }
  };

  const renderActivity = () => {
    switch (activity.type) {
      case "color_pick":
      case "sequence_pattern":
      case "equivalent_fractions":
      case "fractions_add_subtract":
      case "fractions_multiply":
      case "fraction_to_decimal":
      case "simplify_like_terms":
      case "algebra_fractions":
      case "coins_purchase":
      case "measurement":
      case "addition":
      case "subtraction":
      case "missing_number":
      case "place_value":
      case "multiplication":
      case "division":
      case "word_problem_choice":
      case "percentages":
      case "algebra_intro":
      case "linear_equation":
        return (
          <div className="answer-grid">
            {activity.options.map((option) => (
              <button
                key={String(option)}
                type="button"
                className="option-card"
                onClick={() => validateAnswer(option)}
              >
                {option}
              </button>
            ))}
          </div>
        );

      case "count_objects":
        return (
          <>
            <div className="emoji-row">
              {Array.from({ length: activity.count }).map((_, index) => (
                <span key={index} className="emoji-item">
                  {activity.emoji}
                </span>
              ))}
            </div>

            <div className="answer-grid">
              {activity.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  className="option-card"
                  onClick={() => validateAnswer(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </>
        );

      case "sorting":
        return (
          <div className="answer-grid">
            {activity.options.map((option) => (
              <button
                key={option.label}
                type="button"
                className="option-card"
                onClick={() => validateAnswer(option.label)}
              >
                {option.label}
              </button>
            ))}
          </div>
        );

      case "compare_quantities":
        return (
          <>
            <div className="compare-wrap">
              <div className="compare-box">
                <h4>Grupo A</h4>
                <div className="emoji-row">
                  {Array.from({ length: activity.leftCount }).map((_, index) => (
                    <span key={index} className="emoji-item">⭐</span>
                  ))}
                </div>
              </div>

              <div className="compare-box">
                <h4>Grupo B</h4>
                <div className="emoji-row">
                  {Array.from({ length: activity.rightCount }).map((_, index) => (
                    <span key={index} className="emoji-item">⭐</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="answer-grid">
              <button
                type="button"
                className="option-card"
                onClick={() => validateAnswer("left")}
              >
                Grupo A
              </button>

              <button
                type="button"
                className="option-card"
                onClick={() => validateAnswer("right")}
              >
                Grupo B
              </button>
            </div>
          </>
        );

      default:
        return (
          <div className="activity-feedback error">
            Actividad no disponible.
          </div>
        );
    }
  };

  return (
    <section className="activity-wrap">
      <div className="activity-card">
        <div className="activity-header">
          <h2 className="activity-title">
            {level.title} — Actividad {activity.id}
          </h2>
          <p className="activity-subtitle">{activity.title}</p>

          <div className="activity-top-row">
            <DifficultyBadge value={activity.difficulty} />
          </div>
        </div>

        <div className="activity-box">
          <p className="activity-question">{activity.prompt}</p>

          {renderActivity()}

          {message && (
            <div className={`activity-feedback ${isCorrect ? "success" : "error"}`}>
              {message}
            </div>
          )}

          {trackingError && (
            <div className="activity-feedback error">
              {trackingError}
            </div>
          )}
        </div>

        <div className="activity-actions">
          <Link to={`/lessons/${level.code}`} className="btn btn-secondary">
            Volver a lecciones
          </Link>

          <Link
            to={`/activity/${level.code}/${Math.min(activity.id + 1, level.activities.length)}`}
            className="btn btn-primary"
          >
            Siguiente actividad
          </Link>
        </div>
      </div>
    </section>
  );
}