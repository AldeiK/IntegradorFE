import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await login({ email, password });
    if (result.success) navigate('/'); else setError(result.error);
  };

  return (
    <div className="auth-page fade-in">
      <div className="auth-card">
        <h2>Iniciar sesión</h2>
        <p>Accede con tu correo y contraseña.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>Correo</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label>Contraseña</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="btn btn-primary">Entrar</button>
        </form>
        <div className="auth-links">
          <Link to="/register">Crear cuenta</Link>
          <Link to="/forgot-password">Recuperar contraseña</Link>
        </div>
      </div>
    </div>
  );
}
