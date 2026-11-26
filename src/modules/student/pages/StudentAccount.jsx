import { LogOut, Mail, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../app/hooks/useAuth.js';
import StudentShell from '../components/StudentShell.jsx';

// Text values: same card as the numeric stats, sized for names and emails.
const VALUE_STYLE = { fontSize: '17px', letterSpacing: '-.3px', overflowWrap: 'anywhere' };

/** Mi cuenta: profile data returned by the server for the signed-in student. */
export default function StudentAccount() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const signOut = async () => {
    await logout();
    navigate('/alumnos', { replace: true });
  };

  return (
    <StudentShell>
      {(student) => (
        <>
          <header className="kd-header">
            <div style={{ minWidth: 0 }}>
              <h1 className="kd-title">Mi cuenta</h1>
              <p className="kd-subtitle">Tu cuenta de Katedra Alumnos está activa.</p>
            </div>
          </header>
          <div className="kd-content">
            <section className="kd-stats" aria-label="Tus datos">
              <div className="kd-stat">
                <div className="kd-stat-head">
                  <span className="kd-stat-icon" aria-hidden="true"><UserRound size={21} /></span>
                  <span className="kd-stat-label">Nombre</span>
                </div>
                <div className="kd-stat-value"><strong style={VALUE_STYLE}>{student.nombre}</strong></div>
              </div>
              <div className="kd-stat">
                <div className="kd-stat-head">
                  <span className="kd-stat-icon" data-tone="sky" aria-hidden="true"><Mail size={21} /></span>
                  <span className="kd-stat-label">Correo</span>
                </div>
                <div className="kd-stat-value"><strong style={VALUE_STYLE}>{student.email}</strong></div>
              </div>
            </section>
            <div>
              <button type="button" className="kd-button" onClick={signOut}>
                <LogOut size={16} aria-hidden="true" />
                Cerrar sesión
              </button>
            </div>
          </div>
        </>
      )}
    </StudentShell>
  );
}
