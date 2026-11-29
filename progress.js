const fs = require('fs');
const crypto = require('crypto');
const { paths } = require('./config');

function createInitialProgress() {
  return {
    course: '24CSE0318-System Design-2024-CSE-5 SEM',
    section: 'Study Material Practice MCQ',
    expectedTotalQuestions: 668,
    currentQuestionNumber: 0,
    totalQuestionsProcessed: 0,
    correctAnswers: 0,
    incorrectAnswers: 0,
    topicsRequiringRevision: [],
    lastSuccessfullyProcessedQuestion: null,
    errorsEncountered: [],
    processedSignatures: [],
    updatedAt: new Date().toISOString(),
  };
}

function loadProgress(filePath = paths.progressFile) {
  if (!fs.existsSync(filePath)) {
    const initial = createInitialProgress();
    saveProgress(initial, filePath);
    return initial;
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

function saveProgress(progress, filePath = paths.progressFile) {
  progress.updatedAt = new Date().toISOString();
  fs.writeFileSync(filePath, JSON.stringify(progress, null, 2) + '\n', 'utf8');
}

function hashQuestion(questionText, options = []) {
  const normalized = [questionText, ...options]
    .map((s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase())
    .join('||');
  return crypto.createHash('sha256').update(normalized).digest('hex').slice(0, 16);
}

function recordProcessedQuestion(progress, entry, filePath = paths.progressFile) {
  const contentHash = hashQuestion(entry.questionText, entry.options);
  const signature = `${entry.questionNumber}:${contentHash}`;
  const alreadySeen = progress.processedSignatures.includes(signature);

  progress.currentQuestionNumber = entry.questionNumber;
  if (!alreadySeen) {
    progress.totalQuestionsProcessed += 1;
    progress.processedSignatures.push(signature);
    if (entry.isCorrect === true) progress.correctAnswers += 1;
    if (entry.isCorrect === false) progress.incorrectAnswers += 1;
  }

  if (entry.topic && entry.isCorrect === false) {
    if (!progress.topicsRequiringRevision.includes(entry.topic)) {
      progress.topicsRequiringRevision.push(entry.topic);
    }
  }

  progress.lastSuccessfullyProcessedQuestion = {
    questionNumber: entry.questionNumber,
    signature,
    questionPreview: String(entry.questionText || '').slice(0, 140),
    selectedOption: entry.selectedOption || null,
    isCorrect: entry.isCorrect ?? null,
    timestamp: new Date().toISOString(),
  };

  saveProgress(progress, filePath);
  return { signature, alreadySeen };
}

function recordError(progress, errorInfo, filePath = paths.progressFile) {
  progress.errorsEncountered.push({
    timestamp: new Date().toISOString(),
    questionNumber: progress.currentQuestionNumber,
    message: String(errorInfo.message || errorInfo),
    url: errorInfo.url || null,
  });
  saveProgress(progress, filePath);
}

module.exports = {
  createInitialProgress,
  loadProgress,
  saveProgress,
  hashQuestion,
  recordProcessedQuestion,
  recordError,
};
