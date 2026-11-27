/**
 * Mathematical Exercise Definitions for "Induktionskammer – Flucht aus dem Pixel-Tresor"
 * Supports English ('en') and German ('de'). Default language: English.
 * Scoring: 10 points per room (3 x 10 = 30 points) + 10 bonus points for opening the Pixel Vault (Total = 40 points).
 */

export type Language = 'en' | 'de';

export interface FormulaOption {
  id: string;
  latex: string;
  label?: string;
  isCorrect: boolean;
  explanation: string;
}

export interface ProofStep {
  id: 'ia' | 'iv' | 'is' | 'conclusion';
  title: string;
  subtitle: string;
  question: string;
  points: number;
  options: FormulaOption[];
  correctSequence?: string[]; // For 'is' (Induktionsschluss chain)
  chainStartLatex?: string;   // Fixed, unmovable starting expression at the top of the chain box
  hints: string[];
  fullExplanation: string;
}

export interface RoomData {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  lore: string;
  rune: string;
  color: string;
  glowColor: string;
  claimLatex: string;
  claimText: string;
  steps: ProofStep[];
  completeProofLatex: string;
  summaryText: string;
}

export const getRooms = (lang: Language = 'en'): RoomData[] => {
  if (lang === 'en') {
    return [
      // ==========================================
      // ROOM 1: THE SEAL OF ODDS (EN)
      // ==========================================
      {
        id: 1,
        slug: 'the-seal-of-odds',
        name: 'The Seal of Odds',
        subtitle: 'Chamber I: The Magic Formula',
        lore: 'An ancient stone inscription demands proof that the formula always produces an odd number.',
        rune: 'Ψ',
        color: '#38bdf8', // Sky/cyan
        glowColor: 'rgba(56, 189, 248, 0.4)',
        claimLatex: '\\forall n \\in \\mathbb{N}_0: \\quad n^2 + n + 1 \\text{ is odd}',
        claimText: 'For all natural numbers n (including 0), the expression n² + n + 1 is always an odd number.',
        steps: [
          {
            id: 'ia',
            title: '1. Base Case (IA)',
            subtitle: 'Verify the smallest natural number in the domain',
            question: 'Calculate the value of n² + n + 1 for the base value n = 0:',
            points: 2,
            options: [
              {
                id: 'r1_ia_val_0',
                latex: '0^2 + 0 + 1 = 0',
                isCorrect: false,
                explanation: 'Calculation error: 0² + 0 + 1 equals 1, not 0! Also, 0 is even, not odd.',
              },
              {
                id: 'r1_ia_val_1_correct',
                latex: '0^2 + 0 + 1 = 0 + 0 + 1 = 1 = 2 \\cdot 0 + 1',
                isCorrect: true,
                explanation: 'Correct! For n = 0, we get 1. Since 1 = 2·0 + 1, 1 is odd. The base case holds!',
              },
              {
                id: 'r1_ia_val_2',
                latex: '0^2 + 0 + 1 = 2',
                isCorrect: false,
                explanation: 'Incorrect: 0 + 0 + 1 is 1, not 2. Furthermore, 2 is an even number.',
              },
              {
                id: 'r1_ia_val_3',
                latex: '1^2 + 1 + 1 = 3',
                isCorrect: false,
                explanation: 'While 3 is odd, this is for n = 1. For n ∈ ℕ₀, induction must start at n = 0.',
              },
            ],
            hints: [
              'Note the domain: ℕ₀ contains 0 as its smallest element.',
              'Substitute n = 0 into the formula n² + n + 1: 0² + 0 + 1 = 1.',
            ],
            fullExplanation: 'For n = 0: 0² + 0 + 1 = 1 = 2·0 + 1. A number is odd if it can be written as 2k + 1. 1 satisfies this for k = 0.',
          },
          {
            id: 'iv',
            title: '2. Induction Hypothesis (IV)',
            subtitle: 'Formulate the hypothesis for an arbitrary n',
            question: 'Which statement describes the correct induction hypothesis for a fixed n ∈ ℕ₀?',
            points: 2,
            options: [
              {
                id: 'r1_iv_correct',
                latex: 'n^2 + n + 1 = 2m + 1 \\quad \\text{for some } m \\in \\mathbb{Z}',
                isCorrect: true,
                explanation: 'Exact! Odd numbers can algebraically always be written in the form 2m + 1 with integer m.',
              },
              {
                id: 'r1_iv_even',
                latex: 'n^2 + n + 1 = 2m \\quad \\text{for some } m \\in \\mathbb{Z}',
                isCorrect: false,
                explanation: 'Incorrect: The form 2m describes EVEN numbers. The claim requires ODD numbers (2m + 1).',
              },
              {
                id: 'r1_iv_future',
                latex: '(n+1)^2 + (n+1) + 1 = 2m + 1',
                isCorrect: false,
                explanation: 'This is the claim for (n+1) that still needs to be proven, not the hypothesis for n.',
              },
            ],
            hints: [
              'What does it mean algebraically for a number to be odd?',
              'An odd number leaves remainder 1 when divided by 2, hence 2m + 1.',
            ],
            fullExplanation: 'We assume the claim holds for an arbitrary fixed n ∈ ℕ₀: n² + n + 1 = 2m + 1 for some m ∈ ℤ.',
          },
          {
            id: 'is',
            title: '3. Induction Step (IS)',
            subtitle: 'Arrange algebraic transformation steps in the correct order',
            question: 'Prove the statement for n + 1. Select and arrange exactly the 4 correct building blocks (Note: 6 blocks available, 2 are distractors):',
            points: 4,
            chainStartLatex: '(n+1)^2 + (n+1) + 1',
            options: [
              {
                id: 'r1_is_1',
                latex: '= n^2 + 2n + 1 + n + 1 + 1 \\quad \\text{(Expand binomial)}',
                isCorrect: true,
                explanation: 'Correct: Expand (n+1)² = n² + 2n + 1 and substitute (n+1).',
              },
              {
                id: 'r1_is_2',
                latex: '= (n^2 + n + 1) + 2n + 2 \\quad \\text{(Regroup to IH)}',
                isCorrect: true,
                explanation: 'Correct: Regroup terms to isolate the induction hypothesis (n² + n + 1).',
              },
              {
                id: 'r1_is_3',
                latex: '= 2m + 1 + 2n + 2 \\quad \\text{(Substitute IH)}',
                isCorrect: true,
                explanation: 'Correct: By the induction hypothesis, replace (n² + n + 1) with (2m + 1).',
              },
              {
                id: 'r1_is_4',
                latex: '= 2(m + n + 1) + 1 \\quad \\text{(Factor out 2)}',
                isCorrect: true,
                explanation: 'Correct: Factor 2 out of (2m + 2n + 2). This yields 2q + 1 with q = m + n + 1!',
              },
              // Natural distractors
              {
                id: 'r1_is_distractor_1',
                latex: '= (n^2 + n + 1) + 2n + 1 \\quad \\text{(Combine constants)}',
                isCorrect: false,
                explanation: 'Careful: The sum of constants is 1 + 1 + 1 = 3, which is 1 + 2. A +1 is missing here!',
              },
              {
                id: 'r1_is_distractor_2',
                latex: '= 2(m + n) + 2 \\quad \\text{(Factor out 2)}',
                isCorrect: false,
                explanation: 'Here the +1 was accidentally dropped, which would lose the odd property.',
              },
            ],
            correctSequence: ['r1_is_1', 'r1_is_2', 'r1_is_3', 'r1_is_4'],
            hints: [
              'First expand brackets: (n+1)² + (n+1) + 1 = n² + 2n + 1 + n + 1 + 1.',
              'Regroup terms so that (n² + n + 1) is grouped together.',
              'Substitute 2m + 1 for (n² + n + 1) and factor out 2.',
            ],
            fullExplanation: `(n+1)² + (n+1) + 1
= n² + 2n + 1 + n + 1 + 1  (Expand binomial)
= (n² + n + 1) + 2n + 2  (Regroup to IH)
= 2m + 1 + 2n + 2  (Substitute IH)
= 2(m + n + 1) + 1  (Factor out 2).
Thus, the form 2q + 1 with q = m + n + 1 is reached.`,
          },
          {
            id: 'conclusion',
            title: '4. Conclusion',
            subtitle: 'Shatter the seal',
            question: 'Which final conclusion correctly completes the proof by induction?',
            points: 2,
            options: [
              {
                id: 'r1_c_exact_user',
                latex: '\\text{Since the expression for } n+1 \\text{ takes the form } 2m\' + 1 \\text{ (with } m\' = m + n + 1 \\in \\mathbb{N}\\text{) and any multiple of 2 plus 1 is by definition always odd, the claim is proven.} \\quad \\square',
                isCorrect: true,
                explanation: 'Completely correct! The expression for n+1 takes the form 2m\' + 1, proving the statement by definition of odd numbers.',
              },
              {
                id: 'r1_c_wrong_even',
                latex: '\\text{Since the expression for } n+1 \\text{ takes the form } 2m\', \\text{ the expression is always even and the proof is complete.}',
                isCorrect: false,
                explanation: 'Contradiction: The term has remainder +1 (form 2m\' + 1), which is the definition of an odd number!',
              },
            ],
            hints: [
              'Consider what happens with variable m\' = m + n + 1.',
              'A multiple of 2 plus 1 (form 2m\' + 1) is odd by definition.',
            ],
            fullExplanation: 'Since the expression for n+1 takes the form 2m\' + 1 (with m\' = m + n + 1 ∈ ℕ) and any multiple of 2 plus 1 is by definition odd, the claim is proven.',
          },
        ],
        completeProofLatex: `\\begin{aligned}
\\textbf{IA: } & n = 0: \\quad 0^2 + 0 + 1 = 1 = 2\\cdot 0 + 1 \\\\[4pt]
\\textbf{IV: } & n^2 + n + 1 = 2m + 1 \\quad (m \\in \\mathbb{Z}) \\\\[4pt]
\\textbf{IS: } & (n+1)^2 + (n+1) + 1 \\\\[2pt]
&= n^2 + 2n + 1 + n + 1 + 1 \\quad (\\text{Expand binomial}) \\\\[2pt]
&= (n^2 + n + 1) + 2n + 2 \\quad (\\text{Regroup to IH}) \\\\[2pt]
&= 2m + 1 + 2n + 2 \\quad (\\text{Substitute IH}) \\\\[2pt]
&= 2(m + n + 1) + 1 \\quad (\\text{Factor out 2}) \\\\[4pt]
\\textbf{Conclusion: } & \\text{Since the expression for } n+1 \\text{ takes the form } 2m' + 1 \\text{ (with } m' = m + n + 1 \\in \\mathbb{N}\\text{)} \\\\[2pt]
& \\text{and a multiple of 2 plus 1 is always odd, the claim is proven.} \\quad \\square
\\end{aligned}`,
        summaryText: 'You proved: n² + n + 1 takes the form 2m\' + 1 for all n ∈ ℕ₀ and is therefore always odd!',
      },

      // ==========================================
      // ROOM 2: THE SEAL OF EVENS (EN)
      // ==========================================
      {
        id: 2,
        slug: 'the-seal-of-evens',
        name: 'The Seal of Evens',
        subtitle: 'Chamber II: The Even Gate',
        lore: 'Heavy stone gates require proof that the expression n² + n always remains divisible by 2.',
        rune: 'Ω',
        color: '#a855f7', // Purple
        glowColor: 'rgba(168, 85, 247, 0.4)',
        claimLatex: '\\forall n \\in \\mathbb{N}_0: \\quad n^2 + n \\text{ is even}',
        claimText: 'For all natural numbers n (including 0), the expression n² + n is always an even number (divisible by 2).',
        steps: [
          {
            id: 'ia',
            title: '1. Base Case (IA)',
            subtitle: 'Check the base value n = 0',
            question: 'Calculate the value of n² + n for the base value n = 0:',
            points: 2,
            options: [
              {
                id: 'r2_ia_correct',
                latex: '0^2 + 0 = 0 = 2 \\cdot 0',
                isCorrect: true,
                explanation: 'Correct! 0² + 0 = 0 = 2·0 is divisible by 2 without remainder and thus an even number.',
              },
              {
                id: 'r2_ia_wrong',
                latex: '0^2 + 0 = 1',
                isCorrect: false,
                explanation: 'Calculation error: 0 + 0 is 0, not 1!',
              },
              {
                id: 'r2_ia_start_one',
                latex: '1^2 + 1 = 2 = 2 \\cdot 1',
                isCorrect: false,
                explanation: 'While 2 is even, the induction base for n ∈ ℕ₀ must start at n = 0.',
              },
            ],
            hints: [
              'Substitute n = 0 into n² + n.',
              'Is 0 an even number? Yes, 0 = 2 · 0.',
            ],
            fullExplanation: 'For n = 0, 0² + 0 = 0 = 2·0. Since 0 is divisible by 2 with remainder 0, the base case holds.',
          },
          {
            id: 'iv',
            title: '2. Induction Hypothesis (IV)',
            subtitle: 'Algebraic definition of even numbers',
            question: 'Which assumption correctly defines the hypothesis "is even"?',
            points: 2,
            options: [
              {
                id: 'r2_iv_correct',
                latex: 'n^2 + n = 2m \\quad \\text{for some } m \\in \\mathbb{Z}',
                isCorrect: true,
                explanation: 'Excellent! An even number is by definition an integer multiple of 2 (i.e., 2m).',
              },
              {
                id: 'r2_iv_odd',
                latex: 'n^2 + n = 2m + 1 \\quad \\text{for some } m \\in \\mathbb{Z}',
                isCorrect: false,
                explanation: 'Incorrect: 2m + 1 describes ODD numbers. In this room we are proving EVEN numbers!',
              },
              {
                id: 'r2_iv_unbound',
                latex: 'n^2 + n = 2n',
                isCorrect: false,
                explanation: 'Incorrect: n is the fixed induction variable, not a free integer multiplier m.',
              },
            ],
            hints: [
              'A number is even if it is divisible by 2: form 2m.',
              'Be careful not to choose the odd form 2m + 1.',
            ],
            fullExplanation: 'The induction hypothesis states: Assume n² + n = 2m holds for some m ∈ ℤ for an arbitrary n ∈ ℕ₀.',
          },
          {
            id: 'is',
            title: '3. Induction Step (IS)',
            subtitle: 'Step-by-step transformation for n + 1',
            question: 'Prove the statement for n + 1. Select and arrange exactly the 4 correct building blocks (Note: 6 blocks available, 2 are distractors):',
            points: 4,
            chainStartLatex: '(n+1)^2 + (n+1)',
            options: [
              {
                id: 'r2_is_1',
                latex: '= n^2 + 2n + 1 + n + 1 \\quad \\text{(Expand binomial)}',
                isCorrect: true,
                explanation: 'Correct: Expand: (n+1)² + (n+1) = n² + 2n + 1 + n + 1.',
              },
              {
                id: 'r2_is_2',
                latex: '= n^2 + n + 2n + 2 \\quad \\text{(Regroup to IH)}',
                isCorrect: true,
                explanation: 'Correct: Regroup terms: (n² + n) + 2n + 2.',
              },
              {
                id: 'r2_is_3',
                latex: '= 2m + 2n + 2 \\quad \\text{(Substitute IH)}',
                isCorrect: true,
                explanation: 'Correct: Replace (n² + n) with 2m according to the hypothesis.',
              },
              {
                id: 'r2_is_4',
                latex: '= 2(m + n + 1) \\quad \\text{(Factor out 2)}',
                isCorrect: true,
                explanation: 'Correct: Every summand is divisible by 2. Factor out 2: 2(m + n + 1).',
              },
              // Distractors
              {
                id: 'r2_is_distractor_plus_one',
                latex: '= 2m + 2n + 1 \\quad \\text{(Combine terms)}',
                isCorrect: false,
                explanation: 'Where would +1 come from? In (n+1)² + (n+1), 1 + 1 = 2, not 1! +1 would incorrectly imply an odd number.',
              },
              {
                id: 'r2_is_distractor_odd_form',
                latex: '= 2(m + n + 1) + 1 \\quad \\text{(Factor out 2)}',
                isCorrect: false,
                explanation: 'Incorrect: All summands (2m, 2n, 2) are even. No remainder +1 remains.',
              },
            ],
            correctSequence: ['r2_is_1', 'r2_is_2', 'r2_is_3', 'r2_is_4'],
            hints: [
              'Expand (n+1)² + (n+1): 1 + 1 gives 2.',
              'Substitute 2m for (n² + n): gives 2m + 2n + 2.',
              'Factor 2 out of all three terms. No +1 remainder should be left!',
            ],
            fullExplanation: `(n+1)² + (n+1)
= n² + 2n + 1 + n + 1  (Expand binomial)
= n² + n + 2n + 2  (Regroup to IH)
= 2m + 2n + 2  (Substitute IH)
= 2(m + n + 1)  (Factor out 2).`,
          },
          {
            id: 'conclusion',
            title: '4. Conclusion',
            subtitle: 'Unseal the Chamber of Evens',
            question: 'How do you conclude the proof of evenness?',
            points: 2,
            options: [
              {
                id: 'r2_c_correct',
                latex: '\\text{Since } m \\text{ and } n \\text{ are natural numbers, the expression } (m + n + 1) \\text{ is also a natural number } m\'. \\text{ The term has the form } 2m\', \\text{ which by definition is an even number.} \\quad \\square',
                isCorrect: true,
                explanation: 'Exact! The expression (m + n + 1) is a natural number m\'. The term has form 2m\' and is therefore even.',
              },
              {
                id: 'r2_c_odd',
                latex: '\\text{Since } m \\text{ and } n \\text{ are natural numbers, the term has form } 2m\' + 1, \\text{ which defines an even number.}',
                isCorrect: false,
                explanation: 'Contradiction: 2m\' + 1 defines odd numbers, not even numbers!',
              },
            ],
            hints: [
              'Since 2 could be factored out entirely, the form is 2m\'.',
              'An expression of form 2m\' with natural number m\' proves evenness by definition.',
            ],
            fullExplanation: 'Since m and n are natural numbers, (m + n + 1) is also a natural number m\'. The term has the form 2m\', which by definition is an even number.',
          },
        ],
        completeProofLatex: `\\begin{aligned}
\\textbf{IA: } & n = 0: \\quad 0^2 + 0 = 0 = 2\\cdot 0 \\\\[4pt]
\\textbf{IV: } & n^2 + n = 2m \\quad (m \\in \\mathbb{Z}) \\\\[4pt]
\\textbf{IS: } & (n+1)^2 + (n+1) \\\\[2pt]
&= n^2 + 2n + 1 + n + 1 \\quad (\\text{Expand binomial}) \\\\[2pt]
&= n^2 + n + 2n + 2 \\quad (\\text{Regroup to IH}) \\\\[2pt]
&= 2m + 2n + 2 \\quad (\\text{Substitute IH}) \\\\[2pt]
&= 2(m + n + 1) \\quad (\\text{Factor out 2}) \\\\[4pt]
\\textbf{Conclusion: } & \\text{Since } m, n \\in \\mathbb{N}\\text{, } m' = m + n + 1 \\in \\mathbb{N}. \\\\[2pt]
& \\text{The term has the form } 2m'\\text{, which is even by definition.} \\quad \\square
\\end{aligned}`,
        summaryText: 'You proved: n² + n is divisible by 2 for all n ∈ ℕ₀ and takes the form 2m\'!',
      },

      // ==========================================
      // ROOM 3: THE FORMULA CHAMBER (EN)
      // ==========================================
      {
        id: 3,
        slug: 'the-formula-chamber',
        name: 'The Formula Chamber',
        subtitle: 'Chamber III: Sum of Squares',
        lore: 'In the innermost sanctum rests the famous sum of squares formula guarding the Pixel Vault.',
        rune: 'Σ',
        color: '#eab308', // Amber/gold
        glowColor: 'rgba(234, 179, 8, 0.4)',
        claimLatex: '\\forall n \\in \\mathbb{N}_0: \\quad \\sum_{k=0}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}',
        claimText: 'For all natural numbers n, the sum of the first n squares equals n(n+1)(2n+1) / 6.',
        steps: [
          {
            id: 'ia',
            title: '1. Base Case (IA)',
            subtitle: 'Verify both sides of the equation for n = 0',
            question: 'Calculate the value of both sides for the base value n = 0:',
            points: 2,
            options: [
              {
                id: 'r3_ia_correct',
                latex: '\\sum_{k=0}^0 k^2 = 0^2 = 0 \\quad \\text{and} \\quad \\frac{0(0+1)(2\\cdot 0 + 1)}{6} = 0',
                isCorrect: true,
                explanation: 'Perfect! Both sides equal 0. The base case at n = 0 is verified.',
              },
              {
                id: 'r3_ia_wrong_calc',
                latex: '\\sum_{k=0}^0 k^2 = 1 \\quad \\text{and} \\quad \\frac{0(1)(1)}{6} = 1',
                isCorrect: false,
                explanation: 'Calculation error: 0² = 0 and 0 / 6 = 0, never 1!',
              },
              {
                id: 'r3_ia_start_one',
                latex: 'n = 1: \\quad 1^2 = 1 = \\frac{1(2)(3)}{6}',
                isCorrect: false,
                explanation: 'While this holds for n = 1, for n ∈ ℕ₀ the base case must be shown at n = 0.',
              },
            ],
            hints: [
              'Calculate the sum only for k = 0 (which is 0²).',
              'Calculate the fraction with n = 0 in numerator: 0 · (0+1) · (2·0+1) = 0.',
            ],
            fullExplanation: 'For n = 0: LHS = 0² = 0. RHS = (0·1·1)/6 = 0. Both sides match.',
          },
          {
            id: 'iv',
            title: '2. Induction Hypothesis (IV)',
            subtitle: 'The validity of the formula for n',
            question: 'Which equation represents the correct induction hypothesis?',
            points: 2,
            options: [
              {
                id: 'r3_iv_correct',
                latex: '\\sum_{k=0}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6} \\quad \\text{holds for some } n \\in \\mathbb{N}_0',
                isCorrect: true,
                explanation: 'Correct! We assume the formula is true for an arbitrary fixed n ∈ ℕ₀.',
              },
              {
                id: 'r3_iv_goal',
                latex: '\\sum_{k=0}^{n+1} k^2 = \\frac{(n+1)(n+2)(2n+3)}{6}',
                isCorrect: false,
                explanation: 'This is the induction goal for n+1 that we want to prove!',
              },
              {
                id: 'r3_iv_linear',
                latex: '\\sum_{k=0}^{n} k = \\frac{n(n+1)}{2}',
                isCorrect: false,
                explanation: 'This is Gauss’s formula for linear numbers k, but here we are summing squares k².',
              },
            ],
            hints: [
              'The induction hypothesis takes the claim unchanged for an arbitrary n.',
              'Do not confuse the assumption with the goal for n+1.',
            ],
            fullExplanation: 'Induction hypothesis: For an arbitrary n ∈ ℕ₀: ∑_{k=0}^n k² = [n(n+1)(2n+1)] / 6.',
          },
          {
            id: 'is',
            title: '3. Induction Step (IS)',
            subtitle: 'The algebraic transformation chain',
            question: 'Prove the statement for n + 1. Select and arrange exactly the 6 correct steps (Note: 8 blocks available, 2 are distractors):',
            points: 4,
            chainStartLatex: '\\sum_{k=0}^{n+1} k^2',
            options: [
              {
                id: 'r3_is_1',
                latex: '= \\sum_{k=0}^n k^2 + (n+1)^2 \\quad \\text{(Split off (n+1)²)}',
                isCorrect: true,
                explanation: 'Correct: The sum up to n+1 splits into the sum up to n plus the last term (n+1)²',
              },
              {
                id: 'r3_is_2',
                latex: '= \\frac{n(n+1)(2n+1)}{6} + (n+1)^2 \\quad \\text{(Substitute IH)}',
                isCorrect: true,
                explanation: 'Correct: Replace the sum up to n with the fraction from the induction hypothesis.',
              },
              {
                id: 'r3_is_3',
                latex: '= \\frac{n(n+1)(2n+1) + 6(n+1)^2}{6} \\quad \\text{(Common denominator 6)}',
                isCorrect: true,
                explanation: 'Correct: Expand (n+1)² by 6: 6(n+1)² / 6.',
              },
              {
                id: 'r3_is_4',
                latex: '= \\frac{(n+1)\\big[ n(2n+1) + 6(n+1) \\big]}{6} \\quad \\text{(Factor out (n+1))}',
                isCorrect: true,
                explanation: 'Correct: Both terms in the numerator contain (n+1). Factor out (n+1).',
              },
              {
                id: 'r3_is_5',
                latex: '= \\frac{(n+1)(2n^2 + 7n + 6)}{6} \\quad \\text{(Simplify in brackets)}',
                isCorrect: true,
                explanation: 'Correct: n(2n+1) + 6(n+1) = 2n² + n + 6n + 6 = 2n² + 7n + 6.',
              },
              {
                id: 'r3_is_6',
                latex: '= \\frac{(n+1)(n+2)(2n+3)}{6} \\quad \\text{(Factor polynomial)}',
                isCorrect: true,
                explanation: 'Correct: 2n² + 7n + 6 factors into (n+2)(2n+3).',
              },
              // Distractors
              {
                id: 'r3_is_distractor_power',
                latex: '= \\sum_{k=0}^n k^2 + (n+1) \\quad \\text{(Add term)}',
                isCorrect: false,
                explanation: 'Error: Squares are being summed! The (n+1)-th term is (n+1)², not (n+1).',
              },
              {
                id: 'r3_is_distractor_denom',
                latex: '= \\frac{n(n+1)(2n+1) + (n+1)^2}{6} \\quad \\text{(Common denominator 6)}',
                isCorrect: false,
                explanation: 'Error: (n+1)² must be multiplied by 6 to have common denominator 6!',
              },
            ],
            correctSequence: ['r3_is_1', 'r3_is_2', 'r3_is_3', 'r3_is_4', 'r3_is_5', 'r3_is_6'],
            hints: [
              'Split off the last term (n+1)² from the sum.',
              'Use the induction hypothesis to replace the sum with the fraction.',
              'Put over a common denominator 6 and factor out (n+1).',
            ],
            fullExplanation: `\\sum_{k=0}^{n+1} k^2
= \\sum_{k=0}^n k^2 + (n+1)^2
= \\frac{n(n+1)(2n+1)}{6} + (n+1)^2
= \\frac{n(n+1)(2n+1) + 6(n+1)^2}{6}
= \\frac{(n+1)[n(2n+1) + 6(n+1)]}{6}
= \\frac{(n+1)(2n^2 + 7n + 6)}{6}
= \\frac{(n+1)(n+2)(2n+3)}{6}`,
          },
          {
            id: 'conclusion',
            title: '4. Conclusion',
            subtitle: 'Final breakthrough to the Pixel Vault',
            question: 'What is the conclusive conclusion of the proof by induction?',
            points: 2,
            options: [
              {
                id: 'r3_c_correct',
                latex: '\\text{The expression matches the right side for } n+1: \\frac{(n+1)((n+1)+1)(2(n+1)+1)}{6}. \\text{ By induction, the formula holds for all } n \\in \\mathbb{N}_0. \\quad \\square',
                isCorrect: true,
                explanation: 'Brilliant! The transformed term exactly matches the target formula with (n+1) substituted.',
              },
              {
                id: 'r3_c_wrong',
                latex: '\\text{The formula only holds for even } n, \\text{ so the claim remains incomplete.}',
                isCorrect: false,
                explanation: 'Incorrect: The induction step proved validity for any arbitrary successor n+1 without restrictions.',
              },
            ],
            hints: [
              'Verify that (n+2) = (n+1)+1 and (2n+3) = 2(n+1)+1.',
              'Since IA and IS hold, the formula is universally true for all n ∈ ℕ₀.',
            ],
            fullExplanation: 'The result equals [(n+1)((n+1)+1)(2(n+1)+1)] / 6. By mathematical induction, the formula holds for all n ∈ ℕ₀.',
          },
        ],
        completeProofLatex: `\\begin{aligned}
\\textbf{IA: } & n = 0: \\quad 0^2 = 0 = \\frac{0\\cdot 1 \\cdot 1}{6} \\\\[4pt]
\\textbf{IV: } & \\sum_{k=0}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6} \\\\[4pt]
\\textbf{IS: } & \\sum_{k=0}^{n+1} k^2 \\\\[2pt]
&= \\sum_{k=0}^n k^2 + (n+1)^2 \\quad (\\text{Split off (n+1)²}) \\\\[2pt]
&= \\frac{n(n+1)(2n+1)}{6} + (n+1)^2 \\quad (\\text{Substitute IH}) \\\\[2pt]
&= \\frac{n(n+1)(2n+1) + 6(n+1)^2}{6} \\quad (\\text{Common denom. 6}) \\\\[2pt]
&= \\frac{(n+1)\\big[ n(2n+1) + 6(n+1) \\big]}{6} \\quad (\\text{Factor out (n+1)}) \\\\[2pt]
&= \\frac{(n+1)(2n^2 + 7n + 6)}{6} \\quad (\\text{Simplify in brackets}) \\\\[2pt]
&= \\frac{(n+1)(n+2)(2n+3)}{6} \\quad (\\text{Factor polynomial}) \\\\[4pt]
\\textbf{Conclusion: } & \\text{The formula holds for } n+1. \\text{ Hence, it is proven for all } n \\in \\mathbb{N}_0. \\quad \\square
\\end{aligned}`,
        summaryText: 'You proved: The sum of squares formula holds for all natural numbers n ∈ ℕ₀!',
      },
    ];
  }

  // ==========================================
  // GERMAN VERSION (DE)
  // ==========================================
  return [
    // RAUM 1: DAS SIEGEL DER UNGERADE
    {
      id: 1,
      slug: 'siegel-der-ungerade',
      name: 'Das Siegel der Ungerade',
      subtitle: 'Chamber I: Die magische Zahlformel',
      lore: 'Eine alte Schrifttafel verlangt den Beweis, dass der Zauberausdruck stets eine ungerade Zahl erschafft.',
      rune: 'Ψ',
      color: '#38bdf8', // Sky/cyan
      glowColor: 'rgba(56, 189, 248, 0.4)',
      claimLatex: '\\forall n \\in \\mathbb{N}_0: \\quad n^2 + n + 1 \\text{ ist ungerade}',
      claimText: 'Für alle natürlichen Zahlen n (inklusive 0) ist der Term n² + n + 1 stets eine ungerade Zahl.',
      steps: [
        {
          id: 'ia',
          title: '1. Induktionsanfang (IA)',
          subtitle: 'Überprüfe die kleinste natürliche Zahl der Grundmenge',
          question: 'Berechne den Wert des Terms n² + n + 1 für den Anfangswert n = 0:',
          points: 2,
          options: [
            {
              id: 'r1_ia_val_0',
              latex: '0^2 + 0 + 1 = 0',
              isCorrect: false,
              explanation: 'Falsch gerechnet: 0² + 0 + 1 ergibt 1, nicht 0! Zudem ist 0 gerade, nicht ungerade.',
            },
            {
              id: 'r1_ia_val_1_correct',
              latex: '0^2 + 0 + 1 = 0 + 0 + 1 = 1 = 2 \\cdot 0 + 1',
              isCorrect: true,
              explanation: 'Richtig! Für n = 0 ergibt sich 1. Da 1 = 2·0 + 1 ist 1 ungerade. Der Induktionsanfang gilt!',
            },
            {
              id: 'r1_ia_val_2',
              latex: '0^2 + 0 + 1 = 2',
              isCorrect: false,
              explanation: 'Falsch: 0 + 0 + 1 ist 1, nicht 2. 2 wäre zudem eine gerade Zahl.',
            },
            {
              id: 'r1_ia_val_3',
              latex: '1^2 + 1 + 1 = 3',
              isCorrect: false,
              explanation: 'Zwar ist 3 ungerade, aber dies gilt für n = 1. Für n ∈ ℕ₀ muss die Induktion zwingend bei n = 0 beginnen.',
            },
          ],
          hints: [
            'Beachte die Definitionsmenge: ℕ₀ enthält die 0 als kleinstes Element.',
            'Setze n = 0 in die Formel n² + n + 1 ein: 0² + 0 + 1 = 1.',
          ],
          fullExplanation: 'Für n = 0: 0² + 0 + 1 = 1 = 2·0 + 1. Eine Zahl ist ungerade, wenn sie die Form 2k + 1 besitzt. 1 erfüllt dies für k = 0.',
        },
        {
          id: 'iv',
          title: '2. Induktionsvoraussetzung (IV)',
          subtitle: 'Formuliere die Voraussetzung für ein beliebiges n',
          question: 'Welche Aussage beschreibt die korrekte Induktionsvoraussetzung für ein festes n ∈ ℕ₀?',
          points: 2,
          options: [
            {
              id: 'r1_iv_correct',
              latex: 'n^2 + n + 1 = 2m + 1 \\quad \\text{für ein } m \\in \\mathbb{Z}',
              isCorrect: true,
              explanation: 'Exakt! Ungerade Zahlen lassen sich algebraisch immer in der Form 2m + 1 mit ganzzahligem m darstellen.',
            },
            {
              id: 'r1_iv_even',
              latex: 'n^2 + n + 1 = 2m \\quad \\text{für ein } m \\in \\mathbb{Z}',
              isCorrect: false,
              explanation: 'Falsch: Die Form 2m beschreibt GERADE Zahlen. Die Behauptung fordert aber UNGERADE Zahlen (2m + 1).',
            },
            {
              id: 'r1_iv_future',
              latex: '(n+1)^2 + (n+1) + 1 = 2m + 1',
              isCorrect: false,
              explanation: 'Das ist bereits die Induktionsbehauptung für (n+1), die erst noch bewiesen werden muss, nicht die Voraussetzung für n.',
            },
          ],
          hints: [
            'Was bedeutet es algebraisch, wenn eine Zahl ungerade ist?',
            'Eine ungerade Zahl lässt bei Division durch 2 den Rest 1, also 2m + 1.',
          ],
          fullExplanation: 'Wir nehmen an, dass die Behauptung für ein beliebiges, aber festes n ∈ ℕ₀ gilt: n² + n + 1 = 2m + 1 für ein m ∈ ℤ.',
        },
        {
          id: 'is',
          title: '3. Induktionsschluss (IS)',
          subtitle: 'Bringe die algebraischen Umformungsschritte in die richtige Reihenfolge',
          question: 'Beweise die Aussage für n + 1. Wähle und ordne genau die 4 richtigen Bausteine an (Hinweis: Es stehen 6 Bausteine zur Auswahl, 2 davon sind überflüssig):',
          points: 4,
          chainStartLatex: '(n+1)^2 + (n+1) + 1',
          options: [
            {
              id: 'r1_is_1',
              latex: '= n^2 + 2n + 1 + n + 1 + 1 \\quad \\text{(Ausmultiplizieren)}',
              isCorrect: true,
              explanation: 'Richtig: Wir setzen (n+1) ein und multiplizieren (n+1)² = n² + 2n + 1 aus.',
            },
            {
              id: 'r1_is_2',
              latex: '= (n^2 + n + 1) + 2n + 2 \\quad \\text{(Umgruppieren zur IV)}',
              isCorrect: true,
              explanation: 'Richtig: Wir gruppieren die Terme so, dass die Induktionsvoraussetzung (n² + n + 1) isoliert wird.',
            },
            {
              id: 'r1_is_3',
              latex: '= 2m + 1 + 2n + 2 \\quad \\text{(IV einsetzen)}',
              isCorrect: true,
              explanation: 'Richtig: Nach Induktionsvoraussetzung ersetzen wir (n² + n + 1) durch (2m + 1).',
            },
            {
              id: 'r1_is_4',
              latex: '= 2(m + n + 1) + 1 \\quad \\text{(2 ausklammern)}',
              isCorrect: true,
              explanation: 'Richtig: Wir klammern aus (2m + 2n + 2) den Faktor 2 aus. Damit ist die Form 2q + 1 mit q = m + n + 1 erreicht!',
            },
            // Distraktoren
            {
              id: 'r1_is_distractor_1',
              latex: '= (n^2 + n + 1) + 2n + 1 \\quad \\text{(Konstanten zusammenfassen)}',
              isCorrect: false,
              explanation: 'Achtung: 1 + 1 + 1 ergibt als Summe der Konstanten 3 bzw. 1 + 2 = 3. Hier fehlt ein Wert (+1 statt +2)!',
            },
            {
              id: 'r1_is_distractor_2',
              latex: '= 2(m + n) + 2 \\quad \\text{(Faktor 2 ausklammern)}',
              isCorrect: false,
              explanation: 'Hier wurde die +1 versehentlich eliminiert. Dadurch ginge der ungerade Charakter verloren.',
            },
          ],
          correctSequence: ['r1_is_1', 'r1_is_2', 'r1_is_3', 'r1_is_4'],
          hints: [
            'Löse zuerst die Klammern auf: (n+1)² + (n+1) + 1 = n² + 2n + 1 + n + 1 + 1 (Ausmultiplizieren).',
            'Sortiere die Terme so, dass die Induktionsvoraussetzung (n² + n + 1) vorne steht.',
            'Ersetze (n² + n + 1) durch 2m + 1 und klammere schließlich die 2 aus.',
          ],
          fullExplanation: `(n+1)² + (n+1) + 1
= n² + 2n + 1 + n + 1 + 1  (Ausmultiplizieren)
= (n² + n + 1) + 2n + 2  (Umgruppieren zur IV)
= 2m + 1 + 2n + 2  (IV einsetzen)
= 2(m + n + 1) + 1  (2 ausklammern).
Damit ist die Form 2q + 1 mit q = m + n + 1 erreicht.`,
        },
        {
          id: 'conclusion',
          title: '4. Schlussfolgerung',
          subtitle: 'Das Siegel brechen',
          question: 'Welche finale Schlussfolgerung schließt den Induktionsbeweis korrekt ab?',
          points: 2,
          options: [
            {
              id: 'r1_c_exact_user',
              latex: '\\text{Da der Term für } n+1 \\text{ die Form } 2m\' + 1 \\text{ (mit } m\' = m + n + 1 \\in \\mathbb{N}\\text{) annimmt und ein Vielfaches von 2 plus 1 per Definition immer ungerade ist, ist die Behauptung bewiesen.} \\quad \\square',
              isCorrect: true,
              explanation: 'Vollkommen richtig! Der Term für n+1 nimmt die Form 2m\' + 1 an, wodurch die Behauptung per Definition ungerader Zahlen bewiesen ist.',
            },
            {
              id: 'r1_c_wrong_even',
              latex: '\\text{Da der Term für } n+1 \\text{ die Form } 2m\' \\text{ annimmt, ist der Term stets gerade und der Beweis beendet.}',
              isCorrect: false,
              explanation: 'Widerspruch: Der Term besitzt den Rest +1, hat also die Form 2m\' + 1, was gerade das Kriterium für ungerade Zahlen ist!',
            },
          ],
          hints: [
            'Überlege, was mit der Variablen m\' = m + n + 1 passiert.',
            'Ein Vielfaches von 2 plus 1 (Form 2m\' + 1) ist per Definition ungerade.',
          ],
          fullExplanation: 'Da der Term für n+1 die Form 2m\' + 1 (mit m\' = m + n + 1 ∈ ℕ) annimmt und ein Vielfaches von 2 plus 1 per Definition immer ungerade ist, ist die Behauptung bewiesen.',
        },
      ],
      completeProofLatex: `\\begin{aligned}
\\textbf{IA: } & n = 0: \\quad 0^2 + 0 + 1 = 1 = 2\\cdot 0 + 1 \\\\[4pt]
\\textbf{IV: } & n^2 + n + 1 = 2m + 1 \\quad (m \\in \\mathbb{Z}) \\\\[4pt]
\\textbf{IS: } & (n+1)^2 + (n+1) + 1 \\\\[2pt]
&= n^2 + 2n + 1 + n + 1 + 1 \\quad (\\text{Ausmultiplizieren}) \\\\[2pt]
&= (n^2 + n + 1) + 2n + 2 \\quad (\\text{Umgruppieren zur IV}) \\\\[2pt]
&= 2m + 1 + 2n + 2 \\quad (\\text{IV einsetzen}) \\\\[2pt]
&= 2(m + n + 1) + 1 \\quad (\\text{2 ausklammern}) \\\\[4pt]
\\textbf{Schluss: } & \\text{Da der Term für } n+1 \\text{ die Form } 2m' + 1 \\text{ (mit } m' = m + n + 1 \\in \\mathbb{N}\\text{) annimmt} \\\\[2pt]
& \\text{und ein Vielfaches von 2 plus 1 immer ungerade ist, ist die Behauptung bewiesen.} \\quad \\square
\\end{aligned}`,
      summaryText: 'Du hast bewiesen: n² + n + 1 nimmt für jedes n ∈ ℕ₀ die Form 2m\' + 1 an und ist somit immer ungerade!',
    },

    // RAUM 2: DAS SIEGEL DER GERADEN
    {
      id: 2,
      slug: 'siegel-der-geraden',
      name: 'Das Siegel der Geraden',
      subtitle: 'Chamber II: Die gerade Pforte',
      lore: 'Schwere Steintore verlangen den Nachweis, dass das Produkt n² + n stets durch 2 teilbar bleibt.',
      rune: 'Ω',
      color: '#a855f7', // Purple
      glowColor: 'rgba(168, 85, 247, 0.4)',
      claimLatex: '\\forall n \\in \\mathbb{N}_0: \\quad n^2 + n \\text{ ist gerade}',
      claimText: 'Für alle natürlichen Zahlen n (inklusive 0) ist der Term n² + n stets eine gerade Zahl (durch 2 teilbar).',
      steps: [
        {
          id: 'ia',
          title: '1. Induktionsanfang (IA)',
          subtitle: 'Prüfe den Basiswert n = 0',
          question: 'Berechne den Wert des Terms n² + n für den Anfangswert n = 0:',
          points: 2,
          options: [
            {
              id: 'r2_ia_correct',
              latex: '0^2 + 0 = 0 = 2 \\cdot 0',
              isCorrect: true,
              explanation: 'Richtig! 0² + 0 = 0 = 2·0 ist ohne Rest durch 2 teilbar und somit eine gerade Zahl.',
            },
            {
              id: 'r2_ia_wrong',
              latex: '0^2 + 0 = 1',
              isCorrect: false,
              explanation: 'Rechenfehler: 0 + 0 ist 0, keineswegs 1!',
            },
            {
              id: 'r2_ia_start_one',
              latex: '1^2 + 1 = 2 = 2 \\cdot 1',
              isCorrect: false,
              explanation: 'Zwar ist 2 gerade, aber die Induktionsbasis für n ∈ ℕ₀ muss bei n = 0 beginnen.',
            },
          ],
          hints: [
            'Setze n = 0 in n² + n ein.',
            'Ist 0 eine gerade Zahl? Ja, 0 = 2 · 0.',
          ],
          fullExplanation: 'Für n = 0 ist 0² + 0 = 0 = 2·0. Da 0 ohne Rest durch 2 teilbar ist, gilt der Induktionsanfang.',
        },
        {
          id: 'iv',
          title: '2. Induktionsvoraussetzung (IV)',
          subtitle: 'Algebraische Definition gerader Zahlen',
          question: 'Welche Annahme formuliert die Induktionsvoraussetzung „ist gerade“ korrekt?',
          points: 2,
          options: [
            {
              id: 'r2_iv_correct',
              latex: 'n^2 + n = 2m \\quad \\text{für ein } m \\in \\mathbb{Z}',
              isCorrect: true,
              explanation: 'Hervorragend! Eine gerade Zahl ist definitionsgemäß ein ganzzahliges Vielfaches von 2 (also 2m).',
            },
            {
              id: 'r2_iv_odd',
              latex: 'n^2 + n = 2m + 1 \\quad \\text{für ein } m \\in \\mathbb{Z}',
              isCorrect: false,
              explanation: 'Falsch: 2m + 1 beschreibt UNGERADE Zahlen. In diesem Raum wollen wir jedoch die GERADEN Zahlen beweisen!',
            },
            {
              id: 'r2_iv_unbound',
              latex: 'n^2 + n = 2n',
              isCorrect: false,
              explanation: 'Falsch: n ist die feste Induktionsvariable, kein freier ganzzahliger Teiler m.',
            },
          ],
          hints: [
            'Eine Zahl ist gerade, wenn sie ohne Rest durch 2 teilbar ist: Form 2m.',
            'Achte darauf, nicht versehentlich die ungerade Form 2m+1 zu wählen.',
          ],
          fullExplanation: 'Die Induktionsvoraussetzung lautet: Es gelte n² + n = 2m für ein m ∈ ℤ für ein beliebiges n ∈ ℕ₀.',
        },
        {
          id: 'is',
          title: '3. Induktionsschluss (IS)',
          subtitle: 'Schrittweise Termumformung für n + 1',
          question: 'Beweise die Aussage für n + 1. Wähle und ordne genau die 4 richtigen Bausteine an (Hinweis: Es stehen 6 Bausteine zur Auswahl, 2 davon sind überflüssige Distraktoren):',
          points: 4,
          chainStartLatex: '(n+1)^2 + (n+1)',
          options: [
            {
              id: 'r2_is_1',
              latex: '= n^2 + 2n + 1 + n + 1 \\quad \\text{(Ausmultiplizieren)}',
              isCorrect: true,
              explanation: 'Richtig: Binom auflösen: (n+1)² + (n+1) = n² + 2n + 1 + n + 1.',
            },
            {
              id: 'r2_is_2',
              latex: '= n^2 + n + 2n + 2 \\quad \\text{(Umgruppieren zur IV)}',
              isCorrect: true,
              explanation: 'Richtig: Terme gruppieren: (n² + n) + 2n + 2.',
            },
            {
              id: 'r2_is_3',
              latex: '= 2m + 2n + 2 \\quad \\text{(IV einsetzen)}',
              isCorrect: true,
              explanation: 'Richtig: Wir ersetzen (n² + n) durch 2m nach der Induktionsvoraussetzung.',
            },
            {
              id: 'r2_is_4',
              latex: '= 2(m + n + 1) \\quad \\text{(2 ausklammern)}',
              isCorrect: true,
              explanation: 'Richtig: Jeder Summand ist durch 2 teilbar. Wir klammern die 2 aus: 2(m + n + 1).',
            },
            // Distraktoren
            {
              id: 'r2_is_distractor_plus_one',
              latex: '= 2m + 2n + 1 \\quad \\text{(Terme zusammenfassen)}',
              isCorrect: false,
              explanation: 'Achtung: Woher käme die +1? Bei (n+1)² + (n+1) ist 1 + 1 = 2, nicht 1! Ein Rest +1 würde fälschlicherweise eine ungerade Zahl andeuten.',
            },
            {
              id: 'r2_is_distractor_odd_form',
              latex: '= 2(m + n + 1) + 1 \\quad \\text{(Faktor 2 ausklammern)}',
              isCorrect: false,
              explanation: 'Nicht korrekt: Alle Summanden (2m, 2n, 2) sind gerade. Es bleibt kein Rest +1 übrig.',
            },
          ],
          correctSequence: ['r2_is_1', 'r2_is_2', 'r2_is_3', 'r2_is_4'],
          hints: [
            'Löse (n+1)² + (n+1) auf: 1 + 1 ergibt 2.',
            'Setze 2m für (n² + n) ein: Es ergibt sich 2m + 2n + 2.',
            'Klammere nun aus allen drei Termen die 2 aus. Es darf kein Rest +1 übrigbleiben!',
          ],
          fullExplanation: `(n+1)² + (n+1)
= n² + 2n + 1 + n + 1  (Ausmultiplizieren)
= n² + n + 2n + 2  (Umgruppieren zur IV)
= 2m + 2n + 2  (IV einsetzen)
= 2(m + n + 1)  (2 ausklammern).`,
        },
        {
          id: 'conclusion',
          title: '4. Schlussfolgerung',
          subtitle: 'Das Siegel der Geraden entsiegeln',
          question: 'Wie schließt du den Beweis für die Geradheit ab?',
          points: 2,
          options: [
            {
              id: 'r2_c_correct',
              latex: '\\text{Da } m \\text{ und } n \\text{ natürliche Zahlen sind, ist auch der Ausdruck in der Klammer } (m + n + 1) \\text{ wieder eine natürliche Zahl (nennen wir sie } m\'\\text{). Der Term hat somit die Form } 2m\'\\text{, was per Definition eine gerade Zahl ist.} \\quad \\square',
              isCorrect: true,
              explanation: 'Exakt! Der Ausdruck (m + n + 1) ist eine natürliche Zahl m\'. Der Term hat die Form 2m\' und ist damit definitionsgemäß gerade.',
            },
            {
              id: 'r2_c_odd',
              latex: '\\text{Da } m \\text{ und } n \\text{ natürliche Zahlen sind, hat der Term die Form } 2m\' + 1 \\text{, was eine gerade Zahl definiert.}',
              isCorrect: false,
              explanation: 'Widerspruch: Die Form 2m\' + 1 definiert ungerade Zahlen, nicht gerade Zahlen!',
            },
          ],
          hints: [
            'Da die 2 vollständig ausgeklammert werden konnte, lautet die Form 2m\'.',
            'Ein Ausdruck der Form 2m\' mit natürlicher Zahl m\' beweist per Definition die Geradheit.',
          ],
          fullExplanation: 'Da m und n natürliche Zahlen sind, ist auch der Ausdruck in der Klammer (m + n + 1) wieder eine natürliche Zahl (nennen wir sie m\'). Der Term hat somit die Form 2m\', was per Definition eine gerade Zahl ist.',
        },
      ],
      completeProofLatex: `\\begin{aligned}
\\textbf{IA: } & n = 0: \\quad 0^2 + 0 = 0 = 2\\cdot 0 \\\\[4pt]
\\textbf{IV: } & n^2 + n = 2m \\quad (m \\in \\mathbb{Z}) \\\\[4pt]
\\textbf{IS: } & (n+1)^2 + (n+1) \\\\[2pt]
&= n^2 + 2n + 1 + n + 1 \\quad (\\text{Ausmultiplizieren}) \\\\[2pt]
&= n^2 + n + 2n + 2 \\quad (\\text{Umgruppieren zur IV}) \\\\[2pt]
&= 2m + 2n + 2 \\quad (\\text{IV einsetzen}) \\\\[2pt]
&= 2(m + n + 1) \\quad (\\text{2 ausklammern}) \\\\[4pt]
\\textbf{Schluss: } & \\text{Da } m, n \\in \\mathbb{N}\\text{, ist auch } m' = m + n + 1 \\in \\mathbb{N}. \\\\[2pt]
& \\text{Der Term hat die Form } 2m'\\text{, was per Definition gerade ist.} \\quad \\square
\\end{aligned}`,
      summaryText: 'Du hast bewiesen: n² + n ist für jedes n ∈ ℕ₀ durch 2 teilbar und hat die Form 2m\'!',
    },

    // RAUM 3: DIE FORMELKAMMER
    {
      id: 3,
      slug: 'die-formelkammer',
      name: 'Die Formelkammer',
      subtitle: 'Chamber III: Die Quadratsumme des Pythagoras',
      lore: 'Im heiligsten Gewölbe ruht die berühmte Summenformel der Quadratzahlen vor der Tür des Pixel-Tresors.',
      rune: 'Σ',
      color: '#eab308', // Amber/gold
      glowColor: 'rgba(234, 179, 8, 0.4)',
      claimLatex: '\\forall n \\in \\mathbb{N}_0: \\quad \\sum_{k=0}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}',
      claimText: 'Für alle natürlichen Zahlen n ist die Summe der ersten n Quadratzahlen gleich n(n+1)(2n+1) / 6.',
      steps: [
        {
          id: 'ia',
          title: '1. Induktionsanfang (IA)',
          subtitle: 'Überprüfe beide Seiten der Gleichung für n = 0',
          question: 'Berechne den Wert beider Seiten für den Anfangswert n = 0:',
          points: 2,
          options: [
            {
              id: 'r3_ia_correct',
              latex: '\\sum_{k=0}^0 k^2 = 0^2 = 0 \\quad \\text{und} \\quad \\frac{0(0+1)(2\\cdot 0 + 1)}{6} = 0',
              isCorrect: true,
              explanation: 'Perfekt! Beide Seiten ergeben 0. Der Induktionsanfang bei n = 0 ist damit mathematisch sauber verifiziert.',
            },
            {
              id: 'r3_ia_wrong_calc',
              latex: '\\sum_{k=0}^0 k^2 = 1 \\quad \\text{und} \\quad \\frac{0(1)(1)}{6} = 1',
              isCorrect: false,
              explanation: 'Rechenfehler: 0² = 0 und 0 / 6 = 0, niemals 1!',
            },
            {
              id: 'r3_ia_start_one',
              latex: 'n = 1: \\quad 1^2 = 1 = \\frac{1(2)(3)}{6}',
              isCorrect: false,
              explanation: 'Gilt zwar für n = 1, aber für n ∈ ℕ₀ muss der Induktionsanfang bei n = 0 nachgewiesen werden.',
            },
          ],
          hints: [
            'Berechne die Summe nur für k=0 (also 0²).',
            'Berechne den Bruch mit n=0 im Zähler: 0 · (0+1) · (2·0+1) = 0.',
          ],
          fullExplanation: 'Für n = 0: Linke Seite = 0² = 0. Rechte Seite = (0·1·1)/6 = 0. Beide Seiten stimmen überein.',
        },
        {
          id: 'iv',
          title: '2. Induktionsvoraussetzung (IV)',
          subtitle: 'Die Gültigkeit der Formel für n',
          question: 'Welche Gleichung stellt die korrekte Induktionsvoraussetzung dar?',
          points: 2,
          options: [
            {
              id: 'r3_iv_correct',
              latex: '\\sum_{k=0}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6} \\quad \\text{gilt für ein } n \\in \\mathbb{N}_0',
              isCorrect: true,
              explanation: 'Richtig! Wir nehmen an, dass die Formel für ein beliebiges, aber festes n ∈ ℕ₀ wahr ist.',
            },
            {
              id: 'r3_iv_goal',
              latex: '\\sum_{k=0}^{n+1} k^2 = \\frac{(n+1)(n+2)(2n+3)}{6}',
              isCorrect: false,
              explanation: 'Das ist bereits die Induktionsbehauptung für n+1, die wir erst beweisen wollen!',
            },
            {
              id: 'r3_iv_linear',
              latex: '\\sum_{k=0}^{n} k = \\frac{n(n+1)}{2}',
              isCorrect: false,
              explanation: 'Das ist die kleine Gaußsche Summenformel für einfache Zahlen k, hier geht es jedoch um QUADRATZAHLEN k².',
            },
          ],
          hints: [
            'Die Induktionsvoraussetzung übernimmt die Behauptung unverändert für ein beliebiges n.',
            'Verwechsle die Annahme nicht mit dem Induktionsziel für n+1.',
          ],
          fullExplanation: 'Induktionsvoraussetzung: Für ein beliebiges n ∈ ℕ₀ gilt: ∑_{k=0}^n k² = [n(n+1)(2n+1)] / 6.',
        },
        {
          id: 'is',
          title: '3. Induktionsschluss (IS)',
          subtitle: 'Die algebraische Umformungskette',
          question: 'Beweise die Aussage für n + 1. Wähle und ordne genau die 6 richtigen Schritte an (Hinweis: Es stehen 8 Bausteine zur Auswahl, 2 davon sind überflüssig):',
          points: 4,
          chainStartLatex: '\\sum_{k=0}^{n+1} k^2',
          options: [
            {
              id: 'r3_is_1',
              latex: '= \\sum_{k=0}^n k^2 + (n+1)^2 \\quad \\text{((n+1)² abspalten)}',
              isCorrect: true,
              explanation: 'Richtig: Die Summe bis n+1 zerlegt sich in die Summe bis n plus das letzte Glied (n+1)²',
            },
            {
              id: 'r3_is_2',
              latex: '= \\frac{n(n+1)(2n+1)}{6} + (n+1)^2 \\quad \\text{(IV einsetzen)}',
              isCorrect: true,
              explanation: 'Richtig: Wir ersetzen die Summe bis n durch den Bruch aus der Induktionsvoraussetzung.',
            },
            {
              id: 'r3_is_3',
              latex: '= \\frac{n(n+1)(2n+1) + 6(n+1)^2}{6} \\quad \\text{(Auf Nenner 6 bringen)}',
              isCorrect: true,
              explanation: 'Richtig: (n+1)² wird mit 6 erweitert: 6(n+1)² / 6.',
            },
            {
              id: 'r3_is_4',
              latex: '= \\frac{(n+1)\\big[ n(2n+1) + 6(n+1) \\big]}{6} \\quad \\text{((n+1) ausklammern)}',
              isCorrect: true,
              explanation: 'Richtig: Beide Summanden im Zähler enthalten (n+1). Wir klammern (n+1) aus.',
            },
            {
              id: 'r3_is_5',
              latex: '= \\frac{(n+1)(2n^2 + 7n + 6)}{6} \\quad \\text{(Term in Klammer vereinfachen)}',
              isCorrect: true,
              explanation: 'Richtig: n(2n+1) + 6(n+1) = 2n² + n + 6n + 6 = 2n² + 7n + 6.',
            },
            {
              id: 'r3_is_6',
              latex: '= \\frac{(n+1)(n+2)(2n+3)}{6} \\quad \\text{(Faktorisieren)}',
              isCorrect: true,
              explanation: 'Richtig: 2n² + 7n + 6 lässt sich zerlegen in (n+2)(2n+3).',
            },
            // Distraktoren
            {
              id: 'r3_is_distractor_power',
              latex: '= \\sum_{k=0}^n k^2 + (n+1) \\quad \\text{(Summanden erweitern)}',
              isCorrect: false,
              explanation: 'Fehler: Es werden QUADRATE summiert! Der (n+1)-te Summand lautet (n+1)², nicht (n+1).',
            },
            {
              id: 'r3_is_distractor_denom',
              latex: '= \\frac{n(n+1)(2n+1) + (n+1)^2}{6} \\quad \\text{(Auf Nenner 6 bringen)}',
              isCorrect: false,
              explanation: 'Fehler beim Erweitern: (n+1)² muss mit 6 multipliziert werden, um auf den Nenner 6 zu gelangen!',
            },
          ],
          correctSequence: ['r3_is_1', 'r3_is_2', 'r3_is_3', 'r3_is_4', 'r3_is_5', 'r3_is_6'],
          hints: [
            'Spalte zuerst das letzte Glied (n+1)² von der Summe ab.',
            'Nutze die Induktionsvoraussetzung, um die Summe durch den Bruch zu ersetzen.',
            'Bringe auf den Hauptnenner 6 und klammere (n+1) aus.',
          ],
          fullExplanation: `\\sum_{k=0}^{n+1} k^2
= \\sum_{k=0}^n k^2 + (n+1)^2
= \\frac{n(n+1)(2n+1)}{6} + (n+1)^2
= \\frac{n(n+1)(2n+1) + 6(n+1)^2}{6}
= \\frac{(n+1)[n(2n+1) + 6(n+1)]}{6}
= \\frac{(n+1)(2n^2 + 7n + 6)}{6}
= \\frac{(n+1)(n+2)(2n+3)}{6}`,
        },
        {
          id: 'conclusion',
          title: '4. Schlussfolgerung',
          subtitle: 'Finaler Durchbruch zum Pixel-Tresor',
          question: 'Welches ist die schlüssige Schlussfolgerung des Induktionsbeweises?',
          points: 2,
          options: [
            {
              id: 'r3_c_correct',
              latex: '\\text{Der Term entspricht der Zielformel für } n+1: \\frac{(n+1)((n+1)+1)(2(n+1)+1)}{6}. \\text{ Durch vollständige Induktion gilt die Formel für alle } n \\in \\mathbb{N}_0. \\quad \\square',
              isCorrect: true,
              explanation: 'Genial! Der umgeformte Term entspricht exakt der Zielformel, in die (n+1) eingesetzt wurde.',
            },
            {
              id: 'r3_c_wrong',
              latex: '\\text{Die Formel gilt nur für gerade } n, \\text{ somit bleibt die Behauptung unvollständig.}',
              isCorrect: false,
              explanation: 'Falsch: Der Induktionsschritt bewies die Gültigkeit für jeden beliebigen Nachfolger n+1 ohne Einschränkung.',
            },
          ],
          hints: [
            'Prüfe, dass (n+2) = (n+1)+1 und (2n+3) = 2(n+1)+1 ist.',
            'Da IA und IS gelten, ist die Formel allgemeingültig für alle n ∈ ℕ₀ bewiesen.',
          ],
          fullExplanation: 'Das Resultat entspricht [(n+1)((n+1)+1)(2(n+1)+1)] / 6. Damit ist die Formel für alle n ∈ ℕ₀ bewiesen.',
        },
      ],
      completeProofLatex: `\\begin{aligned}
\\textbf{IA: } & n = 0: \\quad 0^2 = 0 = \\frac{0\\cdot 1 \\cdot 1}{6} \\\\[4pt]
\\textbf{IV: } & \\sum_{k=0}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6} \\\\[4pt]
\\textbf{IS: } & \\sum_{k=0}^{n+1} k^2 \\\\[2pt]
&= \\sum_{k=0}^n k^2 + (n+1)^2 \\quad (\\text{((n+1)² abspalten)}) \\\\[2pt]
&= \\frac{n(n+1)(2n+1)}{6} + (n+1)^2 \\quad (\\text{IV einsetzen}) \\\\[2pt]
&= \\frac{n(n+1)(2n+1) + 6(n+1)^2}{6} \\quad (\\text{Auf Nenner 6 bringen}) \\\\[2pt]
&= \\frac{(n+1)\\big[ n(2n+1) + 6(n+1) \\big]}{6} \\quad (\\text{((n+1) ausklammern)}) \\\\[2pt]
&= \\frac{(n+1)(2n^2 + 7n + 6)}{6} \\quad (\\text{Term in Klammer vereinfachen}) \\\\[2pt]
&= \\frac{(n+1)(n+2)(2n+3)}{6} \\quad (\\text{Faktorisieren}) \\\\[4pt]
\\textbf{Schluss: } & \\text{Die Formel gilt für } n+1. \\text{ Damit ist die Gleichung für alle } n \\in \\mathbb{N}_0 \\text{ bewiesen.} \\quad \\square
\\end{aligned}`,
      summaryText: 'Du hast bewiesen: Die Quadratsummenformel gilt für alle natürlichen Zahlen n ∈ ℕ₀!',
    },
  ];
};

// Default export in English (can be dynamically overridden by getRooms(lang))
export const ROOMS: RoomData[] = getRooms('en');
