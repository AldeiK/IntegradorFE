import { useMemo, useState } from 'react';

function pickColorQuestion() {
  const colors = [
    { name: 'Rojo', value: '#ef4444' },
    { name: 'Azul', value: '#3b82f6' },
    { name: 'Verde', value: '#22c55e' },
    { name: 'Amarillo', value: '#eab308' },
  ];
  const target = colors[Math.floor(Math.random() * colors.length)];
  return { colors, target };
}

function pickCountQuestion() {
  const amount = Math.floor(Math.random() * 5) + 3;
  return { amount };
}

function normalizeActivityType(title) {
  const lower = title.toLowerCase();
  if (lower.includes('color')) return 'colors';
  if (lower.includes('contar')) return 'count';
  if (lower.includes('clasificación') || lower.includes('clasificar')) return 'classification';
  if (lower.includes('secuencia')) return 'sequence';
  return 'generic';
}

export default function ActivityRenderer({ activityTitle, onSolved }) {
  const type = useMemo(() => normalizeActivityType(activityTitle), [activityTitle]);
  const [feedback, setFeedback] = useState('');
  const [done, setDone] = useState(false);
  const colorQuestion = useMemo(() => pickColorQuestion(), []);
  const countQuestion = useMemo(() => pickCountQuestion(), []);

  const complete = (ok) => {
    setFeedback(ok ? '¡Muy bien!' : 'Intenta otra vez');
    if (ok && !done) {
      setDone(true);
      onSolved();
    }
  };

  if (type === 'colors') {
    return (
      <div className="interactive-box">
        <p>Selecciona el color <strong>{colorQuestion.target.name}</strong>.</p>
        <div className="choice-grid">
          {colorQuestion.colors.map((color) => (
            <button
              key={color.name}
              className="color-choice"
              style={{ backgroundColor: color.value }}
              onClick={() => complete(color.name === colorQuestion.target.name)}
            />
          ))}
        </div>
        <p>{feedback}</p>
      </div>
    );
  }

  if (type === 'count') {
    return (
      <div className="interactive-box">
        <p>¿Cuántas estrellas ves?</p>
        <div className="stars-row">{'⭐'.repeat(countQuestion.amount)}</div>
        <div className="choice-grid small-grid">
          {[...Array(10)].map((_, i) => (
            <button key={i + 1} className="answer-btn" onClick={() => complete(i + 1 === countQuestion.amount)}>
              {i + 1}
            </button>
          ))}
        </div>
        <p>{feedback}</p>
      </div>
    );
  }

  if (type === 'classification') {
    const examples = [
      { label: '🍎', group: 'Fruta' },
      { label: '🥕', group: 'Verdura' },
      { label: '🍌', group: 'Fruta' },
      { label: '🥦', group: 'Verdura' },
    ];

    return (
      <div className="interactive-box">
        <p>Presiona solo las <strong>frutas</strong>.</p>
        <div className="choice-grid">
          {examples.map((item, index) => (
            <button
              key={`${item.label}-${index}`}
              className="answer-btn"
              onClick={() => complete(item.group === 'Fruta')}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p>{feedback}</p>
      </div>
    );
  }

  if (type === 'sequence') {
    const expected = 'Rojo';
    const options = ['Rojo', 'Azul', 'Verde'];
    return (
      <div className="interactive-box">
        <p>Completa la secuencia: Azul - Rojo - Azul - ?</p>
        <div className="choice-grid small-grid">
          {options.map((option) => (
            <button key={option} className="answer-btn" onClick={() => complete(option === expected)}>
              {option}
            </button>
          ))}
        </div>
        <p>{feedback}</p>
      </div>
    );
  }

  return (
    <div className="interactive-box">
      <p><strong>{activityTitle}</strong></p>
      <p>Esta actividad quedó como plantilla dinámica para que puedas conectar el minijuego real.</p>
      <button className="primary-btn" onClick={() => complete(true)}>Marcar como completada</button>
      <p>{feedback}</p>
    </div>
  );
}
