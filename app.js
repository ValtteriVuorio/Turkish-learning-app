const SOURCES = {
  wikibooksLicense: "https://creativecommons.org/licenses/by-sa/4.0/",
};

const sampleLessons = [
  {
    id: "greetings",
    title: "Greetings",
    subtitle: "Say hello, introduce yourself, and part politely.",
    focus: "Greetings · names · formal and informal speech",
    sourceTitle: "Turkish/Greetings",
    sourceUrl: "https://en.wikibooks.org/wiki/Turkish/Greetings",
    vocabulary: [
      { id: "merhaba", turkish: "Merhaba", english: "Hello" },
      { id: "adim", turkish: "adım", english: "my name is" },
      { id: "nasilsiniz", turkish: "nasılsınız", english: "how are you? (formal)" },
      { id: "iyiyim", turkish: "iyiyim", english: "I'm fine" },
      { id: "tesekkurler", turkish: "teşekkürler", english: "thanks" },
      { id: "nasil", turkish: "nasıl", english: "how" },
      { id: "gidiyor", turkish: "gidiyor", english: "is going" },
    ],
    sentences: [
      { id: "greet-intro", turkish: "Merhaba, adım Ayşe.", english: "Hello, my name is Ayşe." },
      { id: "greet-how-are-you", turkish: "Nasılsınız?", english: "How are you? (formal)" },
      { id: "greet-fine-thanks", turkish: "İyiyim, teşekkürler.", english: "I'm fine, thanks." },
      {
        id: "greet-how-going",
        turkish: "Nasıl gidiyor?",
        english: "How's it going?",
        audioUrl: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Nas%C4%B1l_gidiyor.ogg",
        audioSourceUrl: "https://commons.wikimedia.org/wiki/File:Nas%C4%B1l_gidiyor.ogg",
      },
    ],
  },
  {
    id: "introductions",
    title: "Introduce yourself",
    subtitle: "Share your name, home, and a little about you.",
    focus: "Personal details · nominal sentences · hobbies",
    sourceTitle: "Turkish/I am…",
    sourceUrl: "https://en.wikibooks.org/wiki/Turkish/I_am...",
    vocabulary: [
      { id: "ben", turkish: "ben", english: "I" },
      { id: "ogrenci", turkish: "öğrenci", english: "student" },
      { id: "ogretmen", turkish: "öğretmen", english: "teacher" },
      { id: "muhendis", turkish: "mühendis", english: "engineer" },
      { id: "nerelisiniz", turkish: "nerelisiniz?", english: "where are you from? (formal)" },
      { id: "adim", turkish: "adım", english: "my name is" },
    ],
    sentences: [
      { id: "intro-student", turkish: "Ben öğrenciyim.", english: "I am a student." },
      { id: "intro-teacher", turkish: "Ben öğretmenim.", english: "I am a teacher." },
      { id: "intro-from", turkish: "Nerelisiniz?", english: "Where are you from? (formal)" },
      { id: "intro-name", turkish: "Adım Deniz.", english: "My name is Deniz." },
    ],
  },
  {
    id: "questions",
    title: "Ask a question",
    subtitle: "Find out what, where, when, and who.",
    focus: "Question words · yes/no questions",
    sourceTitle: "Turkish/Asking Questions",
    sourceUrl: "https://en.wikibooks.org/wiki/Turkish/Asking_Questions",
    vocabulary: [
      { id: "bu", turkish: "bu", english: "this" },
      { id: "ne", turkish: "ne", english: "what" },
      { id: "kim", turkish: "kim", english: "who" },
      { id: "o", turkish: "o", english: "that person; he or she" },
      { id: "nerede", turkish: "nerede", english: "where" },
      { id: "kitap", turkish: "kitap", english: "book" },
      { id: "nereye", turkish: "nereye", english: "to where" },
      { id: "gidiyorsun", turkish: "gidiyorsun", english: "you are going" },
    ],
    sentences: [
      { id: "question-this", turkish: "Bu ne?", english: "What is this?" },
      { id: "question-who", turkish: "O kim?", english: "Who is that?" },
      { id: "question-book", turkish: "Kitap nerede?", english: "Where is the book?" },
      { id: "question-going", turkish: "Nereye gidiyorsun?", english: "Where are you going?" },
    ],
  },
  {
    id: "directions",
    title: "Find your way",
    subtitle: "Ask where places are and understand simple directions.",
    focus: "Places · question words · location phrases",
    sourceTitle: "Turkish/Asking for directions",
    sourceUrl: "https://en.wikibooks.org/wiki/Turkish/Asking_for_directions",
    vocabulary: [
      { id: "muze", turkish: "müze", english: "museum" },
      { id: "istasyon", turkish: "istasyon", english: "station" },
      { id: "nerede", turkish: "nerede", english: "where" },
      { id: "sola", turkish: "sola", english: "to the left" },
      { id: "saga", turkish: "sağa", english: "to the right" },
      { id: "duz", turkish: "düz", english: "straight" },
      { id: "gidin", turkish: "gidin", english: "go (polite/plural)" },
      { id: "donun", turkish: "dönün", english: "turn (polite/plural)" },
    ],
    sentences: [
      { id: "direction-museum", turkish: "Müze nerede?", english: "Where is the museum?" },
      { id: "direction-station", turkish: "İstasyon nerede?", english: "Where is the station?" },
      { id: "direction-left", turkish: "Sola dönün.", english: "Turn left." },
      { id: "direction-straight", turkish: "Düz gidin.", english: "Go straight." },
    ],
  },
];

const lessons = window.TURKISH_UNITS?.length ? window.TURKISH_UNITS : sampleLessons;

const difficultyBands = [
  { id: "all", label: "All levels", min: 0, max: 17 },
  { id: "foundation", label: "Foundation · 0–5", min: 0, max: 5 },
  { id: "developing", label: "Developing · 6–11", min: 6, max: 11 },
  { id: "advanced", label: "Advanced · 12–17", min: 12, max: 17 },
];
let selectedDifficulty = "foundation";
const SESSION_MIN_ITEMS = 7;
const SESSION_MAX_ITEMS = 10;
const REVIEW_INTERVAL_DAYS = [1, 3, 7, 14, 30];
const RETRY_DELAY_MINUTES = 10;
const MIN_SPACED_GAP_MS = 8 * 60 * 60 * 1000;

const lessonStages = [
  {
    id: "words-tr-en",
    title: "Words · Turkish → English",
    collection: "vocabulary",
    sourceKey: "turkish",
    targetKey: "english",
    prompt: (entry) => `What does “${entry.turkish}” mean?`,
  },
  {
    id: "words-en-tr",
    title: "Words · English → Turkish",
    collection: "vocabulary",
    sourceKey: "english",
    targetKey: "turkish",
    prompt: (entry) => `Which Turkish word means “${entry.english}”?`,
  },
  {
    id: "sentences-tr-en",
    title: "Sentences · Turkish → English",
    collection: "sentences",
    sourceKey: "turkish",
    targetKey: "english",
    prompt: (entry) => `Choose the meaning of “${entry.turkish}”`,
  },
  {
    id: "sentences-en-tr",
    title: "Sentences · English → Turkish",
    collection: "sentences",
    sourceKey: "english",
    targetKey: "turkish",
    prompt: (entry) => `Choose the Turkish translation of “${entry.english}”`,
  },
];

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function matchesDifficulty(entry, difficultyId) {
  if (difficultyId === "all" || entry.sourceUnit === undefined) return true;
  const band = difficultyBands.find((candidate) => candidate.id === difficultyId);
  return Boolean(band && entry.sourceUnit >= band.min && entry.sourceUnit <= band.max);
}

function eligibleVocabulary(lesson, difficultyId = selectedDifficulty) {
  return lesson.vocabulary.filter((entry) => matchesDifficulty(entry, difficultyId));
}

function eligibleSentenceCount(lesson, vocabularyEntries) {
  const entryIds = new Set(vocabularyEntries.map((entry) => entry.id));
  return lesson.sentences.filter((entry) => entryIds.has(entry.id)).length;
}

function pickSessionBatch(lesson, difficultyId) {
  const eligible = eligibleVocabulary(lesson, difficultyId);
  if (eligible.length === 0) return [];

  const now = Date.now();
  const due = [];
  const scheduled = [];
  for (const entry of eligible) {
    const stats = progress.itemProgress[entry.id];
    if (!stats || !stats.nextReviewAt || stats.nextReviewAt <= now) due.push(entry);
    else scheduled.push(entry);
  }
  scheduled.sort((left, right) => progress.itemProgress[left.id].nextReviewAt - progress.itemProgress[right.id].nextReviewAt);
  const batchSize = Math.min(eligible.length, SESSION_MIN_ITEMS + Math.floor(Math.random() * (SESSION_MAX_ITEMS - SESSION_MIN_ITEMS + 1)));
  return shuffle(due).concat(scheduled).slice(0, batchSize);
}

function masteredCount(entries) {
  return entries.filter((entry) => (progress.itemProgress[entry.id]?.repetitions || 0) >= 2).length;
}

function sourceLevelLabel(entries) {
  const levels = entries.map((entry) => entry.sourceUnit).filter(Number.isInteger);
  if (levels.length === 0) return "All levels";
  return `Levels ${Math.min(...levels)}–${Math.max(...levels)}`;
}

function partOfSpeechGroups(value) {
  const text = String(value || "").toLocaleLowerCase("en-US");
  const groups = [];
  if (text.includes("noun")) groups.push("noun");
  if (text.includes("verb")) groups.push("verb");
  if (text.includes("adjective")) groups.push("adjective");
  if (text.includes("adverb")) groups.push("adverb");
  if (text.includes("pronoun")) groups.push("pronoun");
  if (text.includes("numeral")) groups.push("numeral");
  if (text.includes("postposition")) groups.push("postposition");
  if (text.includes("conjunction")) groups.push("conjunction");
  if (text.includes("interjection")) groups.push("interjection");
  if (text.includes("phrase") || text.includes("expression")) groups.push("phrase");
  return groups;
}

function sentenceTokens(sentence) {
  const tokens = String(sentence).match(/[\p{L}\p{M}\d]+(?:['’][\p{L}\p{M}\d]+)*|[,.!?;:]/gu) || [];
  return tokens.map((token) => /^[,.!?;:]$/u.test(token) ? token : token.toLocaleLowerCase("tr-TR"));
}

function buildLessonQuestions(lesson, vocabularyEntries = lesson.vocabulary, difficultyId = selectedDifficulty) {
  const batchIds = new Set(vocabularyEntries.map((entry) => entry.id));
  const eligibleIds = new Set(eligibleVocabulary(lesson, difficultyId).map((entry) => entry.id));
  const eligibleSentences = lesson.sentences.filter((entry) => eligibleIds.has(entry.id));
  const entriesByCollection = {
    vocabulary: vocabularyEntries,
    sentences: lesson.sentences.filter((entry) => batchIds.has(entry.id)),
  };
  const categoryPools = {
    vocabulary: eligibleVocabulary(lesson, difficultyId),
    sentences: eligibleSentences,
  };
  const allPools = {
    vocabulary: lessons.flatMap((unit) => eligibleVocabulary(unit, difficultyId)),
    sentences: lessons.flatMap((unit) => unit.sentences.filter((entry) => matchesDifficulty(entry, difficultyId))),
  };
  const vocabularyById = new Map(lesson.vocabulary.map((entry) => [entry.id, entry]));
  const blockOffset = Math.floor(Math.random() * 3);
  return lessonStages.flatMap((stage, stageIndex) => {
    const entries = entriesByCollection[stage.collection];
    const localPool = categoryPools[stage.collection];
    const distractorPool = localPool.length >= 4 ? localPool : allPools[stage.collection];
    return entries.map((entry, entryIndex) => {
      const correctAnswer = entry[stage.targetKey];
      const audioFiles = entry.audio || [];
      const sourceWord = vocabularyById.get(entry.id);
      const targetPos = partOfSpeechGroups(sourceWord?.partOfSpeech);
      const acceptedAnswers = [...new Set(distractorPool
        .filter((candidate) => candidate[stage.sourceKey] === entry[stage.sourceKey])
        .map((candidate) => candidate[stage.targetKey]))];
      if (!acceptedAnswers.includes(correctAnswer)) acceptedAnswers.unshift(correctAnswer);
      const eligibleDistractors = distractorPool.filter((candidate) => {
        if (candidate[stage.sourceKey] === entry[stage.sourceKey] || acceptedAnswers.includes(candidate[stage.targetKey])) return false;
        if (targetPos.length === 0) return true;
        const candidateWord = stage.collection === "vocabulary" ? candidate : vocabularyById.get(candidate.id);
        const candidatePos = partOfSpeechGroups(candidateWord?.partOfSpeech);
        return candidatePos.length === 0 || targetPos.some((group) => candidatePos.includes(group));
      });
      const distractorSource = eligibleDistractors.length >= 3
        ? eligibleDistractors
        : distractorPool.filter((candidate) => candidate[stage.sourceKey] !== entry[stage.sourceKey] && !acceptedAnswers.includes(candidate[stage.targetKey]));
      const distractors = shuffle(distractorSource)
        .slice(0, 3)
        .map((candidate) => candidate[stage.targetKey]);
      const isBlockQuestion = stage.id === "sentences-en-tr" && entryIndex % 3 === blockOffset;
      if (isBlockQuestion) {
        const answerTiles = sentenceTokens(entry.turkish);
        const answerSet = new Set(answerTiles.map((token) => token.toLocaleLowerCase("tr-TR")));
        const extraTiles = shuffle(eligibleVocabulary(lesson, difficultyId)
          .filter((candidate) => candidate.id !== entry.id && !answerSet.has(candidate.turkish.toLocaleLowerCase("tr-TR"))))
          .slice(0, 2)
          .map((candidate) => candidate.turkish.toLocaleLowerCase("tr-TR"));
        return {
          id: `${lesson.id}:${stage.id}:${entry.id}`,
          lessonId: lesson.id,
          entryId: entry.id,
          sourceUnit: entry.sourceUnit,
          type: "order",
          stageId: stage.id,
          stageNumber: stageIndex + 1,
          stageTitle: stage.title,
          stageQuestionIndex: entryIndex + 1,
          stageQuestionCount: entries.length,
          prompt: `Build the Turkish sentence for “${entry.english}”`,
          hint: "Tap words and punctuation in order. Extra word tiles are included.",
          tiles: shuffle([...answerTiles, ...extraTiles]),
          answer: answerTiles,
          displayAnswer: entry.turkish,
          acceptedAnswers,
          explanation: `“${entry.english}” means “${entry.turkish}”${/[.!?]$/u.test(entry.turkish) ? "" : "."}`,
          ...(audioFiles.length ? { audioUrl: audioFiles[0], audioAfterAnswer: true } : {}),
        };
      }
      return {
        id: `${lesson.id}:${stage.id}:${entry.id}`,
        lessonId: lesson.id,
        entryId: entry.id,
        contentKind: stage.collection,
        sourceUnit: entry.sourceUnit,
        type: "choice",
        stageId: stage.id,
        stageNumber: stageIndex + 1,
        stageTitle: stage.title,
        stageQuestionIndex: entryIndex + 1,
        stageQuestionCount: entries.length,
        prompt: stage.prompt(entry),
        hint: "Choose the best translation.",
        options: shuffle([correctAnswer, ...distractors]),
        answer: correctAnswer,
        acceptedAnswers,
        explanation: `“${entry[stage.sourceKey]}” means “${correctAnswer}”${/[.!?]$/u.test(correctAnswer) ? "" : "."}`,
        ...(audioFiles?.length
          ? { audioUrl: audioFiles[0], audioAfterAnswer: stage.sourceKey === "english" }
          : {}),
      };
    });
  });
}

const STORAGE_KEY = "turkish-steps-progress-v3";
const SOUND_STORAGE_KEY = "turkish-steps-sound-v1";
const defaultProgress = { missed: [], itemProgress: {}, xp: 0, answered: 0, correct: 0 };
let progress = loadProgress();
let sessionWordResults = {};
let soundEnabled = loadSoundPreference();
let soundContext = null;
let screen = "learn";
let activeLessonIndex = 0;
let questionIndex = 0;
let reviewMode = false;
let reviewQueue = [];
let reviewIndex = 0;
let activeQuestions = [];
let activeBatchSize = 0;
let currentQuestion = null;
let selectedChoice = null;
let selectedTiles = [];
let responseState = null;
let sessionScore = { correct: 0, total: 0, xp: 0 };

const host = document.querySelector("#screen-host");

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return { ...defaultProgress };
    return {
      ...defaultProgress,
      ...saved,
      missed: Array.isArray(saved.missed) ? saved.missed : [],
      itemProgress: saved.itemProgress && typeof saved.itemProgress === "object" ? saved.itemProgress : {},
    };
  } catch {
    return { ...defaultProgress };
  }
}

function loadSoundPreference() {
  try {
    return localStorage.getItem(SOUND_STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  updateNavigation();
}

function updateNavigation() {
  const reviewCount = document.querySelector("#review-count");
  reviewCount.textContent = String(progress.missed.length);
  reviewCount.hidden = progress.missed.length === 0;
}

function setScreen(nextScreen) {
  screen = nextScreen;
  document.querySelectorAll(".nav-button").forEach((button) => {
    const active = button.dataset.screen === nextScreen;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  if (nextScreen === "learn") renderPath();
  if (nextScreen === "review") renderReview();
}

function renderPath() {
  const topics = lessons.map((lesson, index) => ({
    lesson,
    index,
    entries: eligibleVocabulary(lesson, selectedDifficulty),
  })).filter((topic) => topic.entries.length > 0);
  const totalWords = topics.reduce((sum, topic) => sum + topic.entries.length, 0);
  const learnedWords = topics.reduce((sum, topic) => sum + masteredCount(topic.entries), 0);
  const filters = difficultyBands.map((band) => `<button class="difficulty-button ${selectedDifficulty === band.id ? "active" : ""}" type="button" data-difficulty="${band.id}" aria-pressed="${selectedDifficulty === band.id}">${escapeHtml(band.label)}</button>`).join("");
  const rows = topics.map(({ lesson, index, entries }) => {
    const levels = sourceLevelLabel(entries);
    const exampleCount = eligibleSentenceCount(lesson, entries);
    const mastered = masteredCount(entries);
    return `<article class="unit-row available" data-unit-index="${index}" tabindex="0" role="button" aria-label="Study ${escapeHtml(lesson.title)}, ${entries.length} words, ${levels}">
      <span class="unit-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
      <span class="unit-copy"><strong>${escapeHtml(lesson.title)}</strong><small>${entries.length} words · ${exampleCount} sentences · ${levels}</small></span>
      <span class="unit-status"><span class="row-action">Study</span><small>${mastered} mastered</small></span>
    </article>`;
  }).join("");

  host.innerHTML = `<div class="path-screen">
    <div class="welcome-block">
      <div class="page-kicker">THEMED TURKISH</div>
      <h1 class="page-heading">What would you like to learn?</h1>
      <p class="page-intro">Choose a topic. Words return for review as you learn them.</p>
    </div>
    <div class="difficulty-filters" role="group" aria-label="Filter by source deck difficulty">${filters}</div>
    <div class="section-heading"><h2>Topics</h2><span>${learnedWords} of ${totalWords} mastered</span></div>
    <p class="mastery-note">Mastered after two spaced correct sessions, or mark a word as already known.</p>
    <div class="unit-list">${rows}</div>
  </div>`;

  host.querySelectorAll("[data-difficulty]").forEach((button) => button.addEventListener("click", () => {
    selectedDifficulty = button.dataset.difficulty;
    renderPath();
  }));

  host.querySelectorAll(".unit-row.available").forEach((row) => {
    row.addEventListener("click", () => startLesson(Number(row.dataset.unitIndex)));
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        startLesson(Number(row.dataset.unitIndex));
      }
    });
  });
}

function startLesson(index, isReview = false, queue = []) {
  activeLessonIndex = index;
  reviewMode = isReview;
  questionIndex = 0;
  reviewQueue = queue;
  reviewIndex = 0;
  const lesson = getCurrentLesson();
  const batch = isReview ? [] : pickSessionBatch(lesson, selectedDifficulty);
  activeBatchSize = isReview ? 0 : batch.length;
  activeQuestions = isReview ? queue : buildLessonQuestions(lesson, batch, selectedDifficulty);
  sessionWordResults = {};
  sessionScore = { correct: 0, total: 0, xp: 0 };
  resetAnswer();
  screen = "lesson";
  document.querySelectorAll(".nav-button").forEach((button) => button.classList.toggle("active", !isReview && button.dataset.screen === "learn"));
  renderQuestion();
}

function getCurrentLesson() {
  return lessons[activeLessonIndex];
}

function getQuestionList() {
  return activeQuestions;
}

function getQuestion() {
  return getQuestionList()[reviewMode ? reviewIndex : questionIndex];
}

function resetAnswer() {
  selectedChoice = null;
  selectedTiles = [];
  responseState = null;
  currentQuestion = getQuestion();
}

function renderQuestion() {
  currentQuestion = getQuestion();
  if (!currentQuestion) {
    finishLesson();
    return;
  }
  const lesson = lessons.find((unit) => unit.id === currentQuestion.lessonId) || getCurrentLesson();
  const list = getQuestionList();
  const index = reviewMode ? reviewIndex : questionIndex;
  const percent = Math.round((index / list.length) * 100);
  const answerMarkup = currentQuestion.type === "order" ? renderTiles(currentQuestion) : renderChoices(currentQuestion);
  const knownButton = currentQuestion.contentKind === "vocabulary" && currentQuestion.stageId === "words-tr-en"
    ? '<button class="already-known-button" id="already-known" type="button">I already know this word</button>'
    : "";
  const showAudio = currentQuestion.audioUrl && (!currentQuestion.audioAfterAnswer || responseState);
  const listenMarkup = showAudio ? `<div class="speech-control"><button class="listen-button" id="listen-button" type="button"><span class="speaker-mark" aria-hidden="true">▶</span>Listen to Turkish</button><p class="speech-status" id="speech-status" role="status" hidden></p></div>` : "";
  const unitLabel = currentQuestion.sourceUnit !== undefined ? `SOURCE LEVEL ${currentQuestion.sourceUnit}` : `UNIT ${String(activeLessonIndex + 1).padStart(2, "0")}`;

  host.innerHTML = `<div class="lesson-screen">
    <div class="lesson-title-row"><h1 class="lesson-heading">${reviewMode ? "Quick review" : escapeHtml(lesson.title)}</h1>${!reviewMode ? `<details class="source-disclosure lesson-source-disclosure"><summary>Source & credits</summary>${sourceAttribution(lesson)}</details>` : ""}</div>
    <section class="exercise-panel" aria-labelledby="exercise-prompt">
      <div class="exercise-type">${typeLabel(currentQuestion.type)}</div>
      <h2 class="exercise-prompt" id="exercise-prompt">${escapeHtml(currentQuestion.prompt)}</h2>
      <p class="exercise-hint">${escapeHtml(currentQuestion.hint || "")}</p>
      ${listenMarkup}
      <div id="answer-area">${answerMarkup}</div>
      <div class="feedback ${responseState ? `visible ${responseState.correct ? "correct" : "incorrect"}` : ""}" id="feedback" role="status">${responseState ? feedbackMarkup(responseState) : ""}</div>
    </section>
    <div class="lesson-dock">
      <div class="lesson-dock-meta"><button class="text-button" id="exit-lesson" type="button">← Back to path</button><span class="lesson-focus">${reviewMode ? "Practice the items you missed." : `${escapeHtml(currentQuestion.stageTitle)} · ${currentQuestion.stageQuestionIndex} of ${currentQuestion.stageQuestionCount}`}</span><div class="lesson-dock-tools"><button class="sound-toggle" id="sound-toggle" type="button" role="switch" aria-checked="${soundEnabled}" aria-label="Sound effects"><span>Sound</span><span class="toggle-track" aria-hidden="true"><span class="toggle-knob"></span></span></button><span class="lesson-unit-label">${reviewMode ? "REVIEW" : unitLabel}</span></div></div>
      <div class="lesson-progress"><div class="progress-track" role="progressbar" aria-label="Lesson progress" aria-valuemin="1" aria-valuemax="${list.length}" aria-valuenow="${index + 1}"><div class="progress-fill" style="width:${percent}%"></div></div><span class="step-count">${index + 1} / ${list.length}</span></div>
      <div class="exercise-footer"><div class="exercise-footer-leading">${knownButton}<span class="exercise-footer-note">${reviewMode ? "A useful second look" : "Take your time. You can learn from a miss."}</span></div><div class="exercise-footer-actions"><button class="primary-button" id="check-button" type="button" ${responseState ? "hidden" : ""}>Check answer</button><button class="primary-button" id="continue-button" type="button" ${responseState ? "" : "hidden"}>${index === list.length - 1 ? "Finish session" : "Continue"}</button></div></div>
    </div>
  </div>`;

  bindQuestionEvents();
}

function typeLabel(type) {
  if (type === "choice") return "Choose the best answer";
  return "Build the Turkish sentence";
}

function renderChoices(question) {
  return `<div class="options" role="group" aria-label="Answer choices">${question.options.map((option, index) => {
    const selected = selectedChoice === option;
    let stateClass = selected ? "selected" : "";
    if (responseState && (question.acceptedAnswers || [question.answer]).includes(option)) stateClass = "correct-option";
    if (responseState && selected && !responseState.correct) stateClass = "wrong-option";
    return `<button class="answer-option ${stateClass}" type="button" data-choice="${escapeHtml(option)}" ${responseState ? "disabled" : ""}><span class="option-letter">${String.fromCharCode(65 + index)}</span>${escapeHtml(option)}</button>`;
  }).join("")}</div>`;
}

function renderTiles(question) {
  const availableTiles = question.tiles.map((tile, index) => ({ tile, index }))
    .filter((item) => !selectedTiles.some((selected) => selected.index === item.index));
  const selectedMarkup = selectedTiles.length
    ? selectedTiles.map((item, index) => `<button class="tile selected" type="button" data-remove-tile="${index}" ${responseState ? "disabled" : ""}>${escapeHtml(item.tile)}</button>`).join("")
    : '<span class="input-help">Tap each word or punctuation mark into the sentence.</span>';
  return `<div class="sentence-builder">
    <div class="tile-bank" aria-label="Your sentence">${selectedMarkup}</div>
    <div class="tile-bank available-tiles" aria-label="Available sentence blocks">${availableTiles.map((item) => `<button class="tile" type="button" data-add-tile="${item.index}" ${responseState ? "disabled" : ""}>${escapeHtml(item.tile)}</button>`).join("")}</div>
    <div class="tile-actions"><button class="text-button" id="clear-tiles" type="button" ${selectedTiles.length === 0 || responseState ? "disabled" : ""}>Clear</button></div>
  </div>`;
}

function bindQuestionEvents() {
  host.querySelector("#exit-lesson").addEventListener("click", () => setScreen(reviewMode ? "review" : "learn"));
  const knownButton = host.querySelector("#already-known");
  if (knownButton) knownButton.addEventListener("click", () => markWordKnown(currentQuestion));
  host.querySelector("#sound-toggle").addEventListener("click", (event) => {
    soundEnabled = !soundEnabled;
    event.currentTarget.setAttribute("aria-checked", String(soundEnabled));
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? "on" : "off");
    } catch {
      // Sound still works for this session if storage is unavailable.
    }
  });
  host.querySelectorAll("[data-choice]").forEach((button) => button.addEventListener("click", () => {
    if (responseState) return;
    selectedChoice = button.dataset.choice;
    host.querySelectorAll("[data-choice]").forEach((choice) => choice.classList.toggle("selected", choice === button));
    host.querySelector("#check-button").disabled = false;
  }));
  if (currentQuestion.type === "order") bindSentenceTileEvents();
  const listenButton = host.querySelector("#listen-button");
  if (listenButton) listenButton.addEventListener("click", () => {
    if (currentQuestion.audioUrl) playRecording(currentQuestion.audioUrl, listenButton);
    else speak(currentQuestion.speak, listenButton);
  });
  const checkButton = host.querySelector("#check-button");
  checkButton.disabled = currentQuestion.type === "order"
    ? selectedTiles.length === 0
    : !selectedChoice;
  checkButton.addEventListener("click", checkAnswer);
  const continueButton = host.querySelector("#continue-button");
  continueButton.addEventListener("click", advanceQuestion);
}

function bindSentenceTileEvents() {
  const answerArea = host.querySelector("#answer-area");
  answerArea.querySelectorAll("[data-add-tile]").forEach((button) => button.addEventListener("click", () => {
    if (responseState) return;
    const index = Number(button.dataset.addTile);
    selectedTiles.push({ tile: currentQuestion.tiles[index], index });
    rerenderSentenceTiles();
  }));
  answerArea.querySelectorAll("[data-remove-tile]").forEach((button) => button.addEventListener("click", () => {
    if (responseState) return;
    selectedTiles.splice(Number(button.dataset.removeTile), 1);
    rerenderSentenceTiles();
  }));
  const clearButton = answerArea.querySelector("#clear-tiles");
  if (clearButton) clearButton.addEventListener("click", () => {
    selectedTiles = [];
    rerenderSentenceTiles();
  });
}

function rerenderSentenceTiles() {
  host.querySelector("#answer-area").innerHTML = renderTiles(currentQuestion);
  bindSentenceTileEvents();
  host.querySelector("#check-button").disabled = selectedTiles.length === 0;
}

function checkAnswer() {
  if (!currentQuestion || responseState) return;
  let correct;
  if (currentQuestion.type === "order") {
    const actual = sentenceFromTokens(selectedTiles.map((item) => item.tile));
    correct = normalizeSentence(actual) === normalizeSentence(currentQuestion.displayAnswer);
  } else {
    correct = (currentQuestion.acceptedAnswers || [currentQuestion.answer]).includes(selectedChoice);
  }

  responseState = { correct };
  if (currentQuestion.entryId) {
    const result = sessionWordResults[currentQuestion.entryId] || { allCorrect: true, sourceUnit: currentQuestion.sourceUnit };
    result.allCorrect = result.allCorrect && correct;
    sessionWordResults[currentQuestion.entryId] = result;
  }
  playAnswerSound(correct);
  sessionScore.total += 1;
  progress.answered += 1;
  if (correct) {
    sessionScore.correct += 1;
    sessionScore.xp += 10;
    progress.correct += 1;
    progress.xp += 10;
    if (reviewMode) progress.missed = progress.missed.filter((item) => item.id !== currentQuestion.id);
  } else {
    if (!progress.missed.some((item) => item.id === currentQuestion.id)) progress.missed.push({ id: currentQuestion.id, lessonId: currentQuestion.lessonId, entryId: currentQuestion.entryId });
    if (currentQuestion.entryId) removeFollowupQuestions(currentQuestion.entryId, currentQuestion.stageNumber);
  }
  saveProgress();
  renderQuestion();
  host.querySelector("#polite-status")?.remove();
}

function saveSessionLearning() {
  const now = Date.now();
  for (const [entryId, result] of Object.entries(sessionWordResults)) {
    if (result.skipped) continue;
    const stats = progress.itemProgress[entryId] || {
      attempts: 0,
      correctSessions: 0,
      incorrectSessions: 0,
      repetitions: 0,
      nextReviewAt: 0,
      lastSpacedAt: 0,
      lastOutcome: null,
    };
    stats.attempts += 1;
    stats.sourceUnit = result.sourceUnit;
    if (result.allCorrect) {
      stats.correctSessions += 1;
      if (stats.lastOutcome === "incorrect") {
        stats.repetitions = 1;
        stats.lastSpacedAt = now;
        stats.nextReviewAt = now + REVIEW_INTERVAL_DAYS[0] * 24 * 60 * 60 * 1000;
      } else if (!stats.lastSpacedAt || now - stats.lastSpacedAt >= MIN_SPACED_GAP_MS) {
        stats.repetitions += 1;
        stats.lastSpacedAt = now;
        const intervalIndex = Math.min(stats.repetitions - 1, REVIEW_INTERVAL_DAYS.length - 1);
        stats.nextReviewAt = now + REVIEW_INTERVAL_DAYS[intervalIndex] * 24 * 60 * 60 * 1000;
      }
      stats.lastOutcome = "correct";
    } else {
      stats.incorrectSessions += 1;
      stats.repetitions = 0;
      stats.lastSpacedAt = now;
      stats.nextReviewAt = now + RETRY_DELAY_MINUTES * 60 * 1000;
      stats.lastOutcome = "incorrect";
    }
    progress.itemProgress[entryId] = stats;
  }
  sessionWordResults = {};
  saveProgress();
}

function feedbackMarkup(result) {
  const correctAnswer = currentQuestion.displayAnswer || currentQuestion.answer;
  const answerText = String(correctAnswer);
  const answerPeriod = /[.!?]$/u.test(answerText) ? "" : ".";
  const explanation = result.correct ? currentQuestion.explanation : `Answer: ${escapeHtml(answerText)}${answerPeriod} ${escapeHtml(currentQuestion.explanation || "")}`;
  return `<strong>${result.correct ? "Correct. Nice work." : "Not quite. Keep going."}</strong>${explanation}`;
}

function removeFollowupQuestions(entryId, stageNumber) {
  const index = reviewMode ? reviewIndex : questionIndex;
  activeQuestions = activeQuestions.filter((question, questionIndex) =>
    questionIndex <= index || question.entryId !== entryId || question.stageNumber <= stageNumber);
  const stageCounts = new Map();
  const stagePositions = new Map();
  for (const question of activeQuestions) {
    stageCounts.set(question.stageId, (stageCounts.get(question.stageId) || 0) + 1);
  }
  for (const question of activeQuestions) {
    const position = (stagePositions.get(question.stageId) || 0) + 1;
    stagePositions.set(question.stageId, position);
    question.stageQuestionIndex = position;
    question.stageQuestionCount = stageCounts.get(question.stageId);
  }
}

function markWordKnown(question) {
  const now = Date.now();
  const stats = progress.itemProgress[question.entryId] || {
    attempts: 0,
    correctSessions: 0,
    incorrectSessions: 0,
    repetitions: 0,
    nextReviewAt: 0,
    lastSpacedAt: 0,
    lastOutcome: null,
  };
  stats.repetitions = Math.max(stats.repetitions, 2);
  stats.nextReviewAt = now + REVIEW_INTERVAL_DAYS.at(-1) * 24 * 60 * 60 * 1000;
  stats.lastSpacedAt = now;
  stats.lastOutcome = "known";
  stats.selfRatedMastery = true;
  stats.sourceUnit = question.sourceUnit;
  progress.itemProgress[question.entryId] = stats;
  progress.missed = progress.missed.filter((item) => item.entryId !== question.entryId);
  sessionWordResults[question.entryId] = { skipped: true, sourceUnit: question.sourceUnit };
  saveProgress();
  removeFollowupQuestions(question.entryId, question.stageNumber - 1);
  advanceQuestion();
}

function sentenceFromTokens(tokens) {
  return tokens.reduce((sentence, token) => {
    if (/^[,.!?;:]$/u.test(token)) return `${sentence}${token}`;
    return sentence ? `${sentence} ${token}` : token;
  }, "");
}

function normalizeSentence(sentence) {
  return String(sentence).toLocaleLowerCase("tr-TR").replace(/\s+([,.!?;:])/gu, "$1").replace(/\s+/gu, " ").trim();
}

function advanceQuestion() {
  if (reviewMode) {
    reviewIndex += 1;
    resetAnswer();
    renderQuestion();
    return;
  }
  questionIndex += 1;
  resetAnswer();
  renderQuestion();
}

function finishLesson() {
  saveSessionLearning();
  const percentage = sessionScore.total ? Math.round((sessionScore.correct / sessionScore.total) * 100) : 0;
  const mastered = masteredCount(getCurrentLesson().vocabulary);
  const nextAction = reviewMode ? "" : '<button class="primary-button" id="next-set-button" type="button">Another set</button>';
  host.innerHTML = `<div class="completion-screen">
    <div class="completion-seal" aria-hidden="true">✓</div>
    <div class="page-kicker">${reviewMode ? "GOOD REVIEW" : "SESSION COMPLETE"}</div>
    <h1>${reviewMode ? "Back in memory." : "Good work. Keep going."}</h1>
    <p>${reviewMode ? "The tricky phrases have had another pass." : `You practised ${activeBatchSize} words and their example sentences.`}<br>Your progress is saved in this browser.</p>
    <div class="completion-stats"><div class="completion-stat"><strong>${percentage}%</strong><span>first-try accuracy</span></div><div class="completion-stat"><strong>+${sessionScore.xp}</strong><span>points earned</span></div><div class="completion-stat"><strong>${mastered}/${getCurrentLesson().vocabulary.length}</strong><span>topic words mastered</span></div></div>
    <div class="completion-actions"><button class="secondary-button" id="done-button" type="button">Learning path</button>${nextAction}</div>
  </div>`;
  host.querySelector("#done-button").addEventListener("click", () => setScreen("learn"));
  const nextSetButton = host.querySelector("#next-set-button");
  if (nextSetButton) nextSetButton.addEventListener("click", () => startLesson(activeLessonIndex));
}

function renderReview() {
  if (progress.missed.length === 0) {
    host.innerHTML = `<div class="review-screen"><div class="page-kicker">A SECOND LOOK</div><h1 class="page-heading">Review and remember.</h1><p class="page-intro">Phrases you miss in a lesson collect here for a quick retry.</p><div class="review-empty"><span class="review-empty-mark" aria-hidden="true">✓</span><div><h2>You’re all caught up.</h2><p>Missed answers from lessons will show up here. They’re a useful guide for what to practise next.</p></div></div></div>`;
    return;
  }
  const questionsById = new Map(lessons.flatMap((lesson) => buildLessonQuestions(lesson, lesson.vocabulary, "all")).map((question) => [question.id, question]));
  const items = progress.missed.map((record) => {
    const lesson = lessons.find((item) => item.id === record.lessonId);
    const question = questionsById.get(record.id);
    if (!lesson || !question) return "";
    return `<article class="review-row"><span><strong>${escapeHtml(question.prompt)}</strong><small>${escapeHtml(lesson.title)} · ${escapeHtml(question.displayAnswer || question.answer)}</small></span></article>`;
  }).join("");
  host.innerHTML = `<div class="review-screen"><div class="page-kicker">A SECOND LOOK</div><h1 class="page-heading">Review and remember.</h1><p class="page-intro">Practise the items you missed. Correct answers leave the review list.</p><div class="review-list">${items}</div><div style="margin-top:16px"><button class="primary-button" id="start-review" type="button">Start review · ${progress.missed.length}</button></div></div>`;
  host.querySelector("#start-review").addEventListener("click", () => {
    const ids = new Set(progress.missed.map((item) => item.id));
    const queue = lessons.flatMap((lesson) => buildLessonQuestions(lesson, lesson.vocabulary, "all")).filter((question) => ids.has(question.id));
    const firstRecord = progress.missed[0];
    const lessonIndex = lessons.findIndex((item) => item.id === firstRecord.lessonId);
    startLesson(Math.max(0, lessonIndex), true, queue);
  });
}

function sourceAttribution(lesson) {
  if (lesson.sourceFile) {
    return `<p class="source-note">Imported from your Anki deck, <strong>${escapeHtml(lesson.sourceTitle)}</strong>. Word and example-sentence audio is included locally. See <a href="CONTENT-CREDITS.md">content credits</a>.</p>`;
  }
  const audioCredit = currentQuestion.audioSourceUrl ? ` Audio: <a href="${currentQuestion.audioSourceUrl}" target="_blank" rel="noreferrer">Nasıl gidiyor.ogg</a> by Erkan Yilmaz, CC BY-NC-SA 2.0.` : "";
  return `<p class="source-note">Adapted from <a href="${lesson.sourceUrl}" target="_blank" rel="noreferrer">${escapeHtml(lesson.sourceTitle)}</a> by Wikibooks contributors, licensed under <a href="${SOURCES.wikibooksLicense}" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>. Changes made for this prototype.${audioCredit} See <a href="CONTENT-CREDITS.md">content credits</a>.</p>`;
}

function playAnswerSound(correct) {
  if (!soundEnabled) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  try {
    soundContext ||= new AudioContext();
    if (soundContext.state === "suspended") soundContext.resume();
    const now = soundContext.currentTime;
    const notes = correct ? [{ frequency: 523.25, delay: 0 }, { frequency: 659.25, delay: 0.11 }] : [{ frequency: 196, delay: 0 }];
    notes.forEach(({ frequency, delay }) => {
      const oscillator = soundContext.createOscillator();
      const gain = soundContext.createGain();
      const start = now + delay;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(correct ? 0.055 : 0.035, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);
      oscillator.connect(gain);
      gain.connect(soundContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.17);
    });
  } catch {
    // Audio is optional; answer feedback remains available without it.
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/gu, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

async function speak(text, button) {
  if (!("speechSynthesis" in window)) {
    showSpeechStatus("Speech playback is not supported by this browser.");
    return;
  }
  const synthesis = window.speechSynthesis;
  const voices = await waitForSpeechVoices(synthesis);
  const turkishVoice = voices.find((voice) => /^tr(?:[-_]|$)/i.test(voice.lang));
  if (!turkishVoice) {
    showSpeechStatus("No Turkish voice is installed for this browser. Install or enable a Turkish text-to-speech voice in your browser or system settings, then reload.");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = turkishVoice;
  utterance.lang = turkishVoice.lang;
  utterance.rate = 0.82;
  const restoreButton = () => {
    button.disabled = false;
    button.removeAttribute("aria-busy");
    button.classList.remove("is-playing");
  };
  utterance.onstart = () => {
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    button.classList.add("is-playing");
    host.querySelector("#speech-status").hidden = true;
  };
  utterance.onend = restoreButton;
  utterance.onerror = () => {
    restoreButton();
    showSpeechStatus("The Turkish voice could not play. Check your system speech settings and try again.");
  };
  try {
    synthesis.cancel();
    synthesis.speak(utterance);
  } catch {
    restoreButton();
    showSpeechStatus("The Turkish voice could not play. Check your system speech settings and try again.");
  }
}

function waitForSpeechVoices(synthesis) {
  const currentVoices = synthesis.getVoices();
  if (currentVoices.length > 0) return Promise.resolve(currentVoices);
  return new Promise((resolve) => {
    let timeoutId;
    const finish = (voices) => {
      clearTimeout(timeoutId);
      synthesis.removeEventListener("voiceschanged", onVoicesChanged);
      resolve(voices);
    };
    const onVoicesChanged = () => {
      const loadedVoices = synthesis.getVoices();
      if (loadedVoices.length > 0) finish(loadedVoices);
    };
    timeoutId = window.setTimeout(() => finish(synthesis.getVoices()), 1500);
    synthesis.addEventListener("voiceschanged", onVoicesChanged);
  });
}

function showSpeechStatus(message) {
  const status = host.querySelector("#speech-status");
  if (!status) return;
  status.textContent = message;
  status.hidden = false;
}

function playRecording(url, button) {
  const audio = new Audio(url);
  const restoreButton = () => {
    button.disabled = false;
    button.removeAttribute("aria-busy");
    button.classList.remove("is-playing");
  };
  const status = host.querySelector("#speech-status");
  status.hidden = true;
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  button.classList.add("is-playing");
  audio.addEventListener("ended", restoreButton, { once: true });
  audio.addEventListener("error", () => {
    restoreButton();
    showSpeechStatus("The recording could not be loaded. Check your internet connection and try again.");
  }, { once: true });
  audio.play().catch(() => {
    restoreButton();
    showSpeechStatus("The recording could not be played. Try again or open its source link below.");
  });
}

document.querySelectorAll(".nav-button").forEach((button) => button.addEventListener("click", () => setScreen(button.dataset.screen)));
updateNavigation();
renderPath();