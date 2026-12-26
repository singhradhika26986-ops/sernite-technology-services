import {chromium} from '@playwright/test';
import {fileURLToPath} from 'node:url';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
const out=new URL('../../docs/screenshots/mobile/',import.meta.url);
await mkdir(out,{recursive:true});
const browser=await chromium.launch();
const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:1});
await context.route('**/api/**',async route=>{
 const req=route.request();
 await route.fulfill({status:req.method()==='POST'?201:200,headers:{'access-control-allow-origin':'*'},contentType:'application/json',body:JSON.stringify({success:true,data:[]})});
});
const page=await context.newPage();
const base=process.env.PREVIEW_URL||'http://127.0.0.1:4173';
try{
 for(const [path,name] of [['/','home'],['/services','services'],['/quote','quote']]){
  await page.goto(base+path,{waitUntil:'networkidle'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true,'horizontal overflow '+path);
  await page.screenshot({path:fileURLToPath(new URL(name+'.png',out)),fullPage:true});
 }
 await page.getByRole('button',{name:'Menu'}).click();
 await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Services',exact:true}).click();
 await page.getByRole('heading',{name:'Our services'}).waitFor();
 await page.goto(base+'/contact');
 await page.getByLabel('Your name').fill('Test Visitor');
 await page.getByLabel('Email address').fill('visitor@example.com');
 await page.getByLabel('Subject').fill('Project');
 await page.getByLabel('Your message').fill('Please contact me.');
 await page.getByRole('button',{name:/Send message/}).click();
 await page.getByRole('status').getByText('Your submission has been received.').waitFor();
 console.log('Mobile navigation, layout and contact submission preview passed.');
} finally{await context.close();await browser.close()}

