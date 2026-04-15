import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LessonsPage from "./pages/LessonsPage";
import ActivityPage from "./pages/ActivityPage";
import LiveFeedPage from "./pages/LiveFeedPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminPage from "./pages/AdminPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import { useAuth } from "./contexts/AuthContext";
import "./App.css";

function Layout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell fade-in">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-dot"></span>
            <h1>Manubu React</h1>
          </div>

          <nav className="nav-links">
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              Inicio
            </NavLink>

            <NavLink
              to="/lessons/PK"
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              Lecciones
            </NavLink>

            <NavLink
              to="/tiempo-real"
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              Chat
            </NavLink>

            {user?.role === "admin" && (
              <NavLink
                to="/admin"
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              >
                Panel Admin
              </NavLink>
            )}

            <button onClick={logout} className="nav-link nav-button">
              Cerrar sesión
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">{children}</main>
    </div>
  );
}

function ProtectedRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>Cargando...</h2>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/lessons/:levelCode" element={<LessonsPage />} />
        <Route path="/activity/:levelCode/:activityId" element={<ActivityPage />} />
        <Route path="/tiempo-real" element={<LiveFeedPage />} />
        <Route
          path="/admin"
          element={user?.role === "admin" ? <AdminPage /> : <Navigate to="/" replace />}
        />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/*" element={<ProtectedRoutes />} />
      </Routes>
    </BrowserRouter>
  );
}