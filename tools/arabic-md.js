/* One-shot content pass: translate the structural template lines of the three Arabic
   subjects' study notes (0.02 content). Numbers in headings are kept. Run:
   node tools/arabic-md.js [--check] */
const fs = require('fs');
const path = require('path');
const check = process.argv.includes('--check');
let total = 0;

function edit(file, map, keep) {
  const p = path.join(__dirname, '..', 'content', file);
  const src = fs.readFileSync(p, 'utf8');
  let out = src, n = 0;
  for (const [en, ar] of map) {
    // replace only lines that still contain the English template text
    const lines = out.split('\n');
    let hit = 0;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes(en)) { lines[i] = lines[i].split(en).join(ar); hit++; }
    }
    if (hit) { out = lines.join('\n'); n += hit; }
  }
  if (keep) for (const [en, ar] of keep) {
    // targeted: only inside specific headings (applied after generic ones)
    const lines = out.split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes(en)) { lines[i] = lines[i].split(en).join(ar); n++; }
    }
    out = lines.join('\n');
  }
  if (out !== src) {
    total++;
    if (!check) fs.writeFileSync(p, out, 'utf8');
    console.log(file + ': ' + n + ' replacements');
  }
}

const HEADS = [
  ['Overview & learning map', 'نظرة عامة وخريطة التعلم'],
  ['Overview & خريطة التعلم', 'نظرة عامة وخريطة التعلم'],
  ['Intended outcomes', 'المخرجات المتوقعة'],
  ['Topics map', 'خريطة المواضيع'],
  ['Study order:', 'ترتيب الدراسة:'],
  ['Exam traps & high-yield', 'فخاخ الامتحان ونقاط عالية الغلة'],
  ['Self-check', 'اختبار ذاتي'],
  ['One-minute recap', 'مراجعة في دقيقة'],
  ['A worked example', 'مثال محلول'],
  ['Quick line:', 'سطر سريع:'],
  ['**Remember:**', '**تذكّر:**'],
  ['**How to recall:**', '**كيف تستحضر:**'],
  ['**How this is made (كيف يُبنى التعريف):**', '**كيف يُبنى التعريف:**'],
  ['(How this is made)', '(كيف يُبنى)'],
  ['Show answers', 'أظهر الإجابات'],
  ['| Topic | Core idea |', '| الموضوع | الفكرة الأساسية |'],
  ['Cheat Sheet', 'مراجعة سريعة'],
  ['(high-yield)', '(عالية الغلة)'],
  ['## PT1', '## الاختبار الدوري الأول'],
  ['## PT2', '## الاختبار الدوري الثاني']
];

for (const subj of ['Arabic-Language', 'Islamic-Ethics', 'Communication-Skills']) {
  const dir = path.join(__dirname, '..', 'content', subj);
  for (const f of fs.readdirSync(dir)) {
    if (!/\.md$/i.test(f)) continue;
    edit(subj + '/' + f, HEADS);
  }
}
console.log((check ? 'would change ' : 'changed ') + total + ' files');
