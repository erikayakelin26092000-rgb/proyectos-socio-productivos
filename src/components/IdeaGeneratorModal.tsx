import { useState } from 'react';
import { BookOpen, Check, Clock, Copy, Filter, Lightbulb, Search, Sparkles, X } from 'lucide-react';
import { PROJECT_AREAS, PROJECT_IDEAS, type ProjectIdea } from '../data/projectIdeas';
import { copyText } from '../utils/clipboard';
import { Modal } from './ui/Modal';

interface IdeaGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IdeaGeneratorModal({ isOpen, onClose }: IdeaGeneratorModalProps) {
  const [selectedArea, setSelectedArea] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredIdeas = PROJECT_IDEAS.filter((idea) => {
    const matchesArea =
      selectedArea === 'all' || idea.area.toLowerCase().includes(selectedArea.toLowerCase());
    const matchesSearch =
      idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.problem.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.product.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesArea && matchesSearch;
  });

  const handleCopy = async (idea: ProjectIdea) => {
    const text = `PROYECTO SOCIOPRODUCTIVO PROPUESTO
Área: ${idea.area}
Título: ${idea.title}
Problema Comunitario: ${idea.problem}
Producto o Servicio: ${idea.product}
Materias Articuladas: ${idea.subjects.join(', ')}
Impacto Esperado: ${idea.impact}
Duración Estimada: ${idea.estimatedWeeks} semanas`;

    if (await copyText(text)) {
      setCopiedId(idea.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} labelledBy="ideas-title" className="max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-blue-900 to-indigo-950 p-4 text-white sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 font-black text-slate-950 shadow-md">
            <Sparkles className="h-5 w-5 text-slate-950" />
          </div>
          <div>
            <h1 id="ideas-title" className="flex items-center gap-2 text-base font-extrabold text-white sm:text-lg">
              Generador y Banco de Ideas de Proyectos PSP
            </h1>
            <p className="text-xs text-blue-200">
              Inspiración real y aplicable para estudiantes de 5to año de Educación Media
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar generador de ideas"
          className="rounded-xl bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Filters */}
      <div className="space-y-3 border-b border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar por problema, producto o palabra clave (ej. agua, compost, reciclaje)..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Buscar ideas de proyecto"
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Area chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <span className="flex shrink-0 items-center gap-1 text-2xs font-semibold text-slate-500">
            <Filter className="h-3 w-3" /> Área:
          </span>
          <button
            type="button"
            onClick={() => setSelectedArea('all')}
            aria-pressed={selectedArea === 'all'}
            className={`shrink-0 rounded-full px-3 py-1 font-bold transition-all ${
              selectedArea === 'all'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            Todas ({PROJECT_IDEAS.length})
          </button>
          {PROJECT_AREAS.map((area) => (
            <button
              key={area.id}
              type="button"
              onClick={() => setSelectedArea(area.name)}
              aria-pressed={selectedArea.toLowerCase() === area.name.toLowerCase()}
              className={`shrink-0 rounded-full px-3 py-1 font-bold transition-all ${
                selectedArea.toLowerCase() === area.name.toLowerCase()
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {area.name}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="flex-1 space-y-3 overflow-y-auto bg-slate-100/50 p-4 sm:p-6">
        {filteredIdeas.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500">
            No encontramos ideas con esa búsqueda. ¡Prueba con otra palabra clave o selecciona
            "Todas"!
          </div>
        ) : (
          filteredIdeas.map((idea) => (
            <div
              key={idea.id}
              className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-blue-400"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-3xs font-extrabold uppercase text-blue-800">
                    {idea.area}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-3xs font-bold ${
                      idea.difficulty === 'Accesible'
                        ? 'bg-emerald-100 text-emerald-800'
                        : idea.difficulty === 'Moderado'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-purple-100 text-purple-800'
                    }`}
                  >
                    Nivel: {idea.difficulty}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> ~{idea.estimatedWeeks} semanas
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(idea)}
                    className="flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200"
                    title="Copiar resumen del proyecto"
                  >
                    {copiedId === idea.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedId === idea.id ? 'Copiado' : 'Copiar'}</span>
                  </button>
                </div>
              </div>

              <h2 className="text-sm font-extrabold text-slate-900 sm:text-base">{idea.title}</h2>

              <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                <div className="rounded-lg border border-rose-100 bg-rose-50/70 p-2.5">
                  <span className="mb-0.5 block font-bold text-rose-900">
                    Problema que Resuelve:
                  </span>
                  <p className="text-slate-700">{idea.problem}</p>
                </div>
                <div className="rounded-lg border border-emerald-100 bg-emerald-50/70 p-2.5">
                  <span className="mb-0.5 block font-bold text-emerald-900">
                    Producto o Servicio Concreto:
                  </span>
                  <p className="text-slate-700">{idea.product}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-2xs text-slate-600">
                <div className="flex flex-wrap items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5 text-blue-600" />
                  <span className="font-bold text-slate-700">Materias conectadas:</span>
                  {idea.subjects.map((subject) => (
                    <span key={subject} className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700">
                      {subject}
                    </span>
                  ))}
                </div>
                <div className="font-medium italic text-blue-900">Impacto: {idea.impact}</div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
        <span className="flex items-center gap-1.5 font-medium text-blue-900">
          <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" />
          Recuerda que estas son ideas guía: adáptalas a lo que tu Consejo Comunal y comunidad
          necesiten.
        </span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg bg-slate-800 px-4 py-1.5 font-bold text-white transition-colors hover:bg-slate-700"
        >
          Cerrar
        </button>
      </div>
    </Modal>
  );
}
