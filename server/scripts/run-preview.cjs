const {MongoMemoryServer}=require('mongodb-memory-server');
const mongoose=require('mongoose');
const express=require('express');
const path=require('path');
const {spawnSync}=require('child_process');
async function main(){
 const mongo=await MongoMemoryServer.create();
 process.env.MONGO_URI=mongo.getUri('sernite_preview');
 try{
  await mongoose.connect(process.env.MONGO_URI);
  const seed=spawnSync(process.execPath,['src/seed/seedContent.js'],{cwd:path.resolve(__dirname,'..'),env:process.env,encoding:'utf8'});
  if(seed.status!==0) throw new Error('Preview content seed failed.');
  const Career=require('../src/models/Career');
  await Career.create({title:'Sample role · Frontend Engineer',department:'Engineering',location:'Example listing',employmentType:'Full-time',description:'Illustrative role for the project demonstration. This is not an active vacancy.',requirements:['Experience building responsive React interfaces','Ability to collaborate with design and product teams']});
  const app=require('../src/app');
  const host=express();
  host.use((req,res,next)=>req.path.startsWith('/api/')?app(req,res,next):next());
  const dist=path.resolve(__dirname,'../../client/dist');
  const docs=path.resolve(__dirname,'../../docs');
  host.use('/docs',express.static(docs));
  host.use(express.static(dist));
  host.get('*',(_req,res)=>res.sendFile(path.join(dist,'index.html')));
  const port=Number(process.env.PREVIEW_PORT||5001);
  const server=host.listen(port,'127.0.0.1',()=>console.log('Sernite preview running at http://localhost:'+port+' — temporary demo database'));
  async function stop(){server.close();await mongoose.disconnect();await mongo.stop();process.exit(0)}
  process.once('SIGINT',stop);process.once('SIGTERM',stop);
 } catch(err){await mongoose.disconnect();await mongo.stop();throw err}
}
main().catch(err=>{console.error(err.message);process.exitCode=1});
