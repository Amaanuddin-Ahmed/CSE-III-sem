const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');

console.log('--- Verifying MGIT PYQ Hub Upgrades ---');

// 1. Verify notes-summaries.js
const summariesSrc = fs.readFileSync(path.join(root, 'notes-summaries.js'), 'utf8');
const sCtx = {};
vm.createContext(sCtx);
vm.runInContext(summariesSrc + ';globalThis.S = NOTE_SUMMARIES;', sCtx);
const summaries = sCtx.S;
console.log('✓ notes-summaries.js: Loaded successfully, total notes:', Object.keys(summaries).length);
if (Object.keys(summaries).length < 61) {
  throw new Error('Expected 61 note summaries, got: ' + Object.keys(summaries).length);
}

// Check sample summary
const dm1 = summaries['NOTE-DM-01'];
console.log('✓ Sample NOTE-DM-01 title:', dm1.title, '| topics count:', dm1.topics.length, '| formulas:', dm1.topics.reduce((acc, t) => acc + (t.formulas?.length || 0), 0));

// 2. Verify syntax of app.js and sw.js
const { execSync } = require('child_process');
execSync('node -c app.js', { cwd: root });
console.log('✓ app.js syntax check passed.');
execSync('node -c sw.js', { cwd: root });
console.log('✓ sw.js syntax check passed.');

// 3. Verify the runtime core is loaded and large note summaries stay lazy.
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
if (!html.includes('data/pyq-runtime.js')) {
  throw new Error('index.html is missing the lightweight PYQ runtime index');
}
if (html.includes('pyq-data.js') || html.includes('notes-summaries.js')) {
  throw new Error('index.html eagerly loads a large data script');
}
if (!app.includes("loadNoteData('notes-summaries.js'")) {
  throw new Error('app.js is missing the lazy note-summary loader');
}
console.log('✓ index.html loads only the lightweight runtime index; note summaries load on demand.');

// 4. Verify style.css button emphasis
const css = fs.readFileSync(path.join(root, 'style.css'), 'utf8');
if (!css.includes('.note-open-btn') || !css.includes('.note-read-btn')) {
  throw new Error('style.css missing note button classes');
}
console.log('✓ style.css includes .note-open-btn and .note-read-btn with custom styling.');

// 5. Large data files should enter the offline cache only after a student uses them.
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
for (const asset of ['notes-summaries.js', 'notes-content.js', 'data/sem-practice.js', 'data/mid1-practice.js', 'data/mid2-practice.js']) {
  if (sw.includes("'" + asset + "'") || html.includes('src="' + asset + '"')) {
    throw new Error('Study data should load on demand: ' + asset);
  }
}
console.log('✓ Large study banks stay out of the startup cache.');
if (!sw.includes("'data/pyq-runtime.js'")) {
  throw new Error('sw.js is missing the lightweight PYQ runtime index');
}

console.log('ALL VERIFICATIONS PASSED SUCCESSFULLY!');
