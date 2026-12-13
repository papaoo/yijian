// Build deterministic P1 level fixtures from the original Cubit generator.
// Source: docs/cubit-core.js, never hand-author gameplay paths.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {Game,solve}=require('../mini-game/model.js');
const root=path.resolve(__dirname,'..');
const outDir=path.join(root,'cocos-game','assets','resources','levels');
fs.mkdirSync(outDir,{recursive:true});
const fixtures={};
for(let level=1;level<=4;level++){
 const g=new Game(level),p=g.p,c=p.cube;
 if(!solve(p))throw Error('not solvable '+level);
 const f={level,source:'Cubit b237b64 via mini-game/model.js',n:c.n,seed:g.seed.toString(),
  px:Array.from(c.px),py:Array.from(c.py),pz:Array.from(c.pz),face:Array.from(c.face),
  arrows:p.paths.map((cells,i)=>({cells:Array.from(cells),dir:p.dirs[i],exit:Array.from(p.exit(i)),bomb:!!p.bombs[i],twoWay:!!p.twoWay[i]}))};
 const s=JSON.stringify(f);f.fingerprint=crypto.createHash('sha256').update(s).digest('hex');
 fs.writeFileSync(path.join(outDir,'level_'+String(level).padStart(3,'0')+'.json'),JSON.stringify(f,null,2)+'\n','utf8');
 fixtures[level]=f;
 console.log('level '+level+': n='+c.n+' arrows='+f.arrows.length+' hash='+f.fingerprint.slice(0,12));
}
const ts='// AUTO-GENERATED from original Cubit core. Do not hand-edit paths.\n'+
'export type ArrowSpec={cells:number[];dir:number;exit:number[];bomb:boolean;twoWay:boolean};\n'+
'export interface LevelSpec {level:number;source:string;n:number;seed:string;px:number[];py:number[];pz:number[];face:number[];arrows:ArrowSpec[];fingerprint:string;}\n'+
'export const P1Levels:Record<number,LevelSpec> = '+JSON.stringify(fixtures,null,2)+';\n';
const output=path.join(root,'cocos-game','assets','scripts','P1Levels.ts');
fs.writeFileSync(output,ts,'utf8');
console.log('wrote '+output);
