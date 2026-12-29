import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch();
try{
 const page=await browser.newPage();
 const roles=[{_id:'example-role',title:'Frontend Engineer',department:'Engineering',location:'Remote',employmentType:'Full time',description:'Example role',requirements:['React']}];
 await page.route('**/api/careers',r=>r.fulfill({json:{data:roles}}));
 let submitted;
 await page.route('**/api/applications',r=>{submitted=r.request().postDataJSON();return r.fulfill({status:201,json:{data:{_id:'example-application'}}});});
 await page.goto((process.env.REVIEW_URL||'http://127.0.0.1:5023')+'/careers');
 await page.getByRole('button',{name:'Apply for role'}).click();
 assert.match(page.url(),/role=example-role/);
 await page.reload();
 await page.getByRole('heading',{name:'Apply for Frontend Engineer'}).waitFor();
 await page.getByLabel('Your name').fill('Demo Visitor');
 await page.getByLabel('Email address').fill('visitor@example.com');
 await page.getByLabel('Resume link').fill('https://example.com/resume');
 await page.getByRole('button',{name:/Submit application/}).click();
 await page.getByText('Your application has been received for review.').waitFor();
 assert.equal(submitted.jobId,'example-role');
 await page.getByRole('button',{name:'Close application'}).click();
 await page.getByRole('heading',{name:'Apply for Frontend Engineer'}).waitFor({state:'hidden'});
 console.log('Career role link, reload, submission and close passed with mock API.');
}finally{await browser.close();}

