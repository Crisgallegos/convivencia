import { useState, useEffect } from 'react';
import { Search, Filter, Plus, Eye, MoreVertical, Calendar, User, BookOpen } from 'lucide-react';
import Modal from './ui/Modal';
import Bitacora from './Bitacora';
import { loadIncidents, saveIncidents } from '../lib/localStorage';
import { Incident } from '../types';

interface IncidentsProps {
  onNewIncident: () => void;
  onViewBitacora?: () => void;
}

export default function Incidents(props: IncidentsProps) {
  const { onNewIncident } = props;
  const [showBitacoraModal, setShowBitacoraModal] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [incidents, setIncidents] = useState<Incident[]>([
    { id: '1', date: '2025-10-22', student: 'Juan Pérez', course: '2° Medio A', type: 'grave', description: 'Falta de respeto al docente', status: 'activo', assignedTo: 'Encargado' },
    { id: '2', date: '2025-10-21', student: 'María González', course: '1° Medio B', type: 'leve', description: 'Atraso reiterado', status: 'cerrado', assignedTo: 'Inspector' },
    { id: '3', date: '2025-10-20', student: 'Pedro Silva', course: '3° Medio C', type: 'gravísima', description: 'Agresión física', status: 'activo', assignedTo: 'Coordinador' },
    { id: '4', date: '2025-10-19', student: 'Ana Martínez', course: '2° Medio A', type: 'leve', description: 'Uniforme incompleto', status: 'cerrado', assignedTo: 'Inspector' },
    { id: '5', date: '2025-10-18', student: 'Carlos Rojas', course: '4° Medio A', type: 'grave', description: 'Uso de celular en clase', status: 'activo', assignedTo: 'Encargado' },
    { id: '6', date: '2025-10-17', student: 'Sofía López', course: '1° Medio A', type: 'leve', description: 'No traer materiales', status: 'cerrado', assignedTo: 'Inspector' },
    { id: '7', date: '2025-10-16', student: 'Diego Vargas', course: '3° Medio B', type: 'grave', description: 'Copiar en evaluación', status: 'activo', assignedTo: 'Encargado' },
    { id: '8', date: '2025-10-15', student: 'Valentina Muñoz', course: '2° Medio C', type: 'gravísima', description: 'Acoso escolar', status: 'activo', assignedTo: 'Coordinador' },
    { id: '9', date: '2025-10-14', student: 'Matías Torres', course: '1° Medio C', type: 'leve', description: 'Salir sin autorización', status: 'cerrado', assignedTo: 'Inspector' },
    { id: '10', date: '2025-10-13', student: 'Camila Soto', course: '4° Medio B', type: 'grave', description: 'Falta grave reiterada', status: 'cerrado', assignedTo: 'Encargado' },
  ]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Incident>>({});
  
  

  // cargar incidents desde localStorage si existen
  useEffect(() => {
    const stored = loadIncidents();
    if (stored && Array.isArray(stored) && stored.length > 0) {
      setIncidents(stored);
    }
  }, []);

  // persistir cambios de incidents automáticamente
  useEffect(() => {
    try {
      saveIncidents(incidents);
    } catch {
      // ignore
    }
  }, [incidents]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('todos');
  const [filterStatus, setFilterStatus] = useState('todos');

  

  const getStatusBadge = (status: string) => {
    return status === 'activo'
      ? 'bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium'
      : 'bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium';
  };

  const getTypeBadge = (type: string) => {
    const colors = {
      leve: 'bg-blue-100 text-blue-800',
      grave: 'bg-orange-100 text-orange-800',
      gravísima: 'bg-red-100 text-red-800',
    };
    return `${colors[type as keyof typeof colors]} px-3 py-1 rounded-full text-xs font-medium`;
  };

  const filteredIncidents = incidents.filter(incident => {
    const matchesSearch = incident.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.description.toLowerCase().includes(searchTerm.toLowerCase());
  const matchesType = filterType === 'todos' || incident.type === filterType;
  const matchesStatus = filterStatus === 'todos' || incident.status === filterStatus;

    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestión de Incidentes</h2>
          <p className="text-sm text-gray-500 mt-1">Administra y consulta todos los incidentes registrados</p>
        </div>
        <button
          onClick={onNewIncident}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 shadow-sm"
        >
          <Plus size={20} />
          Nuevo Incidente
        </button>
      </div>

      <Modal open={showBitacoraModal} onClose={() => setShowBitacoraModal(false)} title="Bitácora del incidente" maxWidth="max-w-4xl">
        <Bitacora incident={selectedIncident} />
      </Modal>

      <Modal open={showEditModal} onClose={() => setShowEditModal(false)} title="Editar Incidente" maxWidth="max-w-2xl">
        {/** simple validation: alumno, curso y fecha son requeridos */}
        <form onSubmit={(e) => { e.preventDefault();
              if (!editForm?.id) return; 
              if (!editForm.student || !editForm.course || !editForm.date) return;
              setIncidents(prev => prev.map(it => it.id === editForm.id ? ({ ...(it), ...(editForm as Incident) }) : it));
              setShowEditModal(false);
            }} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Alumno</label>
                  <input
                    value={editForm.student ?? ''}
                    onChange={(e) => setEditForm(prev => ({ ...prev, student: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Curso</label>
                  <input
                    value={editForm.course ?? ''}
                    onChange={(e) => setEditForm(prev => ({ ...prev, course: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Fecha</label>
                  <input
                    type="date"
                    value={editForm.date ?? ''}
                    onChange={(e) => setEditForm(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Tipo</label>
                  <select value={editForm.type ?? 'leve'} onChange={(e) => setEditForm(prev => ({ ...prev, type: e.target.value as Incident['type'] }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option value="leve">Leve</option>
                    <option value="grave">Grave</option>
                    <option value="gravísima">Gravísima</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Estado</label>
                  <select value={editForm.status ?? 'activo'} onChange={(e) => setEditForm(prev => ({ ...prev, status: e.target.value as Incident['status'] }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option value="activo">Activo</option>
                    <option value="cerrado">Cerrado</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Asignado a</label>
                <input value={editForm.assignedTo ?? ''} onChange={(e) => setEditForm(prev => ({ ...prev, assignedTo: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Descripción</label>
                <textarea value={editForm.description ?? ''} onChange={(e) => setEditForm(prev => ({ ...prev, description: e.target.value }))} rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
              </div>

              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setShowEditModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg">Cancelar</button>
                <button
                  type="submit"
                  disabled={!editForm.student || !editForm.course || !editForm.date}
                  className={`px-4 py-2 rounded-lg text-white ${!editForm.student || !editForm.course || !editForm.date ? 'bg-gray-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                >
                  Guardar
                </button>
              </div>
            </form>
      </Modal>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar por alumno, curso o descripción..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white cursor-pointer"
              >
                <option value="todos">Todos los tipos</option>
                <option value="leve">Leve</option>
                <option value="grave">Grave</option>
                <option value="gravísima">Gravísima</option>
              </select>
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white cursor-pointer"
            >
              <option value="todos">Todos los estados</option>
              <option value="activo">Activos</option>
              <option value="cerrado">Cerrados</option>
            </select>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            Mostrando <span className="font-semibold">{filteredIncidents.length}</span> de <span className="font-semibold">{incidents.length}</span> incidentes
          </p>
          <div className="flex gap-2">
            <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              Exportar Excel
            </button>
            <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              Exportar PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {filteredIncidents.map((incident) => (
            <div
              key={incident.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-white"
            >
              <div className="grid grid-cols-[64px_1fr_auto] gap-4 items-start">
                {/* Avatar / basic info */}
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                    <User size={24} className="text-blue-700" />
                  </div>
                  <span className="text-xs text-gray-500 mt-2">{incident.date}</span>
                </div>

                {/* Main details */}
                <div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">{incident.student}</h3>
                      <p className="text-sm text-gray-500">{incident.course}</p>
                    </div>
                    <div className="hidden md:flex items-center gap-2">
                      <span className={getTypeBadge(incident.type)}>{incident.type}</span>
                      <span className={getStatusBadge(incident.status)}>{incident.status}</span>
                    </div>
                  </div>

                  <div className="mt-3 text-sm text-gray-700 mb-3">
                    <span className="font-medium">Descripción:</span>
                    <p className="mt-1 text-sm text-gray-700 max-w-none">{incident.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{incident.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User size={16} />
                      <span>Asignado: {incident.assignedTo}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col items-end justify-between">
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => {
                        setSelectedIncident(incident);
                        setShowBitacoraModal(true);
                      }}
                      className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2"
                    >
                      <Eye size={16} />
                      Ver
                    </button>
                    <button
                      onClick={() => {
                        setSelectedIncident(incident);
                        setEditForm({ ...incident });
                        setShowEditModal(true);
                      }}
                      className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium flex items-center gap-2"
                    >
                      <BookOpen size={16} />
                      Editar
                    </button>
                  </div>

                  <button className="text-gray-400 hover:text-gray-600 p-2 mt-2">
                    <MoreVertical size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredIncidents.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={32} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No se encontraron incidentes</h3>
            <p className="text-gray-600">Intenta ajustar los filtros de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  );
}
