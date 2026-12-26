import {fileURLToPath} from 'node:url';
import {chromium} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
import {services} from '../src/catalog.js';
import {concepts} from '../src/editorial.js';
const out=new URL('../../docs/screenshots/desktop/',import.meta.url);
const videoDir=new URL('../../docs/demo-recording/',import.meta.url);
await mkdir(out,{recursive:true});await mkdir(videoDir,{recursive:true});
const articles=[{slug:'planning-a-web-platform',title:'Planning a web platform around user journeys',tags:['Web'],excerpt:'A practical starting point for turning business goals into a useful website.',publishedAt:'2026-05-12',content:'Identify the people who use the platform and the tasks they need to complete. Map the steps from discovery to action.\n\nPrioritize a small set of journeys and test prototypes with representative users.'}];
const paths=['/','/about','/services','/industries','/contact',...services.map(s=>'/services/'+s.slug),'/portfolio','/case-studies','/projects','/team','/careers','/blog','/blog/planning-a-web-platform','/testimonials','/faq','/quote','/register','/login','/dashboard','/admin','/admin/inquiries'];
const browser=await chromium.launch();
const context=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:fileURLToPath(videoDir), size:{width:1280,height:800}}});
if(!process.env.LIVE_API) await context.route('**/api/**',async route=>{
 const path=new URL(route.request().url()).pathname;
 const data=path.endsWith('/projects')?concepts:path.endsWith('/blogs')?articles:[];
 await route.fulfill({status:200,headers:{'access-control-allow-origin':'*'},contentType:'application/json',body:JSON.stringify({success:true,data})});
});
const page=await context.newPage();
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
for(let i=0;i<paths.length;i++){
 await page.goto((process.env.PREVIEW_URL||'http://127.0.0.1:4173')+paths[i],{waitUntil:'networkidle'});
 await page.locator('h1').first().waitFor();
 const name=paths[i].split('/').filter(Boolean).join('-')||'home';
 await page.screenshot({path:fileURLToPath(new URL(String(i+1).padStart(2,'0')+'-'+name+'.png',out)),fullPage:true});
 await page.waitForTimeout(350);
 console.log(i+1,paths[i],await page.locator('h1').first().innerText());
}
await context.close();await browser.close();
if(errors.length) throw new Error(errors.join('\n'));




