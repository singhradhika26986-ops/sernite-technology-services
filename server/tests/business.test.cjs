const {test}=require('node:test');
const assert=require('node:assert/strict');
const {MongoMemoryServer}=require('mongodb-memory-server');
test('business submissions persist in a temporary MongoDB', {timeout:300000}, async()=>{
 const mongo=await MongoMemoryServer.create();
 const mongoose=require('mongoose');
 let server;
 try{
  process.env.MONGO_URI=mongo.getUri('sernite_test');
  await mongoose.connect(process.env.MONGO_URI);
  const app=require('../src/app');
  server=app.listen(0,'127.0.0.1');
  await new Promise(resolve=>server.once('listening',resolve));
  const base='http://127.0.0.1:'+server.address().port+'/api';
  async function post(path,body){
   return fetch(base+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  }
  assert.equal((await post('/contacts',{name:'Test Visitor',email:'visitor@example.com',subject:'Project',message:'Please contact me.'})).status,201);
  assert.equal((await post('/inquiries',{name:'Test Visitor',email:'visitor@example.com',service:'Web Development',details:'A business website.'})).status,201);
  assert.equal((await post('/contacts',{name:'Test Visitor',email:'invalid',subject:'Project',message:'Hello'})).status,400);
  const Career=require('../src/models/Career');
  const job=await Career.create({title:'Example role',department:'Engineering',description:'Example description'});
  assert.equal((await post('/applications',{jobId:String(job._id),name:'Test Visitor',email:'visitor@example.com',resumeUrl:'https://example.com/resume'})).status,201);
  for(const collection of ['contacts','inquiries','applications']){
   assert.equal(await mongoose.connection.collection(collection).countDocuments(),1);
  }
 } finally{
  if(server) await new Promise(resolve=>server.close(resolve));
  await mongoose.disconnect();
  await mongo.stop();
 }
});
