import { CheckCircle, FileText, UserCheck, Download, MessageSquare } from 'lucide-react';
import { Incident } from '../types';

interface BitacoraProps {
  incident?: Incident | null;
}

export default function Bitacora({ incident }: BitacoraProps) {
  const timeline = [
    { id: '1', date: `${incident?.date ?? '2025-10-22'} 09:30`, action: 'Incidente Creado', user: 'Inspector Juan Pérez', description: incident ? incident.description : 'Falta de respeto al docente registrada', icon: FileText, color: 'blue' },
    { id: '2', date: '2025-10-22 10:15', action: 'Derivado a Convivencia', user: 'Inspector Juan Pérez', description: 'Caso derivado para seguimiento', icon: UserCheck, color: 'yellow' },
    { id: '3', date: '2025-10-22 14:20', action: 'Entrevista Realizada', user: 'Encargado María López', description: 'Entrevista con el estudiante completada', icon: MessageSquare, color: 'green' },
    { id: '4', date: '2025-10-23 11:00', action: 'Sanción Aplicada', user: 'Encargado María López', description: 'Suspensión de 2 días aplicada según reglamento', icon: CheckCircle, color: 'green' },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-700',
      yellow: 'bg-yellow-100 text-yellow-700',
      green: 'bg-green-100 text-green-700',
      red: 'bg-red-100 text-red-700',
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Bitácora del Caso {incident ? `#${incident.id}` : '#2023-156'}</h3>
            <p className="text-sm text-gray-500 mt-1">Alumno: {incident?.student ?? 'Juan Pérez'} - {incident?.course ?? '2° Medio A'}</p>
          </div>
          <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium">
            {incident?.status === 'activo' ? 'Caso Activo' : 'Caso Cerrado'}
          </span>
        </div>

        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200"></div>

          <div className="space-y-8">
            {timeline.map((event) => {
              const Icon = event.icon;
              return (
                <div key={event.id} className="relative flex gap-4">
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${getColorClasses(event.color)} z-10`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex-1 bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{event.action}</h4>
                      <span className="text-xs text-gray-500">{event.date}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                    <p className="text-xs text-gray-500">Por: {event.user}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-4">Archivos Adjuntos</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText size={20} className="text-blue-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">entrevista_{incident?.student ? incident.student.toLowerCase().replace(/\s+/g, '_') : 'juan_perez'}.pdf</p>
                  <p className="text-xs text-gray-500">245 KB</p>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-700">
                <Download size={18} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText size={20} className="text-blue-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">testimonio_docente.pdf</p>
                  <p className="text-xs text-gray-500">189 KB</p>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-700">
                <Download size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Agregar Comentario</label>
          <textarea
            rows={3}
            placeholder="Añada observaciones o comentarios adicionales..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          ></textarea>
          <div className="flex gap-3 mt-3">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Agregar Comentario
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2">
              <CheckCircle size={18} />
              Finalizar Caso
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
