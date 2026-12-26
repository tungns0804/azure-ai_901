// Checks that the numbers in catalog.ts match the real data, and that every lesson is complete.
import { build } from 'esbuild';

const src = `
  export * from './src/app/data/catalog';
  export { QUESTIONS } from './src/app/data/questions';
  export { EXAM_BANK } from './src/app/data/exam-bank';
  export { PLAN } from './src/app/data/roadmap';
  export { loadAllLessons } from './src/app/data/lessons';
  export { studyForQuestion } from './src/app/data/bank-study';
`;
const out = await build({
  stdin: { contents: src, resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, format: 'esm', write: false, logLevel: 'error',
});
const m = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));

const errors = [];
const same = (what, a, b) => a === b || errors.push(`${what}: catalog says ${a}, data has ${b}`);
const bodies = await m.loadAllLessons();

for (const x of m.LESSONS) {
  same(`questions of ${x.id}`, x.questions, m.QUESTIONS.filter((q) => q.lesson === x.id).length);
  const b = bodies[x.id];
  if (!b) { errors.push(`${x.id}: no content`); continue; }
  if (!b.plain.length || !b.sections.length || !b.keyPoints.length || !b.examTips.length || !b.refs.length) errors.push(`${x.id}: empty part`);
  (function walk(v, path) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.en === 'string' && !(v.en && v.vi)) errors.push(`${path}: missing language`);
    for (const [k, c] of Object.entries(v)) walk(c, `${path}.${k}`);
  })(b, x.id);
}
same('question total', m.QUESTION_TOTAL, m.QUESTIONS.length);
same('BANK_TOTAL', m.BANK_TOTAL, m.EXAM_BANK.length);
same('PLAN_DAYS', m.PLAN_DAYS, m.PLAN.length);
for (const q of m.QUESTIONS) if (!m.studyForQuestion(q)?.ref) errors.push(`question ${q.id}: no study link`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
const rows = Object.values(bodies).flatMap((b) => b.sections.flatMap((s) => s.terms ?? s.facts ?? []));
const avg = (k) => Math.round(rows.reduce((n, r) => n + r.def[k].length, 0) / rows.length);
console.log(`Content OK: ${m.LESSONS.length} lessons, ${rows.length} rows (hint average ${avg('en')} EN / ${avg('vi')} VI characters), ${m.QUESTIONS.length} questions.`);
