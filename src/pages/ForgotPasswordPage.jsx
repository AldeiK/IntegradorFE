import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { forgotPassword } from '../services/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const data = await forgotPassword({ email });
      setMessage(data.message);

      setTimeout(() => {
        navigate('/reset-password', { state: { email } });
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo enviar el código.');
    }
  };

  return (
    <div className="auth-page fade-in">
      <div className="auth-card">
        <h2>Recuperar contraseña</h2>
        <p>Te enviaremos un código de 6 dígitos a tu correo.</p>

        <form onSubmit={submit} className="auth-form">
          <label>Correo</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {message && <p className="success-text">{message}</p>}
          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn btn-primary">
            Enviar código
          </button>
        </form>

        <div className="auth-links">
          <Link to="/login">Volver al login</Link>
        </div>
      </div>
    </div>
  );
}