import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../lessons/pilot/worker/worker.js';
import lessons from '../lessons/pilot/worker/lessons.generated.js';
import {scoreLesson} from '../lessons/pilot/worker/scoring.js';
function fixture() {
  const map = new Map();
  const env = {TEACHER_SECRET: 'test-secret', ME_SESSIONS: {
    get: async k => map.get(k) || null,
    put: async (k, v) => map.set(k, v), delete: async k => map.delete(k),
    list: async ({prefix}) => ({keys: [...map.keys()].filter(k => k.startsWith(prefix)).map(name => ({name})), list_complete: true})
  }};
  const request = (path, method = 'GET', body, token) => worker.fetch(new Request('https://api.test/api/session' + path, {method, headers: token ? {Authorization: 'Bearer ' + token} : {}, body: body === undefined ? undefined : JSON.stringify(body)}), env);
  return {env, request};
}
test('teacher permissions, server scoring, and deletion', async () => {
  const {request} = fixture();
  assert.equal((await request('', 'POST', {topic: 'water-transport'})).status, 401);
  const created = await request('', 'POST', {topic: 'water-transport'}, 'test-secret');
  assert.equal(created.status, 200);
  const {code, teacherToken} = await created.json();
  const session = await (await request('/' + code)).json();
  assert.equal(session.teacherHash, undefined);
  assert.equal((await request('/' + code + '/results')).status, 403);
  assert.equal((await request('/' + code, 'DELETE')).status, 403);
  const result = await (await request('/' + code + '/submit', 'POST', {surname: 'Test', group: 'A', answers: {}, score: 999, grade: 5, pct: 100})).json();
  assert.equal(result.score, 0);
  assert.equal(result.grade, 2);
  const retry = await (await request('/' + code + '/submit', 'POST', {surname: 'Test', group: 'A', answers: {}, score: 999})).json();
  assert.equal(retry.id, result.id);
  assert.equal((await request('/' + code + '/results', 'GET', undefined, teacherToken)).status, 200);
  assert.equal((await request('/' + code, 'DELETE', undefined, teacherToken)).status, 200);
  assert.equal((await request('/' + code)).status, 404);
});
test('every lesson has a reachable full score', () => {
  for (const lesson of Object.values(lessons)) {
    const t = lesson.tasks;
    const answers = {tf: t.trueFalse.map(q => q.a ? 'True' : 'False'), matching: t.matching.map(q => q.def), diagram: t.diagram.markers, gaps: t.gaps.map(q => q.answer), quiz: t.quiz.map(q => q.options[q.answer]), logbook: t.logbook.gaps.map(q => q.answer), findError: (t.findError || []).map(q => q.options[q.answer]), listen: lesson.vocab.slice(0, 3)};
    assert.equal(scoreLesson(lesson, answers, [0, 1, 2]).score, t.maxScore);
  }
});
test('CORS, request limits, and rate limiter', async () => {
  const {env, request} = fixture();
  assert.equal((await worker.fetch(new Request('https://api.test/api/session', {headers: {Origin: 'https://evil.test'}}), env)).status, 403);
  assert.equal((await request('', 'POST', {padding: 'x'.repeat(17000)})).status, 413);
  env.API_RATE_LIMITER = {limit: async () => ({success: false})};
  assert.equal((await request('')).status, 429);
});
test('invalid input and missing deployment secret fail safely', async () => {
  const {env, request} = fixture();
  assert.equal((await request('', 'POST', {topic: '__proto__'}, 'test-secret')).status, 400);
  delete env.TEACHER_SECRET;
  assert.equal((await request('', 'POST', {topic: 'water-transport'}, 'test-secret')).status, 503);
});
