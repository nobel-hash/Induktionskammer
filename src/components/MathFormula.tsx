import React, { useMemo } from 'react';
import katex from 'katex';

interface MathFormulaProps {
  math: string;
  block?: boolean;
  className?: string;
  onErrorFallback?: string;
}

interface ParsedSegment {
  type: 'text' | 'math';
  content: string;
}

/**
 * Parses a string that contains LaTeX, markdown-style $...$, or \text{...} blocks
 * into alternating text and math segments for clean, responsive browser rendering.
 */
export function parseLatexTextMix(input: string): ParsedSegment[] {
  if (!input) return [];

  // Multi-line aligned environments must stay intact as a single block for KaTeX
  if (input.includes('\\begin{')) {
    return [{ type: 'math', content: input }];
  }

  // 1. Explicit markdown-style math delimiters: $...$
  if (input.includes('$')) {
    const parts = input.split('$');
    const result: ParsedSegment[] = [];
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!part) continue;
      result.push({
        type: i % 2 === 1 ? 'math' : 'text',
        content: part,
      });
    }
    return result;
  }

  // 2. Prose containing \text{...}
  if (input.includes('\\text{')) {
    const result: ParsedSegment[] = [];
    let remaining = input;

    while (remaining.length > 0) {
      const textStart = remaining.indexOf('\\text{');
      if (textStart === -1) {
        if (remaining.trim()) {
          result.push({ type: 'math', content: remaining.trim() });
        }
        break;
      }

      if (textStart > 0) {
        const mathBefore = remaining
          .substring(0, textStart)
          .replace(/(\\quad|\\qquad|\\;|\\,|\s)+$/, '')
          .trim();
        if (mathBefore) {
          result.push({ type: 'math', content: mathBefore });
        }
      }

      const braceStart = textStart + 6; // Index after \text{
      let depth = 1;
      let textEnd = -1;
      for (let i = braceStart; i < remaining.length; i++) {
        if (remaining[i] === '{') depth++;
        else if (remaining[i] === '}') {
          depth--;
          if (depth === 0) {
            textEnd = i;
            break;
          }
        }
      }

      if (textEnd !== -1) {
        const textContent = remaining.substring(braceStart, textEnd);
        if (textContent) {
          result.push({ type: 'text', content: textContent });
        }
        remaining = remaining
          .substring(textEnd + 1)
          .replace(/^(\\quad|\\qquad|\\;|\\,)+/, ' ');
      } else {
        result.push({ type: 'math', content: remaining });
        break;
      }
    }

    return result;
  }

  // Pure formula
  return [{ type: 'math', content: input }];
}

export const MathFormula: React.FC<MathFormulaProps> = ({
  math,
  block = false,
  className = '',
  onErrorFallback,
}) => {
  // If block display mode is explicitly requested, render full KaTeX block
  if (block || math.includes('\\begin{')) {
    let html = '';
    try {
      html = katex.renderToString(math, {
        displayMode: block,
        throwOnError: false,
        strict: false,
      });
    } catch (e) {
      console.warn('KaTeX render error:', e);
    }

    if (!html) {
      return (
        <code className={`font-mono text-xs bg-slate-800 text-amber-300 px-2 py-1 rounded ${className}`}>
          {onErrorFallback || math}
        </code>
      );
    }

    return (
      <div
        className={`w-full overflow-x-auto py-1 scrollbar-thin ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  // Parse mixed text and inline math
  const segments = useMemo(() => parseLatexTextMix(math), [math]);

  // If only one segment and it's pure math, render inline KaTeX
  if (segments.length === 1 && segments[0].type === 'math') {
    let html = '';
    try {
      html = katex.renderToString(segments[0].content, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
    } catch (e) {
      console.warn('KaTeX render error:', e);
    }

    if (!html) {
      return (
        <code className={`font-mono text-xs bg-slate-800 text-amber-300 px-1 py-0.5 rounded ${className}`}>
          {onErrorFallback || math}
        </code>
      );
    }

    return (
      <span
        className={`inline-block max-w-full overflow-x-auto align-middle ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  // Mixed text + inline math: renders text spans and crisp KaTeX math tokens
  return (
    <span className={`inline leading-relaxed text-inherit break-words whitespace-normal ${className}`}>
      {segments.map((segment, idx) => {
        if (segment.type === 'text') {
          return (
            <span key={idx} className="whitespace-normal">
              {segment.content}
            </span>
          );
        }

        // Math segment
        let html = '';
        try {
          html = katex.renderToString(segment.content, {
            displayMode: false,
            throwOnError: false,
            strict: false,
          });
        } catch (e) {
          console.warn('KaTeX render error on segment:', segment.content, e);
        }

        if (!html) {
          return (
            <span key={idx} className="font-mono text-xs text-amber-300 px-1">
              {segment.content}
            </span>
          );
        }

        return (
          <span
            key={idx}
            className="inline-block align-baseline whitespace-nowrap mx-0.5 my-0.5"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
};

