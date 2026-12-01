const http=require('http'),fs=require('fs'),path=require('path');
// Laptop-only copy of Life OS that keeps data.json on disk. Internet sync goes through Google Drive
// from the page itself, so this server listens only on this computer. PORT/DATA_DIR are for testing.
const PORT=process.env.PORT||3000;
const DATA=path.join(process.env.DATA_DIR||__dirname,'data.json');
const MIME={'.html':'text/html','.css':'text/css','.js':'application/javascript','.json':'application/json','.svg':'image/svg+xml','.ico':'image/x-icon','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.gif':'image/gif','.webp':'image/webp'};
// Only these app files are served; data.json is reachable only through /api.
const STATIC=new Set(['index.html','sw.js','manifest.json','bg.jpg','icon.svg']);
function serve(res,fp){fs.readFile(fp,(e,d)=>{if(e){res.writeHead(404);res.end('Not found');return;}res.writeHead(200,{'Content-Type':MIME[path.extname(fp).toLowerCase()]||'application/octet-stream','Cache-Control':'no-cache'});res.end(d);});}
function body(req){return new Promise((ok,err)=>{let b='';req.on('data',c=>b+=c);req.on('end',()=>{try{ok(JSON.parse(b))}catch(e){ok(null)}});req.on('error',err);});}
function json(res,code,obj){res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(obj));}
// Write to a temp file then rename, and keep the previous copy, so a crash mid-write never loses data.
function writeSafe(fp,d){const tmp=fp+'.tmp';fs.writeFileSync(tmp,JSON.stringify(d,null,2));if(fs.existsSync(fp))fs.copyFileSync(fp,fp+'.bak');fs.renameSync(tmp,fp);}
function loadData(){try{if(fs.existsSync(DATA))return JSON.parse(fs.readFileSync(DATA,'utf8'));}catch(e){console.error('  Data load error:',e.message);}return{sections:[],goals:[],tasks:[],schedule:{},eod:{},finance:{salary:0,pcts:{ess:50,ent:20,inv:30},buckets:{ess:[],ent:[],inv:[]}},savingsData:{},settings:{name:'',theme:'light'}};}
const validData=d=>d&&typeof d==='object'&&!Array.isArray(d)&&Array.isArray(d.sections)&&Array.isArray(d.goals);
const srv=http.createServer(async(req,res)=>{
  const url=req.url.split('?')[0];
  if(url==='/api/load'&&req.method==='GET'){json(res,200,loadData());return;}
  if(url==='/api/save'&&req.method==='POST'){const d=await body(req);if(!validData(d)){json(res,400,{error:'not Life OS data'});return;}try{writeSafe(DATA,d);json(res,200,{ok:true});}catch(e){console.error('  Save error:',e.message);json(res,500,{error:'save failed'});}return;}
  const name=url==='/'?'index.html':url.slice(1);
  if(STATIC.has(name)){serve(res,path.join(__dirname,name));return;}
  res.writeHead(404);res.end('Not found');
});
srv.listen(PORT,'127.0.0.1',()=>{console.log('\n  Life OS  —  http://localhost:'+PORT+'\n  Data : '+DATA+'\n  Press Ctrl+C to stop\n');});
