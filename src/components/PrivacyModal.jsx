export default function PrivacyModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>Avisos de privacidad</h2>
        <p>
          En esta plataforma se almacenan preferencias, progreso y eventos de uso
          con fines educativos y de mejora de experiencia.
        </p>
        <p>
          Puedes adaptar este texto al aviso legal final de tu proyecto antes de
          producción.
        </p>
        <button className="primary-btn" onClick={onClose}>Cerrar</button>
      </div>
    </div>
  );
}
