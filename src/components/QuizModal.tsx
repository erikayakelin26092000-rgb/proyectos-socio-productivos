import { useState } from 'react';
import { AlertCircle, CheckCircle2, HelpCircle, PartyPopper, RotateCcw, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { Modal } from './ui/Modal';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuizModal({ isOpen, onClose }: QuizModalProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const resultMessage =
    score === totalQuestions
      ? '¡Excelente dominio! Tienes clarísimos los fundamentos para arrancar con éxito tu Proyecto Socioproductivo.'
      : score === totalQuestions - 1
        ? '¡Muy buen trabajo! Repasa brevemente los momentos metodológicos y estarás 100% listo.'
        : '¡Buen intento! Te recomendamos volver a revisar las diapositivas de las 4 fases y la matriz FODA.';

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentQuestion.correctIndex) {
      setScore((previous) => previous + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx((previous) => previous + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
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
    <Modal isOpen={isOpen} onClose={onClose} labelledBy="quiz-title" className="max-w-xl">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-blue-900 to-indigo-950 p-4 text-white sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 font-black text-white shadow-md">
            <HelpCircle className="h-5 w-5 text-amber-300" />
          </div>
          <div>
            <h1 id="quiz-title" className="text-base font-extrabold text-white sm:text-lg">
              Trivia de Repaso: ¿Listo para tu Proyecto?
            </h1>
            <p className="text-xs text-blue-200">
              Pon a prueba los conceptos clave de la presentación
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar trivia"
          className="rounded-xl bg-white/10 p-1.5 text-white transition-colors hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Body */}
      <div className="space-y-4 overflow-y-auto p-4 sm:p-6">
        {!isFinished ? (
          <>
            {/* Progress */}
            <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>
                Pregunta {currentIdx + 1} de {totalQuestions}
              </span>
              <span>
                Puntos: {score} / {totalQuestions}
              </span>
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
              role="progressbar"
              aria-label="Progreso de la trivia"
              aria-valuemin={0}
              aria-valuemax={totalQuestions}
              aria-valuenow={currentIdx + 1}
            >
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / totalQuestions) * 100}%` }}
              />
            </div>

            {/* Question */}
            <h2 className="pt-2 text-sm font-extrabold leading-snug text-slate-900 sm:text-base">
              {currentQuestion.question}
            </h2>

            {/* Options */}
            <div className="space-y-2">
              {currentQuestion.options.map((option, optionIdx) => {
                let optionClass = 'border-slate-200 hover:border-blue-400 bg-white text-slate-800';
                if (isAnswered) {
                  if (optionIdx === currentQuestion.correctIndex) {
                    optionClass = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                  } else if (optionIdx === selectedOption) {
                    optionClass = 'border-rose-500 bg-rose-50 text-rose-900';
                  } else {
                    optionClass = 'border-slate-200 opacity-50 bg-slate-50 text-slate-500';
                  }
                }

                return (
                  <button
                    key={optionIdx}
                    type="button"
                    onClick={() => handleSelectOption(optionIdx)}
                    disabled={isAnswered}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border-2 p-3 text-left text-xs transition-all sm:text-sm ${optionClass}`}
                  >
                    <span>{option}</span>
                    {isAnswered && optionIdx === currentQuestion.correctIndex && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    )}
                    {isAnswered &&
                      optionIdx === selectedOption &&
                      optionIdx !== currentQuestion.correctIndex && (
                        <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                  </button>
                );
              })}
            </div>

            {/* Explanation (persistent live region so it is announced) */}
            <div aria-live="polite">
              {isAnswered && (
                <div
                  className={`space-y-1 rounded-xl p-3 text-xs ${
                    selectedOption === currentQuestion.correctIndex
                      ? 'border border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border border-amber-200 bg-amber-50 text-amber-900'
                  }`}
                >
                  <span className="block font-bold">
                    {selectedOption === currentQuestion.correctIndex
                      ? '¡Respuesta Correcta! 🌟'
                      : 'Atención al detalle:'}
                  </span>
                  <p>{currentQuestion.explanation}</p>
                </div>
              )}
            </div>

            {/* Action */}
            {isAnswered && (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="w-full rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:bg-blue-700 sm:text-sm"
              >
                {currentIdx < totalQuestions - 1
                  ? 'Siguiente Pregunta →'
                  : 'Ver Resultados Finales 🎉'}
              </button>
            )}
          </>
        ) : (
          /* Results */
          <div className="space-y-4 py-6 text-center" aria-live="polite">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <PartyPopper className="h-8 w-8" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xl font-extrabold text-slate-900">¡Trivia Completada!</h2>
              <p className="text-sm text-slate-600">
                Puntaje obtenido:{' '}
                <strong className="text-base text-blue-600">{score}</strong> de {totalQuestions}{' '}
                correctas.
              </p>
            </div>

            <div className="mx-auto max-w-sm rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs text-blue-900">
              {resultMessage}
            </div>

            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={handleRestart}
                className="flex items-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-200"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reintentar
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-700"
              >
                Cerrar
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
