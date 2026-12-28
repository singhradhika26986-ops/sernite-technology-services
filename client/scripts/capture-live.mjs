import { chromium } from '@playwright/test';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { mkdtemp } from 'node:fs/promises';

const docs = new URL('../../docs/', import.meta.url);
const output = new URL('live-review/', docs);
const screenshots = new URL('screenshots/', output);
const pages = JSON.parse(await readFile(new URL('page-status.json', docs), 'utf8'));
const base = (process.env.REVIEW_URL || 'https://sernite-technology-services.onrender.com').replace(/\/$/, '');
await mkdir(screenshots, { recursive: true });
const recording = await mkdtemp(join(tmpdir(), 'sernite-live-review-'));
const browser = await chromium.launch();
const manifest = [];
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: recording, size: { width: 1280, height: 800 } }
  });
  const page = await context.newPage();
  const video = page.video();
  for (const entry of pages) {
    const route = entry.number === 22 ? '/blog/demo-planning-a-website' : entry.route;
    const response = await page.goto(base + route, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.locator('h1').first().waitFor({ timeout: 30000 });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.screenshot({ path: fileURLToPath(new URL(entry.image, screenshots)), fullPage: true });
    manifest.push({ number: entry.number, title: entry.title, route, httpStatus: response?.status(), image: entry.image });
    console.log(entry.number, route);
    await page.waitForTimeout(500);
  }
  await context.close();
  if (video) await video.saveAs(fileURLToPath(new URL('sernite-live-review.webm', output)));
  await writeFile(new URL('manifest.json', output), JSON.stringify({ source: base, capturedAt: new Date().toISOString(), pages: manifest }, null, 2));
} finally {
  await browser.close();
  console.log('Temporary recording directory:', recording);
}

