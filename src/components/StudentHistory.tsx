import { useState } from 'react';
import { loadHistory, saveHistory } from '../lib/localStorage';

interface HistoryRecord {
  id: string;
  date: string;
  type: string;
  description: string;
  sanction?: string;
}

export default function StudentHistory() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<HistoryRecord[] | null>(null);
  const [loading, setLoading] = useState(false);

  // Mock dataset keyed by rut or lowercase name
  const mockDb: Record<string, HistoryRecord[]> = {
    'juan perez': [
      { id: 'h1', date: '2025-03-12', type: 'leve', description: 'Atraso reiterado', sanction: 'Llamado de atención' },
      { id: 'h2', date: '2025-06-04', type: 'grave', description: 'Falta de respeto a docente', sanction: 'Suspensión 2 días' },
    ],
    '18987654-3': [
      { id: 'h3', date: '2024-11-20', type: 'leve', description: 'No traer materiales', sanction: 'Observación' },
    ],
  };

  const handleSearch = () => {
    setLoading(true);
    setTimeout(() => {
  const normalize = (s: string) => s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[.\s-]/g, '');
      const q = normalize(query);
      const matches: HistoryRecord[] = [];
      Object.keys(mockDb).forEach(k => {
        const nk = normalize(k);
        if (nk.includes(q) || q.includes(nk)) {
          matches.push(...mockDb[k]);
        }
      });
      setResults(matches.length ? matches : []);
      // persist resultados en localStorage (pequeña cache)
      try {
        const stored = loadHistory() || {};
        const next = { ...(stored as Record<string, HistoryRecord[]>), [q]: matches };
        saveHistory(next);
      } catch {
        // ignore
      }
      setLoading(false);
    }, 400);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Historial del alumno</h2>
        <p className="text-sm text-gray-500 mt-1">Busca por RUT o nombre del alumno para ver su historial de faltas</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ingrese RUT o nombre (ej: 18987654-3 o Juan Perez)"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <button onClick={handleSearch} disabled={loading} className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </div>

        <div className="mt-6">
          {results === null ? (
            <p className="text-sm text-gray-600">Ingrese un RUT o nombre y presione Buscar para ver el historial.</p>
          ) : results.length === 0 ? (
            <p className="text-sm text-gray-600">No se encontraron registros para '{query}'.</p>
          ) : (
            <div className="space-y-4">
              {results.map(r => (
                <div key={r.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{r.date} • {r.type}</p>
                      <p className="font-medium text-gray-900">{r.description}</p>
                    </div>
                    <div className="text-sm text-gray-700">{r.sanction}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
