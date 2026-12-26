import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch();
const page=await browser.newPage();
try{
 await page.goto('http://localhost:5001',{waitUntil:'networkidle'});
 await page.getByRole('link',{name:'Request a quote'}).first().click();
 await page.getByLabel('Your name').fill('Demo Visitor');
 await page.getByLabel('Email address').fill('demo@example.com');
 await page.getByLabel('Service of interest').selectOption('Web Development');
 await page.getByLabel('Project requirements').fill('Demonstration website enquiry.');
 await page.getByRole('button',{name:/Send quote request/}).click();
 await page.getByRole('status').getByText('Your request has been received for review.').waitFor();
 await page.goto('http://localhost:5001/docs/hr-presentation.html',{waitUntil:'networkidle'});
 assert.equal(await page.locator('article.card').count(),30);
 await page.locator('article.card img').evaluateAll(imgs=>imgs.forEach(i=>i.loading='eager'));
 await page.waitForFunction(()=>Array.from(document.querySelectorAll('article.card img')).every(i=>i.complete&&i.naturalWidth>0));
 console.log('Live quote submission and 30 gallery images verified.');
} finally{await browser.close()}
