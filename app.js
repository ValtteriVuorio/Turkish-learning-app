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
const SESSION_MIN_ITEMS = 7;
const SESSION_MAX_ITEMS = 10;
const REVIEW_INTERVAL_DAYS = [1, 3, 7, 14, 30];
const RETRY_DELAY_MINUTES = 10;
const MIN_SPACED_GAP_MS = 8 * 60 * 60 * 1000;
const BASIC_MASTERY_MODES = ["words-tr-en", "words-en-tr", "sentences-tr-en", "sentences-en-tr"];
const FOCUSED_MODES = ["words-tr-en", "words-en-tr", "sentences-tr-en", "sentences-en-tr", "sentence-blocks", "listen-words", "cloze", "match-words"];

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
  {
    id: "listen-words",
    title: "Listening · Turkish words",
    collection: "vocabulary",
    sourceKey: "turkish",
    targetKey: "english",
    prompt: () => "Listen to the Turkish word",
    focusedOnly: true,
  },
  {
    id: "cloze",
    title: "Fill in the blank",
    collection: "vocabulary",
    focusedOnly: true,
  },
  {
    id: "match-words",
    title: "Word matching",
    collection: "vocabulary",
    focusedOnly: true,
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

function uniqueMatchingEntries(entries) {
  const turkish = new Set();
  const english = new Set();
  return entries.filter((entry) => {
    const source = entry.turkish.trim().toLocaleLowerCase("tr-TR");
    const target = entry.english.trim().toLocaleLowerCase("en-US");
    if (!source || !target || turkish.has(source) || english.has(target)) return false;
    turkish.add(source);
    english.add(target);
    return true;
  });
}

function pickSessionBatch(lesson, difficultyId, mode = "standard") {
  const sentenceIds = new Set(lesson.sentences.map((entry) => entry.id));
  let eligible = eligibleVocabulary(lesson, difficultyId).filter((entry) => {
    if (mode.startsWith("sentences-") || mode === "sentence-blocks") return sentenceIds.has(entry.id);
    if (mode === "listen-words") return entry.audio?.length;
    if (mode === "cloze") return Boolean(entry.cloze);
    return true;
  });
  if (mode === "match-words") eligible = uniqueMatchingEntries(shuffle(eligible));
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
  return entries.filter((entry) => BASIC_MASTERY_MODES.every((mode) => (progress.focusedProgress?.[mode]?.[entry.id]?.repetitions || 0) >= 2)).length;
}

function isNewWord(entry) {
  return !progress.introducedWords?.[entry.id]
    && !progress.itemProgress[entry.id]
    && !FOCUSED_MODES.some((mode) => Object.hasOwn(progress.focusedProgress?.[mode] || {}, entry.id))
    && !progress.missed.some((record) => record.entryId === entry.id);
}

function validateIntroducedWords(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const wordIds = new Set(lessons.flatMap((lesson) => lesson.vocabulary.map((entry) => entry.id)));
  return Object.fromEntries(Object.entries(raw).filter(([entryId, seen]) => wordIds.has(entryId) && seen === true));
}

function promoteFocusedMastery(state, entryId, sourceUnit, now) {
  if (!BASIC_MASTERY_MODES.every((mode) => (state.focusedProgress?.[mode]?.[entryId]?.repetitions || 0) >= 2)) return;
  const stats = state.itemProgress[entryId] || {
    attempts: 0,
    correctSessions: 0,
    incorrectSessions: 0,
    repetitions: 0,
    nextReviewAt: 0,
    lastSpacedAt: 0,
    lastOutcome: null,
  };
  if (stats.repetitions >= 2) return;
  const lastFocusedAt = Math.max(...BASIC_MASTERY_MODES.map((mode) => state.focusedProgress[mode][entryId].lastCorrectAt));
  if (stats.lastOutcome === "incorrect" && stats.lastSpacedAt >= lastFocusedAt) return;
  stats.repetitions = 2;
  stats.lastSpacedAt = now;
  stats.nextReviewAt = now + REVIEW_INTERVAL_DAYS[1] * 24 * 60 * 60 * 1000;
  stats.lastOutcome = "correct";
  stats.sourceUnit = sourceUnit;
  state.itemProgress[entryId] = stats;
}

function recordFocusedAnswer(entryId, mode, correct, now = Date.now(), sourceUnit) {
  progress.focusedProgress ||= {};
  const modeProgress = progress.focusedProgress[mode] ||= {};
  const stats = modeProgress[entryId] || { repetitions: 0, lastCorrectAt: 0 };
  if (!correct) {
    stats.repetitions = 0;
    stats.lastCorrectAt = 0;
  } else if (!stats.lastCorrectAt || now - stats.lastCorrectAt >= MIN_SPACED_GAP_MS) {
    stats.repetitions = Math.min(stats.repetitions + 1, 2);
    stats.lastCorrectAt = now;
  }
  modeProgress[entryId] = stats;
  if (correct) promoteFocusedMastery(progress, entryId, sourceUnit, now);
}

function focusedMasteredCount(entries, mode) {
  return entries.filter((entry) => (progress.focusedProgress?.[mode]?.[entry.id]?.repetitions || 0) >= 2).length;
}

function validateFocusedProgress(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const wordIds = new Set(lessons.flatMap((lesson) => lesson.vocabulary.map((entry) => entry.id)));
  const sentenceIds = new Set(lessons.flatMap((lesson) => lesson.sentences.map((entry) => entry.id)));
  const result = {};
  for (const mode of FOCUSED_MODES) {
    const records = raw[mode];
    if (!records || typeof records !== "object" || Array.isArray(records)) continue;
    const validIds = mode.startsWith("sentences-") || mode === "sentence-blocks" ? sentenceIds : wordIds;
    const validRecords = {};
    for (const [entryId, stats] of Object.entries(records)) {
      if (!validIds.has(entryId) || !stats || typeof stats !== "object" || Array.isArray(stats)) continue;
      if (!Number.isSafeInteger(stats.repetitions) || stats.repetitions < 0 || stats.repetitions > 2) continue;
      if (!Number.isSafeInteger(stats.lastCorrectAt) || stats.lastCorrectAt < 0 || (stats.repetitions > 0 && stats.lastCorrectAt === 0)) continue;
      validRecords[entryId] = { repetitions: stats.repetitions, lastCorrectAt: stats.lastCorrectAt };
    }
    if (Object.keys(validRecords).length) result[mode] = validRecords;
  }
  return result;
}

function reconcileFocusedMastery(state) {
  const firstMode = state.focusedProgress?.[FOCUSED_MODES[0]] || {};
  const vocabularyById = new Map(lessons.flatMap((lesson) => lesson.vocabulary.map((entry) => [entry.id, entry])));
  for (const entryId of Object.keys(firstMode)) {
    const word = vocabularyById.get(entryId);
    if (!word) continue;
    const lastCorrectAt = Math.max(...BASIC_MASTERY_MODES.map((mode) => state.focusedProgress?.[mode]?.[entryId]?.lastCorrectAt || 0));
    promoteFocusedMastery(state, entryId, word.sourceUnit, lastCorrectAt);
  }
  return state;
}

function migrateBasicMastery(state, rawFocusedProgress) {
  if (state.basicMasteryVersion === 1) return state;
  const wordIds = new Set(lessons.flatMap((lesson) => lesson.vocabulary.map((entry) => entry.id)));
  for (const [entryId, stats] of Object.entries(state.itemProgress)) {
    if (!wordIds.has(entryId) || !stats || stats.repetitions < 2) continue;
    const lastCorrectAt = Number.isSafeInteger(stats.lastSpacedAt) && stats.lastSpacedAt > 0 ? stats.lastSpacedAt : Date.now();
    for (const mode of BASIC_MASTERY_MODES) {
      if (Object.hasOwn(rawFocusedProgress?.[mode] || {}, entryId)) continue;
      const modeProgress = state.focusedProgress[mode] ||= {};
      modeProgress[entryId] = { repetitions: 2, lastCorrectAt };
    }
  }
  state.basicMasteryVersion = 1;
  return state;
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

function buildStandardSession(lesson, vocabularyEntries, difficultyId) {
  const basicQuestions = buildLessonQuestions(lesson, vocabularyEntries, difficultyId, "standard");
  const audioEntries = vocabularyEntries.filter((entry) => entry.audio?.length);
  const clozeEntries = vocabularyEntries.filter((entry) => entry.cloze);
  const matchingEntries = uniqueMatchingEntries(shuffle(vocabularyEntries));
  const candidates = [];
  if (audioEntries.length) candidates.push({ mode: "listen-words", after: "words-tr-en", entries: shuffle(audioEntries).slice(0, 1) });
  if (matchingEntries.length >= 2) candidates.push({ mode: "match-words", after: "words-en-tr", entries: matchingEntries });
  if (clozeEntries.length) candidates.push({ mode: "cloze", after: "sentences-tr-en", entries: shuffle(clozeEntries).slice(0, 1) });
  const extraCount = Math.min(candidates.length, 2 + Math.floor(Math.random() * 2));
  const extras = shuffle(candidates).slice(0, extraCount);
  const plan = [];
  for (const stageId of BASIC_MASTERY_MODES) {
    plan.push(...basicQuestions.filter((question) => question.stageId === stageId));
    for (const extra of extras.filter((candidate) => candidate.after === stageId)) {
      const question = buildLessonQuestions(lesson, extra.entries, difficultyId, extra.mode)[0];
      if (question) plan.push({ ...question, supplementary: true });
    }
  }
  return plan;
}

function buildLessonQuestions(lesson, vocabularyEntries = lesson.vocabulary, difficultyId = selectedDifficulty, mode = "standard") {
  if (mode === "match-words") {
    const groups = [];
    let remaining = [...vocabularyEntries];
    while (remaining.length >= 2) {
      const size = remaining.length === 5 ? 3 : Math.min(4, remaining.length);
      groups.push(remaining.slice(0, size));
      remaining = remaining.slice(size);
    }
    return groups.map((group, index) => ({
      id: `${lesson.id}:match-words:${group[0].id}`,
      lessonId: lesson.id,
      type: "matching",
      stageId: "match-words",
      stageNumber: 1,
      stageTitle: "Match words",
      stageQuestionIndex: index + 1,
      stageQuestionCount: groups.length,
      prompt: "Match the Turkish and English words",
      hint: "Select a Turkish word, then its English meaning.",
      pairs: group.map((entry) => ({ entryId: entry.id, turkish: entry.turkish, english: entry.english, sourceUnit: entry.sourceUnit })),
      matchOptions: shuffle(group.map((entry) => entry.english)),
    }));
  }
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
    if (mode === "standard" && stage.focusedOnly) return [];
    if (mode !== "standard" && stage.id !== (mode === "sentence-blocks" ? "sentences-en-tr" : mode)) return [];
    const entries = entriesByCollection[stage.collection].filter((entry) => stage.id === "cloze" ? entry.cloze : stage.id === "listen-words" ? entry.audio?.length : true);
    const localPool = categoryPools[stage.collection];
    const distractorPool = localPool.length >= 4 ? localPool : allPools[stage.collection];
    return entries.map((entry, entryIndex) => {
      if (stage.id === "cloze") {
        const answer = entry.cloze.answer;
        const answerKey = answer.toLocaleLowerCase("tr-TR");
        const targetPos = partOfSpeechGroups(entry.partOfSpeech);
        const available = allPools.vocabulary.filter((candidate) => candidate.id !== entry.id && candidate.cloze && candidate.cloze.answer.toLocaleLowerCase("tr-TR") !== answerKey && candidate.cloze.prompt !== entry.cloze.prompt);
        const matchingPos = available.filter((candidate) => {
          const candidatePos = partOfSpeechGroups(candidate.partOfSpeech);
          return targetPos.length && targetPos.some((group) => candidatePos.includes(group));
        });
        const answers = new Map();
        for (const candidate of [...shuffle(matchingPos), ...shuffle(available)]) {
          const key = candidate.cloze.answer.toLocaleLowerCase("tr-TR");
          if (!answers.has(key)) answers.set(key, candidate.cloze.answer);
          if (answers.size === 3) break;
        }
        const candidates = [...answers.values()];
        return {
          id: `${lesson.id}:${stage.id}:${entry.id}`,
          lessonId: lesson.id,
          entryId: entry.id,
          sourceUnit: entry.sourceUnit,
          type: "choice",
          stageId: stage.id,
          stageNumber: stageIndex + 1,
          stageTitle: stage.title,
          stageQuestionIndex: entryIndex + 1,
          stageQuestionCount: entries.length,
          prompt: entry.cloze.prompt,
          hint: entry.cloze.english,
          options: shuffle([answer, ...candidates]),
          answer,
          acceptedAnswers: [answer],
          explanation: entry.cloze.prompt.replace("___", answer),
        };
      }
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
      const distractors = [...new Set(shuffle(distractorSource).map((candidate) => candidate[stage.targetKey]))].slice(0, 3);
      const isBlockQuestion = stage.id === "sentences-en-tr" && (mode === "sentence-blocks" || (mode === "standard" && entryIndex % 3 === blockOffset));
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
const DIFFICULTY_STORAGE_KEY = "turkish-steps-difficulty-v1";
const SAVE_FORMAT = "turkish-steps-save";
const SAVE_VERSION = 1;
const SAVE_FILE_LIMIT = 5 * 1024 * 1024;
const defaultProgress = { missed: [], itemProgress: {}, basicMasteryVersion: 1, xp: 0, answered: 0, correct: 0 };
function loadDifficultyPreference() {
  const saved = localStorage.getItem(DIFFICULTY_STORAGE_KEY);
  return difficultyBands.some((band) => band.id === saved) ? saved : "foundation";
}

let progress = loadProgress();
let selectedDifficulty = loadDifficultyPreference();
let sessionWordResults = {};
let soundEnabled = loadSoundPreference();
let soundContext = null;
let screen = "welcome";
let activeLessonIndex = 0;
let questionIndex = 0;
let reviewMode = false;
let activeSessionMode = "standard";
let reviewQueue = [];
let reviewIndex = 0;
let activeQuestions = [];
let activeBatchSize = 0;
let activeBatch = [];
let introductionQueue = [];
let introductionIndex = 0;
let currentQuestion = null;
let selectedChoice = null;
let selectedTiles = [];
let selectedMatchWord = null;
let matchingCompleted = new Set();
let matchingAttempted = new Set();
let matchingMessage = "";
let matchingLastCorrect = true;
let responseState = null;
let sessionScore = { correct: 0, total: 0, xp: 0 };

const host = document.querySelector("#screen-host");

function remapMissedQuestions(records, keepUnknown = false) {
  if (!Array.isArray(records)) return [];
  const questions = new Map();
  for (const lesson of lessons) {
    for (const stage of lessonStages) {
      for (const entry of lesson[stage.collection]) {
        questions.set(`${stage.id}:${entry.id}`, {
          id: `${lesson.id}:${stage.id}:${entry.id}`,
          lessonId: lesson.id,
          entryId: entry.id,
        });
      }
    }
  }
  const remapped = new Map();
  for (const record of records) {
    if (!record || typeof record.id !== "string") continue;
    const parts = record.id.split(":");
    const entryId = record.entryId || parts[2];
    const question = questions.get(`${parts[1]}:${entryId}`) || (keepUnknown ? record : null);
    if (question) remapped.set(question.id, question);
  }
  return [...remapped.values()];
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return { ...defaultProgress };
    return reconcileFocusedMastery(migrateBasicMastery({
      ...defaultProgress,
      ...saved,
      missed: remapMissedQuestions(saved.missed, true),
      itemProgress: saved.itemProgress && typeof saved.itemProgress === "object" ? saved.itemProgress : {},
      focusedProgress: validateFocusedProgress(saved.focusedProgress),
      introducedWords: validateIntroducedWords(saved.introducedWords),
      basicMasteryVersion: saved.basicMasteryVersion,
    }, saved.focusedProgress));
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

function hasSavedLearningProgress() {
  return progress.missed.length > 0 || Object.values(progress.itemProgress).some((stats) => stats.attempts > 0 || stats.selfRatedMastery)
    || Object.keys(progress.introducedWords || {}).length > 0
    || Object.values(progress.focusedProgress || {}).some((entries) => Object.keys(entries).length > 0);
}

function createSaveFileData() {
  return {
    format: SAVE_FORMAT,
    version: SAVE_VERSION,
    savedAt: new Date().toISOString(),
    progress,
    settings: { soundEnabled, selectedDifficulty },
  };
}

function downloadSaveFile() {
  const blob = new Blob([JSON.stringify(createSaveFileData(), null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `turkish-steps-save-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function validateSaveFile(data) {
  if (!data || data.format !== SAVE_FORMAT || data.version !== SAVE_VERSION || !data.progress || typeof data.progress !== "object") {
    throw new Error("This is not a compatible Turkish Steps save file.");
  }

  const vocabularyById = new Map(lessons.flatMap((lesson) => lesson.vocabulary.map((entry) => [entry.id, entry])));
  const rawProgress = data.progress;
  const itemProgress = {};
  if (rawProgress.itemProgress && typeof rawProgress.itemProgress === "object" && !Array.isArray(rawProgress.itemProgress)) {
    for (const [entryId, stats] of Object.entries(rawProgress.itemProgress)) {
      if (!vocabularyById.has(entryId) || !stats || typeof stats !== "object") continue;
      const integer = (value) => Number.isSafeInteger(value) && value >= 0 ? value : 0;
      itemProgress[entryId] = {
        attempts: integer(stats.attempts),
        correctSessions: integer(stats.correctSessions),
        incorrectSessions: integer(stats.incorrectSessions),
        repetitions: Math.min(integer(stats.repetitions), REVIEW_INTERVAL_DAYS.length),
        nextReviewAt: Number.isFinite(stats.nextReviewAt) && stats.nextReviewAt > 0 ? stats.nextReviewAt : 0,
        lastSpacedAt: Number.isFinite(stats.lastSpacedAt) && stats.lastSpacedAt > 0 ? stats.lastSpacedAt : 0,
        lastOutcome: ["correct", "incorrect", "known"].includes(stats.lastOutcome) ? stats.lastOutcome : null,
        selfRatedMastery: stats.selfRatedMastery === true,
        sourceUnit: vocabularyById.get(entryId).sourceUnit,
      };
    }
  }

  const missed = remapMissedQuestions(rawProgress.missed).slice(0, 2000);
  const integer = (value) => Number.isSafeInteger(value) && value >= 0 ? value : 0;
  const selectedBand = difficultyBands.some((band) => band.id === data.settings?.selectedDifficulty)
    ? data.settings.selectedDifficulty
    : "foundation";

  return {
    progress: reconcileFocusedMastery(migrateBasicMastery({
      missed,
      itemProgress,
      focusedProgress: validateFocusedProgress(rawProgress.focusedProgress),
      introducedWords: validateIntroducedWords(rawProgress.introducedWords),
      basicMasteryVersion: rawProgress.basicMasteryVersion,
      xp: integer(rawProgress.xp),
      answered: integer(rawProgress.answered),
      correct: Math.min(integer(rawProgress.correct), integer(rawProgress.answered)),
    }, rawProgress.focusedProgress)),
    settings: {
      soundEnabled: data.settings?.soundEnabled !== false,
      selectedDifficulty: selectedBand,
    },
  };
}

async function loadSaveFile(file) {
  const status = host.querySelector("#welcome-status");
  if (!file) return;
  try {
    if (file.size > SAVE_FILE_LIMIT) throw new Error("This save file is larger than 5 MB.");
    const restored = validateSaveFile(JSON.parse(await file.text()));
    if (hasSavedLearningProgress() && !window.confirm("Replace the progress currently saved in this browser?")) return;
    progress = restored.progress;
    soundEnabled = restored.settings.soundEnabled;
    selectedDifficulty = restored.settings.selectedDifficulty;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? "on" : "off");
    localStorage.setItem(DIFFICULTY_STORAGE_KEY, selectedDifficulty);
    updateNavigation();
    renderWelcome("Progress loaded. You can continue learning.");
  } catch (error) {
    if (status) status.textContent = error instanceof Error ? error.message : "Could not load this save file.";
  }
}

function setScreen(nextScreen) {
  screen = nextScreen;
  document.querySelector(".primary-nav").hidden = nextScreen === "welcome";
  document.querySelectorAll(".nav-button").forEach((button) => {
    const active = button.dataset.screen === nextScreen;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  if (nextScreen === "welcome") renderWelcome();
  if (nextScreen === "learn") renderPath();
  if (nextScreen === "review") renderReview();
}

function renderWelcome(message = "") {
  document.querySelector(".primary-nav").hidden = true;
  const hasProgress = hasSavedLearningProgress();
  host.innerHTML = `<section class="welcome-screen" aria-labelledby="welcome-title">
    <p class="welcome-kicker">ENGLISH TO TURKISH</p>
    <h1 id="welcome-title">Merhaba.</h1>
    <p class="welcome-intro">${hasProgress ? "Your Turkish is in progress." : "Start with a word. Build a little Turkish at a time."}</p>
    <div class="welcome-actions">
      <button class="primary-button" id="enter-course" type="button">${hasProgress ? "Continue learning" : "Start learning"}</button>
      <div class="welcome-save-actions">
        <button class="secondary-button" id="download-save" type="button">Save progress to file</button>
        <button class="secondary-button" id="choose-save" type="button">Load progress file</button>
        <input class="sr-only" id="save-file-input" type="file" accept=".json,application/json" aria-label="Choose a Turkish Steps save file">
      </div>
    </div>
    <p class="welcome-save-note">Progress saves in this browser. Use a save file to move it to another device.</p>
    <p class="welcome-status" id="welcome-status" role="status" aria-live="polite">${escapeHtml(message)}</p>
  </section>`;

  host.querySelector("#enter-course").addEventListener("click", () => setScreen("learn"));
  host.querySelector("#download-save").addEventListener("click", downloadSaveFile);
  const fileInput = host.querySelector("#save-file-input");
  host.querySelector("#choose-save").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    fileInput.value = "";
    loadSaveFile(file);
  });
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
      <span class="unit-copy"><strong>${escapeHtml(lesson.title)}</strong><small>${entries.length} words · ${exampleCount} sentences · ${levels}</small></span>
      <span class="unit-status"><span class="row-action">Study</span><small>${mastered} mastered</small></span>
    </article>`;
  }).join("");

  host.innerHTML = `<div class="path-screen">
    <div class="welcome-block">
      <h1 class="page-heading">Choose a topic</h1>
    </div>
    <div class="difficulty-filters" role="group" aria-label="Filter by source deck difficulty">${filters}</div>
    <div class="section-heading"><h2>Topics</h2><span>${totalWords.toLocaleString()} words · ${learnedWords} mastered</span></div>
    <details class="mastery-note"><summary>How mastery works</summary><p>A word is mastered when all four word and sentence translation types are mastered, or when you mark it as known.</p></details>
    <div class="unit-list">${rows}</div>
  </div>`;

  host.querySelectorAll("[data-difficulty]").forEach((button) => button.addEventListener("click", () => {
    selectedDifficulty = button.dataset.difficulty;
    localStorage.setItem(DIFFICULTY_STORAGE_KEY, selectedDifficulty);
    renderPath();
  }));

  host.querySelectorAll(".unit-row.available").forEach((row) => {
    row.addEventListener("click", () => renderSessionSetup(Number(row.dataset.unitIndex)));
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        renderSessionSetup(Number(row.dataset.unitIndex));
      }
    });
  });
}

function renderSessionSetup(index) {
  const lesson = lessons[index];
  const entries = eligibleVocabulary(lesson, selectedDifficulty);
  const sentenceIds = new Set(lesson.sentences.map((entry) => entry.id));
  const sentenceEntries = entries.filter((entry) => sentenceIds.has(entry.id));
  const hasSentences = sentenceEntries.length > 0;
  const modes = [
    { id: "words-tr-en", label: "Words: Turkish to English" },
    { id: "words-en-tr", label: "Words: English to Turkish" },
    { id: "sentences-tr-en", label: "Sentences: Turkish to English", sentence: true },
    { id: "sentences-en-tr", label: "Sentences: English to Turkish", sentence: true },
    { id: "sentence-blocks", label: "Build Turkish sentences", sentence: true },
    { id: "listen-words", label: "Listen and choose", audio: true },
    { id: "cloze", label: "Fill in the blank", cloze: true },
    { id: "match-words", label: "Match Turkish and English words", matching: true },
  ];
  const options = modes.map((mode) => {
    const eligible = mode.sentence ? sentenceEntries : mode.audio ? entries.filter((entry) => entry.audio?.length) : mode.cloze ? entries.filter((entry) => entry.cloze) : entries;
    return { ...mode, eligible, disabled: !eligible.length || mode.sentence && !hasSentences || mode.matching && uniqueMatchingEntries(eligible).length < 2 };
  });
  const defaultMode = options.find((option) => !option.disabled)?.id;
  screen = "setup";
  host.innerHTML = `<section class="session-setup" aria-labelledby="session-setup-title">
    <button class="text-button" id="setup-back" type="button">← Back to topics</button>
    <h1 class="page-heading" id="session-setup-title" tabindex="-1">${escapeHtml(lesson.title)}</h1>
    <form id="session-setup-form">
      <fieldset class="session-kind"><legend>Choose a session</legend>
        <label><input type="radio" name="session-kind" value="standard" checked> <span>Standard</span></label>
        <label><input type="radio" name="session-kind" value="custom" ${defaultMode ? "" : "disabled"}> <span>Custom</span></label>
      </fieldset>
      <div id="custom-options" hidden>
        <fieldset class="session-modes"><legend>Lesson type</legend>
          ${options.map((mode) => {
            const count = `<span class="session-mode-count">${focusedMasteredCount(mode.eligible, mode.id)} / ${mode.eligible.length} mastered</span>`;
            return `<label class="session-mode"><input type="radio" name="session-mode" value="${mode.id}" ${mode.id === defaultMode ? "checked" : ""} ${mode.disabled ? "disabled" : ""}><span class="session-mode-label">${escapeHtml(mode.label)}${mode.id !== "sentence-blocks" && !mode.matching ? " · Multiple choice" : ""}</span>${count}</label>`;
          }).join("")}
        </fieldset>
        <p class="session-mode-note">Focused mastery requires two correct answers at least 8 hours apart. A miss resets that session type. Mastering the four word and sentence translation types also masters the word in the standard session.</p>
      </div>
      <button class="primary-button" type="submit">Start session</button>
    </form>
  </section>`;
  host.querySelector("#session-setup-title").focus();
  host.querySelector("#setup-back").addEventListener("click", () => setScreen("learn"));
  host.querySelectorAll('input[name="session-kind"]').forEach((input) => input.addEventListener("change", () => {
    host.querySelector("#custom-options").hidden = input.value !== "custom";
  }));
  host.querySelector("#session-setup-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const kind = host.querySelector('input[name="session-kind"]:checked').value;
    const mode = kind === "custom" ? host.querySelector('input[name="session-mode"]:checked').value : "standard";
    startLesson(index, false, [], mode);
  });
}

function startLesson(index, isReview = false, queue = [], mode = "standard") {
  activeLessonIndex = index;
  reviewMode = isReview;
  activeSessionMode = isReview ? "standard" : mode;
  questionIndex = 0;
  reviewQueue = queue;
  reviewIndex = 0;
  const lesson = getCurrentLesson();
  const batch = isReview ? [] : pickSessionBatch(lesson, selectedDifficulty, mode);
  activeBatch = batch;
  activeQuestions = isReview ? queue : [];
  sessionWordResults = {};
  sessionScore = { correct: 0, total: 0, xp: 0 };
  introductionQueue = isReview ? [] : batch.filter(isNewWord);
  introductionIndex = 0;
  if (introductionQueue.length) {
    screen = "introduction";
    renderIntroduction();
    return;
  }
  beginLesson();
}

function beginLesson() {
  activeBatchSize = reviewMode ? 0 : activeBatch.length;
  if (!reviewMode) activeQuestions = activeSessionMode === "standard"
    ? buildStandardSession(getCurrentLesson(), activeBatch, selectedDifficulty)
    : buildLessonQuestions(getCurrentLesson(), activeBatch, selectedDifficulty, activeSessionMode);
  resetAnswer();
  screen = "lesson";
  document.querySelectorAll(".nav-button").forEach((button) => button.classList.toggle("active", !reviewMode && button.dataset.screen === "learn"));
  renderQuestion();
}

function renderIntroduction() {
  if (introductionIndex >= introductionQueue.length) {
    beginLesson();
    return;
  }
  const entry = introductionQueue[introductionIndex];
  const lesson = getCurrentLesson();
  const sentence = lesson.sentences.find((item) => item.id === entry.id);
  const conjugations = entry.conjugations;
  const table = conjugations?.rows?.length ? `<div class="introduction-table-wrap" tabindex="0" role="region" aria-label="Conjugations and forms"><table class="introduction-table">${conjugations.caption ? `<caption>${escapeHtml(conjugations.caption)}</caption>` : ""}<tbody>${conjugations.rows.map((row) => `<tr>${row.map((cell) => {
    const tag = cell.header ? "th" : "td";
    const spans = ["colspan", "rowspan"].filter((name) => Number.isInteger(cell[name]) && cell[name] > 1 && cell[name] <= 20).map((name) => ` ${name}="${cell[name]}"`).join("");
    return `<${tag}${spans}>${escapeHtml(cell.text)}</${tag}>`;
  }).join("")}</tr>`).join("")}</tbody></table></div>` : `<p>${escapeHtml(conjugations?.text || "N/A")}</p>`;
  host.innerHTML = `<section class="introduction-screen" aria-labelledby="introduction-word">
    <div class="introduction-top"><button class="text-button" id="intro-exit" type="button">← Back to topics</button><span>New word · ${introductionIndex + 1} / ${introductionQueue.length}</span></div>
    <h1 class="introduction-word" id="introduction-word" tabindex="-1">${escapeHtml(entry.turkish)}</h1>
    <p class="introduction-meaning">${escapeHtml(entry.english)}</p>
    <p class="introduction-meta">${escapeHtml(entry.partOfSpeech || "")} ${entry.sourceUnit !== undefined ? `· Source level ${entry.sourceUnit}` : ""}</p>
    ${entry.audio?.length ? '<button class="listen-button" data-intro-audio="word" type="button">▶ Listen to word</button>' : ""}
    ${sentence ? `<div class="introduction-example"><h2>Example</h2><p class="introduction-sentence">${escapeHtml(sentence.turkish)}</p><p>${escapeHtml(sentence.english)}</p>${sentence.literalEnglish ? `<p class="introduction-literal">Literal: ${escapeHtml(sentence.literalEnglish)}</p>` : ""}${sentence.audio?.length ? '<button class="listen-button" data-intro-audio="sentence" type="button">▶ Listen to sentence</button>' : ""}</div>` : ""}
    <details class="introduction-conjugations"><summary>Conjugations and forms</summary>${table}</details>
    <p id="speech-status" class="speech-status" role="status" hidden></p>
    <div class="introduction-actions"><button class="secondary-button" id="intro-known" type="button">I have already mastered this word</button><button class="primary-button" id="intro-next" type="button">Continue</button></div>
  </section>`;
  host.querySelector("#introduction-word").focus();
  host.querySelector("#intro-exit").addEventListener("click", () => setScreen("learn"));
  host.querySelectorAll("[data-intro-audio]").forEach((button) => button.addEventListener("click", () => {
    const audio = button.dataset.introAudio === "word" ? entry.audio?.[0] : sentence?.audio?.[0];
    if (audio) playRecording(audio, button);
  }));
  host.querySelector("#intro-next").addEventListener("click", () => {
    progress.introducedWords ||= {};
    progress.introducedWords[entry.id] = true;
    saveProgress();
    introductionIndex += 1;
    renderIntroduction();
  });
  host.querySelector("#intro-known").addEventListener("click", () => {
    progress.introducedWords ||= {};
    progress.introducedWords[entry.id] = true;
    recordKnownWord(entry.id, entry.sourceUnit);
    activeBatch = activeBatch.filter((item) => item.id !== entry.id);
    introductionIndex += 1;
    renderIntroduction();
  });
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
  selectedMatchWord = null;
  matchingCompleted = new Set();
  matchingAttempted = new Set();
  matchingMessage = "";
  matchingLastCorrect = true;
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
  const answerMarkup = currentQuestion.type === "order" ? renderTiles(currentQuestion) : currentQuestion.type === "matching" ? renderMatching(currentQuestion) : renderChoices(currentQuestion);
  const knownEntryId = currentQuestion.type === "matching" ? selectedMatchWord : currentQuestion.entryId;
  const knownButton = knownEntryId && (!reviewMode && (activeSessionMode !== "standard" || currentQuestion.supplementary) || currentQuestion.contentKind === "vocabulary" && currentQuestion.stageId === "words-tr-en")
    ? '<button class="already-known-button" id="already-known" type="button">I already know this word</button>'
    : "";
  const feedbackVisible = currentQuestion.type === "matching" ? Boolean(matchingMessage) : Boolean(responseState);
  const feedbackCorrect = currentQuestion.type === "matching" ? matchingLastCorrect : responseState?.correct;
  const feedbackContent = currentQuestion.type === "matching" ? escapeHtml(matchingMessage) : responseState ? feedbackMarkup(responseState) : "";
  const showAudio = currentQuestion.audioUrl && (!currentQuestion.audioAfterAnswer || responseState);
  const listenMarkup = showAudio ? `<div class="speech-control"><button class="listen-button" id="listen-button" type="button"><span class="speaker-mark" aria-hidden="true">▶</span>Listen to Turkish</button><p class="speech-status" id="speech-status" role="status" hidden></p></div>` : "";
  const unitLabel = currentQuestion.type === "matching" ? "MATCHING" : currentQuestion.sourceUnit !== undefined ? `SOURCE LEVEL ${currentQuestion.sourceUnit}` : `UNIT ${String(activeLessonIndex + 1).padStart(2, "0")}`;

  host.innerHTML = `<div class="lesson-screen">
    <div class="lesson-title-row"><h1 class="lesson-heading">${reviewMode ? "Quick review" : escapeHtml(lesson.title)}</h1>${!reviewMode ? `<details class="source-disclosure lesson-source-disclosure"><summary>Source & credits</summary>${sourceAttribution(lesson)}</details>` : ""}</div>
    <section class="exercise-panel" aria-labelledby="exercise-prompt">
      <div class="exercise-type">${typeLabel(currentQuestion.type)}</div>
      <h2 class="exercise-prompt" id="exercise-prompt">${escapeHtml(currentQuestion.prompt)}</h2>
      <p class="exercise-hint">${escapeHtml(currentQuestion.hint || "")}</p>
      ${listenMarkup}
      <div id="answer-area">${answerMarkup}</div>
      <div class="feedback ${feedbackVisible ? `visible ${feedbackCorrect ? "correct" : "incorrect"}` : ""}" id="feedback" role="status">${feedbackContent}</div>
    </section>
    <div class="lesson-dock">
      <div class="lesson-dock-meta"><button class="text-button" id="exit-lesson" type="button">← Back to path</button><span class="lesson-focus">${reviewMode ? "Practice the items you missed." : `${escapeHtml(currentQuestion.stageTitle)} · ${currentQuestion.stageQuestionIndex} of ${currentQuestion.stageQuestionCount}`}</span><div class="lesson-dock-tools"><button class="sound-toggle" id="sound-toggle" type="button" role="switch" aria-checked="${soundEnabled}" aria-label="Sound effects"><span>Sound</span><span class="toggle-track" aria-hidden="true"><span class="toggle-knob"></span></span></button><span class="lesson-unit-label">${reviewMode ? "REVIEW" : unitLabel}</span></div></div>
      <div class="lesson-progress"><div class="progress-track" role="progressbar" aria-label="Lesson progress" aria-valuemin="1" aria-valuemax="${list.length}" aria-valuenow="${index + 1}"><div class="progress-fill" style="width:${percent}%"></div></div><span class="step-count">${index + 1} / ${list.length}</span></div>
      <div class="exercise-footer"><div class="exercise-footer-leading">${knownButton}<span class="exercise-footer-note">${reviewMode ? "A useful second look" : "Take your time. You can learn from a miss."}</span></div><div class="exercise-footer-actions"><button class="primary-button" id="check-button" type="button" ${responseState || currentQuestion.type === "matching" ? "hidden" : ""}>Check answer</button><button class="primary-button" id="continue-button" type="button" ${responseState ? "" : "hidden"}>${index === list.length - 1 ? "Finish session" : "Continue"}</button></div></div>
    </div>
  </div>`;

  bindQuestionEvents();
}

function typeLabel(type) {
  if (type === "choice") return "Choose the best answer";
  if (type === "matching") return "Match the pairs";
  return "Build the Turkish sentence";
}

function renderMatching(question) {
  const words = question.pairs.map((pair) => `<button class="match-option ${selectedMatchWord === pair.entryId ? "selected" : ""}" type="button" data-match-word="${escapeHtml(pair.entryId)}" aria-pressed="${selectedMatchWord === pair.entryId}" ${matchingCompleted.has(pair.entryId) ? "disabled" : ""}>${escapeHtml(pair.turkish)}</button>`).join("");
  const answers = question.matchOptions.map((answer) => {
    const pair = question.pairs.find((item) => item.english === answer);
    return `<button class="match-option" type="button" data-match-answer="${escapeHtml(answer)}" ${matchingCompleted.has(pair.entryId) ? "disabled" : ""}>${escapeHtml(answer)}</button>`;
  }).join("");
  return `<div class="matching-grid"><div class="matching-column" role="group" aria-label="Turkish words">${words}</div><div class="matching-column" role="group" aria-label="English meanings">${answers}</div></div>`;
}

function renderChoices(question) {
  return `<div class="options" role="group" aria-label="Answer choices">${question.options.map((option, index) => {
    const selected = selectedChoice === option;
    let stateClass = selected ? "selected" : "";
    if (responseState && (question.acceptedAnswers || [question.answer]).includes(option)) stateClass = "correct-option";
    if (responseState && selected && !responseState.correct) stateClass = "wrong-option";
    return `<button class="answer-option ${stateClass}" type="button" data-choice="${escapeHtml(option)}" ${responseState ? "disabled" : ""}><span class="option-letter">${index + 1}</span>${escapeHtml(option)}</button>`;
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
  if (knownButton) knownButton.addEventListener("click", () => {
    const pair = currentQuestion.type === "matching" ? currentQuestion.pairs.find((item) => item.entryId === selectedMatchWord) : null;
    const question = pair ? { ...currentQuestion, entryId: pair.entryId, sourceUnit: pair.sourceUnit } : currentQuestion;
    if (!reviewMode && (activeSessionMode !== "standard" || currentQuestion.supplementary)) {
      const lesson = lessons.find((unit) => unit.id === question.lessonId);
      const word = lesson?.vocabulary.find((entry) => entry.id === question.entryId);
      if (!word || !window.confirm(`Mark “${word.turkish}” as mastered in all lesson types?`)) return;
    }
    markWordKnown(question);
  });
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
  if (currentQuestion.type === "matching") bindMatchingEvents();
  const listenButton = host.querySelector("#listen-button");
  if (listenButton) listenButton.addEventListener("click", () => {
    if (currentQuestion.audioUrl) playRecording(currentQuestion.audioUrl, listenButton);
    else speak(currentQuestion.speak, listenButton);
  });
  const checkButton = host.querySelector("#check-button");
  checkButton.disabled = currentQuestion.type === "matching" ? true : currentQuestion.type === "order"
    ? selectedTiles.length === 0
    : !selectedChoice;
  checkButton.addEventListener("click", checkAnswer);
  const continueButton = host.querySelector("#continue-button");
  continueButton.addEventListener("click", advanceQuestion);
}

function bindMatchingEvents() {
  host.querySelectorAll("[data-match-word]").forEach((button) => button.addEventListener("click", () => {
    selectedMatchWord = button.dataset.matchWord;
    matchingMessage = "";
    renderQuestion();
    host.querySelector(`[data-match-word="${CSS.escape(selectedMatchWord)}"]`)?.focus();
  }));
  host.querySelectorAll("[data-match-answer]").forEach((button) => button.addEventListener("click", () => {
    if (!selectedMatchWord || responseState) return;
    const pair = currentQuestion.pairs.find((item) => item.entryId === selectedMatchWord);
    const correct = button.dataset.matchAnswer === pair.english;
    if (!matchingAttempted.has(pair.entryId)) {
      matchingAttempted.add(pair.entryId);
      recordFocusedAnswer(pair.entryId, "match-words", correct, Date.now(), pair.sourceUnit);
      sessionScore.total += 1;
      progress.answered += 1;
      if (correct) {
        sessionScore.correct += 1;
        sessionScore.xp += 10;
        progress.correct += 1;
        progress.xp += 10;
      } else {
        const id = `${currentQuestion.lessonId}:match-words:${pair.entryId}`;
        if (!progress.missed.some((item) => item.id === id)) progress.missed.push({ id, lessonId: currentQuestion.lessonId, entryId: pair.entryId });
        if (currentQuestion.supplementary && !reviewMode) {
          sessionWordResults[pair.entryId] = { allCorrect: false, sourceUnit: pair.sourceUnit };
          removeFollowupQuestions(pair.entryId, currentQuestion.stageNumber);
        }
      }
      saveProgress();
    }
    playAnswerSound(correct);
    matchingLastCorrect = correct;
    matchingMessage = correct ? "Matched." : "Not quite. Try another match.";
    if (correct) {
      matchingCompleted.add(pair.entryId);
      selectedMatchWord = null;
      if (matchingCompleted.size === currentQuestion.pairs.length) {
        responseState = { correct: true };
        matchingMessage = "All pairs matched.";
      }
    }
    renderQuestion();
  }));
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
  if (currentQuestion.entryId && (!reviewMode || BASIC_MASTERY_MODES.includes(currentQuestion.stageId))) {
    const mode = currentQuestion.supplementary ? currentQuestion.stageId : reviewMode || activeSessionMode === "standard" ? currentQuestion.stageId : activeSessionMode;
    if (FOCUSED_MODES.includes(mode)) recordFocusedAnswer(currentQuestion.entryId, mode, correct, Date.now(), currentQuestion.sourceUnit);
  }
  if (currentQuestion.entryId && (!reviewMode || BASIC_MASTERY_MODES.includes(currentQuestion.stageId))) {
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
  const removeLaterStages = Boolean(currentQuestion?.supplementary);
  activeQuestions = activeQuestions.flatMap((question, questionIndex) => {
    if (questionIndex <= index) return [question];
    if (question.type === "matching" && question.supplementary) {
      const pairs = question.pairs.filter((pair) => pair.entryId !== entryId);
      if (pairs.length < 2) return [];
      const answers = new Set(pairs.map((pair) => pair.english));
      return [{ ...question, pairs, matchOptions: question.matchOptions.filter((answer) => answers.has(answer)) }];
    }
    if (question.entryId === entryId && (question.supplementary || removeLaterStages || question.stageNumber > stageNumber)) return [];
    return [question];
  });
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

function recordKnownWord(entryId, sourceUnit) {
  const now = Date.now();
  progress.focusedProgress ||= {};
  for (const mode of FOCUSED_MODES) {
    const modeProgress = progress.focusedProgress[mode] ||= {};
    modeProgress[entryId] = { repetitions: 2, lastCorrectAt: now };
  }
  const stats = progress.itemProgress[entryId] || {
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
  stats.sourceUnit = sourceUnit;
  progress.itemProgress[entryId] = stats;
  progress.missed = progress.missed.filter((item) => item.entryId !== entryId);
  sessionWordResults[entryId] = { skipped: true, sourceUnit };
  saveProgress();
}

function markWordKnown(question) {
  recordKnownWord(question.entryId, question.sourceUnit);
  if (currentQuestion.type === "matching") {
    if (currentQuestion.supplementary) removeFollowupQuestions(question.entryId, currentQuestion.stageNumber);
    matchingCompleted.add(question.entryId);
    selectedMatchWord = null;
    matchingLastCorrect = true;
    matchingMessage = "Word marked as known.";
    if (matchingCompleted.size === currentQuestion.pairs.length) {
      responseState = { correct: true };
      matchingMessage = "All pairs matched.";
    }
    renderQuestion();
    return;
  }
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
  if (reviewMode || activeSessionMode === "standard") saveSessionLearning();
  const percentage = sessionScore.total ? `${Math.round((sessionScore.correct / sessionScore.total) * 100)}%` : "—";
  const mastered = masteredCount(getCurrentLesson().vocabulary);
  const nextAction = reviewMode ? "" : '<button class="primary-button" id="next-set-button" type="button">Another set</button>';
  host.innerHTML = `<div class="completion-screen">
    <div class="completion-seal" aria-hidden="true">✓</div>
    <div class="page-kicker">${reviewMode ? "GOOD REVIEW" : "SESSION COMPLETE"}</div>
    <h1>${reviewMode ? "Back in memory." : "Good work. Keep going."}</h1>
    <p>${reviewMode ? "The tricky phrases have had another pass." : !sessionScore.total && activeSessionMode === "match-words" && activeBatchSize === 1 ? "Not enough words remain to make a matching pair. Choose another lesson type to practise this word." : !sessionScore.total ? "No questions were answered." : activeSessionMode === "standard" ? `You practised ${activeBatchSize} words and their example sentences.` : `You practised ${activeBatchSize} ${activeSessionMode.startsWith("sentences-") || activeSessionMode === "sentence-blocks" ? "sentences" : "words"}.`}<br>Your progress is saved in this browser.</p>
    <div class="completion-stats"><div class="completion-stat"><strong>${percentage}</strong><span>first-try accuracy</span></div><div class="completion-stat"><strong>+${sessionScore.xp}</strong><span>points earned</span></div><div class="completion-stat"><strong>${mastered}/${getCurrentLesson().vocabulary.length}</strong><span>topic words mastered</span></div></div>
    <div class="completion-actions"><button class="secondary-button" id="done-button" type="button">Learning path</button>${nextAction}</div>
  </div>`;
  host.querySelector("#done-button").addEventListener("click", () => setScreen("learn"));
  const nextSetButton = host.querySelector("#next-set-button");
  if (nextSetButton) nextSetButton.addEventListener("click", () => startLesson(activeLessonIndex, false, [], activeSessionMode));
}

function renderReview() {
  if (progress.missed.length === 0) {
    host.innerHTML = `<div class="review-screen"><div class="page-kicker">A SECOND LOOK</div><h1 class="page-heading">Review and remember.</h1><p class="page-intro">Phrases you miss in a lesson collect here for a quick retry.</p><div class="review-empty"><span class="review-empty-mark" aria-hidden="true">✓</span><div><h2>You’re all caught up.</h2><p>Missed answers from lessons will show up here. They’re a useful guide for what to practise next.</p></div></div></div>`;
    return;
  }
  const questionsById = new Map();
  for (const record of progress.missed) {
    const lesson = lessons.find((item) => item.id === record.lessonId);
    const entry = lesson?.vocabulary.find((item) => item.id === record.entryId);
    if (!lesson || !entry) continue;
    const stage = record.id.split(":")[1];
    const mode = stage === "listen-words" || stage === "cloze" ? stage : stage === "match-words" ? "words-tr-en" : "standard";
    let question = buildLessonQuestions(lesson, [entry], "all", mode).find((item) => stage === "match-words" || item.id === record.id);
    if (question && stage === "match-words") question = { ...question, id: record.id, stageId: stage, stageTitle: "Word matching" };
    if (question) questionsById.set(question.id, question);
  }
  const items = progress.missed.map((record) => {
    const lesson = lessons.find((item) => item.id === record.lessonId);
    const question = questionsById.get(record.id);
    if (!lesson || !question) return "";
    return `<article class="review-row"><span><strong>${escapeHtml(question.prompt)}</strong><small>${escapeHtml(lesson.title)} · ${escapeHtml(question.displayAnswer || question.answer)}</small></span></article>`;
  }).join("");
  host.innerHTML = `<div class="review-screen"><div class="page-kicker">A SECOND LOOK</div><h1 class="page-heading">Review and remember.</h1><p class="page-intro">Practise the items you missed. Correct answers leave the review list.</p><div class="review-list">${items}</div><div style="margin-top:16px"><button class="primary-button" id="start-review" type="button">Start review · ${progress.missed.length}</button></div></div>`;
  host.querySelector("#start-review").addEventListener("click", () => {
    const ids = new Set(progress.missed.map((item) => item.id));
    const queue = [...questionsById.values()].filter((question) => ids.has(question.id));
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

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (screen === "introduction") {
    if (event.key !== "Enter" || event.repeat || (event.target instanceof Element && event.target.closest("button, a, summary, input, textarea, select, [contenteditable]:not([contenteditable='false']), .introduction-table-wrap"))) return;
    event.preventDefault();
    host.querySelector("#intro-next")?.click();
    return;
  }
  if (screen !== "lesson") return;
  if (event.target instanceof Element && (event.target.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])"))) return;
  if (event.key === "Enter") {
    if (event.repeat || (event.target instanceof Element && event.target.closest("button:not([data-choice]), a, summary"))) return;
    const action = host.querySelector(responseState ? "#continue-button" : currentQuestion?.stageId === "listen-words" && !selectedChoice ? "#listen-button" : "#check-button");
    if (action && !action.disabled && !action.hidden) {
      event.preventDefault();
      action.click();
    }
    return;
  }
  if (currentQuestion?.type !== "choice" || responseState) return;
  if (!/^[1-4]$/.test(event.key)) return;
  const choice = host.querySelectorAll("[data-choice]")[Number(event.key) - 1];
  if (choice && !choice.disabled) {
    event.preventDefault();
    choice.click();
  }
});

document.querySelectorAll(".nav-button").forEach((button) => button.addEventListener("click", () => setScreen(button.dataset.screen)));
document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  setScreen("welcome");
});
updateNavigation();
renderWelcome();