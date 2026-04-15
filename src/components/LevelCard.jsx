export default function LevelCard({ level, onOpen }) {
  return (
    <article className="level-card" onClick={() => onOpen(level.code)}>
      <div>
        <h3>{level.title}</h3>
        <p>{level.description}</p>
      </div>
      <div className="level-meta">
        <span>{level.lessons} lecciones</span>
        <button className="pill-btn">Entrar</button>
      </div>
    </article>
  );
}
