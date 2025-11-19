import { Bell, User } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Icon from './Icon';
import Modal from './ui/Modal';

interface NavbarProps {
  userName: string;
  userRole: string;
}

export default function Navbar({ userName, userRole }: NavbarProps) {
  const { signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Bienvenido, {userName} 👋</h2>
          <p className="text-sm text-gray-500 mt-1">Último incidente registrado: Falta grave en 2° Medio A.</p>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors" aria-label="Notificaciones">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{userName}</p>
              <p className="text-xs text-gray-500">{userRole}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <User size={20} className="text-blue-700" />
            </div>
          </div>

          <>
            <button
              onClick={() => setShowLogoutModal(true)}
              disabled={loading}
              aria-label="Cerrar sesión"
              title="Cerrar sesión"
              className={`flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Icon name="logout" size={18} />
              <span className="text-sm">Salir</span>
            </button>

            <Modal open={showLogoutModal} onClose={() => setShowLogoutModal(false)} title="Confirmar cierre de sesión" maxWidth="max-w-md">
              <div className="space-y-4">
                <p className="text-sm text-gray-700">¿Estás seguro que deseas cerrar sesión?</p>
                <div className="flex justify-end gap-3">
                  <button onClick={() => setShowLogoutModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg">Cancelar</button>
                  <button
                    onClick={async () => {
                      setLoading(true);
                      try {
                        await signOut();
                        setShowLogoutModal(false);
                      } finally {
                        setLoading(false);
                      }
                    }}
                    disabled={loading}
                    className={`px-4 py-2 rounded-lg text-white ${loading ? 'bg-gray-300 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'}`}
                  >
                    {loading ? 'Saliendo...' : 'Cerrar sesión'}
                  </button>
                </div>
              </div>
            </Modal>
          </>
        </div>
      </div>
    </header>
  );
}
