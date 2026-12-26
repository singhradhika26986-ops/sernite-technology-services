const {spawnSync}=require('child_process');
const result=spawnSync(process.platform==='win32'?'npm.cmd':'npm',['run','build'],{
 cwd:require('path').resolve(__dirname,'..'),env:{...process.env,VITE_API_URL:'/api'},stdio:'inherit',shell:process.platform==='win32'
});
process.exit(result.status??1);
