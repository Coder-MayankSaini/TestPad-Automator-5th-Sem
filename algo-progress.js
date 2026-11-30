const fs = require('fs');
const path = require('path');

const ALGO_SOLUTIONS_DIR = path.join(__dirname, 'algo-solutions');
const ALGO_PROGRESS_PATH = path.join(__dirname, 'algo-progress.json');
const COURSE_NAME = '24CSE0317- Algorithm Design & Implementation-2024-CSE-5 SEM';

function createInitialAlgoProgress() {
  return {
    course: COURSE_NAME,
    assignments: {},
    questions: {},
    lastProcessedQuestion: null,
    errors: [],
    updatedAt: new Date().toISOString(),
  };
}

function loadAlgoProgress(filePath = ALGO_PROGRESS_PATH) {
  if (!fs.existsSync(filePath)) {
    const initial = createInitialAlgoProgress();
    saveAlgoProgress(initial, filePath);
    return initial;
  }
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function saveAlgoProgress(progress, filePath = ALGO_PROGRESS_PATH) {
  progress.updatedAt = new Date().toISOString();
  fs.writeFileSync(filePath, JSON.stringify(progress, null, 2) + '\n', 'utf8');
}

function recordAlgoQuestionResult(progress, entry, filePath = ALGO_PROGRESS_PATH) {
  const key = `A${entry.assignmentNumber}-Q${entry.questionNumber}-${entry.questionId}`;
  progress.questions[key] = {
    assignmentNumber: entry.assignmentNumber,
    questionNumber: entry.questionNumber,
    questionId: entry.questionId,
    title: entry.title || null,
    language: entry.language || null,
    status: entry.status,
    attemptsText: entry.attemptsText || null,
    error: entry.error || null,
    solutionFile: entry.solutionFile || null,
    updatedAt: new Date().toISOString(),
  };
  progress.lastProcessedQuestion = key;
  saveAlgoProgress(progress, filePath);
}

function recordAlgoError(progress, errorInfo, filePath = ALGO_PROGRESS_PATH) {
  progress.errors.push({
    timestamp: new Date().toISOString(),
    message: String(errorInfo.message || errorInfo),
    url: errorInfo.url || null,
  });
  saveAlgoProgress(progress, filePath);
}

/**
 * Loads saved Algorithm Design solutions keyed by `assignmentNumber:questionId`
 * and `questionId` from `algo-solutions/assignment-{1..5}/` (and optional `index.json`).
 */
function loadSolutionStore(baseDir = ALGO_SOLUTIONS_DIR) {
  const byAssignmentAndId = new Map();
  const byId = new Map();
  const countsByAssignment = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  const indexPath = path.join(baseDir, 'index.json');
  if (fs.existsSync(indexPath)) {
    try {
      const idx = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
      for (const item of idx.solutions || []) {
        const absPath = path.join(baseDir, item.file);
        if (!fs.existsSync(absPath)) continue;
        const record = {
          assignmentNumber: Number(item.assignmentNumber),
          questionNumber: Number(item.questionNumber),
          questionId: item.questionId,
          language: item.language,
          title: item.title || null,
          file: item.file,
          absPath,
        };
        byAssignmentAndId.set(`${record.assignmentNumber}:${record.questionId}`, record);
        if (!byId.has(record.questionId)) byId.set(record.questionId, record);
        if (countsByAssignment[record.assignmentNumber] !== undefined) {
          countsByAssignment[record.assignmentNumber] += 1;
        }
      }
      if (byId.size > 0) {
        return { byAssignmentAndId, byId, countsByAssignment, total: byId.size };
      }
    } catch {
      // Fall back to directory scan if index.json is unreadable
    }
  }

  for (let assignmentNum = 1; assignmentNum <= 5; assignmentNum++) {
    const dir = path.join(baseDir, `assignment-${assignmentNum}`);
    if (!fs.existsSync(dir)) continue;

    const files = fs.readdirSync(dir).sort();
    for (const fname of files) {
      const match = fname.match(/^q(\d+)_([a-f0-9]+)\.(java|cpp)$/i);
      if (!match) continue;
      const questionNumber = Number(match[1]);
      const questionId = match[2];
      const ext = match[3].toLowerCase();
      const language = ext === 'java' ? 'Java' : 'C++';
      const relFile = path.join(`assignment-${assignmentNum}`, fname).replace(/\\/g, '/');
      const absPath = path.join(dir, fname);
      const record = {
        assignmentNumber,
        questionNumber,
        questionId,
        language,
        title: null,
        file: relFile,
        absPath,
      };
      byAssignmentAndId.set(`${assignmentNum}:${questionId}`, record);
      if (!byId.has(questionId)) byId.set(questionId, record);
      countsByAssignment[assignmentNum] += 1;
    }
  }

  return {
    byAssignmentAndId,
    byId,
    countsByAssignment,
    total: Object.values(countsByAssignment).reduce((a, b) => a + b, 0),
  };
}

function lookupSolution(store, assignmentNum, questionId) {
  if (!questionId) return null;
  return store.byAssignmentAndId.get(`${assignmentNum}:${questionId}`) || store.byId.get(questionId) || null;
}

module.exports = {
  ALGO_SOLUTIONS_DIR,
  ALGO_PROGRESS_PATH,
  loadAlgoProgress,
  saveAlgoProgress,
  recordAlgoQuestionResult,
  recordAlgoError,
  loadSolutionStore,
  lookupSolution,
};
