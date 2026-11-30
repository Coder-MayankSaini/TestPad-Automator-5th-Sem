const fs = require('fs');
const path = require('path');

const SOURCE_SOLUTIONS_DIR = path.resolve(__dirname, '..', 'algo-design-automation', 'solutions');
const SOURCE_MANIFESTS_DIR = path.resolve(__dirname, '..', 'algo-design-automation', 'manifests');
const TARGET_SOLUTIONS_DIR = path.join(__dirname, 'algo-solutions');

function readTitleMap() {
  const titles = new Map();
  for (let a = 1; a <= 5; a++) {
    const manifestPath = path.join(SOURCE_MANIFESTS_DIR, `assignment-${a}.json`);
    if (!fs.existsSync(manifestPath)) continue;
    try {
      const m = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      for (const q of Object.values(m.questions || {})) {
        if (q.questionId && q.title) {
          titles.set(`${a}:${q.questionId}`, q.title);
        }
      }
    } catch {
      // Optional title metadata only
    }
  }
  return titles;
}

function syncSolutions() {
  if (!fs.existsSync(SOURCE_SOLUTIONS_DIR)) {
    throw new Error(`Source solutions directory not found: ${SOURCE_SOLUTIONS_DIR}`);
  }

  const titleMap = readTitleMap();
  const entries = [];
  const counts = {};

  fs.mkdirSync(TARGET_SOLUTIONS_DIR, { recursive: true });

  for (let a = 1; a <= 5; a++) {
    const srcDir = path.join(SOURCE_SOLUTIONS_DIR, `assignment-${a}`);
    const dstDir = path.join(TARGET_SOLUTIONS_DIR, `assignment-${a}`);
    counts[`assignment-${a}`] = 0;

    if (!fs.existsSync(srcDir)) continue;
    fs.mkdirSync(dstDir, { recursive: true });

    // Remove stale files in destination assignment folder before copying
    for (const existing of fs.readdirSync(dstDir)) {
      fs.unlinkSync(path.join(dstDir, existing));
    }

    const files = fs.readdirSync(srcDir).sort();
    for (const fname of files) {
      const match = fname.match(/^q(\d+)_([a-f0-9]+)\.(java|cpp)$/i);
      if (!match) continue;

      const srcFile = path.join(srcDir, fname);
      const dstFile = path.join(dstDir, fname);
      fs.copyFileSync(srcFile, dstFile);

      const questionNumber = Number(match[1]);
      const questionId = match[2];
      const language = match[3].toLowerCase() === 'java' ? 'Java' : 'C++';
      const relFile = `assignment-${a}/${fname}`;

      entries.push({
        assignmentNumber: a,
        questionNumber,
        questionId,
        language,
        title: titleMap.get(`${a}:${questionId}`) || null,
        file: relFile,
      });
      counts[`assignment-${a}`] += 1;
    }
  }

  const indexData = {
    course: '24CSE0317- Algorithm Design & Implementation-2024-CSE-5 SEM',
    totalSolutions: entries.length,
    counts,
    generatedAt: new Date().toISOString(),
    solutions: entries,
  };

  fs.writeFileSync(
    path.join(TARGET_SOLUTIONS_DIR, 'index.json'),
    JSON.stringify(indexData, null, 2) + '\n',
    'utf8'
  );

  console.log('SYNC_ALGO_SOLUTIONS_OK:', JSON.stringify({ totalSolutions: entries.length, counts }));
}

if (require.main === module) {
  syncSolutions();
}

module.exports = { syncSolutions };
