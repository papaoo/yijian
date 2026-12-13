// Publish yijian using GitHub's authenticated REST API when git smart-HTTP pushes reset.
// No credentials in files. Uses user's already signed-in GitHub CLI and only named project source files.
// This script constructs a new commit based on the remote main head; it never force-pushes.
'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),repo='papaoo/yijian';
const api=(method,endpoint,payload)=>{
 const f=path.join(root,'.github-publish-request.json'); 
 if(payload!==undefined)fs.writeFileSync(f,JSON.stringify(payload),'utf8');
 const args=['api','-X',method,endpoint];
 if(payload!==undefined)args.push('--input',f);
 const r=cp.spawnSync('gh',args,{cwd:root,encoding:'utf8',maxBuffer:20*1024*1024,timeout:75000,windowsHide:true});
 if(payload!==undefined)try{fs.unlinkSync(f)}catch{}
 if(r.error||r.status!==0)throw Error('GitHub API '+endpoint+': '+(r.stderr||r.error||'exit '+r.status));
 return JSON.parse(r.stdout);
};
const tracked=cp.execFileSync('git',['ls-tree','-r','--name-only','main'],{cwd:root,encoding:'utf8'}).split(/\r?\n/).filter(Boolean);
const extra=[
 'docs/01_GDD.md','docs/02_ART_BIBLE.md','docs/06_ART_ASSET_LIST.md','docs/07_ASSET_REUSE_RESEARCH.md',
 'docs/08_P1_VERTICAL_SLICE.md','docs/09_AD_MONETIZATION.md','docs/UPSTREAM_README.md','docs/art_asset_manifest.json',
 'tools/check-cocos-web.cjs','tools/export-p1-levels.cjs','tools/local-preview-server.cjs',
 'cocos-game/assets/scripts/YijianBootstrap.ts','cocos-game/assets/scripts/YijianBootstrap.ts.meta',
 'cocos-game/assets/scripts/P1Levels.ts','cocos-game/README.md',
 'tools/make-jade-fish-blender.py','tools/publish-via-github-api.cjs',
 'tools/publish-binaries-via-github-api.cjs','tools/update-art-manifest.cjs',
 'cocos-game/assets/resources/artifacts/jade_fish_v001.glb.meta'
];
const cocosAssets=path.join(root,'cocos-game','assets');
if(fs.existsSync(cocosAssets)){
 const visit=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){
   const full=path.join(d,e.name);
   if(e.isDirectory())visit(full);
   else if(e.name.endsWith('.meta'))extra.push(path.relative(root,full).replace(/\\/g,'/'));
 }};
 visit(cocosAssets);
}
const paths=[...new Set([...tracked,...extra])].filter(p=>fs.existsSync(path.join(root,p)));
const files=paths.map(p=>{const d=fs.readFileSync(path.join(root,p));return {path:p,buf:d}});
const textFiles=files.filter(f=>!f.buf.includes(0)&&!(/\.(png|jpg|jpeg|gif|ogg|wav|ico|ttf|jar|webp|zip|mp4|pdf|wasm|glb|blend)$/i.test(f.path)));
const binFiles=files.filter(f=>!textFiles.includes(f));
console.log('SCOPE total='+files.length+' text='+textFiles.length+' binary='+binFiles.length);
if(process.argv.includes('--list')){console.log(textFiles.map(x=>x.path).join('\n'));process.exit(0);}
let current=api('GET','repos/'+repo+'/git/ref/heads/main');
const head=current.object.sha;
const rawCommit=api('GET','repos/'+repo+'/git/commits/'+head);
let tree=rawCommit.tree.sha;
let index=0;
for(let i=0;i<textFiles.length;i+=12){
 const chunk=textFiles.slice(i,i+12);
 const entries=chunk.map(f=>({path:f.path,mode:'100644',type:'blob',content:f.buf.toString('utf8')}));
 const res=api('POST','repos/'+repo+'/git/trees',{base_tree:tree,tree:entries});
 tree=res.sha;index+=chunk.length;console.log('TEXT_TREE '+index+'/'+textFiles.length+' '+tree.slice(0,12));
}
const commit=api('POST','repos/'+repo+'/git/commits',{message:'feat: publish original Cubit-derived code, docs and P1 Cocos scaffold',tree,parents:[head]});
console.log('COMMIT '+commit.sha);
const ref=api('PATCH','repos/'+repo+'/git/refs/heads/main',{sha:commit.sha,force:false});
console.log('REMOTE_MAIN '+(ref.object?.sha||'updated')+' (binary art upload pending)');
