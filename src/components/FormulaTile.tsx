import React from 'react';
import { MathFormula } from './MathFormula';
import { FormulaOption } from '../data/exercises';
import { ArrowDown, ArrowUp, X } from 'lucide-react';

interface FormulaTileProps {
  option: FormulaOption;
  isSelected?: boolean;
  orderNumber?: number;
  totalInChain?: number;
  mode?: 'selectable' | 'assembled' | 'solution';
  lang?: 'en' | 'de';
  onSelect?: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onRemove?: () => void;
  disabled?: boolean;
  status?: 'default' | 'correct' | 'wrong';
  className?: string;
}

export const FormulaTile: React.FC<FormulaTileProps> = ({
  option,
  isSelected = false,
  orderNumber,
  totalInChain,
  mode = 'selectable',
  lang = 'en',
  onSelect,
  onMoveUp,
  onMoveDown,
  onRemove,
  disabled = false,
  status = 'default',
  className = '',
}) => {
  const isSelectable = mode === 'selectable';
  const isAssembled = mode === 'assembled';

  const moveUpTitle = lang === 'de' ? 'Nach oben verschieben' : 'Move up';
  const moveDownTitle = lang === 'de' ? 'Nach unten verschieben' : 'Move down';
  const removeTitle = lang === 'de' ? 'Aus Beweiskette entfernen' : 'Remove from chain';

  const borderColor =
    status === 'correct'
      ? 'border-emerald-500 bg-emerald-950/40 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
      : status === 'wrong'
      ? 'border-rose-500 bg-rose-950/40 text-rose-200'
      : isSelected
      ? 'border-cyan-400 bg-[#16203d] shadow-[0_0_12px_rgba(34,211,238,0.25)] ring-1 ring-cyan-400/50'
      : 'border-slate-700/80 bg-[#14172f] hover:border-cyan-500/60 hover:bg-[#1a1e3d]';

  return (
    <div
      role={isSelectable ? 'button' : undefined}
      tabIndex={isSelectable && !disabled ? 0 : undefined}
      onClick={() => {
        if (!disabled && onSelect) onSelect();
      }}
      onKeyDown={(e) => {
        if (isSelectable && !disabled && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onSelect?.();
        }
      }}
      className={`relative group rounded-xl border-2 p-3 sm:p-3.5 transition-all duration-150 flex items-start justify-between gap-2.5 sm:gap-4 w-full h-auto min-h-[52px] ${borderColor} ${
        isSelectable ? 'cursor-pointer active:scale-[0.995]' : ''
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {/* Left side: Content / Math / Label */}
      <div className="flex-1 min-w-0 text-left py-0.5 break-words whitespace-normal">
        {option.label && (
          <div className="text-[11px] font-pixel text-cyan-300/90 mb-1 tracking-tight break-words">
            {option.label}
          </div>
        )}
        <div className="text-slate-100 font-sans text-xs sm:text-sm md:text-base leading-relaxed break-words whitespace-normal">
          <MathFormula math={option.latex} />
        </div>
      </div>

      {/* Right side: Radio button or Chain controls */}
      <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0 pt-1 sm:pt-0">
        {orderNumber !== undefined ? (
          /* Step sequence badge if inside assembled chain */
          <span className="font-pixel text-[10px] sm:text-[11px] px-2 py-1 rounded bg-cyan-900/80 border border-cyan-400 text-cyan-200 shadow-sm whitespace-nowrap">
            #{orderNumber}
          </span>
        ) : isSelectable ? (
          /* Radio button circle matching Moodle quiz style */
          <div
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${
              isSelected
                ? 'border-cyan-400 bg-cyan-950/80'
                : 'border-slate-500 bg-slate-900/60 group-hover:border-cyan-400/70'
            }`}
          >
            {isSelected && (
              <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]"></div>
            )}
          </div>
        ) : null}

        {/* Action buttons if assembled in chain */}
        {isAssembled && (
          <div className="flex items-center gap-1 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
            {onMoveUp && orderNumber && orderNumber > 1 && (
              <button
                type="button"
                onClick={onMoveUp}
                title={moveUpTitle}
                className="p-1 rounded bg-slate-800 hover:bg-cyan-900 border border-slate-600 text-slate-300 hover:text-cyan-300 text-xs transition"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            )}
            {onMoveDown && orderNumber && totalInChain && orderNumber < totalInChain && (
              <button
                type="button"
                onClick={onMoveDown}
                title={moveDownTitle}
                className="p-1 rounded bg-slate-800 hover:bg-cyan-900 border border-slate-600 text-slate-300 hover:text-cyan-300 text-xs transition"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            )}
            {onRemove && (
              <button
                type="button"
                onClick={onRemove}
                title={removeTitle}
                className="p-1 rounded bg-slate-800 hover:bg-rose-900 border border-slate-600 text-slate-400 hover:text-rose-300 text-xs transition"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
