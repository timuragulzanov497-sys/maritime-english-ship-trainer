import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const root = 'lessons/pilot';
const files = [root + '/data.js', ...fs.readdirSync(root + '/lessons').map(d => `${root}/lessons/${d}/data.js`)];
const lessons = {};
for (const file of files) {
  const context = {window: {}};
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), context, {timeout: 1000});
  const d = context.window.ME_DATA;
  if (!d?.topic?.id || lessons[d.topic.id]) throw Error('Invalid/duplicate lesson: ' + file);
  for (const v of d.vocab) if (!fs.existsSync(path.join(path.dirname(file), v.audio))) throw Error('Missing audio: ' + file + ': ' + v.audio);
  const t = d.tasks;
  const count = t.trueFalse.length + t.matching.length + t.diagram.markers.length + t.gaps.length + t.quiz.length + t.logbook.gaps.length + (t.findError || []).length + 3;
  if (count !== t.maxScore) throw Error(`Score mismatch: ${file}: ${count} != ${t.maxScore}`);
  lessons[d.topic.id] = {tasks: t, vocab: d.vocab.map(v => v.en)};
}
fs.writeFileSync(root + '/worker/lessons.generated.js', 'export default ' + JSON.stringify(lessons) + ';\n');
console.log(`Validated and bundled ${files.length} lessons.`);
