import { FileText, CheckCircle, XCircle, AlertTriangle, Plus } from 'lucide-react';
import MetricCard from './MetricCard';
import { Incident } from '../types';

interface DashboardProps {
  onNewIncident: () => void;
}

export default function Dashboard({ onNewIncident }: DashboardProps) {
  const recentIncidents: Incident[] = [
    { id: '1', date: '2025-10-22', student: 'Juan Pérez', course: '2° Medio A', type: 'grave', description: 'Falta de respeto al docente', status: 'activo', assignedTo: 'Encargado' },
    { id: '2', date: '2025-10-21', student: 'María González', course: '1° Medio B', type: 'leve', description: 'Atraso reiterado', status: 'cerrado', assignedTo: 'Inspector' },
    { id: '3', date: '2025-10-20', student: 'Pedro Silva', course: '3° Medio C', type: 'gravísima', description: 'Agresión física', status: 'activo', assignedTo: 'Coordinador' },
    { id: '4', date: '2025-10-19', student: 'Ana Martínez', course: '2° Medio A', type: 'leve', description: 'Uniforme incompleto', status: 'cerrado', assignedTo: 'Inspector' },
  ];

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

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard label="Total de Incidentes" value={156} icon={FileText} color="blue" />
        <MetricCard label="Casos Activos" value={23} icon={AlertTriangle} color="yellow" />
        <MetricCard label="Casos Cerrados" value={133} icon={CheckCircle} color="green" />
        <MetricCard label="Faltas Gravísimas" value={8} icon={XCircle} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Estadísticas por Tipo de Falta</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Faltas Leves</span>
                <span className="font-medium text-gray-900">89 (57%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-blue-600 h-3 rounded-full" style={{ width: '57%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Faltas Graves</span>
                <span className="font-medium text-gray-900">59 (38%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-orange-500 h-3 rounded-full" style={{ width: '38%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Faltas Gravísimas</span>
                <span className="font-medium text-gray-900">8 (5%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-red-600 h-3 rounded-full" style={{ width: '5%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 text-white shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Acción Rápida</h3>
          <p className="text-blue-100 mb-6 text-sm">Registra un nuevo incidente escolar de forma rápida y eficiente.</p>
          <button
            onClick={onNewIncident}
            className="w-full bg-white text-blue-700 px-4 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            Registrar Nuevo Incidente
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Incidentes Recientes</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Alumno</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Curso</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo de Falta</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asignado a</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentIncidents.map((incident) => (
                <tr key={incident.id} className="hover:bg-gray-50 cursor-pointer transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{incident.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{incident.student}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{incident.course}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={getTypeBadge(incident.type)}>{incident.type}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={getStatusBadge(incident.status)}>{incident.status}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{incident.assignedTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
