import {first,second} from './page-status.mjs';
import {writeFile,readdir} from 'node:fs/promises';

const dir=new URL('../../docs/',import.meta.url);
const pages=[...first,...second];
const files=await readdir(new URL('screenshots/desktop/',dir));
const rows=pages.map(([title,route,status,done,next],i)=>({number:i+1,title,route,status,done,next,image:files.find(f=>f.startsWith(String(i+1).padStart(2,'0')+'-')&&f.endsWith('.png'))}));
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const cards=rows.map(p=>`<article class="card" id="page-${p.number}"><a href="screenshots/desktop/${p.image}" target="_blank" rel="noreferrer"><img loading="lazy" src="screenshots/desktop/${p.image}" alt="Screenshot of ${escape(p.title)}"></a><div class="body"><div class="meta"><span>${String(p.number).padStart(2,'0')}</span><b class="${p.status.toLowerCase()}">${p.status}</b></div><h3>${escape(p.title)}</h3><p>${escape(p.done)}</p><details><summary>Remaining work</summary><p>${escape(p.next)}</p></details></div></article>`).join('');
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sernite · Project presentation</title><style>
*{box-sizing:border-box}body{margin:0;background:#f3f5fa;color:#19243a;font:16px/1.55 "Segoe UI",Arial,sans-serif}a{color:#5145d9}header{background:#19243a;color:white;padding:40px max(5vw,24px)}header p{color:#c7d0e4;max-width:760px}h1{font-size:clamp(34px,5vw,66px);line-height:1.05;letter-spacing:-.05em;margin:12px 0}h2{font-size:32px;letter-spacing:-.04em;margin:0 0 12px}h3{margin:8px 0;font-size:20px}.tag{font-size:12px;letter-spacing:.15em;text-transform:uppercase;color:#9f97ff;font-weight:700}.actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:20px}.actions a{color:white;border:1px solid #7a76ba;padding:10px 16px;border-radius:9px;text-decoration:none}.wrap{width:min(1400px,90%);margin:auto;padding:36px 0}.metrics,.grid{display:grid;gap:16px}.metrics{grid-template-columns:repeat(4,1fr);margin:24px 0}.metric,.card,.box{background:white;border:1px solid #dce1ed;border-radius:15px;overflow:hidden}.metric,.box,.body{padding:20px}.metric strong{display:block;font-size:34px;color:#5145d9;line-height:1.2}.grid{grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}.card img{width:100%;height:180px;object-fit:cover;object-position:top;display:block;border-bottom:1px solid #dce1ed}.meta{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#53617a}.meta b{padding:3px 9px;border-radius:20px}.implemented{background:#e0f5e9;color:#17613c}.partial{background:#fff1d4;color:#775012}.pending{background:#fce4e7;color:#8a2534}p{margin:8px 0;color:#53617a}details{margin-top:10px}summary{cursor:pointer;font-weight:600;color:#5145d9}.box{margin:18px 0}video{width:min(800px,100%)}@media(max-width:700px){.metrics{grid-template-columns:repeat(2,1fr)}}
</style></head><body><header><span class="tag">Sernite · Project review</span><h1>Technology Services Website</h1><p>Full-stack development progress presentation. This is a local evaluation preview using a temporary database and illustrative content. Account and administration workflows remain incomplete.</p><div class="actions"><a href="http://localhost:5001" target="_blank">Open local website ↗</a><a href="#gallery">View 30 screenshots</a><a href="demo-recording/sernite-preview.webm">Open preview video ↗</a></div></header>
<main class="wrap"><h2>Progress overview</h2><p>Page-level estimate based on the client brief. A completed page means its core public content and navigation are implemented. Client approval and deployment are separate milestones.</p><div class="metrics"><div class="metric"><strong>63%</strong>Page progress estimate</div><div class="metric"><strong>13</strong>Implemented</div><div class="metric"><strong>12</strong>Partial</div><div class="metric"><strong>5</strong>Pending workflows</div></div>
<div class="box"><h3>How the estimate is calculated</h3><p>Each implemented page scores 1, each partial page 0.5 and each pending page 0. The total is 19 out of 30, or 63.3%. This is a planning estimate, not a production acceptance score. All 30 routes have a visible view, including five status-only views.</p></div>
<div class="box"><h3>Verified locally</h3><p>React production build and lint passed. Mobile navigation and form preview passed. Contact, quote and career application persistence passed against a temporary MongoDB instance. The configured Atlas connection was unavailable.</p></div>
<div class="box"><h3>Next milestones</h3><p>Complete account and admin workflows with a qualified developer. Add approved company content, verify the intended database and hosted application, then publish to the designated GitHub repository and hosting accounts.</p></div>
<h2 id="gallery">30 page screenshots</h2><p>Select an image to open the full screenshot. Each card explains the implementation and remaining work.</p><div class="grid">${cards}</div>
<h2 style="margin-top:36px">Preview recording</h2><video controls preload="metadata" src="demo-recording/sernite-preview.webm"></video></main></body></html>`;
await writeFile(new URL('hr-presentation.html',dir),html);
await writeFile(new URL('page-status.json',dir),JSON.stringify(rows,null,2));
const header=`# Sernite — detailed progress report

## Status ka hisaab

30 required pages mein 13 implemented, 12 partial aur 5 pending hain. Har implemented page = 1, partial = 0.5 aur pending = 0. Is hisaab se 19/30 = 63.3% page progress hai. Yeh planning estimate hai. Overall client delivery ko roughly 60% samjhein, kyunki hosting, repository publication aur client approval abhi pending hain. Is estimate ko acceptance test ya fixed delivery guarantee na samjhein.

## Ab tak kaise kiya

React/Vite mein shared layout, navigation aur route components banaye. Service catalogue aur service-specific detail data se ten service views render hote hain. Public content ke liye Express APIs aur Mongoose models use kiye. Contact, quote aur career forms request bhejte hain aur loading, success, error states dikhate hain. Temporary MongoDB par submissions persist hone ka automated test pass hua. Responsive mobile navigation aur form preview bhi test kiye.

Original project mein backend models aur controllers the aur frontend Vite starter tha. Existing account/admin backend ko is work mein end-to-end verify nahi kiya gaya. Unke frontend views abhi status screens hain.

### Technical flow

1. \`client/src/App.jsx\` mein React Router routes map kiye. \`Layout.jsx\` se shared header, mobile menu, footer aur CTA render hote hain.
2. \`catalog.js\` mein ten services ka data aur \`serviceDetail.js\` mein feature notes, benefits aur deliverables hain. \`Pages.jsx\` slug se matching service render karta hai.
3. \`Forms.jsx\` contact, quote aur career forms collect karta hai. \`businessApi.js\` HTTP requests bhejta hai aur \`useCollection.js\` public lists load karta hai.
4. Express routes aur controllers business requests handle karte hain. Mongoose models contacts, inquiries, applications, projects, blogs aur careers ke records define karte hain.
5. \`server/scripts/run-preview.cjs\` temporary MongoDB start karta hai, illustrative content seed karta hai aur built website ko local API ke saath serve karta hai. Preview restart par data reset hota hai.
6. \`server/tests/business.test.cjs\` temporary database par submissions aur record counts verify karta hai. \`client/scripts/check-ui.mjs\` mobile navigation aur mocked form feedback check karta hai. Build aur lint bhi pass hue.

## Har page ka status

`;
const lines=rows.map(p=>`### ${p.number}. ${p.title} — ${p.status}

Route: \`${p.route}\`

Kiya gaya kaam — ${p.done}

Baki kaam — ${p.next}
`).join('\n');
const ending=`
## Baaki deliverables aur kaise complete honge

1. Account aur admin — qualified developer account creation, login, dashboard aur admin workflows complete kare. User history, inquiry status, blog/project/testimonial management aur career applications ko actual data ke saath verify kare.
2. Content — client se approved company history, contact details, social links, team profiles, projects aur testimonials collect karein. Sample projects aur sample role replace karein.
3. Data — intended MongoDB environment available hone par forms aur content ko verify karein. Current preview temporary database use karta hai aur restart par data reset ho sakta hai.
4. Deployment — designated GitHub repository aur hosting accounts ke saath source publish karein. Frontend aur API deploy karke public URLs aur real submissions verify karein.
5. Final evidence — deployed version se 30 screenshots aur demo video dobara capture karein. Abhi gallery local preview ki hai aur five screens incomplete hain.

## HR ko kaise present karein

Pehle homepage aur services dikhayein. Phir portfolio, blog, careers aur quote flow dikhayein. Temporary database ka example submission dikhate waqt clearly demo data batayein. Last mein pending account/admin screens aur deployment milestones share karein. Is build ko fully production-ready na batayein.

## Local preview

Website: http://localhost:5001

Gallery: http://localhost:5001/docs/hr-presentation.html

Build aur start ke commands root folder se chalayein:

    npm --prefix client run build:preview
    npm --prefix server run preview

Dependencies pehle installed hon aur existing server environment available ho. Preview temporary MongoDB aur illustrative content use karta hai. Public internet deployment abhi nahi hua.
`;
await writeFile(new URL('detailed-progress.md',dir),header+lines+ending);
console.log('Presentation and detailed progress report generated.');



