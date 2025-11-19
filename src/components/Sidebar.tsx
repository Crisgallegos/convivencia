import Icon from './Icon';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export default function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' as const },
    { id: 'incidents', label: 'Incidentes', icon: 'file' as const },
    // Bitácora ahora se muestra desde el modal en Incidents. No aparece en el menú.
    { id: 'historial', label: 'Historial del alumno', icon: 'book' as const },
    { id: 'reglamento', label: 'Reglamento (IA)', icon: 'bot' as const },
    { id: 'estadisticas', label: 'Estadísticas', icon: 'chart' as const },
    { id: 'configuracion', label: 'Configuración', icon: 'settings' as const },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <div>
            <h1 className="font-bold text-xl text-gray-900">SICE</h1>
            <p className="text-xs text-gray-500">Sistema de Convivencia</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon name={item.icon} size={20} />
                  <span className="text-sm">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
