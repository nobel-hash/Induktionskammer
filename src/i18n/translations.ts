export type Language = 'en' | 'de';

export interface UiTranslations {
  // App / Common
  appTitle: string;
  appSubtitle: string;
  mathematicalEscapeGame: string;
  points: string;
  totalPoints: string;
  roomPoints: string;
  vaultBonus: string;
  status: string;
  ready: string;
  completed: string;
  locked: string;
  audio: string;
  muted: string;

  // Start Screen
  storyText: string;
  threeRoomsCount: string;
  resumeGame: string;
  newGame: string;
  startGame: string;
  instructions: string;
  footerInfo: string;

  // Map Screen
  startMenu: string;
  roomsFinishedCount: string;
  mapTitle: string;
  mapLore: string;
  roomPrefix: string;
  enterRoom: string;
  replayRoom: string;
  solvePreviousFirst: string;
  vaultTitle: string;
  vaultLoreLocked: string;
  vaultLoreUnlocked: string;
  openVaultBtn: string;
  roomsNeeded: string;

  // Room Screen
  backToMap: string;
  claim: string;
  stepOf: string;
  stepBonus: string;
  hint: string;
  explanation: string;
  check: string;
  next: string;

  // Proof Builder
  yourProofChain: string;
  clearChain: string;
  startTermLabel: string;
  startBadge: string;
  chainEmptyPrompt: string;
  availableBlocks: string;
  chooseAnswerCard: string;
  chooseAtLeastOne: string;
  mathErrorInStep: string;
  chainSuccess: string;
  chainPointsEarned: string;
  chainIncomplete: string;
  chainChooseExact: string;
  chainTooMany: string;
  chainRemoveDistractors: string;
  chainOrderWrong: string;
  chainOrderTip: string;
  chooseAnOption: string;
  pointsEarned: string;
  tryAgainOrHint: string;
  generalHint: string;
  concreteHint: string;
  seeSolutionPrompt: string;
  clickShowSolution: string;
  solutionDetail: string;
  feedbackCorrect: string;
  feedbackError: string;
  feedbackHint: string;
  feedbackSolution: string;
  close: string;

  // Room Success Modal
  sealBroken: string;
  roomUnlocked: string;
  completeProofHeader: string;
  nextChamber: string;
  toPixelVault: string;

  // Completion Screen
  escapeSuccess: string;
  vaultOpened: string;
  vaultVictoryLore: string;
  passedStatus: string;
  inProgressStatus: string;
  allRoomsSolved: string;
  vaultBonusActivated: string;
  passedAllSeals: string;
  scoreOverview: string;
  viewProof: string;
  closeProof: string;
  vaultBonusCardTitle: string;
  vaultBonusCardDesc: string;
  redeemed: string;
  restartGame: string;
  restartConfirm: string;

  // Instruction Modal
  instructionTitle: string;
  inductionPrincipleTitle: string;
  inductionAnalogy: string;
  stepIaTitle: string;
  stepIaDesc: string;
  stepIvTitle: string;
  stepIvDesc: string;
  stepIsTitle: string;
  stepIsDesc: string;
  stepConcTitle: string;
  stepConcDesc: string;
  controlsTitle: string;
  controlClick: string;
  controlOrder: string;
  controlKeyboard: string;
  controlHints: string;
  scoreSystemTitle: string;
  scoreItem1: string;
  scoreItem2: string;
  scoreItem3: string;
  scoreItem4: string;
  understood: string;
}

export const TRANSLATIONS: Record<Language, UiTranslations> = {
  en: {
    // App / Common
    appTitle: 'INDUCTION CHAMBER',
    appSubtitle: 'Escape from the Pixel Vault',
    mathematicalEscapeGame: 'MATHEMATICAL ESCAPE GAME',
    points: 'PTS',
    totalPoints: 'TOTAL POINTS',
    roomPoints: 'ROOM POINTS',
    vaultBonus: 'VAULT BONUS',
    status: 'STATUS',
    ready: 'READY',
    completed: 'SOLVED',
    locked: 'LOCKED',
    audio: 'AUDIO',
    muted: 'MUTED',

    // Start Screen
    storyText:
      'You have awakened in an ancient pixel laboratory. Three heavy security doors block your escape to the legendary Pixel Vault. Each portal is sealed with an ancient mathematical seal that can only be shattered by a rigorous proof through mathematical induction.',
    threeRoomsCount: '3 CHAMBERS · 30 PTS + 10 VAULT PTS · 1 ESCAPE',
    resumeGame: 'CONTINUE',
    newGame: 'NEW GAME',
    startGame: 'START ADVENTURE',
    instructions: 'HOW TO PLAY',
    footerInfo: 'Mathematical Induction · Educational Escape Room Game',

    // Map Screen
    startMenu: 'START MENU',
    roomsFinishedCount: 'OF 3 ROOMS COMPLETED',
    mapTitle: 'THE THREE INDUCTION CHAMBERS',
    mapLore:
      'Choose a magical seal. Complete the chambers in sequence to shatter the seals and unlock the golden Pixel Vault.',
    roomPrefix: 'ROOM',
    enterRoom: 'ENTER CHAMBER',
    replayRoom: 'REPLAY',
    solvePreviousFirst: 'SOLVE PREVIOUS ROOM',
    vaultTitle: 'THE PIXEL VAULT',
    vaultLoreLocked:
      'The final vault unlocks once all three induction rooms have been mastered (3 × 10 points). It contains an extra +10 bonus points!',
    vaultLoreUnlocked:
      'All three seals have been shattered! Open the vault to claim your extra +10 bonus points and finish your escape.',
    openVaultBtn: 'OPEN VAULT (+10 BONUS PTS)',
    roomsNeeded: 'SEALS STILL REQUIRED',

    // Room Screen
    backToMap: 'CHAMBER MAP',
    claim: 'CLAIM:',
    stepOf: 'STEP',
    stepBonus: 'PTS',
    hint: 'HINT',
    explanation: 'EXPLANATION',
    check: 'CHECK',
    next: 'NEXT',

    // Proof Builder
    yourProofChain: 'YOUR PROOF CHAIN',
    clearChain: 'Clear chain',
    startTermLabel: 'Starting Term (for n + 1)',
    startBadge: 'START',
    chainEmptyPrompt:
      'Click the 4 matching building blocks below in logical order to connect seamlessly to the starting term.',
    availableBlocks: 'AVAILABLE FORMULA BLOCKS',
    chooseAnswerCard: 'CHOOSE AN ANSWER CARD',
    chooseAtLeastOne: 'Please select at least one transformation step for your proof chain.',
    mathErrorInStep: 'Mathematical error in a chosen step:',
    chainSuccess: 'Outstanding! You assembled the proof chain in exact mathematical order.',
    chainPointsEarned: 'points unlocked!',
    chainIncomplete: 'Your proof chain is incomplete',
    chainChooseExact: 'Choose exactly the required number of matching building blocks from the options.',
    chainTooMany: 'Too many building blocks selected.',
    chainRemoveDistractors: 'Some of the chosen blocks are unnecessary distractors. Remove incorrect steps.',
    chainOrderWrong: 'The order of the steps is not quite correct yet.',
    chainOrderTip: 'Tip: Follow the flow: starting expression for n+1 → expand term → substitute induction hypothesis → factor out.',
    chooseAnOption: 'Please select an answer card.',
    pointsEarned: 'points earned!',
    tryAgainOrHint: 'Try again or click the hint button.',
    generalHint: 'General hint (Level 1/2)',
    concreteHint: 'Specific hint (Level 2/2)',
    seeSolutionPrompt: 'You can now view the full model solution.',
    clickShowSolution: 'Click "Show Explanation" to study the complete solution path.',
    solutionDetail: 'Model solution for this proof step',
    feedbackCorrect: 'CORRECT CHOICE!',
    feedbackError: 'MATHEMATICAL HINT',
    feedbackHint: 'HINT',
    feedbackSolution: 'MODEL SOLUTION',
    close: 'Close',

    // Room Success Modal
    sealBroken: 'SEAL SHATTERED!',
    roomUnlocked: 'unsealed',
    completeProofHeader: 'COMPLETE PROOF BY INDUCTION:',
    nextChamber: 'NEXT CHAMBER',
    toPixelVault: 'TO PIXEL VAULT',

    // Completion Screen
    escapeSuccess: 'ESCAPE SUCCESSFUL!',
    vaultOpened: 'THE PIXEL VAULT IS OPEN',
    vaultVictoryLore:
      'Outstanding work! You unlocked all three seals of the induction chamber through rigorous mathematical proof.',
    passedStatus: 'Status: PASSED',
    inProgressStatus: 'Status: IN PROGRESS',
    allRoomsSolved: '3 of 3 seals solved (30 PTS)',
    vaultBonusActivated: 'Vault bonus claimed (+10 PTS)',
    passedAllSeals: 'Status: Passed (All seals shattered)',
    scoreOverview: 'SCORE OVERVIEW (30 PTS ROOMS + 10 PTS VAULT)',
    viewProof: 'VIEW PROOF',
    closeProof: 'CLOSE',
    vaultBonusCardTitle: 'Escape Bonus',
    vaultBonusCardDesc: 'Successful breach of the Pixel Vault after mastering all three seals.',
    redeemed: '✓ CLAIMED',
    restartGame: 'RESTART GAME',
    restartConfirm: 'Do you want to reset all game progress and start from the beginning?',

    // Instruction Modal
    instructionTitle: 'HOW TO PLAY & INDUCTION',
    inductionPrincipleTitle: 'HOW DOES MATHEMATICAL INDUCTION WORK?',
    inductionAnalogy:
      'Mathematical induction is like a row of falling dominoes: If the first domino falls and every falling domino reliably topples its successor, then all dominoes will fall!',
    stepIaTitle: '1. Base Case (IA)',
    stepIaDesc: 'Verify the statement for the smallest value in the domain (here usually n = 0).',
    stepIvTitle: '2. Induction Hypothesis (IV)',
    stepIvDesc: 'Assume the statement holds for an arbitrary, fixed n ∈ ℕ₀.',
    stepIsTitle: '3. Induction Step (IS)',
    stepIsDesc: 'Prove, using the hypothesis, that the formula also holds for the successor n + 1.',
    stepConcTitle: '4. Conclusion',
    stepConcDesc: 'Since the base case holds and the step works for every n, the statement is true for all n ∈ ℕ₀.',
    controlsTitle: 'CONTROLS & ACCESSIBILITY',
    controlClick: 'Click / Tap: Click on formula cards to select them or add them to your chain.',
    controlOrder: 'Reorder: In Step 3 (IS), you can move selected blocks up or down with the arrow buttons.',
    controlKeyboard: 'Keyboard Friendly: All cards and buttons are navigable via Tab, Enter, and Space.',
    controlHints: 'Hint System: Need help? Click "Hint" for tiered clues or "Explanation" for the model solution.',
    scoreSystemTitle: 'SCORING SYSTEM & PROGRESS',
    scoreItem1: '• Each chamber awards 10 points (total 30 points across the 3 rooms).',
    scoreItem2: '• The final Pixel Vault awards an extra 10 bonus points (Total: 40 points).',
    scoreItem3: '• No point deductions for wrong attempts or hints.',
    scoreItem4: '• Your game progress is saved automatically (Passes at 30+ points).',
    understood: 'UNDERSTOOD',
  },
  de: {
    // App / Common
    appTitle: 'INDUKTIONSKAMMER',
    appSubtitle: 'Flucht aus dem Pixel-Tresor',
    mathematicalEscapeGame: 'MATHEMATISCHES ESCAPE GAME',
    points: 'PKT',
    totalPoints: 'GESAMTPUNKTE',
    roomPoints: 'RAUMPUNKTE',
    vaultBonus: 'TRESOR-BONUS',
    status: 'STATUS',
    ready: 'BEREIT',
    completed: 'GELÖST',
    locked: 'GESPERRT',
    audio: 'AUDIO',
    muted: 'STUMM',

    // Start Screen
    storyText:
      'Du bist in einem uralten Pixel-Labor erwacht. Drei schwere Sicherheitstüren versperren den Fluchtweg zum legendären Pixel-Tresor. Jedes Portal ist mit einem uralten mathematischen Siegel versiegelt, das nur durch einen lückenlosen Beweis durch vollständige Induktion gebrochen werden kann.',
    threeRoomsCount: '3 KAMMERN · 30 PKT + 10 TRESOR-PKT · 1 AUSWEG',
    resumeGame: 'FORTSETZEN',
    newGame: 'NEUES SPIEL',
    startGame: 'ABENTEUER STARTEN',
    instructions: 'ANLEITUNG',
    footerInfo: 'Vollständige Induktion · Didaktisches Escape-Room-Lernspiel',

    // Map Screen
    startMenu: 'STARTMENÜ',
    roomsFinishedCount: 'VON 3 RÄUMEN BEENDET',
    mapTitle: 'DIE DREI INDUKTIONSKAMMERN',
    mapLore:
      'Wähle ein magisches Siegel. Schließe die Räume der Reihe nach ab, um die Siegel zu brechen und den goldenen Pixel-Tresor zu entsperren.',
    roomPrefix: 'RAUM',
    enterRoom: 'KAMMER BETRETEN',
    replayRoom: 'WIEDERHOLEN',
    solvePreviousFirst: 'VORHERIGEN RAUM LÖSEN',
    vaultTitle: 'DER PIXEL-TRESOR',
    vaultLoreLocked:
      'Der finale Tresor öffnet sich erst, wenn alle drei mathematischen Induktionsräume erfolgreich gemeistert wurden (3 × 10 Punkte). Er birgt extra +10 Bonuspunkte!',
    vaultLoreUnlocked:
      'Alle drei Siegel wurden gebrochen! Öffne den Tresor, um dir die extra +10 Bonuspunkte zu sichern und die Flucht abzuschließen.',
    openVaultBtn: 'TRESOR ÖFFNEN (+10 BONUS-PKT)',
    roomsNeeded: 'SIEGEL BENÖTIGT',

    // Room Screen
    backToMap: 'RAUMKARTE',
    claim: 'BEHAUPTUNG:',
    stepOf: 'SCHRITT',
    stepBonus: 'PKT',
    hint: 'HINT / HINWEIS',
    explanation: 'ERKLÄRUNG',
    check: 'PRÜFEN',
    next: 'WEITER',

    // Proof Builder
    yourProofChain: 'DEINE BEWEISKETTE',
    clearChain: 'Kette leeren',
    startTermLabel: 'Start-Term (für n + 1)',
    startBadge: 'START',
    chainEmptyPrompt:
      'Klicke unten auf die 4 passenden Bausteine in der logischen Reihenfolge, um nahtlos an den Start-Term anzuschließen.',
    availableBlocks: 'VERFÜGBARE FORMEL-BAUSTEINE',
    chooseAnswerCard: 'WÄHLE EINE ANTWORTKARTE',
    chooseAtLeastOne: 'Bitte wähle mindestens einen Umformungsschritt für deine Beweiskette aus.',
    mathErrorInStep: 'Mathematischer Fehler in einem gewählten Schritt:',
    chainSuccess: 'Hervorragend! Du hast die Beweiskette in exakter mathematischer Logik aufgebaut.',
    chainPointsEarned: 'Punkte freigeschaltet!',
    chainIncomplete: 'Deine Beweiskette ist noch unvollständig',
    chainChooseExact: 'Wähle genau die passende Anzahl an Bausteinen aus den Optionen aus.',
    chainTooMany: 'Zu viele Bausteine gewählt.',
    chainRemoveDistractors: 'Einige der gewählten Bausteine sind überflüssige Distraktoren. Entferne die falschen Schritte.',
    chainOrderWrong: 'Die Reihenfolge der Schritte stimmt noch nicht ganz.',
    chainOrderTip: 'Tipp: Folge dem Fluss: Ansatz für n+1 → Term ausmultiplizieren → Induktionsvoraussetzung einsetzen → ausklammern.',
    chooseAnOption: 'Bitte wähle eine Antwortkarte aus.',
    pointsEarned: 'Punkte erzielt!',
    tryAgainOrHint: 'Versuche es erneut oder nutze den Hinweis-Button.',
    generalHint: 'Allgemeiner Hinweis (Stufe 1/2)',
    concreteHint: 'Konkreter Hinweis (Stufe 2/2)',
    seeSolutionPrompt: 'Du kannst dir nun die vollständige Musterlösung ansehen.',
    clickShowSolution: 'Klicke auf „Erklärung anzeigen“, um den vollständigen Rechenweg zu studieren.',
    solutionDetail: 'Musterlösung für diesen Beweisschritt',
    feedbackCorrect: 'RICHTIG GEWÄHLT!',
    feedbackError: 'MATHEMATISCHER HINWEIS',
    feedbackHint: 'HINWEIS',
    feedbackSolution: 'MUSTERLÖSUNG',
    close: 'Schließen',

    // Room Success Modal
    sealBroken: 'SIEGEL GEBROCHEN!',
    roomUnlocked: 'entsiegelt',
    completeProofHeader: 'VOLLSTÄNDIGER INDUKTIONSBEWEIS:',
    nextChamber: 'NÄCHSTE KAMMER',
    toPixelVault: 'ZUM PIXEL-TRESOR',

    // Completion Screen
    escapeSuccess: 'FLUCHT ERFOLGREICH!',
    vaultOpened: 'DER PIXEL-TRESOR IST GEÖFFNET',
    vaultVictoryLore:
      'Großartige Leistung! Du hast alle drei Siegel der Induktionskammer durch rigorose mathematische Beweisführung entsperrt.',
    passedStatus: 'Status: BESTANDEN',
    inProgressStatus: 'Status: IN ARBEIT',
    allRoomsSolved: '3 von 3 Siegeln gelöst (30 PKT)',
    vaultBonusActivated: 'Tresor-Bonus aktiviert (+10 PKT)',
    passedAllSeals: 'Status: Bestanden (Alle Siegel gebrochen)',
    scoreOverview: 'PUNKTEÜBERSICHT (30 PKT AUFGABEN + 10 PKT TRESOR)',
    viewProof: 'BEWEIS ANSEHEN',
    closeProof: 'SCHLIESSEN',
    vaultBonusCardTitle: 'Flucht-Bonus',
    vaultBonusCardDesc: 'Erfolgreiche Öffnung des Pixel-Tresors nach Bewältigung aller drei Siegel.',
    redeemed: '✓ EINGELÖST',
    restartGame: 'SPIELSTAND NEUSTARTEN',
    restartConfirm: 'Möchtest du den gesamten Spielstand zurücksetzen und von vorn beginnen?',

    // Instruction Modal
    instructionTitle: 'SPIELANLEITUNG & INDUKTION',
    inductionPrincipleTitle: 'WIE FUNKTIONIERT DIE VOLLSTÄNDIGE INDUKTION?',
    inductionAnalogy:
      'Die vollständige Induktion ist wie eine Reihe von Dominosteinen: Fällt der erste Stein um und stößt jeder umfallende Stein verlässlich seinen Nachfolger an, so fallen alle Steine!',
    stepIaTitle: '1. Induktionsanfang (IA)',
    stepIaDesc: 'Prüfe die Aussage für den kleinsten Wert der Grundmenge (hier meist n = 0).',
    stepIvTitle: '2. Induktionsvoraussetzung (IV)',
    stepIvDesc: 'Nimm an, die Behauptung gelte für ein beliebiges, fest gewähltes n ∈ ℕ₀.',
    stepIsTitle: '3. Induktionsschluss (IS)',
    stepIsDesc: 'Beweise unter Verwendung der Voraussetzung, dass die Formel auch für den Nachfolger n+1 gilt.',
    stepConcTitle: '4. Schlussfolgerung',
    stepConcDesc: 'Da der Anfang gilt und der Schluss für jedes n funktioniert, gilt die Aussage für alle n ∈ ℕ₀.',
    controlsTitle: 'STEUERUNG & BEDIENUNG',
    controlClick: 'Klick-Steuerung: Klicke auf Formelkarten, um sie auszuwählen oder zur Beweiskette hinzuzufügen.',
    controlOrder: 'Reihenfolge anpassen: In Schritt 3 (IS) kannst du die gewählten Bausteine mit den Pfeiltasten nach oben oder unten verschieben.',
    controlKeyboard: 'Tastaturbedienung: Alle Karten und Knöpfe sind mit Tabulator und Eingabetaste / Leertaste barrierefrei navigierbar.',
    controlHints: 'Hinweissystem: Benötigst du Hilfe? Klicke auf „Hinweis“ für gestufte Tipps oder „Erklärung“ für die vollständige Musterlösung.',
    scoreSystemTitle: 'PUNKTESYSTEM & FORTSCHRITT',
    scoreItem1: '• Jede Aufgabe vergibt 10 Punkte (insgesamt 30 Punkte aus den 3 Kammern).',
    scoreItem2: '• Der finale Pixel-Tresor vergibt extra 10 Bonuspunkte (Gesamt: 40 Punkte).',
    scoreItem3: '• Es gibt keine Punktabzüge bei Fehlversuchen oder Hinweisen.',
    scoreItem4: '• Dein Spielfortschritt wird automatisch gespeichert (Erfolgreicher Abschluss ab 30 Punkten).',
    understood: 'VERSTANDEN',
  },
};

export const getTranslations = (lang: Language = 'en'): UiTranslations => TRANSLATIONS[lang] || TRANSLATIONS.en;

