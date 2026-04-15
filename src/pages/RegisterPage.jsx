import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
  });

  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    const payload = {
      name: form.name,
      username: form.username,
      email: form.email,
      password: form.password,
      password_confirmation: form.confirmPassword,
      role: form.role,
    };

    const result = await register(payload);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="auth-page fade-in">
      <div className="auth-card">
        <h2>Registro</h2>
        <p>Crea tu cuenta y elige el rol permitido.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>Nombre completo</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            required
          />

          <label>Usuario</label>
          <input
            type="text"
            value={form.username}
            onChange={(e) => handleChange('username', e.target.value)}
            required
          />

          <label>Correo</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            required
          />

          <label>Rol</label>
          <select
            value={form.role}
            onChange={(e) => handleChange('role', e.target.value)}
          >
            <option value="student">Estudiante</option>
            <option value="teacher">Profesor</option>
          </select>

          <label>Contraseña</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => handleChange('password', e.target.value)}
            required
          />

          <label>Confirmar contraseña</label>
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            required
          />

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn btn-primary">
            Registrarse
          </button>
        </form>

        <div className="auth-links">
          <Link to="/login">Ya tengo cuenta</Link>
        </div>
      </div>
    </div>
  );
}