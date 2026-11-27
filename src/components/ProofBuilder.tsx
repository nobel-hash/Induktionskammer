import React, { useState, useEffect } from 'react';
import { ProofStep, FormulaOption, Language } from '../data/exercises';
import { FormulaTile } from './FormulaTile';
import { MathFormula } from './MathFormula';
import { FeedbackPanel, FeedbackState } from './FeedbackPanel';
import { sound } from '../services/soundEffects';
import { TRANSLATIONS } from '../i18n/translations';
import { Check, Lightbulb, BookOpen, RotateCcw, ArrowRight } from 'lucide-react';

interface ProofBuilderProps {
  step: ProofStep;
  stepIndex: number;
  totalSteps: number;
  onStepComplete: (pointsEarned: number) => void;
  onNextStep?: () => void;
  isStepFinished?: boolean;
  lang?: Language;
}

export const ProofBuilder: React.FC<ProofBuilderProps> = ({
  step,
  stepIndex,
  totalSteps,
  onStepComplete,
  onNextStep,
  isStepFinished = false,
  lang = 'en',
}) => {
  const t = TRANSLATIONS[lang];

  // State for single-selection steps (IA, IV, Conclusion)
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  // State for chain-assembly step (IS)
  const [assembledIds, setAssembledIds] = useState<string[]>([]);

  // Hint level: 0 = none, 1 = general, 2 = concrete, 3 = show solution button
  const [hintLevel, setHintLevel] = useState<number>(0);

  // Feedback state
  const [feedback, setFeedback] = useState<FeedbackState>({
    type: null,
    message: '',
  });

  const [shuffledOptions, setShuffledOptions] = useState<FormulaOption[]>([]);

  const isChainStep = step.id === 'is';

  // Shuffle options and reset local state when step changes
  useEffect(() => {
    // Fisher-Yates shuffle copy
    const copy = [...step.options];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setShuffledOptions(copy);
    setSelectedOptionId(null);
    setAssembledIds([]);
    setHintLevel(0);
    setFeedback({ type: null, message: '' });
  }, [step.id]);

  // Handle single selection
  const handleSelectOption = (optionId: string) => {
    if (isStepFinished) return;
    sound.playSelect();
    setSelectedOptionId(optionId);
    setFeedback({ type: null, message: '' });
  };

  // Handle adding card to IS chain
  const handleAddToChain = (optionId: string) => {
    if (isStepFinished) return;
    if (assembledIds.includes(optionId)) {
      // Toggle off if already selected
      handleRemoveFromChain(optionId);
      return;
    }
    sound.playSelect();
    setAssembledIds((prev) => [...prev, optionId]);
    setFeedback({ type: null, message: '' });
  };

  const handleRemoveFromChain = (optionId: string) => {
    if (isStepFinished) return;
    sound.playClick();
    setAssembledIds((prev) => prev.filter((id) => id !== optionId));
    setFeedback({ type: null, message: '' });
  };

  const handleMoveInChain = (fromIndex: number, toIndex: number) => {
    if (isStepFinished) return;
    sound.playClick();
    setAssembledIds((prev) => {
      const copy = [...prev];
      const item = copy.splice(fromIndex, 1)[0];
      copy.splice(toIndex, 0, item);
      return copy;
    });
  };

  const handleReset = () => {
    sound.playClick();
    setSelectedOptionId(null);
    setAssembledIds([]);
    setFeedback({ type: null, message: '' });
  };

  // Validate user submission
  const handleCheck = () => {
    if (isChainStep) {
      if (assembledIds.length === 0) {
        sound.playError();
        setFeedback({
          type: 'error',
          message: t.chooseAtLeastOne,
        });
        return;
      }

      // Check if any selected option is a distractor
      const chosenDistractor = step.options.find(
        (o) => assembledIds.includes(o.id) && !o.isCorrect
      );

      if (chosenDistractor) {
        sound.playError();
        setFeedback({
          type: 'error',
          message: t.mathErrorInStep,
          detail: chosenDistractor.explanation,
        });
        return;
      }

      // Check sequence against correctSequence
      const correctSeq = step.correctSequence || [];
      const isLengthMatch = assembledIds.length === correctSeq.length;
      const isSequenceMatch =
        isLengthMatch && assembledIds.every((id, idx) => id === correctSeq[idx]);

      if (isSequenceMatch) {
        sound.playStepSuccess();
        setFeedback({
          type: 'success',
          message: t.chainSuccess,
          detail: `+${step.points} ${t.chainPointsEarned}`,
        });
        onStepComplete(step.points);
      } else {
        sound.playError();
        // Give helpful diagnostic
        if (assembledIds.length < correctSeq.length) {
          setFeedback({
            type: 'error',
            message: `${t.chainIncomplete} (${assembledIds.length} / ${correctSeq.length}).`,
            detail: t.chainChooseExact,
          });
        } else if (assembledIds.length > correctSeq.length) {
          setFeedback({
            type: 'error',
            message: `${t.chainTooMany} (${assembledIds.length} / ${correctSeq.length}).`,
            detail: t.chainRemoveDistractors,
          });
        } else {
          setFeedback({
            type: 'error',
            message: t.chainOrderWrong,
            detail: t.chainOrderTip,
          });
        }
      }
    } else {
      // Single choice
      if (!selectedOptionId) {
        sound.playError();
        setFeedback({
          type: 'error',
          message: t.chooseAnOption,
        });
        return;
      }

      const chosenOption = step.options.find((o) => o.id === selectedOptionId);
      if (!chosenOption) return;

      if (chosenOption.isCorrect) {
        sound.playStepSuccess();
        setFeedback({
          type: 'success',
          message: chosenOption.explanation,
          detail: `+${step.points} ${t.pointsEarned}`,
        });
        onStepComplete(step.points);
      } else {
        sound.playError();
        setFeedback({
          type: 'error',
          message: chosenOption.explanation,
          detail: t.tryAgainOrHint,
        });
      }
    }
  };

  // Hint handling
  const handleNextHint = () => {
    sound.playClick();
    const nextLevel = hintLevel + 1;
    setHintLevel(nextLevel);

    if (nextLevel === 1 && step.hints[0]) {
      setFeedback({
        type: 'hint',
        message: step.hints[0],
        detail: t.generalHint,
      });
    } else if (nextLevel === 2 && step.hints[1]) {
      setFeedback({
        type: 'hint',
        message: step.hints[1],
        detail: t.concreteHint,
      });
    } else {
      // Show full explanation option
      setFeedback({
        type: 'hint',
        message: t.seeSolutionPrompt,
        detail: t.clickShowSolution,
      });
    }
  };

  const handleShowSolution = () => {
    sound.playClick();
    setFeedback({
      type: 'solution',
      message: step.fullExplanation,
      detail: t.solutionDetail,
    });
  };

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Step Header */}
      <div className="bg-[#15172e] border-2 border-slate-700 p-4 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-pixel text-[11px] sm:text-xs px-2 py-0.5 rounded bg-cyan-900/60 border border-cyan-400 text-cyan-300">
              {t.stepOf} {stepIndex + 1} / {totalSteps}
            </span>
            <span className="font-pixel text-[11px] sm:text-xs text-amber-300">
              +{step.points} {t.points}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white mt-1 font-sans">{step.title}</h3>
          <p className="text-xs text-slate-300">{step.subtitle}</p>
        </div>

        {/* Step Progress indicators */}
        <div className="flex items-center gap-1.5 self-end sm:self-center">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-none border border-black ${
                i < stepIndex
                  ? 'bg-emerald-500 shadow-[0_0_6px_#10b981]'
                  : i === stepIndex
                  ? 'bg-amber-400 animate-pulse'
                  : 'bg-slate-700'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Question prompt */}
      <div className="p-3.5 bg-slate-900/70 border-l-4 border-cyan-400 rounded-r text-sm sm:text-base font-medium text-slate-200 break-words whitespace-normal leading-relaxed">
        {step.question}
      </div>

      {/* Feedback Panel */}
      <FeedbackPanel
        feedback={feedback}
        lang={lang}
        onClose={() => setFeedback({ type: null, message: '' })}
      />

      {/* Assembly Zone for IS Chain */}
      {isChainStep && (
        <div className="flex flex-col gap-3 w-full">
          <div className="flex items-center justify-between">
            <span className="font-pixel text-[11px] sm:text-xs text-cyan-300 flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-400"></span>
              {t.yourProofChain} ({assembledIds.length} / {step.correctSequence?.length || 4})
            </span>
            {assembledIds.length > 0 && !isStepFinished && (
              <button
                type="button"
                onClick={handleReset}
                className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" /> {t.clearChain}
              </button>
            )}
          </div>

          <div className="rounded-xl border-2 border-cyan-500/50 bg-[#0f1225] p-3 sm:p-4 flex flex-col gap-2.5 shadow-inner w-full">
            {/* Fixed, unmovable Starting Term as requested */}
            {step.chainStartLatex && (
              <div className="rounded-xl border-2 border-amber-400/80 bg-[#181d39] p-3 sm:p-3.5 shadow-[0_0_12px_rgba(251,191,36,0.2)] flex items-start sm:items-center justify-between gap-3 w-full h-auto min-h-[56px]">
                <div className="flex-1 min-w-0 text-left py-0.5 break-words whitespace-normal katex-wrap">
                  <div className="text-[10px] font-pixel text-amber-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-amber-400"></span>
                    {t.startTermLabel}
                  </div>
                  <div className="text-white font-sans text-sm sm:text-base font-bold break-words whitespace-normal">
                    <MathFormula math={step.chainStartLatex} />
                  </div>
                </div>
                <span className="font-pixel text-[10px] px-2.5 py-1 rounded bg-amber-950/90 border border-amber-400 text-amber-200 shadow-sm flex-shrink-0 whitespace-nowrap">
                  {t.startBadge}
                </span>
              </div>
            )}

            {/* Assembled Interactive Tiles directly underneath */}
            {assembledIds.length === 0 ? (
              <div className="py-4 text-center px-4 font-sans text-xs sm:text-sm text-slate-400 border border-dashed border-slate-700/80 rounded-lg bg-slate-900/30">
                {t.chainEmptyPrompt}
              </div>
            ) : (
              <div className="flex flex-col gap-2 w-full">
                {assembledIds.map((id, index) => {
                  const opt = step.options.find((o) => o.id === id);
                  if (!opt) return null;
                  return (
                    <FormulaTile
                      key={id}
                      option={opt}
                      mode="assembled"
                      orderNumber={index + 1}
                      totalInChain={assembledIds.length}
                      lang={lang}
                      onMoveUp={() => handleMoveInChain(index, index - 1)}
                      onMoveDown={() => handleMoveInChain(index, index + 1)}
                      onRemove={() => handleRemoveFromChain(id)}
                      disabled={isStepFinished}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Candidate Pool */}
      <div className="flex flex-col gap-3 w-full">
        <span className="font-pixel text-[11px] sm:text-xs text-slate-300 flex items-center gap-2">
          <span className="w-2 h-2 bg-amber-400"></span>
          {isChainStep
            ? `${t.availableBlocks} (${step.options.length} TOTAL, ${step.correctSequence?.length || 4} NEEDED)`
            : t.chooseAnswerCard}
        </span>

        <div className="flex flex-col gap-2.5 w-full">
          {(shuffledOptions.length > 0 ? shuffledOptions : step.options).map((option) => {
            const isSelected = isChainStep
              ? assembledIds.includes(option.id)
              : selectedOptionId === option.id;

            return (
              <FormulaTile
                key={option.id}
                option={option}
                mode="selectable"
                isSelected={isSelected}
                lang={lang}
                onSelect={() => {
                  if (isChainStep) {
                    handleAddToChain(option.id);
                  } else {
                    handleSelectOption(option.id);
                  }
                }}
                disabled={isStepFinished}
              />
            );
          })}
        </div>
      </div>

      {/* Action Buttons Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
        {/* Left Actions: Hints & Solution */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleNextHint}
            className="pixel-btn px-3 py-2 bg-[#1e2238] hover:bg-[#282d4b] border border-cyan-500/40 text-cyan-300 rounded text-xs font-pixel flex items-center gap-1.5 transition shadow-sm"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            {t.hint} {hintLevel > 0 ? `(${hintLevel})` : ''}
          </button>

          <button
            type="button"
            onClick={handleShowSolution}
            className="pixel-btn px-3 py-2 bg-[#1e2238] hover:bg-[#282d4b] border border-purple-500/40 text-purple-300 rounded text-xs font-pixel flex items-center gap-1.5 transition shadow-sm"
          >
            <BookOpen className="w-3.5 h-3.5" />
            {t.explanation}
          </button>
        </div>

        {/* Right Actions: Check / Next */}
        <div className="flex items-center gap-2">
          {!isStepFinished ? (
            <button
              type="button"
              onClick={handleCheck}
              className="pixel-btn px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 active:bg-cyan-600 text-black font-pixel text-xs rounded border-2 border-black flex items-center gap-2 font-bold shadow-[0_4px_0_0_#0e7490] transition"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              {t.check}
            </button>
          ) : (
            onNextStep && (
              <button
                type="button"
                onClick={onNextStep}
                className="pixel-btn px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-black font-pixel text-xs rounded border-2 border-black flex items-center gap-2 font-bold shadow-[0_4px_0_0_#065f46] transition animate-bounce"
              >
                {t.next}
                <ArrowRight className="w-4 h-4" />
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};
