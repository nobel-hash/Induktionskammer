import React from 'react';
import { X, BookOpen, Keyboard, Award } from 'lucide-react';
import { MathFormula } from './MathFormula';
import { TRANSLATIONS } from '../i18n/translations';
import { Language } from '../data/exercises';

interface InstructionModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: Language;
}

export const InstructionModal: React.FC<InstructionModalProps> = ({
  isOpen,
  onClose,
  lang = 'en',
}) => {
  if (!isOpen) return null;
  const t = TRANSLATIONS[lang];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#13162b] border-4 border-black rounded-xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto text-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-cyan-400" />
            <h2 className="font-pixel text-sm sm:text-base text-yellow-300">
              {t.instructionTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section 1: Das Induktionsprinzip */}
        <div className="mb-6">
          <h3 className="font-pixel text-xs text-cyan-300 mb-2 flex items-center gap-2">
            <span className="w-2 h-2 bg-cyan-400"></span>
            {t.inductionPrincipleTitle}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans mb-3">
            {t.inductionAnalogy}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-[#1a1e38] p-3 rounded border border-slate-700">
              <span className="font-bold text-amber-300 font-pixel text-[11px] block mb-1">
                {t.stepIaTitle}
              </span>
              {t.stepIaDesc}
            </div>
            <div className="bg-[#1a1e38] p-3 rounded border border-slate-700">
              <span className="font-bold text-amber-300 font-pixel text-[11px] block mb-1">
                {t.stepIvTitle}
              </span>
              {t.stepIvDesc}
            </div>
            <div className="bg-[#1a1e38] p-3 rounded border border-slate-700">
              <span className="font-bold text-amber-300 font-pixel text-[11px] block mb-1">
                {t.stepIsTitle}
              </span>
              {t.stepIsDesc}
            </div>
            <div className="bg-[#1a1e38] p-3 rounded border border-slate-700">
              <span className="font-bold text-amber-300 font-pixel text-[11px] block mb-1">
                {t.stepConcTitle}
              </span>
              {t.stepConcDesc}
            </div>
          </div>
        </div>

        {/* Section 2: Spielsteuerung */}
        <div className="mb-6">
          <h3 className="font-pixel text-xs text-cyan-300 mb-2 flex items-center gap-2">
            <Keyboard className="w-4 h-4 text-cyan-400" />
            {t.controlsTitle}
          </h3>
          <ul className="text-xs sm:text-sm text-slate-300 space-y-2 list-disc list-inside font-sans">
            <li>{t.controlClick}</li>
            <li>{t.controlOrder}</li>
            <li>{t.controlKeyboard}</li>
            <li>{t.controlHints}</li>
          </ul>
        </div>

        {/* Section 3: Punkte & Fortschritt */}
        <div className="mb-6">
          <h3 className="font-pixel text-xs text-amber-300 mb-2 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" />
            {t.scoreSystemTitle}
          </h3>
          <div className="bg-[#181d33] border border-amber-500/30 rounded p-3 text-xs text-slate-300 space-y-1.5 font-sans">
            <div>{t.scoreItem1}</div>
            <div>{t.scoreItem2}</div>
            <div>{t.scoreItem3}</div>
            <div>{t.scoreItem4}</div>
          </div>
        </div>

        {/* Close button */}
        <div className="flex justify-end pt-3 border-t border-slate-700">
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-pixel text-xs rounded border-2 border-black font-bold"
          >
            {t.understood}
          </button>
        </div>
      </div>
    </div>
  );
};
