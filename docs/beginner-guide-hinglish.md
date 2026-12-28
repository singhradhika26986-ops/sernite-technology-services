# Sernite project ko zero se samjho

## 1. Project kya hai?

Sernite ek technology services company ki website ka project hai. Brief mein 30 pages, React frontend, Node.js aur Express backend, MongoDB database, screenshots, demo video, API documentation, GitHub aur live URL maange gaye hain.

Website ko ek office samjho. Browser mein jo dikhta hai woh reception hai. Backend office ka kaam sambhalta hai. Database records rakhne ki almari hai. API reception aur office ke beech baat karne ka raasta hai.

Abhi public website aur business forms ka code maujood hai. Account aur admin ke paanch frontend pages sirf status screens hain. Client ki approved information aur public hosting ka kaam bhi baaki hai. Render service create hui thi, lekin MONGO_URI missing hone par startup fail hua. Local preview temporary database use karta hai.

## 2. Kaam kis order mein samjhein?

1. Brief se pages aur forms ki list bani.
2. React app ka structure aur routes banaye gaye.
3. Header, footer, cards aur shared styling banayi gayi.
4. Har service ke liye content catalogue aur detail content banaya gaya.
5. Portfolio, blog, team aur company information ke views banaye gaye.
6. Express mein business API routes aur MongoDB models se data ka raasta bana.
7. Contact, quote aur career forms ko API se joda gaya.
8. Local preview, screenshots, video aur documentation banayi gayi.
9. Source GitHub par publish hua. Render service create hui. Online database configuration ki wajah se startup abhi fail hai.

Yeh kaam samajhne ka logical order hai. Har file ka exact creation time is list se prove nahi hota.

## 3. Technology ka matlab

- HTML browser ko batata hai ki page mein heading, form ya link kya hai.
- CSS rang, spacing, size aur mobile layout sambhalti hai.
- JavaScript values, clicks aur data ke saath kaam karti hai.
- React JavaScript se reusable UI components banata hai.
- Vite frontend ko locally serve aur production ke liye build karta hai.
- React Router URL dekhkar sahi page dikhata hai.
- Node.js JavaScript ko server par chalata hai.
- Express server par HTTP requests ko routes tak pahunchata hai.
- MongoDB documents mein records rakhta hai. Mongoose JavaScript models aur schemas se un records ke saath kaam karta hai.
- Git local changes ki history rakhta hai. GitHub repository online rakhta hai.
- Render application ko internet par host karne ki service hai. Is project ka online startup abhi successful nahi hua.
- npm packages aur package.json ke commands chalata hai.

## 4. Folder ka naksha

Project root sabse bada folder hai. Ismein client, server aur docs hain.

~~~text
Sernite/
  package.json
  README.md
  client/
    index.html
    package.json
    vite.config.js
    src/
    scripts/
  server/
    server.js
    package.json
    src/
      routes/
      controllers/
      models/
      middleware/
      config/
      seed/
      utils/
    scripts/
    tests/
  docs/
~~~

client naam isliye hai kyunki browser application yahan hai. server mein backend hai. src source code ka short naam hai. docs documentation ke liye hai. scripts repeat hone wale kaam ke helper commands hain.

## 5. Root files

- package.json project ka manifest hai. Ismein name, version aur build/start commands hain. private true npm par accidental publication rokta hai.
- README.md Markdown mein project ka introduction, run instructions aur status deta hai.
- .gitignore Git ko batata hai ki kaun se generated ya local files track nahi karne.
- package-lock.json jahan present ho, installed package versions ka record rakhta hai. Isko manually edit karna aam taur par zaroori nahi.

## 6. Frontend files

### client/index.html
Browser ka starting document. Ismein root div hai jahan React app render hoti hai. Script main.jsx ko load karti hai.

### client/package.json
React aur doosre packages ki list aur dev, build, preview jaise commands.

### client/vite.config.js
Vite mein React plugin register karta hai. Config ka matlab settings ka file.

### client/src/main.jsx
Frontend ka entry point. createRoot browser ke root div mein App component render karta hai.

~~~jsx
createRoot(document.getElementById('root')).render(
  <StrictMode><App /></StrictMode>
)
~~~

document.getElementById se HTML ka root milta hai. App poori website ka starting component hai.

### client/src/App.jsx
Routes ki list. Browser mein /about kholne par About aur /services/web-development par ServiceDetail render hota hai. :slug URL ka badalne wala hissa hai.

~~~jsx
<Route path="about" element={<About/>}/>
<Route path="services/:slug" element={<ServiceDetail/>}/>
~~~

### client/src/Layout.jsx
Header, menu, footer aur common components. Outlet ke andar current route ka page aata hai. Heading, Section, ServiceCards aur CTA repeat hone wali UI ko ek jagah rakhte hain. CTA ka matlab call to action hai, jaise Request a quote.

### client/src/Pages.jsx
Home, About, Services, Industries, portfolio, project details, blog, testimonials, team aur FAQ ke components. Component ko reusable UI ka ek hissa samjho. Work component mode ke hisaab se project directory ya case studies dikhata hai.

### client/src/Forms.jsx
Contact, Quote aur Careers forms. Input fields se values collect hoti hain. Submit par API request jaati hai aur screen loading, success ya error dikhati hai. AccountPage abhi status screen hai.

### client/src/catalog.js
Das services ka data. Har service ka slug, title, problem, solution, features, tools aur steps hain. Data ko alag rakhne se ek hi component kai service pages dikha sakta hai.

~~~js
// Ek service ke data ka saral example
{slug:'web-development', title:'Web Development'}
~~~

slug URL mein use hota hai. title visitor ko dikhta hai.

### client/src/serviceDetail.js
Service ke benefits, deliverables aur related services ki information. Isse har service page ka content alag ho sakta hai.

### client/src/editorial.js
Industries, FAQ aur illustrative project concepts ka text. Illustrative ka matlab example hai. Inhe real client achievements kehna galat hoga.

### client/src/ProjectVisual.jsx
SVG se project ke visual examples banata hai. SVG shapes aur paths se image banti hai. Variant ke hisaab se storefront, dashboard ya mobile layout dikh sakta hai.

### client/src/CompanyContacts.jsx
Published company profile se email, phone, address aur social links milne par dikhata hai.

### client/src/businessApi.js
Browser se backend tak request bhejne ka common helper. fetch response padhta hai. submit helper POST request bhejta hai.

~~~js
export const submit = (path, data) =>
  request(path, {method:'POST', body:JSON.stringify(data)});
~~~

POST naya data bhejne ke liye hai. JSON.stringify JavaScript object ko JSON text banata hai.

### client/src/useCollection.js
Reusable React hook. Hook component ko state aur data loading jaisi cheezen use karne deta hai. Yeh list mangata hai aur loading, items aur error state deta hai.

### client/src/site.css
Main website ki styling. Grid cards ko rows aur columns mein rakhta hai. Media queries screen chhoti hone par layout badalti hain.

### client/src/index.css
Basic global styles, jaise root ki minimum height aur smooth scrolling.

### client/src/App.css
Purane starter styles ka file. Current App.jsx main styling ke liye site.css import karta hai.

### client/src/assets
SVG aur image assets ka folder. Kuch starter assets abhi bhi maujood hain. Assets ka matlab images aur doosri media files hai.

## 7. Backend files

### server/server.js
Standalone API server ka entry point. Database connection ke baad Express app ko port par sunne ke liye start karta hai.

### server/src/app.js
Express app banata hai. JSON requests, uploads ka static path, health endpoint aur business routes ko connect karta hai.

### server/src/config/db.js
Database se application ka connection shuru karne wala module.

### server/src/config/env.js
Runtime configuration values ek jagah padhta hai. Online startup mein MONGO_URI missing hone ki wajah se failure hua.

### server/src/routes/index.js
Routes ka central directory. /blogs ko blog routes, /projects ko project routes aur isi tarah baaki modules se jodta hai.

### Route files
- contactRoutes.js contact requests ke routes.
- inquiryRoutes.js quote aur inquiry routes.
- blogRoutes.js blog routes.
- projectRoutes.js project routes.
- testimonialRoutes.js client feedback routes.
- careerRoutes.js job listings ke routes.
- applicationRoutes.js job applications ke routes.
- teamRoutes.js published team profiles ki list deta hai.
- companyRoutes.js published company profile deta hai.
- authRoutes.js account routes ka existing module hai. Frontend account workflow abhi incomplete hai.
- adminRoutes.js existing admin routes ka module hai. Admin frontend abhi incomplete hai.

### Controllers
Controller route se aayi business request ka kaam karta hai.
- contactController.js contact records create aur retrieve karne ke functions.
- inquiryController.js inquiry records banane aur manage karne ke functions.
- blogController.js articles retrieve aur manage karne ke functions.
- projectController.js projects retrieve aur manage karne ke functions.
- testimonialController.js testimonials ke functions.
- careerController.js career listings aur related business operations.
- authController.js account module ka existing controller.
- adminController.js admin module ka existing controller.

### Models
Model database record ki shape batata hai.
- Contact.js name, email, phone, subject, message aur status.
- Inquiry.js name, email, service, budget, timeline aur details.
- Blog.js title, slug, content, tags aur publication details.
- Project.js title, category, description, technologies aur case study fields.
- Testimonial.js feedback aur attribution.
- Career.js job title aur job information.
- Application.js candidate application record.
- TeamMember.js name, role, introduction, expertise aur photograph.
- CompanyProfile.js official contact aur social links.
- User.js aur Admin.js existing account record models hain. Inke end to end frontend workflows pending hain.

### Middleware aur utilities
Middleware request ke beech chalne wala common function hota hai.
- validateSubmission.js business form input ki validation.
- uploadMiddleware.js upload handling ka module.
- errorMiddleware.js errors aur missing routes ki responses.
- authMiddleware.js aur roleMiddleware.js existing account related middleware modules hain.
- utils/apiResponse.js common response format banata hai.
- utils/jwt.js existing account module ka helper hai.

### Seed files
- seed/seedContent.js example articles aur illustrative projects ke records add karta hai.
- seed/seedAdmin.js existing admin seed module hai. Iski production readiness establish nahi hui hai.

## 8. Ek form ka poora safar

Maan lo visitor Contact Us kholta hai.

1. App.jsx /contact route ko Forms.jsx ke Contact component se milata hai.
2. Visitor name, email, subject aur message bhar kar Send message dabata hai.
3. Form values collect karta hai aur businessApi.js ka submit helper call karta hai.
4. Request /api/contacts tak jaati hai. Express ka submission handler fields process karta hai.
5. Contact controller Contact model se record create karta hai.
6. Mongoose MongoDB mein record likhta hai, agar database connected ho.
7. Server response bhejta hai. Browser success ya error message dikhata hai.

Online database missing ho toh server start nahi hota. Local preview mein temporary MongoDB chalaya gaya tha.

## 9. Scripts aur evidence

### client/scripts
- build-same-origin.cjs frontend build mein API ka /api path use karata hai.
- capture.mjs local full stack preview se screenshot aur recording banata hai.
- page-status.mjs page status data ke kaam ka helper hai.
- create-report.mjs presentation report banane ka helper hai.
- contact-sheet.py screenshots ki combined sheet banane ka helper hai.
- package-review.py review package banane ka helper hai.
- check-ui.mjs, check-services.mjs aur check-presentation.mjs UI, service pages aur presentation checks ke scripts hain.

### server/scripts
- serve-website.cjs built frontend aur Express API ko ek server se serve karta hai.
- run-preview.cjs temporary MongoDB ke saath local preview chalata hai.

### server/tests
- business.test.cjs business form aur data integration ke test cases.
- website.test.cjs website serving ke test cases.

## 10. Docs ka matlab

- architecture.md components ka overview.
- api-docs.md endpoints ka reference.
- delivery-status.md kya bana aur kya pending hai.
- detailed-progress.md har page ka status.
- page-status.json wahi page status machine readable format mein.
- content-handoff.md client se chahiye approved content.
- hosting-handoff.md hosting ke build aur start ka overview.
- hr-demo-script.md HR ko demo dikhane ka script.
- hr-presentation.html screenshot gallery.
- screenshots/desktop aur screenshots/mobile mein image files.
- demo-recording/sernite-preview.webm local demo video.

## 11. Naam kaise rakhe?

PascalCase jaise ContactForm ya ProjectVisual React component names mein common hai. camelCase jaise businessApi aur useCollection functions aur modules ke naam mein common hai. use se shuru hone wala naam React hook ki convention hai. .jsx mein JavaScript ke saath HTML jaisi JSX syntax hoti hai. .js JavaScript, .cjs CommonJS JavaScript, .css styles, .md Markdown aur .json structured data ke liye hain.

Controller ka naam us business entity ke naam par hai, jaise contactController. Model ka naam record batata hai, jaise Contact. Routes URL ka raasta batate hain. Ye naming conventions hain aur code ke imports ko matching naam chahiye.

## 12. Local demo

Project root VS Code mein kholo. Terminal mein pehle frontend build aur phir preview chala sakti ho.

~~~powershell
npm --prefix client run build:preview
npm --prefix server run preview
~~~

Preview ke liye dependencies aur existing local runtime configuration chahiye. Terminal mein diya URL browser mein kholo. Preview database temporary hai aur restart par reset ho sakta hai. Online deployment abhi database configuration missing hone se fail hua hai.

## 13. HR ko kya samjhana hai?

Homepage se Services kholo, ek service detail dikhao, phir Portfolio aur Blog dikhao. Contact ya Quote form ka flow samjhao. Screenshots gallery aur demo video local preview ke hain. Account aur admin pages ki actual functionality pending hai. Client approved content aur hosted database ke baad final delivery complete hogi.

