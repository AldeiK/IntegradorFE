import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="home-hero">
      <div className="hero-card">
        <div className="hero-badge">✨ Plataforma interactiva</div>

        <h2 className="hero-title">
          Bienvenidos a <span>Manubu</span>
        </h2>

        <p className="hero-text">
          Aprende jugando con actividades visuales, niveles por grado y
          ejercicios interactivos inspirados en tu proyecto original.
        </p>

        <div className="hero-actions">
          <Link to="/lessons/PK" className="btn btn-primary">
            ¡Vamos!
          </Link>

          <Link to="/tiempo-real" className="btn btn-secondary">
            Avisos
          </Link>
        </div>
      </div>

      <div className="hero-image-wrap">
        <div className="hero-image-card">
          <img src="/MANUBU.png" alt="Manubu" className="hero-image" />
        </div>
      </div>
    </section>
  );
}