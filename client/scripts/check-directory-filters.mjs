import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';

const browser = await chromium.launch();
try {
 const page = await browser.newPage();
 let fail = true;
 await page.route('**/api/blogs', route => route.fulfill({
  status: fail ? 503 : 200,
  contentType: 'application/json',
  body: JSON.stringify(fail ? {message:'Unavailable'} : {data:[
   {slug:'sample-cloud',title:'Cloud planning',excerpt:'A sample article',tags:['Cloud']},
   {slug:'sample-design',title:'Design review',excerpt:'A sample article',tags:['Design']}
  ]})
 }));
 const base = process.env.REVIEW_URL || 'http://127.0.0.1:5023';
 await page.goto(base + '/blog');
 await page.getByRole('button',{name:'Try again'}).waitFor();
 fail = false;
 await page.getByRole('button',{name:'Try again'}).click();
 await page.getByText('Cloud planning').waitFor();
 await page.getByLabel('Topic').selectOption('Cloud');
 assert.match(page.url(), /topic=Cloud/);
 await page.reload();
 await page.getByText('Cloud planning').waitFor();
 assert.equal(await page.getByText('Design review').count(), 0);
 await page.getByRole('button',{name:'Clear filters'}).click();
 await page.getByText('Design review').waitFor();
 console.log('Blog retry, filter URL, reload and reset passed.');
} finally { await browser.close(); }
