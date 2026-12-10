// Mở mọi route trong dist bằng Chrome thật: trang phải có nội dung và không ném lỗi JS.
import { readdirSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';

const BASE = 'http://localhost:4174/zune-portfolio/';
const routes = readdirSync('dist', { recursive: true })
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => f === 'index.html' || f.endsWith('/index.html'))
  .map((f) => f.slice(0, -'index.html'.length));

const server = spawn(
  process.execPath,
  ['node_modules/vite/bin/vite.js', 'preview', '--config', 'system/vite.config.js', '--port', '4174', '--strictPort'],
  { stdio: 'ignore' },
);
let browser;
let failed = 0;
try {
  for (let i = 0; ; i++) {
    if (await fetch(BASE).then((r) => r.ok, () => false)) break;
    if (i > 50) throw new Error('preview server did not start');
    await new Promise((r) => setTimeout(r, 200));
  }
  const path = process.env.CHROME_PATH;
  browser = await chromium.launch(path ? { executablePath: path, args: ['--no-sandbox'] } : { channel: 'chrome' });
  for (const route of routes) {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    try {
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.locator('#root h1, #root h2').first().waitFor({ state: 'attached', timeout: 10000 });
      await page.waitForTimeout(1000);
    } catch (e) {
      errors.push(e.message.split('\n')[0]);
    }
    if (errors.length) failed++;
    console.log(`${errors.length ? 'FAIL' : 'ok  '} /${route}${errors.length ? `  ${errors.join(' | ')}` : ''}`);
    await page.close();
  }
} finally {
  await browser?.close();
  server.kill();
}
process.exit(failed ? 1 : 0);
