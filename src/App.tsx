import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import IncidentForm from './components/IncidentForm';
import StudentHistory from './components/StudentHistory';
import AIAssistant from './components/AIAssistant';
import Incidents from './components/Incidents';
import Estadisticas from './components/Estadisticas';
import Configuracion from './components/Configuracion';
import Login from './components/Login';
import { useAuth } from './contexts/AuthContext';

function App() {
  const { user, profile, loading } = useAuth();
  const [activeView, setActiveView] = useState('dashboard');
  const [showIncidentForm, setShowIncidentForm] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    return <Login />;
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onNewIncident={() => setShowIncidentForm(true)} />;
      case 'incidents':
        return <Incidents onNewIncident={() => setShowIncidentForm(true)} />;
      case 'historial':
        return <StudentHistory />;
      case 'reglamento':
        return <AIAssistant />;
      case 'estadisticas':
        return <Estadisticas />;
      case 'configuracion':
        return <Configuracion />;
      default:
        return <Dashboard onNewIncident={() => setShowIncidentForm(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      <div className="flex-1">
        <Navbar userName={profile.full_name} userRole={profile.role} />

        <main className="p-6">
          {renderView()}
        </main>
      </div>

      {showIncidentForm && <IncidentForm onClose={() => setShowIncidentForm(false)} />}
    </div>
  );
}

export default App;
