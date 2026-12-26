const express=require('express');
const path=require('path');
const connectDB=require('../src/config/db');
const env=require('../src/config/env');
const app=require('../src/app');

async function main(){
 await connectDB();
 const host=express();
 host.use((req,res,next)=>req.path.startsWith('/api/')?app(req,res,next):next());
 const dist=path.resolve(__dirname,'../../client/dist');
 host.use(express.static(dist));
 host.get('*',(_req,res)=>res.sendFile(path.join(dist,'index.html')));
 const server=host.listen(Number(env.port),()=>console.log('Sernite website listening on port '+server.address().port));
}
main().catch(err=>{console.error(err.message);process.exitCode=1});
