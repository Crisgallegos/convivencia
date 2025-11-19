import { useState } from 'react';
import { Bot, Send, Upload } from 'lucide-react';
import { ChatMessage } from '../types';

export default function AIAssistant() {
  const _messagesState = useState<ChatMessage[]>([
    { id: '1', text: '¡Hola! Soy el asistente de reglamento SICE. Puedes consultarme sobre normas de convivencia escolar.', isBot: true, timestamp: '10:30' },
    { id: '2', text: '¿Qué dice el reglamento sobre faltas de respeto a los docentes?', isBot: false, timestamp: '10:31' },
    { id: '3', text: 'Según el reglamento interno, faltar el respeto a un docente es considerada una falta grave. Esto puede incluir conductas como: responder de forma insolente, desobedecer instrucciones directas o hacer comentarios ofensivos. La sanción establecida puede variar entre una amonestación escrita hasta una suspensión de clases por 2 a 5 días, dependiendo de la gravedad y reiteración. Siempre se debe realizar una entrevista con el estudiante y notificar al apoderado.', isBot: true, timestamp: '10:31' },
  ]);
  const messages = _messagesState[0];

  const [inputText, setInputText] = useState('');

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Bot size={32} />
          <h2 className="text-2xl font-bold">Asistente IA - Reglamento Interno</h2>
        </div>
        <p className="text-blue-100">Consulta el reglamento de convivencia escolar con inteligencia artificial</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col" style={{ height: '600px' }}>
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[80%] rounded-lg p-4 ${
                    message.isBot
                      ? 'bg-gray-100 text-gray-900'
                      : 'bg-blue-600 text-white'
                  }`}>
                    {message.isBot && (
                      <div className="flex items-center gap-2 mb-2">
                        <Bot size={16} />
                        <span className="text-xs font-medium">Asistente SICE</span>
                      </div>
                    )}
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    <span className="text-xs opacity-70 mt-2 block">{message.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Haz una pregunta sobre el reglamento interno..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Cargar Reglamento</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer">
              <Upload size={32} className="mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-600 mb-1">Sube el reglamento interno</p>
              <p className="text-xs text-gray-500">PDF o DOCX (máx. 5MB)</p>
            </div>
            <button className="w-full mt-4 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium">
              Actualizar Reglamento
            </button>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Consultas Frecuentes</h3>
            <div className="space-y-2">
              {[
                '¿Qué es una falta grave?',
                '¿Cuándo se suspende a un alumno?',
                '¿Cómo se notifica al apoderado?',
                '¿Qué es el debido proceso?'
              ].map((q, i) => (
                <button
                  key={i}
                  className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
