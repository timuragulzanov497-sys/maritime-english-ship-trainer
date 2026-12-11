export function scoreLesson(lesson, answers, listen) {
  if (!answers || typeof answers !== 'object') throw Error('Answers required');
  const t = lesson.tasks;
  let score = 0;
  const add = (key, expected) => expected.forEach((v, i) => { if (answers[key]?.[i] === v) score++; });
  add('tf', t.trueFalse.map(q => q.a ? 'True' : 'False'));
  add('matching', t.matching.map(q => q.def));
  add('diagram', t.diagram.markers);
  add('gaps', t.gaps.map(q => q.answer));
  add('quiz', t.quiz.map(q => q.options[q.answer]));
  add('logbook', t.logbook.gaps.map(q => q.answer));
  add('findError', (t.findError || []).map(q => q.options[q.answer]));
  add('listen', listen.map(i => lesson.vocab[i]));
  const max = t.maxScore, pct = Math.round(score / max * 100);
  return {score, max, pct, grade: pct >= 90 ? 5 : pct >= 75 ? 4 : pct >= 60 ? 3 : 2};
}
