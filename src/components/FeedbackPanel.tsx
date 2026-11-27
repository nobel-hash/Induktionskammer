import React from 'react';
import { CheckCircle2, AlertTriangle, Lightbulb, BookOpen, X } from 'lucide-react';
import { MathFormula } from './MathFormula';
import { Language, getTranslations } from '../i18n/translations';

export interface FeedbackState {
  type: 'success' | 'error' | 'hint' | 'solution' | null;
  message: string;
  latex?: string;
  detail?: string;
}

interface FeedbackPanelProps {
  feedback: FeedbackState;
  lang?: Language;
  onClose?: () => void;
  className?: string;
}

export const FeedbackPanel: React.FC<FeedbackPanelProps> = ({
  feedback,
  lang = 'en',
  onClose,
  className = '',
}) => {
  if (!feedback.type) return null;

  const t = getTranslations(lang);
  const isSuccess = feedback.type === 'success';
  const isError = feedback.type === 'error';
  const isHint = feedback.type === 'hint';
  const isSolution = feedback.type === 'solution';

  const styles = isSuccess
    ? 'border-emerald-500 bg-emerald-950/80 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
    : isError
    ? 'border-amber-500 bg-amber-950/80 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
    : isHint
    ? 'border-cyan-500 bg-cyan-950/85 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
    : 'border-purple-500 bg-purple-950/85 text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.3)]';

  const icon = isSuccess ? (
    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
  ) : isError ? (
    <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0" />
  ) : isHint ? (
    <Lightbulb className="w-5 h-5 text-cyan-300 flex-shrink-0" />
  ) : (
    <BookOpen className="w-5 h-5 text-purple-300 flex-shrink-0" />
  );

  const title = isSuccess
    ? t.feedbackCorrect
    : isError
    ? t.feedbackError
    : isHint
    ? t.feedbackHint
    : t.feedbackSolution;

  return (
    <div
      role="alert"
      className={`relative rounded-lg border-2 p-4 transition-all duration-300 ${styles} ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-pixel text-xs tracking-wider font-bold">{title}</span>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-black/20 text-slate-300 transition"
            title={t.close}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <p className="mt-2 text-sm leading-relaxed text-slate-100 font-sans">{feedback.message}</p>

      {feedback.latex && (
        <div className="my-2 p-2 rounded bg-black/40 border border-white/10 text-center overflow-x-auto">
          <MathFormula math={feedback.latex} block />
        </div>
      )}

      {feedback.detail && (
        <div className="mt-2 text-xs text-slate-300 border-t border-white/10 pt-2 font-sans">
          {feedback.detail}
        </div>
      )}
    </div>
  );
};
