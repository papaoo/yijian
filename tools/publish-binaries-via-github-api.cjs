// Resumable upload of binary *source* assets to GitHub using authenticated gh REST API.
// Use after text-only publication. A01 & original Cubit sounds remain under licenses; no secret files.
'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),repo='papaoo/yijian';
const requestFile=path.join(root,'.binary-publish-request.json'),cacheFile=path.join(root,'.binary-publish-blob-shas.json');
function api(method,endpoint,body){
 if(body!==undefined)fs.writeFileSync(requestFile,JSON.stringify(body),'utf8');
 const args=['api','-X',method,endpoint];if(body!==undefined)args.push('--input',requestFile);
 const r=cp.spawnSync('gh',args,{cwd:root,encoding:'utf8',maxBuffer:10*1024*1024,timeout:120000,windowsHide:true});
 if(body!==undefined)try{fs.unlinkSync(requestFile)}catch{}
 if(r.error||r.status!==0)throw Error(String(r.stderr||r.error||r.status));
 return JSON.parse(r.stdout);
}
const entries=cp.execFileSync('git',['ls-tree','-r','--name-only','main'],{cwd:root,encoding:'utf8'}).split(/\r?\n/).filter(Boolean);
const extra=['cocos-game/assets/game-art/artifacts/jade_fish_v001.glb','art-source/original/jade_fish_v001_preview.png']; // Blender source .blend stored locally
const paths=[...new Set([...entries,...extra])].filter(p=>fs.existsSync(path.join(root,p)));
const binaries=paths.map(p=>({path:p,buf:fs.readFileSync(path.join(root,p))})).filter(x=>x.buf.includes(0)||/\.(png|jpg|jpeg|gif|ogg|wav|ico|ttf|jar|webp|zip|mp4|pdf|wasm|glb|blend)$/i.test(x.path));
console.log('BINARY_COUNT='+binaries.length);
const previous=fs.existsSync(cacheFile)?JSON.parse(fs.readFileSync(cacheFile,'utf8')):{};
const staged=[];
for(let i=0;i<binaries.length;i++){
 const f=binaries[i];
 if(previous[f.path]){staged.push({path:f.path,mode:'100644',type:'blob',sha:previous[f.path]});continue;}
 try{
  const blob=api('POST','repos/'+repo+'/git/blobs',{content:f.buf.toString('base64'),encoding:'base64'});
  previous[f.path]=blob.sha;fs.writeFileSync(cacheFile,JSON.stringify(previous,null,2)+'\n');
  staged.push({path:f.path,mode:'100644',type:'blob',sha:blob.sha});
  console.log('BLOB '+(i+1)+'/'+binaries.length+' '+f.path+' '+f.buf.length);
 }catch(err){console.error('BLOB_ERROR '+f.path+' '+String(err).slice(0,500));}
}
if(!staged.length)throw Error('No binary objects uploaded');
const ref=api('GET','repos/'+repo+'/git/ref/heads/main'),head=ref.object.sha;
let tree=api('GET','repos/'+repo+'/git/commits/'+head).tree.sha;
for(let i=0;i<staged.length;i+=16){const chunk=staged.slice(i,i+16);
 tree=api('POST','repos/'+repo+'/git/trees',{base_tree:tree,tree:chunk}).sha;
 console.log('TREE '+Math.min(i+16,staged.length)+'/'+staged.length);
}
const commit=api('POST','repos/'+repo+'/git/commits',{message:'assets: import original art reference and licensed game asset binaries',tree,parents:[head]});
api('PATCH','repos/'+repo+'/git/refs/heads/main',{sha:commit.sha,force:false});
console.log('BINARY_PUSH_SUCCESS '+staged.length+'/'+binaries.length+' commit='+commit.sha);
