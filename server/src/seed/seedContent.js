require('dotenv').config();
const mongoose = require('mongoose');
const Blog = require('../models/Blog');
const Project = require('../models/Project');
const articles = [
 {slug:'planning-a-web-platform',title:'Planning a web platform around user journeys',tags:['Web'],excerpt:'A starting point for turning business goals into a useful website.',content:'Begin by identifying the people who will use the platform and the tasks they need to complete. Map the steps from discovery to action before selecting a framework.\n\nPrioritize a small set of journeys for the first release. Review wireframes with stakeholders and test them with representative users.\n\nDefine measurable goals such as successful inquiries and task completion. Use those findings to guide the next release.'},
 {slug:'mobile-product-discovery',title:'What to learn during mobile product discovery',tags:['Mobile'],excerpt:'How device context and research shape a mobile roadmap.',content:'Mobile discovery starts with the context of use. Consider connectivity, screen size and the time people have to complete a task.\n\nPrototype the most important flows and observe where participants hesitate. Include accessibility needs in the research plan.\n\nChoose a delivery approach after reviewing platform needs, team skills and maintenance expectations.'},
 {slug:'cloud-migration-planning',title:'A practical cloud migration checklist',tags:['Cloud'],excerpt:'Questions to ask before moving a business application to the cloud.',content:'Inventory applications, data dependencies and operating requirements. Identify owners for each component and document current performance.\n\nChoose a migration sequence that allows teams to validate each workload. Plan for data movement and service continuity.\n\nAfter migration, compare performance and cost against the baseline and document operating responsibilities.'}
];
const projects = [
 {slug:'retail-commerce-hub',title:'Retail Commerce Hub',category:'E-commerce',summary:'Illustrative storefront connecting catalogue discovery and order workflows.',techStack:['React','Node.js','MongoDB'],description:'This illustrative concept explores responsive product browsing, cart management and an order overview. Discovery would validate the shopping journey with customers and operators.'},
 {slug:'operations-workspace',title:'Operations Workspace',category:'Business software',summary:'Illustrative workspace for customer and operations tasks.',techStack:['React','Node.js'],description:'This illustrative concept brings customer records, task assignments and reporting into one workspace. Discovery would validate the workflow with operators.'},
 {slug:'mobile-learning',title:'Mobile Learning Companion',category:'Mobile',summary:'Illustrative mobile learning and progress experience.',techStack:['React Native','Node.js'],description:'This illustrative concept explores mobile lesson discovery, saved resources and progress views. Device testing would inform the final release scope.'}
];
async function main(){
 if(!process.env.MONGO_URI) throw new Error('Set MONGO_URI before running the content seed.');
 await mongoose.connect(process.env.MONGO_URI);
 try{
  for(const a of articles) await Blog.updateOne({slug:a.slug},{$setOnInsert:{...a,isPublished:true,publishedAt:new Date()}},{upsert:true});
  for(const p of projects) await Project.updateOne({slug:p.slug},{$setOnInsert:{...p,status:'published'}},{upsert:true});
  console.log('Editorial articles and illustrative projects added.');
 } finally{await mongoose.disconnect()}
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
