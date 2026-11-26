import { GraduationCap, House, UserRound } from 'lucide-react';
import ResponsiveSidebar from '../../../app/components/ResponsiveSidebar.jsx';
import { useThemeStore } from '../../../app/store/useThemeStore.js';
import { useStudentProfile } from '../hooks/useStudentProfile.js';
import '../../../app/components/dashboardShell.css';

const NAVIGATION_ITEMS = [
  {
    name: 'Inicio',
    path: '/alumnos/panel',
    icon: <House size={20} aria-hidden="true" />,
  },
  {
    name: 'Mis clases',
    path: '/alumnos/clases',
    icon: <GraduationCap size={20} aria-hidden="true" />,
  },
  {
    name: 'Mi cuenta',
    path: '/alumnos/mi-cuenta',
    icon: <UserRound size={20} aria-hidden="true" />,
  },
];

function PanelFrame({ children }) {
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  return (
    <div className="kd-root" data-accent="violet" data-theme={isDarkMode ? 'dark' : 'light'}>
      {children}
    </div>
  );
}

/**
 * Student panel frame: the teacher dashboard shell (dashboardShell.css + ResponsiveSidebar)
 * with the violet accent. Validates the student profile before rendering any page.
 * `children` is a render function that receives the validated student.
 */
export default function StudentShell({ children }) {
  const { student, loading, error, retry } = useStudentProfile();

  if (loading) {
    return (
      <PanelFrame>
        <main id="contenido" className="kd-state">
          <div className="kd-state-card" role="status">
            <span className="kd-spinner" aria-hidden="true" />
            Cargando tus datos…
          </div>
        </main>
      </PanelFrame>
    );
  }

  if (error || !student) {
    return (
      <PanelFrame>
        <main id="contenido" className="kd-state">
          <div className="kd-state-card" role="alert">
            <p style={{ margin: 0 }}>{error || 'No se pudo validar tu sesión de alumno.'}</p>
            <button type="button" onClick={retry} className="kd-button">
              Reintentar
            </button>
          </div>
        </main>
      </PanelFrame>
    );
  }

  return (
    <PanelFrame>
      <ResponsiveSidebar
        navigationItems={NAVIGATION_ITEMS}
        homePath="/alumnos/panel"
        logoutPath="/alumnos"
        brandSuffix="Alumnos"
      />
      <main id="contenido" className="kd-main">
        {children(student)}
      </main>
    </PanelFrame>
  );
}

export function ClassesEmptyState() {
  return (
    <div className="kd-empty">
      <span className="kd-empty-icon" aria-hidden="true"><GraduationCap size={24} /></span>
      <p className="kd-empty-title">Aún no tienes clases</p>
      <p className="kd-empty-text">Cuando tu profesor te agregue a una clase, aparecerá aquí con sus materiales y entregas.</p>
    </div>
  );
}
