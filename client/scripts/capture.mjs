import {fileURLToPath} from 'node:url';
import {readFile,mkdir,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {chromium} from '@playwright/test';

const root=new URL('../../docs/',import.meta.url);
const pages=JSON.parse(await readFile(new URL('page-status.json',root),'utf8'));
const screenshots=new URL('screenshots/desktop/',root);
const videos=new URL('demo-recording/',root);
await mkdir(screenshots,{recursive:true});await mkdir(videos,{recursive:true});
const temp=await mkdtemp(join(tmpdir(),'sernite-preview-'));
const browser=await chromium.launch();
try {
 const context=await browser.newContext({viewport:{width:1440,height:900},recordVideo:{dir:temp,size:{width:1280,height:800}}});
 const page=await context.newPage();
 const video=page.video();
 const base=process.env.PREVIEW_URL||'http://127.0.0.1:5002';
 for(const entry of pages){
  await page.goto(base+entry.route,{waitUntil:'networkidle'});
  await page.locator('h1').first().waitFor();
  await page.screenshot({path:fileURLToPath(new URL(entry.image,screenshots)),fullPage:true});
  await page.waitForTimeout(350);
  console.log(entry.number,entry.route);
 }
 await context.close();
 if(video)await video.saveAs(fileURLToPath(new URL('sernite-preview.webm',videos)));
} finally {
 await browser.close();
 await rm(temp,{recursive:true,force:true});
}

