import StudentShell, { ClassesEmptyState } from '../components/StudentShell.jsx';

/** Mis clases: lists the student's classes once the class API exists. */
export default function StudentClasses() {
  return (
    <StudentShell>
      {() => (
        <>
          <header className="kd-header">
            <div style={{ minWidth: 0 }}>
              <h1 className="kd-title">Mis clases</h1>
              <p className="kd-subtitle">Las clases a las que te inscriba tu profesor.</p>
            </div>
            <span className="kd-chip">0</span>
          </header>
          <div className="kd-content">
            <ClassesEmptyState />
          </div>
        </>
      )}
    </StudentShell>
  );
}
