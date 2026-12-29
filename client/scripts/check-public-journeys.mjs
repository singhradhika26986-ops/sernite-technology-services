import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const base = process.env.REVIEW_URL || 'http://127.0.0.1:5011';
const address = new URL(base);
if (!['localhost', '127.0.0.1'].includes(address.hostname)) {
  throw new Error('Run submission checks against the local preview only.');
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base + '/contact');
  assert.equal(await page.locator('form').evaluate(form => form.checkValidity()), false);
  await page.getByLabel('Your name').fill('Preview Test');
  await page.getByLabel('Email address').fill('preview@example.com');
  await page.getByLabel('Subject').fill('Preview contact');
  await page.getByLabel('Your message').fill('Local preview form check.');
  await page.getByRole('button', { name: /Send message/ }).click();
  await page.getByText('Your submission has been received.').waitFor();

  await page.goto(base + '/quote');
  await page.getByLabel('Your name').fill('Preview Test');
  await page.getByLabel('Email address').fill('preview@example.com');
  await page.getByLabel('Service of interest').selectOption({ label: 'Web Development' });
  await page.getByLabel('Project requirements').fill('Local preview quote check.');
  await page.getByRole('button', { name: /Send quote request/ }).click();
  await page.getByText(/Your request has been received/).waitFor();

  await page.goto(base + '/careers');
  await page.getByRole('button', { name: 'Apply for role' }).first().click();
  await page.getByLabel('Your name').fill('Preview Test');
  await page.getByLabel('Email address').fill('preview@example.com');
  await page.getByLabel('Resume link').fill('https://example.com/preview-resume');
  await page.getByRole('button', { name: /Submit application/ }).click();
  await page.getByText(/Your application has been received/).waitFor();

  const invalid = await page.request.post(base + '/api/contacts', { data: { name: '' } });
  assert.equal(invalid.status(), 400);
  assert.deepEqual(errors, []);
  console.log('Public contact, quote, application and required field checks passed.');
} finally {
  await browser.close();
}
