import { useState } from 'react';
import { X, Upload, Save } from 'lucide-react';

interface IncidentFormProps {
  onClose: () => void;
}

export default function IncidentForm({ onClose }: IncidentFormProps) {
  const [step, setStep] = useState(1);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Registrar Nuevo Incidente</h2>
            <p className="text-sm text-gray-500 mt-1">Complete el formulario para registrar el incidente</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {s}
                </div>
                {s < 3 && (
                  <div className={`flex-1 h-1 mx-2 ${step > s ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                )}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Curso</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Seleccione un curso</option>
                  <option>1° Medio A</option>
                  <option>2° Medio A</option>
                  <option>3° Medio B</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Alumno Involucrado</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Seleccione un alumno</option>
                  <option>Juan Pérez</option>
                  <option>María González</option>
                  <option>Pedro Silva</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Falta</label>
                <div className="grid grid-cols-3 gap-3">
                  <button className="px-4 py-3 border-2 border-blue-600 bg-blue-50 text-blue-700 rounded-lg font-medium hover:bg-blue-100 transition-colors">
                    Leve
                  </button>
                  <button className="px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                    Grave
                  </button>
                  <button className="px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                    Gravísima
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Descripción del Incidente</label>
                <textarea
                  rows={6}
                  placeholder="Describa detalladamente lo ocurrido..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Adjuntar Evidencias</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                  <Upload size={32} className="mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">Haga clic o arrastre archivos aquí</p>
                  <p className="text-xs text-gray-500 mt-1">PDF, imágenes, documentos (máx. 10MB)</p>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Derivar a</label>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border-2 border-blue-600 bg-blue-50 rounded-lg cursor-pointer">
                    <input type="radio" name="assign" className="mr-3" defaultChecked />
                    <div>
                      <p className="font-medium text-gray-900">Encargado de Convivencia</p>
                      <p className="text-sm text-gray-600">Para seguimiento y aplicación de protocolo</p>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input type="radio" name="assign" className="mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Coordinador de Ciclo</p>
                      <p className="text-sm text-gray-600">Para casos que requieran mayor intervención</p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900 font-medium">Resumen del Incidente</p>
                <ul className="mt-2 space-y-1 text-sm text-blue-800">
                  <li>• Alumno: Juan Pérez</li>
                  <li>• Curso: 2° Medio A</li>
                  <li>• Tipo: Falta Leve</li>
                  <li>• Derivado a: Encargado de Convivencia</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-200 flex items-center justify-between bg-gray-50">
          <button
            onClick={() => step > 1 ? setStep(step - 1) : onClose()}
            className="px-6 py-2 text-gray-700 font-medium hover:bg-gray-200 rounded-lg transition-colors"
          >
            {step === 1 ? 'Cancelar' : 'Atrás'}
          </button>
          <button
            onClick={() => step < 3 ? setStep(step + 1) : onClose()}
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            {step === 3 ? (
              <>
                <Save size={18} />
                Guardar Incidente
              </>
            ) : (
              'Continuar'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
