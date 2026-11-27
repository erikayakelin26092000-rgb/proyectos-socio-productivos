import React, { useState } from 'react';
import { X, HelpCircle, CheckCircle2, AlertCircle, RotateCcw, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';
import { QUIZ_QUESTIONS } from '../data/quizData';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({ isOpen, onClose }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!isOpen) return null;

  const currentQ = QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 }
      });
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-xl w-full flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white p-4 sm:p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black shadow-md shrink-0">
              <HelpCircle className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-white">
                Trivia de Repaso: ¿Listo para tu Proyecto?
              </h3>
              <p className="text-xs text-blue-200">
                Pon a prueba los conceptos clave de la presentación
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4">
          {!isFinished ? (
            <>
              {/* Progress bar */}
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-1">
                <span>Pregunta {currentIdx + 1} de {QUIZ_QUESTIONS.length}</span>
                <span>Puntos: {score} / {QUIZ_QUESTIONS.length}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-blue-600 h-full transition-all duration-300 rounded-full"
                  style={{ width: `${((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <h4 className="font-extrabold text-sm sm:text-base text-slate-900 leading-snug pt-2">
                {currentQ.question}
              </h4>

              {/* Options */}
              <div className="space-y-2">
                {currentQ.options.map((opt, oIdx) => {
                  let optionClass = "border-slate-200 hover:border-blue-400 bg-white text-slate-800";
                  if (isAnswered) {
                    if (oIdx === currentQ.correctIndex) {
                      optionClass = "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
                    } else if (oIdx === selectedOption) {
                      optionClass = "border-rose-500 bg-rose-50 text-rose-900";
                    } else {
                      optionClass = "border-slate-200 opacity-50 bg-slate-50 text-slate-500";
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelectOption(oIdx)}
                      disabled={isAnswered}
                      className={`w-full p-3 rounded-xl border-2 text-left text-xs sm:text-sm transition-all flex items-center justify-between gap-2 ${optionClass}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && oIdx === currentQ.correctIndex && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {isAnswered && oIdx === selectedOption && oIdx !== currentQ.correctIndex && (
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Box */}
              {isAnswered && (
                <div className={`p-3 rounded-xl text-xs space-y-1 ${
                  selectedOption === currentQ.correctIndex ? 'bg-emerald-50 border border-emerald-200 text-emerald-900' : 'bg-amber-50 border border-amber-200 text-amber-900'
                }`}>
                  <span className="font-bold block">
                    {selectedOption === currentQ.correctIndex ? '¡Respuesta Correcta! 🌟' : 'Atención al detalle:'}
                  </span>
                  <p>{currentQ.explanation}</p>
                </div>
              )}

              {/* Action */}
              {isAnswered && (
                <button
                  onClick={handleNextQuestion}
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                >
                  {currentIdx < QUIZ_QUESTIONS.length - 1 ? 'Siguiente Pregunta →' : 'Ver Resultados Finales 🎉'}
                </button>
              )}
            </>
          ) : (
            /* Results Screen */
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 mx-auto flex items-center justify-center">
                <PartyPopper className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h4 className="text-xl font-extrabold text-slate-900">
                  ¡Trivia Completada!
                </h4>
                <p className="text-sm text-slate-600">
                  Puntaje obtenido: <strong className="text-blue-600 text-base">{score}</strong> de {QUIZ_QUESTIONS.length} correctas.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 max-w-sm mx-auto">
                {score === 4 && "¡Excelente dominio! Tienes clarísimos los fundamentos para arrancar con éxito tu Proyecto Socioproductivo."}
                {score === 3 && "¡Muy buen trabajo! Repasa brevemente los momentos metodológicos y estarás 100% listo."}
                {score <= 2 && "¡Buen intento! Te recomendamos volver a revisar las diapositivas de las 4 fases y la matriz FODA."}
              </div>

              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  onClick={handleRestart}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reintentar
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
