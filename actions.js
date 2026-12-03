(() => {
  'use strict';

  const SECONDS_PER_QUESTION = 15;
  const TOTAL_QUESTIONS = 12;
  const OPTION_KEYS = ['A', 'B', 'C', 'D'];

  /**
   * Banco curricular para High School:
   * 12 preguntas por dirección (6 Idioms + 6 Vocabulario Académico Avanzado).
   */
  const QUESTION_BANK = {
    'en-es': [
      {
        id: 'enes-1',
        category: 'Idiom',
        prompt: 'Beat around the bush',
        context: '"Stop beating around the bush and tell us the final decision."',
        correctAnswer: 'Andarse con rodeos y evitar ir al grano',
        options: [
          'Andarse con rodeos y evitar ir al grano',
          'Buscar una excusa en el entorno natural',
          'Tomar un atajo arriesgado para terminar antes',
          'Insistir en un error hasta resolverlo'
        ],
        explanation:
          '"Beat around the bush" significa dar vueltas sobre un tema sin abordar el punto central por incomodidad o indecisión.',
        explanationEn:
          '"Beat around the bush" means talking around a topic and avoiding the main point out of hesitation or discomfort.'
      },
      {
        id: 'enes-2',
        category: 'Idiom',
        prompt: 'Bite the bullet',
        context: '"She decided to bite the bullet and present her thesis first."',
        correctAnswer: 'Afrontar una situación difícil con determinación',
        options: [
          'Afrontar una situación difícil con determinación',
          'Rechazar una tarea por considerarla injusta',
          'Guardar silencio para no generar conflicto',
          'Responder impulsivamente bajo presión'
        ],
        explanation:
          '"Bite the bullet" expresa aceptar y enfrentar algo inevitable o incómodo con valentía y sin postergarlo más.',
        explanationEn:
          '"Bite the bullet" means bravely accepting and facing an unavoidable or uncomfortable situation instead of putting it off.'
      },
      {
        id: 'enes-3',
        category: 'Idiom',
        prompt: 'Cut corners',
        context: '"If we cut corners on the lab report, our analysis will be flawed."',
        correctAnswer: 'Hacer algo a medias para ahorrar tiempo o esfuerzo',
        options: [
          'Hacer algo a medias para ahorrar tiempo o esfuerzo',
          'Perfeccionar cada sección antes de entregar',
          'Recortar información innecesaria de un ensayo',
          'Dividir el trabajo equitativamente en equipo'
        ],
        explanation:
          '"Cut corners" alude a tomar atajos que sacrifican la calidad o el rigor de un trabajo para acabar rápido o gastar menos.',
        explanationEn:
          '"Cut corners" refers to taking shortcuts that sacrifice quality or rigor just to finish faster or spend less effort.'
      },
      {
        id: 'enes-4',
        category: 'Idiom',
        prompt: 'Hit the nail on the head',
        context: '"Your critique hit the nail on the head regarding the author’s bias."',
        correctAnswer: 'Dar en el clavo; acertar con total exactitud',
        options: [
          'Dar en el clavo; acertar con total exactitud',
          'Señalar una falla menor sin importancia',
          'Cometer un desacierto frente al grupo',
          'Repetir un argumento ya conocido'
        ],
        explanation:
          '"Hit the nail on the head" significa describir exactamente la causa o esencia de un problema con gran precisión.',
        explanationEn:
          '"Hit the nail on the head" means pinpointing the exact cause or core of an issue with complete accuracy.'
      },
      {
        id: 'enes-5',
        category: 'Idiom',
        prompt: 'Break the ice',
        context: '"The moderator asked a fun question to break the ice."',
        correctAnswer: 'Romper el hielo e iniciar un ambiente cómodo',
        options: [
          'Romper el hielo e iniciar un ambiente cómodo',
          'Enfriar una discusión demasiado intensa',
          'Interrumpir una exposición formal sin aviso',
          'Poner fin a una amistad de muchos años'
        ],
        explanation:
          '"Break the ice" describe la acción de reducir la tensión inicial o timidez para facilitar el diálogo en un grupo.',
        explanationEn:
          '"Break the ice" describes easing initial tension or awkwardness so people feel comfortable starting a conversation.'
      },
      {
        id: 'enes-6',
        category: 'Idiom',
        prompt: 'Once in a blue moon',
        context: '"Our debate team cancels practice only once in a blue moon."',
        correctAnswer: 'Muy rara vez; de forma excepcional',
        options: [
          'Muy rara vez; de forma excepcional',
          'Todas las semanas sin excepción',
          'Justo antes de los exámenes finales',
          'Con frecuencia creciente cada semestre'
        ],
        explanation:
          '"Once in a blue moon" indica que un suceso ocurre con poquísima frecuencia, casi de manera extraordinaria.',
        explanationEn:
          '"Once in a blue moon" means an event happens very rarely, almost as an extraordinary exception.'
      },
      {
        id: 'enes-7',
        category: 'Vocabulario Académico',
        prompt: 'Ubiquitous',
        context: '"Smartphones have become ubiquitous in modern classrooms."',
        correctAnswer: 'Omnipresente; que parece estar en todas partes',
        options: [
          'Omnipresente; que parece estar en todas partes',
          'Altamente costoso y exclusivo de pocos',
          'Obsoleto frente a nuevas tecnologías',
          'Difícil de definir con criterios científicos'
        ],
        explanation:
          '"Ubiquitous" proviene del latín ubique y describe algo tan extendido que está presente simultáneamente en casi todo lugar.',
        explanationEn:
          'Derived from Latin "ubique", "ubiquitous" describes something so widespread it seems to be present everywhere at once.'
      },
      {
        id: 'enes-8',
        category: 'Vocabulario Académico',
        prompt: 'Ambiguous',
        context: '"The prompt was ambiguous, leading to two opposite essays."',
        correctAnswer: 'Ambiguo; abierto a más de una interpretación',
        options: [
          'Ambiguo; abierto a más de una interpretación',
          'Ambicioso y difícil de alcanzar',
          'Extenso pero completamente claro',
          'Redactado en un tono persuasivo'
        ],
        explanation:
          '"Ambiguous" señala falta de precisión: una frase o dato puede entenderse de múltiples maneras. ¡Cuidado con confundirlo con "ambitious"!',
        explanationEn:
          '"Ambiguous" indicates a lack of clarity where a statement can be interpreted in more than one way. Watch out for confusing it with "ambitious"!'
      },
      {
        id: 'enes-9',
        category: 'Vocabulario Académico',
        prompt: 'Corroborate',
        context: '"Primary sources corroborate the historian’s hypothesis."',
        correctAnswer: 'Corroborar; confirmar con pruebas o datos',
        options: [
          'Corroborar; confirmar con pruebas o datos',
          'Refutar una teoría mediante debate',
          'Colaborar en un proyecto sin crédito',
          'Suponer un resultado sin verificarlo'
        ],
        explanation:
          '"Corroborate" significa respaldar o confirmar una afirmación, hallazgo o testimonio aportando nueva evidencia.',
        explanationEn:
          '"Corroborate" means confirming or supporting a claim, finding, or account with additional evidence.'
      },
      {
        id: 'enes-10',
        category: 'Vocabulario Académico',
        prompt: 'Ephemeral',
        context: '"Social media trends are often intense yet ephemeral."',
        correctAnswer: 'Efímero; de muy corta duración',
        options: [
          'Efímero; de muy corta duración',
          'Permanente y difícil de modificar',
          'Enfático y lleno de simbolismo',
          'Irrelevante para el contexto histórico'
        ],
        explanation:
          '"Ephemeral" describe aquello que dura muy poco tiempo, pasajero o fugaz frente a fenómenos duraderos.',
        explanationEn:
          '"Ephemeral" describes something short-lived, fleeting, or lasting for a very brief period of time.'
      },
      {
        id: 'enes-11',
        category: 'Vocabulario Académico',
        prompt: 'Mitigate',
        context: '"Coastal wetlands help mitigate the impact of severe floods."',
        correctAnswer: 'Mitigar; reducir la gravedad o intensidad de algo',
        options: [
          'Mitigar; reducir la gravedad o intensidad de algo',
          'Acelerar el avance de una crisis',
          'Investigar la causa raíz de un fenómeno',
          'Imitar una estrategia aplicada en otro país'
        ],
        explanation:
          '"Mitigate" implica atenuar, suavizar o hacer menos dañino un riesgo, impacto o problema existente.',
        explanationEn:
          '"Mitigate" means reducing the severity, harm, or negative impact of a risk or existing problem.'
      },
      {
        id: 'enes-12',
        category: 'Vocabulario Académico',
        prompt: 'Pragmatic',
        context: '"The committee adopted a pragmatic approach to solve the budget deficit."',
        correctAnswer: 'Pragmático; guiado por resultados prácticos y viables',
        options: [
          'Pragmático; guiado por resultados prácticos y viables',
          'Excesivamente teórico e idealista',
          'Emocional e impulsivo al decidir',
          'Rígido y apegado a tradiciones antiguas'
        ],
        explanation:
          '"Pragmatic" se refiere a evaluar las situaciones con sentido práctico y realismo, priorizando lo que funciona en la realidad.',
        explanationEn:
          '"Pragmatic" refers to dealing with problems practically and realistically, prioritizing workable outcomes over pure theory.'
      }
    ],
    'es-en': [
      {
        id: 'esen-1',
        category: 'Idiom',
        prompt: 'Estar entre la espada y la pared',
        context: '"Con ambos exámenes el mismo día, estoy entre la espada y la pared."',
        correctAnswer: 'To be between a rock and a hard place',
        options: [
          'To be between a rock and a hard place',
          'To be on cloud nine',
          'To beat around the bush',
          'To let the cat out of the bag'
        ],
        explanation:
          '"Between a rock and a hard place" es el idiom equivalente en inglés para describir un dilema con dos opciones igualmente difíciles.',
        explanationEn:
          '"Between a rock and a hard place" is the natural English idiom for facing a dilemma with two equally tough choices.'
      },
      {
        id: 'esen-2',
        category: 'Idiom',
        prompt: 'Costar un ojo de la cara',
        context: '"Estudiar ese posgrado en el extranjero puede costar un ojo de la cara."',
        correctAnswer: 'To cost an arm and a leg',
        options: [
          'To cost an arm and a leg',
          'To turn a blind eye',
          'To see eye to eye',
          'To keep an eye on'
        ],
        explanation:
          'Mientras en español decimos "un ojo de la cara", el equivalente idiomático natural en inglés es "to cost an arm and a leg" (ser carísimo).',
        explanationEn:
          'While Spanish uses "an eye from the face", the natural English equivalent for something extremely expensive is "to cost an arm and a leg".'
      },
      {
        id: 'esen-3',
        category: 'Idiom',
        prompt: 'Meter la pata',
        context: '"Metí la pata al mencionar la sorpresa frente al homenajeado."',
        correctAnswer: 'To put one’s foot in one’s mouth',
        options: [
          'To put one’s foot in one’s mouth',
          'To get cold feet',
          'To land on one’s feet',
          'To drag one’s feet'
        ],
        explanation:
          '"To put your foot in your mouth" significa decir algo indiscreto o inoportuno por error, exactamente como "meter la pata".',
        explanationEn:
          '"To put your foot in your mouth" means accidentally saying something awkward or tactless—just like "meter la pata".'
      },
      {
        id: 'esen-4',
        category: 'Idiom',
        prompt: 'No tener pelos en la lengua',
        context: '"La directora no tiene pelos en la lengua cuando evalúa un argumento."',
        correctAnswer: 'Not to mince words',
        options: [
          'Not to mince words',
          'To hold one’s tongue',
          'To bite one’s lip',
          'To be on the tip of one’s tongue'
        ],
        explanation:
          '"Not to mince words" expresa hablar con total franqueza y sin rodeos, sin suavizar una crítica por cortesía.',
        explanationEn:
          '"Not to mince words" means speaking bluntly and directly without softening criticism.'
      },
      {
        id: 'esen-5',
        category: 'Idiom',
        prompt: 'Matar dos pájaros de un tiro',
        context: '"Al practicar vocabulario con debates, matamos dos pájaros de un tiro."',
        correctAnswer: 'To kill two birds with one stone',
        options: [
          'To kill two birds with one stone',
          'To go on a wild goose chase',
          'To burn the midnight oil',
          'To pull someone’s leg'
        ],
        explanation:
          '"To kill two birds with one stone" equivale directamente a resolver dos objetivos distintos mediante una sola acción.',
        explanationEn:
          '"To kill two birds with one stone" directly means accomplishing two different goals with a single action.'
      },
      {
        id: 'esen-6',
        category: 'Idiom',
        prompt: 'Dormirse en los laureles',
        context: '"Ganar el primer torneo no es excusa para dormirse en los laureles."',
        correctAnswer: 'To rest on one’s laurels',
        options: [
          'To rest on one’s laurels',
          'To hit the sack',
          'To call it a day',
          'To sleep on it'
        ],
        explanation:
          '"To rest on one’s laurels" significa conformarse con éxitos pasados y dejar de esforzarse por seguir mejorando.',
        explanationEn:
          '"To rest on one’s laurels" means becoming complacent after past achievements and stopping your effort to improve.'
      },
      {
        id: 'esen-7',
        category: 'Vocabulario Académico',
        prompt: 'Paradigma',
        context: '"La inteligencia artificial representa un nuevo paradigma educativo."',
        correctAnswer: 'Paradigm',
        options: [
          'Paradigm',
          'Paradox',
          'Parameter',
          'Paraphrase'
        ],
        explanation:
          '"Paradigm" designa un modelo, patrón o marco conceptual dominante que guía una disciplina o forma de pensar.',
        explanationEn:
          '"Paradigm" refers to a dominant model, pattern, or conceptual framework guiding a discipline or way of thinking.'
      },
      {
        id: 'esen-8',
        category: 'Vocabulario Académico',
        prompt: 'Elocuente',
        context: '"Su discurso de graduación fue breve pero sumamente elocuente."',
        correctAnswer: 'Eloquent',
        options: [
          'Eloquent',
          'Elusive',
          'Equivocal',
          'Erratic'
        ],
        explanation:
          '"Eloquent" describe a quien se expresa con fluidez, claridad y poder de persuasión. ("Elusive" es esquivo; "equivocal" es ambiguo).',
        explanationEn:
          '"Eloquent" describes fluent, vivid, and persuasive expression. ("Elusive" means hard to catch; "equivocal" means ambiguous).'
      },
      {
        id: 'esen-9',
        category: 'Vocabulario Académico',
        prompt: 'Subyacente',
        context: '"Debemos analizar la causa subyacente del fenómeno económico."',
        correctAnswer: 'Underlying',
        options: [
          'Underlying',
          'Overwhelming',
          'Underrated',
          'Unanimous'
        ],
        explanation:
          '"Underlying" se usa en textos académicos para referirse a la base oculta o causa profunda que explica un fenómeno visible.',
        explanationEn:
          '"Underlying" is used in academic writing to refer to the fundamental, often hidden root cause beneath a visible phenomenon.'
      },
      {
        id: 'esen-10',
        category: 'Vocabulario Académico',
        prompt: 'Sintetizar',
        context: '"La conclusión debe sintetizar las ideas de los tres autores."',
        correctAnswer: 'To synthesize',
        options: [
          'To synthesize',
          'To scrutinize',
          'To symbolize',
          'To sympathize'
        ],
        explanation:
          '"To synthesize" implica integrar múltiples fuentes o ideas en un todo coherente, distinto de "scrutinize" (examinar minuciosamente).',
        explanationEn:
          '"To synthesize" means combining multiple sources or ideas into a coherent whole, unlike "scrutinize" (to examine closely).'
      },
      {
        id: 'esen-11',
        category: 'Vocabulario Académico',
        prompt: 'Resiliencia',
        context: '"La resiliencia académica permite superar tropiezos y aprender de ellos."',
        correctAnswer: 'Resilience',
        options: [
          'Resilience',
          'Reluctance',
          'Redundancy',
          'Relevance'
        ],
        explanation:
          '"Resilience" es la capacidad de adaptarse y recuperarse frente a la adversidad. ("Reluctance" significa renuencia o falta de disposición).',
        explanationEn:
          '"Resilience" is the capacity to adapt and bounce back from adversity. ("Reluctance" means unwillingness or hesitation).'
      },
      {
        id: 'esen-12',
        category: 'Vocabulario Académico',
        prompt: 'Discrepancia',
        context: '"Los investigadores hallaron una discrepancia entre ambos registros."',
        correctAnswer: 'Discrepancy',
        options: [
          'Discrepancy',
          'Discretion',
          'Disposition',
          'Dissipation'
        ],
        explanation:
          '"Discrepancy" señala una diferencia o contradicción inesperada entre dos datos, cifras o versiones que deberían coincidir.',
        explanationEn:
          '"Discrepancy" points to an unexpected mismatch or inconsistency between two facts, figures, or accounts that should agree.'
      }
    ]
  };

  /**
   * Diccionario bilingüe para toda la interfaz de usuario (ES / EN).
   */
  const UI_STRINGS = {
    es: {
      pageTitle: 'Bolívar Bilingual Arena — Agilidad Bilingüe EN ↔ ES',
      langGroupAria: 'Idioma de la interfaz',
      soundOnLabel: 'Sonido',
      soundOffLabel: 'Silencio',
      soundOnAria: 'Silenciar efectos de sonido',
      soundOffAria: 'Activar efectos de sonido',
      soundOnTitle: 'Sonido activado (clic para silenciar)',
      soundOffTitle: 'Sonido silenciado (clic para activar)',

      startHeading: 'Agilidad Mental Bilingüe',
      startSubtitle:
        'Domina <strong>12 desafíos</strong> de expresiones idiomáticas (<em>idioms</em>) y vocabulario académico avanzado antes de que el cronómetro llegue a cero.',
      statsPreviewAria: 'Reglas del desafío',
      chipQuestions: 'Preguntas',
      chipPerTurn: 'Por turno',
      chipStreakBonus: 'Bono por racha',
      modeLabel: 'Selecciona tu dirección de combate:',
      modeSelectorAria: 'Selector de modo bilingüe',
      modeBadge1: 'MODO 01',
      modeBadge2: 'MODO 02',
      modeDescEnEs: 'Inglés a Español · Interpreta idioms y términos académicos en inglés.',
      modeDescEsEn: 'Español a Inglés · Encuentra el equivalente preciso y natural en inglés.',
      startBtn: 'Entrar a la Arena',
      keyboardHint: 'Tip: Usa las teclas <kbd>1</kbd>–<kbd>4</kbd> para responder más rápido.',

      streakTitle: 'Racha actual',
      streakLabel: 'Racha',
      scoreTitle: 'Puntaje acumulado',
      scoreLabel: 'Puntos',
      timerLabel: 'Tiempo restante',
      categoryIdiom: 'Idiom',
      categoryAcademic: 'Vocabulario Académico',
      dirEnEs: 'Elige el significado en español',
      dirEsEn: 'Elige el equivalente en inglés',
      optionsAria: 'Opciones de respuesta',

      feedbackCorrect: '✓ ¡Respuesta correcta!',
      feedbackCorrectStreak: (n) => `✓ ¡Correcto! Racha x${n} 🔥`,
      feedbackTimeout: '⏱ ¡Tiempo agotado!',
      feedbackWrong: '✕ Respuesta incorrecta',
      feedbackZeroPts: '+0 pts · Racha reiniciada',
      nextBtn: 'Siguiente pregunta →',
      finishBtn: 'Ver resultados finales →',

      resultHeading: 'Desafío Completado',
      finalScoreLabel: 'PUNTAJE FINAL',
      statAccuracy: 'Aciertos',
      statBestStreak: 'Mejor Racha',
      statAvgSpeed: 'Velocidad Prom.',
      reviewTitle: 'Resumen de aprendizaje',
      reviewOk: '✓ Acierto',
      reviewFail: '✕ Repasar',
      restartBtn: '↻ Jugar de nuevo',
      changeModeBtn: '⇄ Cambiar modo',

      ranks: {
        sBadge: 'RANGO S · VICTORIA MAGISTRAL',
        sMsg: 'Dominio sobresaliente de idioms y léxico académico bajo presión.',
        aBadge: 'RANGO A · VICTORIA ESTRATÉGICA',
        aMsg: 'Gran agilidad bilingüe. Afina algunos matices y alcanzarás la perfección.',
        bBadge: 'RANGO B · VICTORIA EN LA ARENA',
        bMsg: '¡Partida ganada! Repasa las expresiones marcadas en rojo para subir de rango.',
        cBadge: 'RANGO C · ENTRENAMIENTO PENDIENTE',
        cMsg: 'Necesitas al menos 6 aciertos para ganar la partida. ¡Inténtalo de nuevo!'
      }
    },
    en: {
      pageTitle: 'Bolívar Bilingual Arena — Bilingual Agility EN ↔ ES',
      langGroupAria: 'Interface language',
      soundOnLabel: 'Sound',
      soundOffLabel: 'Muted',
      soundOnAria: 'Mute sound effects',
      soundOffAria: 'Unmute sound effects',
      soundOnTitle: 'Sound on (click to mute)',
      soundOffTitle: 'Sound muted (click to unmute)',

      startHeading: 'Bilingual Mental Agility',
      startSubtitle:
        'Master <strong>12 challenges</strong> featuring idioms and advanced academic vocabulary before the timer hits zero.',
      statsPreviewAria: 'Challenge rules',
      chipQuestions: 'Questions',
      chipPerTurn: 'Per turn',
      chipStreakBonus: 'Streak bonus',
      modeLabel: 'Choose your challenge direction:',
      modeSelectorAria: 'Bilingual mode selector',
      modeBadge1: 'MODE 01',
      modeBadge2: 'MODE 02',
      modeDescEnEs: 'English to Spanish · Interpret English idioms and academic terms.',
      modeDescEsEn: 'Spanish to English · Find the precise, natural English equivalent.',
      startBtn: 'Enter the Arena',
      keyboardHint: 'Tip: Press keys <kbd>1</kbd>–<kbd>4</kbd> to answer faster.',

      streakTitle: 'Current streak',
      streakLabel: 'Streak',
      scoreTitle: 'Total score',
      scoreLabel: 'Points',
      timerLabel: 'Time left',
      categoryIdiom: 'Idiom',
      categoryAcademic: 'Academic Vocabulary',
      dirEnEs: 'Choose the Spanish meaning',
      dirEsEn: 'Choose the English equivalent',
      optionsAria: 'Answer options',

      feedbackCorrect: '✓ Correct answer!',
      feedbackCorrectStreak: (n) => `✓ Correct! Streak x${n} 🔥`,
      feedbackTimeout: '⏱ Time’s up!',
      feedbackWrong: '✕ Incorrect answer',
      feedbackZeroPts: '+0 pts · Streak reset',
      nextBtn: 'Next question →',
      finishBtn: 'View final results →',

      resultHeading: 'Challenge Complete',
      finalScoreLabel: 'FINAL SCORE',
      statAccuracy: 'Accuracy',
      statBestStreak: 'Best Streak',
      statAvgSpeed: 'Avg. Speed',
      reviewTitle: 'Learning summary',
      reviewOk: '✓ Correct',
      reviewFail: '✕ Review',
      restartBtn: '↻ Play again',
      changeModeBtn: '⇄ Change mode',

      ranks: {
        sBadge: 'RANK S · MASTERFUL VICTORY',
        sMsg: 'Outstanding mastery of idioms and academic vocabulary under pressure.',
        aBadge: 'RANK A · STRATEGIC VICTORY',
        aMsg: 'Great bilingual agility. Refine a few nuances to reach perfection.',
        bBadge: 'RANK B · ARENA VICTORY',
        bMsg: 'Match won! Review the items marked in red to climb to a higher rank.',
        cBadge: 'RANK C · TRAINING NEEDED',
        cMsg: 'You need at least 6 correct answers to win the match. Try again!'
      }
    }
  };

  /* Referencias al DOM */
  const dom = {
    startScreen: document.getElementById('start-screen'),
    quizScreen: document.getElementById('quiz-screen'),
    resultScreen: document.getElementById('result-screen'),

    langSwitcher: document.querySelector('.lang-switcher'),
    langButtons: Array.from(document.querySelectorAll('.lang-btn')),
    soundToggleBtn: document.getElementById('sound-toggle-btn'),
    soundLabel: document.querySelector('#sound-toggle-btn .sound-label'),

    startSubtitle: document.getElementById('start-subtitle'),
    statsPreview: document.getElementById('stats-preview'),
    modeSelector: document.getElementById('mode-selector'),
    keyboardHint: document.getElementById('keyboard-hint'),

    modeCards: Array.from(document.querySelectorAll('.mode-card')),
    startBtn: document.getElementById('start-btn'),

    modeIndicator: document.getElementById('mode-indicator'),
    progressIndicator: document.getElementById('progress-indicator'),
    streakBadge: document.getElementById('streak-badge'),
    streakValue: document.getElementById('streak-value'),
    scoreBadge: document.getElementById('score-badge'),
    scoreValue: document.getElementById('score-value'),

    timerText: document.getElementById('timer-text'),
    timerBar: document.getElementById('timer-bar'),
    timerProgressbar: document.getElementById('timer-progressbar'),

    categoryBadge: document.getElementById('category-badge'),
    promptDirection: document.getElementById('prompt-direction'),
    questionPrompt: document.getElementById('question-prompt'),
    questionContext: document.getElementById('question-context'),
    optionsGrid: document.getElementById('options-grid'),

    feedbackBox: document.getElementById('feedback-box'),
    feedbackStatus: document.getElementById('feedback-status'),
    feedbackPoints: document.getElementById('feedback-points'),
    feedbackExplanation: document.getElementById('feedback-explanation'),
    nextBtn: document.getElementById('next-btn'),

    rankBadge: document.getElementById('rank-badge'),
    resultMessage: document.getElementById('result-message'),
    finalScore: document.getElementById('final-score'),
    finalAccuracy: document.getElementById('final-accuracy'),
    finalStreak: document.getElementById('final-streak'),
    finalAvgTime: document.getElementById('final-avg-time'),
    reviewList: document.getElementById('review-list'),
    restartBtn: document.getElementById('restart-btn'),
    changeModeBtn: document.getElementById('change-mode-btn'),

    i18nNodes: Array.from(document.querySelectorAll('[data-i18n]'))
  };

  /* Estado del juego */
  const state = {
    mode: 'en-es',
    uiLang: loadLangPreference(),
    soundEnabled: loadSoundPreference(),
    questions: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    totalResponseSeconds: 0,
    questionStartMs: 0,
    timerId: null,
    isLocked: false,
    lastFeedback: null,
    history: []
  };

  function loadLangPreference() {
    try {
      const saved = localStorage.getItem('bolivar_arena_lang');
      return saved === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  }

  function saveLangPreference(lang) {
    try {
      localStorage.setItem('bolivar_arena_lang', lang);
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function t() {
    return UI_STRINGS[state.uiLang] || UI_STRINGS.es;
  }

  function loadSoundPreference() {
    try {
      const saved = localStorage.getItem('bolivar_arena_sound');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  }

  function saveSoundPreference(enabled) {
    try {
      localStorage.setItem('bolivar_arena_sound', String(enabled));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  /**
   * Motor de sonido dinámico basado en Web Audio API (sin archivos externos).
   */
  const soundEngine = (() => {
    let audioCtx = null;
    let masterGain = null;
    let unlocked = false;

    function createContext() {
      if (typeof window === 'undefined') return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!audioCtx) {
        audioCtx = new AudioCtx();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.75;
        masterGain.connect(audioCtx.destination);
      }
      return audioCtx;
    }

    function unlock() {
      const ctx = createContext();
      if (!ctx) return Promise.resolve(null);

      if (!unlocked) {
        try {
          // Desbloqueo silencioso requerido por Safari / WebKit
          const buffer = ctx.createBuffer(1, 1, 22050);
          const source = ctx.createBufferSource();
          source.buffer = buffer;
          source.connect(ctx.destination);
          source.start(0);
          unlocked = true;
        } catch {
          // Continuar con resume() estándar
        }
      }

      if (ctx.state === 'suspended') {
        return ctx.resume().then(() => ctx).catch(() => ctx);
      }
      return Promise.resolve(ctx);
    }

    function scheduleTone(ctx, { freq, endFreq, type = 'sine', startOffset = 0, duration = 0.18, peakGain = 0.32, filterFreq = null }) {
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq && endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
      }

      const attack = Math.min(0.015, duration * 0.2);
      const sustainEnd = Math.max(attack + 0.01, duration * 0.45);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peakGain, now + attack);
      gain.gain.setValueAtTime(peakGain, now + sustainEnd);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      if (filterFreq) {
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(filterFreq, now);
        osc.connect(filter);
        filter.connect(gain);
      } else {
        osc.connect(gain);
      }

      gain.connect(masterGain || ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    }

    function playSequence(notes) {
      if (!state.soundEnabled) return;
      const ctx = createContext();
      if (!ctx) return;

      if (ctx.state === 'running') {
        notes.forEach((note) => scheduleTone(ctx, note));
      } else {
        unlock().then((readyCtx) => {
          if (!readyCtx || !state.soundEnabled) return;
          notes.forEach((note) => scheduleTone(readyCtx, note));
        });
      }
    }

    return {
      unlock,
      playToggleOn() {
        playSequence([
          { freq: 587.33, endFreq: 880, type: 'triangle', duration: 0.14, peakGain: 0.28 }
        ]);
      },
      playCorrect(streak = 1) {
        const semitoneBoost = Math.min(streak - 1, 5);
        const factor = Math.pow(2, semitoneBoost / 12);
        playSequence([
          { freq: 523.25 * factor, type: 'triangle', startOffset: 0, duration: 0.12, peakGain: 0.32 },
          { freq: 659.25 * factor, type: 'triangle', startOffset: 0.075, duration: 0.13, peakGain: 0.32 },
          { freq: 783.99 * factor, type: 'sine', startOffset: 0.15, duration: 0.24, peakGain: 0.34 }
        ]);
      },
      playWrong() {
        playSequence([
          { freq: 240, endFreq: 185, type: 'sawtooth', startOffset: 0, duration: 0.16, peakGain: 0.26, filterFreq: 950 },
          { freq: 185, endFreq: 130, type: 'sawtooth', startOffset: 0.13, duration: 0.24, peakGain: 0.26, filterFreq: 800 }
        ]);
      },
      playTimeout() {
        playSequence([
          { freq: 440, type: 'square', startOffset: 0, duration: 0.1, peakGain: 0.18, filterFreq: 1400 },
          { freq: 370, type: 'square', startOffset: 0.12, duration: 0.1, peakGain: 0.18, filterFreq: 1300 },
          { freq: 277.18, endFreq: 196, type: 'triangle', startOffset: 0.24, duration: 0.28, peakGain: 0.3 }
        ]);
      },
      playVictory() {
        playSequence([
          { freq: 523.25, type: 'triangle', startOffset: 0, duration: 0.14, peakGain: 0.34 },
          { freq: 659.25, type: 'triangle', startOffset: 0.11, duration: 0.14, peakGain: 0.34 },
          { freq: 783.99, type: 'triangle', startOffset: 0.22, duration: 0.15, peakGain: 0.34 },
          { freq: 1046.5, type: 'triangle', startOffset: 0.34, duration: 0.48, peakGain: 0.36 },
          { freq: 659.25, type: 'sine', startOffset: 0.34, duration: 0.48, peakGain: 0.22 },
          { freq: 783.99, type: 'sine', startOffset: 0.34, duration: 0.48, peakGain: 0.22 }
        ]);
      }
    };
  })();

  function updateSoundButtonUI() {
    if (!dom.soundToggleBtn) return;
    const strings = t();
    const isOn = state.soundEnabled;
    dom.soundToggleBtn.classList.toggle('is-muted', !isOn);
    dom.soundToggleBtn.setAttribute('aria-pressed', String(isOn));
    dom.soundToggleBtn.setAttribute(
      'aria-label',
      isOn ? strings.soundOnAria : strings.soundOffAria
    );
    dom.soundToggleBtn.title = isOn ? strings.soundOnTitle : strings.soundOffTitle;
    if (dom.soundLabel) {
      dom.soundLabel.textContent = isOn ? strings.soundOnLabel : strings.soundOffLabel;
    }
  }

  function applyStaticTranslations() {
    const strings = t();
    document.documentElement.lang = state.uiLang;
    document.title = strings.pageTitle;

    dom.langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === state.uiLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (dom.langSwitcher) dom.langSwitcher.setAttribute('aria-label', strings.langGroupAria);
    if (dom.statsPreview) dom.statsPreview.setAttribute('aria-label', strings.statsPreviewAria);
    if (dom.modeSelector) dom.modeSelector.setAttribute('aria-label', strings.modeSelectorAria);
    if (dom.optionsGrid) dom.optionsGrid.setAttribute('aria-label', strings.optionsAria);

    if (dom.streakBadge) dom.streakBadge.title = strings.streakTitle;
    if (dom.scoreBadge) dom.scoreBadge.title = strings.scoreTitle;

    dom.i18nNodes.forEach((node) => {
      const key = node.dataset.i18n;
      if (typeof strings[key] === 'string') {
        node.textContent = strings[key];
      }
    });

    if (dom.startSubtitle) dom.startSubtitle.innerHTML = strings.startSubtitle;
    if (dom.keyboardHint) dom.keyboardHint.innerHTML = strings.keyboardHint;

    updateSoundButtonUI();
  }

  function refreshActiveQuestionLanguage() {
    const current = state.questions[state.currentIndex];
    if (!current) return;
    const strings = t();
    const isAcademic = current.category !== 'Idiom';

    dom.categoryBadge.textContent = isAcademic ? strings.categoryAcademic : strings.categoryIdiom;
    dom.promptDirection.textContent = state.mode === 'en-es' ? strings.dirEnEs : strings.dirEsEn;

    if (state.lastFeedback && !dom.feedbackBox.hidden) {
      renderFeedbackContent(state.lastFeedback);
    }
  }

  function refreshResultsLanguage() {
    const strings = t();
    const rank = getPerformanceRank(state.correctCount);
    dom.rankBadge.textContent = rank.badge;
    dom.resultMessage.textContent = rank.message;

    const badges = dom.reviewList.querySelectorAll('.review-badge');
    badges.forEach((badge, idx) => {
      const entry = state.history[idx];
      if (!entry) return;
      badge.textContent = entry.isCorrect ? strings.reviewOk : strings.reviewFail;
    });
  }

  function setUiLanguage(lang) {
    if (lang !== 'es' && lang !== 'en') return;
    state.uiLang = lang;
    saveLangPreference(lang);
    applyStaticTranslations();

    if (!dom.quizScreen.hidden && state.questions.length > 0) {
      refreshActiveQuestionLanguage();
    }
    if (!dom.resultScreen.hidden && state.history.length > 0) {
      refreshResultsLanguage();
    }
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    saveSoundPreference(state.soundEnabled);
    updateSoundButtonUI();
    if (state.soundEnabled) {
      soundEngine.unlock();
      soundEngine.playToggleOn();
    }
  }

  /* Utilidades */
  function shuffleArray(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatModeLabel(mode) {
    return mode === 'en-es' ? 'EN → ES' : 'ES → EN';
  }

  function showScreen(target) {
    [dom.startScreen, dom.quizScreen, dom.resultScreen].forEach((screen) => {
      const isTarget = screen === target;
      screen.hidden = !isTarget;
      screen.classList.toggle('active', isTarget);
    });
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  /* Selector de modo en pantalla de inicio */
  function selectMode(mode) {
    state.mode = mode;
    dom.modeCards.forEach((card) => {
      const isSelected = card.dataset.mode === mode;
      card.classList.toggle('selected', isSelected);
      card.setAttribute('aria-checked', String(isSelected));
    });
  }

  /* Inicio de partida */
  function startGame() {
    soundEngine.unlock();
    stopTimer();
    const rawDeck = QUESTION_BANK[state.mode].slice(0, TOTAL_QUESTIONS);

    state.questions = shuffleArray(rawDeck).map((item) => ({
      ...item,
      shuffledOptions: shuffleArray(item.options)
    }));
    state.currentIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.correctCount = 0;
    state.totalResponseSeconds = 0;
    state.isLocked = false;
    state.lastFeedback = null;
    state.history = [];

    dom.modeIndicator.textContent = formatModeLabel(state.mode);
    updateHud();
    showScreen(dom.quizScreen);
    renderQuestion();
  }

  function updateHud() {
    dom.progressIndicator.textContent = `${state.currentIndex + 1} / ${TOTAL_QUESTIONS}`;
    dom.scoreValue.textContent = String(state.score);
    dom.streakValue.textContent = String(state.streak);
    dom.streakBadge.classList.toggle('on-fire', state.streak >= 3);
  }

  /* Renderizado de pregunta actual */
  function renderQuestion() {
    stopTimer();
    state.isLocked = false;
    state.lastFeedback = null;

    const current = state.questions[state.currentIndex];
    const strings = t();
    updateHud();

    // Metadatos y prompt
    const isAcademic = current.category !== 'Idiom';
    dom.categoryBadge.textContent = isAcademic ? strings.categoryAcademic : strings.categoryIdiom;
    dom.categoryBadge.classList.toggle('is-academic', isAcademic);
    dom.promptDirection.textContent = state.mode === 'en-es' ? strings.dirEnEs : strings.dirEsEn;

    dom.questionPrompt.textContent = current.prompt;
    dom.questionContext.textContent = current.context;

    // Ocultar feedback previo
    dom.feedbackBox.hidden = true;
    dom.feedbackBox.classList.remove('is-correct', 'is-wrong');

    // Construir botones de opciones
    dom.optionsGrid.innerHTML = '';
    current.shuffledOptions.forEach((optionText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.option = optionText;
      btn.dataset.index = String(idx);

      const keySpan = document.createElement('span');
      keySpan.className = 'option-key';
      keySpan.textContent = OPTION_KEYS[idx];

      const textSpan = document.createElement('span');
      textSpan.className = 'option-text';
      textSpan.textContent = optionText;

      btn.append(keySpan, textSpan);
      btn.addEventListener('click', () => handleAnswer(optionText, btn));
      dom.optionsGrid.appendChild(btn);
    });

    startTimer();
  }

  /* Temporizador de 15 segundos por pregunta */
  function startTimer() {
    state.questionStartMs = Date.now();
    updateTimerVisuals(SECONDS_PER_QUESTION);

    state.timerId = setInterval(() => {
      const elapsedSec = (Date.now() - state.questionStartMs) / 1000;
      const remaining = Math.max(0, SECONDS_PER_QUESTION - elapsedSec);
      updateTimerVisuals(remaining);

      if (remaining <= 0) {
        stopTimer();
        handleTimeout();
      }
    }, 80);
  }

  function updateTimerVisuals(remainingSeconds) {
    const ceilSeconds = Math.ceil(remainingSeconds);
    const pct = Math.max(0, Math.min(100, (remainingSeconds / SECONDS_PER_QUESTION) * 100));

    dom.timerText.textContent = `${ceilSeconds}s`;
    dom.timerBar.style.width = `${pct}%`;
    dom.timerProgressbar.setAttribute('aria-valuenow', String(ceilSeconds));

    const isDanger = remainingSeconds <= 3.5;
    const isWarning = !isDanger && remainingSeconds <= 7;

    dom.timerText.classList.toggle('is-danger', isDanger);
    dom.timerText.classList.toggle('is-warning', isWarning);
    dom.timerBar.classList.toggle('is-danger', isDanger);
    dom.timerBar.classList.toggle('is-warning', isWarning);
  }

  /* Manejo de respuesta del usuario */
  function handleAnswer(selectedOption, selectedBtn) {
    if (state.isLocked) return;
    state.isLocked = true;
    stopTimer();

    const elapsedSec = Math.min(
      SECONDS_PER_QUESTION,
      (Date.now() - state.questionStartMs) / 1000
    );
    const remainingSec = Math.max(0, SECONDS_PER_QUESTION - elapsedSec);
    state.totalResponseSeconds += elapsedSec;

    const current = state.questions[state.currentIndex];
    const isCorrect = selectedOption === current.correctAnswer;

    const buttons = Array.from(dom.optionsGrid.querySelectorAll('.option-btn'));
    buttons.forEach((btn) => {
      btn.disabled = true;
      const optionValue = btn.dataset.option;
      if (optionValue === current.correctAnswer) {
        btn.classList.add('is-correct');
      } else if (btn === selectedBtn && !isCorrect) {
        btn.classList.add('is-wrong');
      } else {
        btn.classList.add('is-dimmed');
      }
    });

    let earnedPoints = 0;
    if (isCorrect) {
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.correctCount += 1;

      const speedBonus = Math.round((remainingSec / SECONDS_PER_QUESTION) * 50);
      const streakBonus = (state.streak - 1) * 15;
      earnedPoints = 100 + speedBonus + streakBonus;
      state.score += earnedPoints;
      soundEngine.playCorrect(state.streak);
    } else {
      state.streak = 0;
      soundEngine.playWrong();
    }

    updateHud();

    state.history.push({
      prompt: current.prompt,
      correctAnswer: current.correctAnswer,
      isCorrect
    });

    showFeedback({
      isCorrect,
      isTimeout: false,
      earnedPoints,
      explanation: current.explanation,
      explanationEn: current.explanationEn
    });
  }

  /* Manejo de tiempo agotado */
  function handleTimeout() {
    if (state.isLocked) return;
    state.isLocked = true;
    state.totalResponseSeconds += SECONDS_PER_QUESTION;
    state.streak = 0;

    const current = state.questions[state.currentIndex];
    const buttons = Array.from(dom.optionsGrid.querySelectorAll('.option-btn'));
    buttons.forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.option === current.correctAnswer) {
        btn.classList.add('is-correct');
      } else {
        btn.classList.add('is-dimmed');
      }
    });

    updateHud();
    soundEngine.playTimeout();

    state.history.push({
      prompt: current.prompt,
      correctAnswer: current.correctAnswer,
      isCorrect: false
    });

    showFeedback({
      isCorrect: false,
      isTimeout: true,
      earnedPoints: 0,
      explanation: current.explanation,
      explanationEn: current.explanationEn
    });
  }

  /* Retroalimentación inmediata */
  function renderFeedbackContent(feedback) {
    const strings = t();
    const { isCorrect, isTimeout, earnedPoints, explanation, explanationEn } = feedback;

    dom.feedbackBox.hidden = false;
    dom.feedbackBox.classList.remove('is-correct', 'is-wrong');
    dom.feedbackBox.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

    if (isCorrect) {
      dom.feedbackStatus.textContent =
        state.streak >= 3 ? strings.feedbackCorrectStreak(state.streak) : strings.feedbackCorrect;
      dom.feedbackPoints.textContent = `+${earnedPoints} pts`;
    } else if (isTimeout) {
      dom.feedbackStatus.textContent = strings.feedbackTimeout;
      dom.feedbackPoints.textContent = strings.feedbackZeroPts;
    } else {
      dom.feedbackStatus.textContent = strings.feedbackWrong;
      dom.feedbackPoints.textContent = strings.feedbackZeroPts;
    }

    dom.feedbackExplanation.textContent =
      state.uiLang === 'en' && explanationEn ? explanationEn : explanation;

    const isLast = state.currentIndex >= TOTAL_QUESTIONS - 1;
    dom.nextBtn.textContent = isLast ? strings.finishBtn : strings.nextBtn;
  }

  function showFeedback(feedback) {
    state.lastFeedback = feedback;
    renderFeedbackContent(feedback);
  }

  function advanceQuestion() {
    if (state.currentIndex < TOTAL_QUESTIONS - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      renderResults();
    }
  }

  /* Pantalla final */
  function getPerformanceRank(correctCount) {
    const r = t().ranks;
    if (correctCount >= 11) {
      return { won: true, badge: r.sBadge, message: r.sMsg };
    }
    if (correctCount >= 8) {
      return { won: true, badge: r.aBadge, message: r.aMsg };
    }
    if (correctCount >= 6) {
      return { won: true, badge: r.bBadge, message: r.bMsg };
    }
    return { won: false, badge: r.cBadge, message: r.cMsg };
  }

  function renderResults() {
    stopTimer();
    showScreen(dom.resultScreen);

    const strings = t();
    const rank = getPerformanceRank(state.correctCount);
    const avgTime = state.totalResponseSeconds / TOTAL_QUESTIONS;

    if (rank.won) {
      soundEngine.playVictory();
    } else {
      soundEngine.playWrong();
    }

    dom.rankBadge.textContent = rank.badge;
    dom.resultMessage.textContent = rank.message;
    dom.finalScore.textContent = String(state.score);
    dom.finalAccuracy.textContent = `${state.correctCount} / ${TOTAL_QUESTIONS}`;
    dom.finalStreak.textContent = `${state.bestStreak} 🔥`;
    dom.finalAvgTime.textContent = `${avgTime.toFixed(1)}s`;

    dom.reviewList.innerHTML = '';
    state.history.forEach((entry) => {
      const li = document.createElement('li');
      li.className = `review-item ${entry.isCorrect ? '' : 'is-missed'}`;

      const info = document.createElement('div');
      const term = document.createElement('div');
      term.className = 'review-term';
      term.textContent = entry.prompt;

      const answer = document.createElement('div');
      answer.className = 'review-answer';
      answer.textContent = entry.correctAnswer;

      info.append(term, answer);

      const badge = document.createElement('span');
      badge.className = `review-badge ${entry.isCorrect ? 'ok' : 'fail'}`;
      badge.textContent = entry.isCorrect ? strings.reviewOk : strings.reviewFail;

      li.append(info, badge);
      dom.reviewList.appendChild(li);
    });
  }

  /* Eventos */
  applyStaticTranslations();
  ['pointerdown', 'keydown'].forEach((evt) => {
    document.addEventListener(evt, () => soundEngine.unlock(), { once: true, passive: true });
  });

  dom.langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setUiLanguage(btn.dataset.lang));
  });

  if (dom.soundToggleBtn) {
    dom.soundToggleBtn.addEventListener('click', toggleSound);
  }

  dom.modeCards.forEach((card) => {
    card.addEventListener('click', () => selectMode(card.dataset.mode));
  });

  dom.startBtn.addEventListener('click', startGame);
  dom.nextBtn.addEventListener('click', advanceQuestion);
  dom.restartBtn.addEventListener('click', startGame);
  dom.changeModeBtn.addEventListener('click', () => {
    stopTimer();
    showScreen(dom.startScreen);
  });

  /* Atajos de teclado para agilizar el juego */
  document.addEventListener('keydown', (event) => {
    if (dom.quizScreen.hidden) return;

    if (!state.isLocked) {
      const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
      const idx = keyMap[event.key.toLowerCase()];
      if (idx !== undefined) {
        const targetBtn = dom.optionsGrid.querySelector(`.option-btn[data-index="${idx}"]`);
        if (targetBtn && !targetBtn.disabled) {
          event.preventDefault();
          targetBtn.click();
        }
      }
      return;
    }

    if ((event.key === 'Enter' || event.key === ' ') && !dom.feedbackBox.hidden) {
      event.preventDefault();
      advanceQuestion();
    }
  });
})();
