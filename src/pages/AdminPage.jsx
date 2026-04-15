import React, { useEffect, useState } from 'react';
import { backupTotal, backupPartial, listBackups } from '../services/api';

const options = [
  { key: 'users', label: 'Usuarios' },
  { key: 'levels', label: 'Niveles y lecciones' },
  { key: 'courses', label: 'Cursos' },
  { key: 'tasks', label: 'Tareas' },
  { key: 'submissions', label: 'Entregas' },
  { key: 'comments', label: 'Comentarios' },
  { key: 'activity_events', label: 'Eventos de actividad' },
];

export default function AdminPage() {
  const [selected, setSelected] = useState(['users', 'levels']);
  const [message, setMessage] = useState('');
  const [backups, setBackups] = useState([]);

  const loadBackups = async () => {
    try {
      const data = await listBackups();
      setBackups(data);
    } catch {
      setBackups([]);
    }
  };

  useEffect(() => { loadBackups(); }, []);

  const toggle = (collection) => {
    setSelected((prev) => prev.includes(collection) ? prev.filter((item) => item !== collection) : [...prev, collection]);
  };

  const handleTotalBackup = async () => {
    try {
      const response = await backupTotal();
      setMessage(response.message);
      loadBackups();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error al realizar respaldo total.');
    }
  };

  const handlePartialBackup = async () => {
    try {
      const response = await backupPartial(selected);
      setMessage(response.message);
      loadBackups();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error al realizar respaldo parcial.');
    }
  };

  return (
    <section className="live-wrap fade-in">
      <div className="live-card">
        <h2 className="live-title">Panel de administrador</h2>
        <p className="live-subtitle">Gestiona respaldos JSON de MongoDB Atlas y verifica los últimos archivos exportados.</p>

        <div className="answer-grid">
          {options.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`option-card ${selected.includes(item.key) ? 'selected-option' : ''}`}
              onClick={() => toggle(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="activity-actions">
          <button onClick={handleTotalBackup} className="btn btn-primary">Respaldo total</button>
          <button onClick={handlePartialBackup} className="btn btn-secondary">Respaldo parcial</button>
        </div>

        {message && <div className="activity-feedback success">{message}</div>}

        <div className="live-feed">
          {backups.map((backup) => (
            <div className="live-item" key={backup._id || backup.id}>
              <strong>{backup.type}</strong>
              <div>{backup.file_path}</div>
              <div>Colecciones: {(backup.collections || []).join(', ')}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
