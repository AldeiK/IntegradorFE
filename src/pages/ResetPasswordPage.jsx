import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { resetPassword, verifyResetCode } from '../services/api';

export default function ResetPasswordPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState(location.state?.email || '');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (password !== passwordConfirmation) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    try {
      await verifyResetCode({
        email,
        code,
      });

      const data = await resetPassword({
        email,
        code,
        password,
        password_confirmation: passwordConfirmation,
      });

      setMessage(data.message);

      setTimeout(() => {
        navigate('/login');
      }, 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo restablecer la contraseña.');
    }
  };

  return (
    <div className="auth-page fade-in">
      <div className="auth-card">
        <h2>Restablecer contraseña</h2>
        <p>Ingresa el código de 6 dígitos y tu nueva contraseña.</p>

        <form onSubmit={submit} className="auth-form">
          <label>Correo</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Código</label>
          <input
            type="text"
            maxLength="6"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />

          <label>Nueva contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Confirmar contraseña</label>
          <input
            type="password"
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            required
          />

          {message && <p className="success-text">{message}</p>}
          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn btn-primary">
            Guardar contraseña
          </button>
        </form>

        <div className="auth-links">
          <Link to="/login">Volver al login</Link>
        </div>
      </div>
    </div>
  );
}