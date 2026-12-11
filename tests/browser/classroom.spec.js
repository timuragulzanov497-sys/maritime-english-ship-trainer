import {test, expect} from '@playwright/test';
import fs from 'node:fs';
import vm from 'node:vm';
const source = fs.readFileSync('lessons/pilot/app.js', 'utf8');
const registry = vm.runInNewContext(source.match(/var LESSONS = (\[[\s\S]*?\n  \]);/)[1]);
test.beforeEach(async ({page}) => {
  await page.route(/https:\/\//, route => route.abort());
  await page.addInitScript(() => localStorage.setItem('me_api_base', ''));
});
test('all 47 lessons render without JavaScript errors', async ({page}) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/lessons/pilot/');
  for (const lesson of registry) {
    await page.goto('/lessons/pilot/#/lesson/' + lesson.id);
    await expect(page.locator('#startSession')).toBeVisible();
    await expect(page.locator('#app')).toContainText(lesson.titleEn);
  }
  expect(errors).toEqual([]);
});
test('mobile layout and broken image fallback', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/lessons/pilot/#/lesson/water-transport');
  await expect(page.locator('img[data-fallback]').first()).toHaveAttribute('src', 'assets/image-unavailable.svg');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
test('student submits answers and displays server score', async ({page}) => {
  await page.route('https://me-lessons-sessions.happ-sub-timur.workers.dev/api/session/**', async route => {
    const url = route.request().url();
    const result = url.endsWith('/submit') ? {score: 0, max: 36, pct: 0, grade: 2, surname: 'Тест', group: 'A'} : url.endsWith('/progress') ? {ok:true} : {topic:'water-transport', listen:[0,1,2]};
    await route.fulfill({json: result});
  });
  await page.goto('/lessons/pilot/#/student/ABC123');
  await page.locator('#stSurname').fill('Тест');
  await page.locator('#stGroup').fill('A');
  await page.locator('#stStart').click();
  const submitted = page.waitForRequest(r => r.url().endsWith('/submit'));
  await page.locator('#stSubmit').click();
  expect((await submitted).postDataJSON().answers.tf).toHaveLength(6);
  await expect(page.locator('.result-big')).toContainText('0 / 36');
});
