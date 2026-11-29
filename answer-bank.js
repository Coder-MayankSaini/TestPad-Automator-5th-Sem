const fs = require('fs');
const path = require('path');

const ANSWERS_JSON_PATH = path.join(__dirname, 'system-design-answers.json');
const ANSWERS_MD_PATH = path.join(__dirname, 'system-design-answers.md');

function normalizeText(str) {
  return String(str || '').replace(/\s+/g, ' ').trim();
}

function normalizeKey(questionText, options = []) {
  const q = normalizeText(questionText).toLowerCase();
  const opts = options.map((o) => normalizeText(o).toLowerCase()).sort().join('||');
  return `${q}::${opts}`;
}

function loadAnswerBank() {
  if (!fs.existsSync(ANSWERS_JSON_PATH)) {
    return { entries: {} };
  }
  try {
    return JSON.parse(fs.readFileSync(ANSWERS_JSON_PATH, 'utf8'));
  } catch {
    return { entries: {} };
  }
}

function ensureMarkdownHeader() {
  if (!fs.existsSync(ANSWERS_MD_PATH)) {
    const header = [
      '# 24CSE0318 System Design — Study Material Practice MCQ Answer Bank',
      '',
      'Verified correct answers captured directly from Testpad feedback.',
      '',
      '---',
      '',
    ].join('\n');
    fs.writeFileSync(ANSWERS_MD_PATH, header, 'utf8');
  }
}

function lookupKnownAnswerIndices(questionText, currentOptions) {
  const bank = loadAnswerBank();
  const key = normalizeKey(questionText, currentOptions.map((o) => o.text));
  const entry = bank.entries[key];
  if (!entry || !Array.isArray(entry.correctAnswers) || entry.correctAnswers.length === 0) {
    return null;
  }

  const wanted = new Set(entry.correctAnswers.map((a) => normalizeText(a).toLowerCase()));
  const matchedIndices = [];
  currentOptions.forEach((opt) => {
    if (wanted.has(normalizeText(opt.text).toLowerCase())) {
      matchedIndices.push(opt.index);
    }
  });

  return matchedIndices.length > 0 ? matchedIndices : null;
}

function recordVerifiedAnswer({ questionNumber, topic, questionText, options, correctIndices }) {
  const bank = loadAnswerBank();
  const optionTexts = options.map((o) => normalizeText(o.text));
  const key = normalizeKey(questionText, optionTexts);
  const correctAnswers = correctIndices.map((idx) => optionTexts[idx]).filter(Boolean);

  if (correctAnswers.length === 0) return;

  const existing = bank.entries[key];
  const isNewKey = !existing;

  if (isNewKey) {
    bank.entries[key] = {
      questionNumbers: [questionNumber],
      topic: normalizeText(topic),
      questionText: normalizeText(questionText),
      options: optionTexts,
      correctAnswers,
      updatedAt: new Date().toISOString(),
    };
  } else {
    if (!existing.questionNumbers.includes(questionNumber)) {
      existing.questionNumbers.push(questionNumber);
    }
    existing.correctAnswers = correctAnswers;
    existing.updatedAt = new Date().toISOString();
  }

  fs.writeFileSync(ANSWERS_JSON_PATH, JSON.stringify(bank, null, 2) + '\n', 'utf8');

  ensureMarkdownHeader();
  if (isNewKey) {
    const block = [
      `### Q${questionNumber} — ${normalizeText(topic)}`,
      `**Question:** ${normalizeText(questionText)}`,
      '',
      ...optionTexts.map((t, idx) => {
        const mark = correctIndices.includes(idx) ? '**[CORRECT]** ' : '';
        return `- ${mark}${t}`;
      }),
      '',
      `**Answer:** ${correctAnswers.join(' | ')}`,
      '',
      '---',
      '',
    ].join('\n');
    fs.appendFileSync(ANSWERS_MD_PATH, block, 'utf8');
  }
}

module.exports = {
  ANSWERS_JSON_PATH,
  ANSWERS_MD_PATH,
  loadAnswerBank,
  lookupKnownAnswerIndices,
  recordVerifiedAnswer,
};
