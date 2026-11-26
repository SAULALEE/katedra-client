import { ClipboardCheck, GraduationCap, MessageSquareText } from 'lucide-react';
import StudentShell, { ClassesEmptyState } from '../components/StudentShell.jsx';

// Real counters arrive with the class API; until then they stay at zero (no invented data).
const STATS = [
  { label: 'Clases', value: 0, hint: 'inscritas', icon: GraduationCap },
  { label: 'Entregas', value: 0, hint: 'pendientes', icon: ClipboardCheck, tone: 'sky' },
  { label: 'Retroalimentación', value: 0, hint: 'sin leer', icon: MessageSquareText, tone: 'amber' },
];

/** Inicio: welcome page of the student panel. */
export default function StudentPanel() {
  return (
    <StudentShell>
      {(student) => (
        <>
          <header className="kd-header">
            <div style={{ minWidth: 0 }}>
              <h1 className="kd-title">Bienvenido a Katedra, {student.nombre.split(' ')[0]}</h1>
              <p className="kd-subtitle">Aquí verás tus clases, entregas y retroalimentación.</p>
            </div>
          </header>

          <div className="kd-content">
            <section className="kd-stats" aria-label="Resumen">
              {STATS.map(({ label, value, hint, icon: Icon, tone }) => (
                <div key={label} className="kd-stat">
                  <div className="kd-stat-head">
                    <span className="kd-stat-icon" data-tone={tone} aria-hidden="true"><Icon size={21} /></span>
                    <span className="kd-stat-label">{label}</span>
                  </div>
                  <div className="kd-stat-value"><strong>{value}</strong><span>{hint}</span></div>
                </div>
              ))}
            </section>

            <section aria-labelledby="kd-classes-title">
              <div className="kd-section-head">
                <h2 id="kd-classes-title" className="kd-section-title">Mis clases</h2>
                <span className="kd-chip">0</span>
              </div>
              <ClassesEmptyState />
            </section>
          </div>
        </>
      )}
    </StudentShell>
  );
}
