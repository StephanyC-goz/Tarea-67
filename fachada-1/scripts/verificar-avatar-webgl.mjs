import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';

const server = spawn('php', ['-S', '127.0.0.1:8767', '-t', '.'], { stdio: 'ignore' });
let browser;
try {
  for (let i = 0; i < 40; i++) {
    try { if ((await fetch('http://127.0.0.1:8767/avatar-editor.html')).ok) break; } catch {}
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  browser = await chromium.launch({ headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-dev-shm-usage'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 820 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:8767/avatar-editor.html?test=1', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => window.__avatarEditorReady && window.__avatarEditorTest?.renderCalls > 0 && window.__avatarEditorTest.cameraSide < 0, {}, { timeout: 60000 });
  await page.screenshot({ path: 'webgl-avatar-short.png', timeout: 60000 });
  await page.selectOption('#avatar-model', 'female');
  await page.selectOption('#avatar-hair-style', 'ponytail');
  await page.selectOption('#avatar-expression', 'wink');
  await page.selectOption('#avatar-outfit', 'casual');
  await page.locator('#avatar-hair').evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));},'#6945c9');
  await page.locator('#avatar-shirt').evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));},'#8b3246');
  await page.locator('#avatar-height').evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));},'108');
  await page.screenshot({ path: 'webgl-avatar-editor.png', timeout: 60000 });
  await page.locator('#avatar-save').click();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('senati-avatar-profile-v1')));
  assert.equal(saved.model, 'female');
  assert.equal(saved.hairStyle, 'ponytail');
  assert.equal(saved.expression, 'wink');
  assert.equal(saved.outfit, 'casual');
  assert.equal(saved.heightScale, 1.08);
  await page.goto('http://127.0.0.1:8767/recorrer.php?guest=1', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => window.__avatarTest?.profile?.model === 'female' && window.__avatarTest.profile.hairStyle === 'ponytail', {}, { timeout: 90000 });
  const integration = await page.evaluate(() => ({ profile: window.__avatarTest.profile, parts: window.__avatarTest.bodyPartCount }));
  assert(integration.parts >= 8);
  assert.deepEqual(errors, []);
  console.log('Avatar WebGL: editor 3D, guardado local y carga en recorrido individual OK.');
} finally {
  await browser?.close();
  server.kill();
}
