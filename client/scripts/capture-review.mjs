import { chromium } from '@playwright/test';
import { readFile, mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = process.env.REVIEW_URL || 'http://127.0.0.1:5011';
const address = new URL(base);
if (!['localhost', '127.0.0.1'].includes(address.hostname)) {
  throw new Error('Capture the isolated local preview.');
}
const pages = JSON.parse(await readFile(new URL('../../docs/page-status.json', import.meta.url), 'utf8'));
const output = new URL('../../docs/phase-review/', import.meta.url);
const shots = new URL('screenshots/', output);
await mkdir(shots, { recursive: true });
const recording = await mkdtemp(join(tmpdir(), 'sernite-review-'));
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: recording, size: { width: 1280, height: 800 } }
  });
  const page = await context.newPage();
  const video = page.video();
  const manifest = [];
  for (const entry of pages) {
    const response = await page.goto(base + entry.route, { waitUntil: 'networkidle' });
    await page.locator('h1').first().waitFor();
    await page.screenshot({ path: fileURLToPath(new URL(entry.image, shots)), fullPage: true });
    manifest.push({ number: entry.number, route: entry.route, status: response.status(), heading: await page.locator('h1').first().innerText() });
    await page.waitForTimeout(400);
  }
  await context.close();
  if (video) await video.saveAs(fileURLToPath(new URL('preview-review.webm', output)));
  await writeFile(new URL('manifest.json', output), JSON.stringify({
    source: base, capturedAt: new Date().toISOString(),
    note: 'Local preview with fictional data. Account and administration workflows remain incomplete.',
    pages: manifest
  }, null, 2));
  console.log('Captured ' + manifest.length + ' local preview pages.');
} finally {
  await browser.close();
}
