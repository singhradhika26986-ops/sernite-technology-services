import {chromium} from '@playwright/test';
import {services} from '../src/catalog.js';
import {relatedProjects} from '../src/serviceDetail.js';
import assert from 'node:assert/strict';
const browser=await chromium.launch();
const page=await browser.newPage();
const base=process.env.PREVIEW_URL||'http://localhost:5001';
try{
 for(const service of services){
  await page.goto(base+'/services/'+service.slug);
  await page.getByRole('heading',{name:service.title,exact:true}).first().waitFor();
  assert.equal(await page.getByRole('link',{name:/Request a quote/}).first().isVisible(),true);
  if(relatedProjects[service.slug])assert.equal(await page.getByRole('link',{name:/View case study/}).isVisible(),true);
 }
 await page.goto(base+'/blog/planning-a-web-platform');
 await page.getByRole('heading',{name:'Related articles'}).waitFor();
 console.log('Ten service routes and related article navigation verified.');
} finally{await browser.close()}
