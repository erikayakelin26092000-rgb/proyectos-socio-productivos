import React, { useState } from 'react';
import { 
  X, Sparkles, Search, Check, Copy, 
  Lightbulb, Clock, BookOpen, Filter
} from 'lucide-react';
import { PROJECT_AREAS, PROJECT_IDEAS, ProjectIdea } from '../data/projectIdeas';

interface IdeaGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const IdeaGeneratorModal: React.FC<IdeaGeneratorModalProps> = ({ isOpen, onClose }) => {
  const [selectedArea, setSelectedArea] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredIdeas = PROJECT_IDEAS.filter((idea) => {
    const matchesArea = selectedArea === 'all' || idea.area.toLowerCase().includes(selectedArea.toLowerCase());
    const matchesSearch = idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          idea.problem.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          idea.product.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesArea && matchesSearch;
  });

  const handleCopy = (idea: ProjectIdea) => {
    const text = `PROYECTO SOCIOPRODUCTIVO PROPUESTO
Área: ${idea.area}
Título: ${idea.title}
Problema Comunitario: ${idea.problem}
Producto o Servicio: ${idea.product}
Materias Articuladas: ${idea.subjects.join(', ')}
Impacto Esperado: ${idea.impact}
Duración Estimada: ${idea.estimatedWeeks} semanas`;

    navigator.clipboard.writeText(text);
    setCopiedId(idea.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white p-4 sm:p-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shadow-md shrink-0">
              <Sparkles className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                Generador y Banco de Ideas de Proyectos PSP
              </h3>
              <p className="text-xs text-blue-200">
                Inspiración real y aplicable para estudiantes de 5to año de Educación Media
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="p-4 border-b border-slate-200 bg-slate-50 space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por problema, producto o palabra clave (ej. agua, compost, reciclaje)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Area Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <span className="text-slate-500 font-semibold text-[11px] flex items-center gap-1 shrink-0">
              <Filter className="w-3 h-3" /> Área:
            </span>
            <button
              onClick={() => setSelectedArea('all')}
              className={`px-3 py-1 rounded-full font-bold transition-all shrink-0 ${
                selectedArea === 'all'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Todas ({PROJECT_IDEAS.length})
            </button>
            {PROJECT_AREAS.map((ar) => (
              <button
                key={ar.id}
                onClick={() => setSelectedArea(ar.name)}
                className={`px-3 py-1 rounded-full font-bold transition-all shrink-0 ${
                  selectedArea.toLowerCase() === ar.name.toLowerCase()
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {ar.name}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3 flex-1 bg-slate-100/50">
          {filteredIdeas.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              No encontramos ideas con esa búsqueda. ¡Prueba con otra palabra clave o selecciona "Todas"!
            </div>
          ) : (
            filteredIdeas.map((idea) => (
              <div
                key={idea.id}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs hover:border-blue-400 transition-all space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-blue-100 text-blue-800">
                      {idea.area}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      idea.difficulty === 'Accesible' ? 'bg-emerald-100 text-emerald-800' :
                      idea.difficulty === 'Moderado' ? 'bg-amber-100 text-amber-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      Nivel: {idea.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> ~{idea.estimatedWeeks} semanas
                    </span>
                    <button
                      onClick={() => handleCopy(idea)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-1 transition-colors"
                      title="Copiar resumen del proyecto"
                    >
                      {copiedId === idea.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === idea.id ? 'Copiado' : 'Copiar'}</span>
                    </button>
                  </div>
                </div>

                <h4 className="font-extrabold text-sm sm:text-base text-slate-900">
                  {idea.title}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-rose-50/70 border border-rose-100">
                    <span className="font-bold text-rose-900 block mb-0.5">Problema que Resuelve:</span>
                    <p className="text-slate-700">{idea.problem}</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-100">
                    <span className="font-bold text-emerald-900 block mb-0.5">Producto o Servicio Concreto:</span>
                    <p className="text-slate-700">{idea.product}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-600">
                  <div className="flex items-center gap-1 flex-wrap">
                    <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                    <span className="font-bold text-slate-700">Materias conectadas:</span>
                    {idea.subjects.map((sub, sIdx) => (
                      <span key={sIdx} className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700">
                        {sub}
                      </span>
                    ))}
                  </div>
                  <div className="text-blue-900 font-medium italic">
                    Impacto: {idea.impact}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Advice */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-blue-900 font-medium">
            <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
            Recuerda que estas son ideas guía: adáptalas a lo que tu Consejo Comunal y comunidad necesiten.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-700 transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
