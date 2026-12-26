const {test}=require('node:test');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const path=require('node:path');
const {MongoMemoryServer}=require('mongodb-memory-server');

test('hosted website serves SPA routes and business API', {timeout:300000}, async()=>{
 const mongo=await MongoMemoryServer.create();
 let child;
 try{
  child=spawn(process.execPath,['scripts/serve-website.cjs'],{
   cwd:path.resolve(__dirname,'..'),env:{...process.env,MONGO_URI:mongo.getUri('website_test'),PORT:'0'},stdio:['ignore','pipe','pipe']
  });
  const port=await new Promise((resolve,reject)=>{
   let output='';
   child.stdout.on('data',chunk=>{
    output+=chunk.toString();
    const match=output.match(/website listening on port (\d+)/);
    if(match)resolve(Number(match[1]));
   });
   child.stderr.on('data',chunk=>{output+=chunk.toString()});
   child.once('exit',code=>reject(new Error('Website exited '+code+': '+output)));
   child.once('error',reject);
  });
  const base='http://127.0.0.1:'+port;
  for(const route of ['/','/services/web-development']){
   const response=await fetch(base+route);
   assert.equal(response.status,200);
   assert.match(await response.text(),/Sernite/);
  }
  const response=await fetch(base+'/api/blogs');
  assert.equal(response.status,200);
  assert.deepEqual((await response.json()).data,[]);
 } finally{
  if(child&&!child.killed)child.kill();
  await mongo.stop();
 }
});
