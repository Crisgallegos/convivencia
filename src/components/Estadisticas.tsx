import { TrendingUp, TrendingDown, Users, AlertTriangle, Calendar, Download } from 'lucide-react';

export default function Estadisticas() {
  const monthlyData = [
    { month: 'Abril', leve: 12, grave: 8, gravisima: 1 },
    { month: 'Mayo', leve: 15, grave: 6, gravisima: 2 },
    { month: 'Junio', leve: 18, grave: 10, gravisima: 1 },
    { month: 'Julio', leve: 8, grave: 4, gravisima: 0 },
    { month: 'Agosto', leve: 14, grave: 9, gravisima: 2 },
    { month: 'Septiembre', leve: 11, grave: 12, gravisima: 1 },
    { month: 'Octubre', leve: 11, grave: 10, gravisima: 1 },
  ];

  const courseData = [
    { course: '1° Medio A', incidents: 24, percentage: 15 },
    { course: '1° Medio B', incidents: 18, percentage: 11 },
    { course: '2° Medio A', incidents: 32, percentage: 21 },
    { course: '2° Medio B', incidents: 16, percentage: 10 },
    { course: '2° Medio C', incidents: 21, percentage: 13 },
    { course: '3° Medio A', incidents: 19, percentage: 12 },
    { course: '3° Medio B', incidents: 14, percentage: 9 },
    { course: '3° Medio C', incidents: 12, percentage: 8 },
  ];

  const incidentTypes = [
    { type: 'Falta de respeto', count: 28, change: 12 },
    { type: 'Atrasos reiterados', count: 24, change: -8 },
    { type: 'Agresión verbal', count: 18, change: 5 },
    { type: 'No traer materiales', count: 16, change: -3 },
    { type: 'Uso de celular', count: 15, change: 15 },
    { type: 'Uniforme incompleto', count: 13, change: -10 },
    { type: 'Copiar en prueba', count: 11, change: 22 },
    { type: 'Acoso escolar', count: 5, change: -20 },
  ];

  

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Estadísticas y Reportes</h2>
          <p className="text-sm text-gray-500 mt-1">Análisis detallado de incidentes de convivencia escolar</p>
        </div>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 shadow-sm">
          <Download size={20} />
          Exportar Reporte
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <AlertTriangle size={24} className="text-blue-600" />
            </div>
            <span className="text-green-600 text-sm font-medium flex items-center gap-1">
              <TrendingDown size={16} />
              8%
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900">156</p>
          <p className="text-sm text-gray-600">Total Incidentes</p>
          <p className="text-xs text-gray-500 mt-1">vs mes anterior</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingDown size={24} className="text-green-600" />
            </div>
            <span className="text-green-600 text-sm font-medium flex items-center gap-1">
              <TrendingDown size={16} />
              15%
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900">5.2</p>
          <p className="text-sm text-gray-600">Promedio por Curso</p>
          <p className="text-xs text-gray-500 mt-1">vs mes anterior</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <TrendingUp size={24} className="text-orange-600" />
            </div>
            <span className="text-red-600 text-sm font-medium flex items-center gap-1">
              <TrendingUp size={16} />
              23%
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900">3.8</p>
          <p className="text-sm text-gray-600">Días Prom. Resolución</p>
          <p className="text-xs text-gray-500 mt-1">vs mes anterior</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
              <Users size={24} className="text-red-600" />
            </div>
            <span className="text-red-600 text-sm font-medium flex items-center gap-1">
              <TrendingUp size={16} />
              5%
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900">42</p>
          <p className="text-sm text-gray-600">Alumnos Reincidentes</p>
          <p className="text-xs text-gray-500 mt-1">vs mes anterior</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Calendar size={24} className="text-gray-600" />
              <h3 className="text-lg font-semibold text-gray-900">Evolución Mensual</h3>
            </div>
            <select className="text-sm border border-gray-300 rounded-lg px-3 py-1.5">
              <option>2025</option>
              <option>2024</option>
            </select>
          </div>

          <div className="space-y-4">
            {monthlyData.map((data) => {
              const total = data.leve + data.grave + data.gravisima;
              

              return (
                <div key={data.month}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 w-24">{data.month}</span>
                    <div className="flex-1 mx-4">
                      <div className="flex h-8 rounded-lg overflow-hidden bg-gray-100">
                        <div
                          className="bg-blue-500"
                          style={{ width: `${(data.leve / total) * 100}%` }}
                          title={`Leves: ${data.leve}`}
                        ></div>
                        <div
                          className="bg-orange-500"
                          style={{ width: `${(data.grave / total) * 100}%` }}
                          title={`Graves: ${data.grave}`}
                        ></div>
                        <div
                          className="bg-red-500"
                          style={{ width: `${(data.gravisima / total) * 100}%` }}
                          title={`Gravísimas: ${data.gravisima}`}
                        ></div>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-12 text-right">{total}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Leve</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Grave</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Gravísima</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <Users size={24} className="text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">Incidentes por Curso</h3>
          </div>

          <div className="space-y-3">
            {courseData.map((course) => (
              <div key={course.course}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{course.course}</span>
                  <span className="text-sm text-gray-600">
                    {course.incidents} ({course.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-blue-400 h-2.5 rounded-full"
                    style={{ width: `${course.percentage * 5}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Tipos de Incidentes más Frecuentes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {incidentTypes.map((incident) => (
            <div key={incident.type} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-sm font-medium text-gray-900">{incident.type}</h4>
                {incident.change > 0 ? (
                  <span className="text-red-600 text-xs font-medium flex items-center gap-1">
                    <TrendingUp size={14} />
                    {incident.change}%
                  </span>
                ) : (
                  <span className="text-green-600 text-xs font-medium flex items-center gap-1">
                    <TrendingDown size={14} />
                    {Math.abs(incident.change)}%
                  </span>
                )}
              </div>
              <p className="text-2xl font-bold text-gray-900">{incident.count}</p>
              <p className="text-xs text-gray-500 mt-1">casos este mes</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
