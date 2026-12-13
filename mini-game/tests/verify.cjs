const assert=require("node:assert/strict");
const {Game,specForLevel,solve}=require("../model.js");
let total=0,special=0,min=Infinity,max=0;
for(let level=1;level<=192;level++){
 const g=new Game(level);const p=g.p;let seen=new Set();for(const path of p.paths){assert(path.length>=2);for(const c of path){assert(!seen.has(c),"overlap "+level);seen.add(c);}for(let j=1;j<path.length;j++)assert(p.cube.tangents(path[j-1]).some(d=>(p.cube.step(path[j-1],d)>>3)===path[j]),"path "+level);}
 assert(solve(p),"unsolved "+level);const first=g.hint();assert(first>=0);const initial=g.remaining;assert(g.tap(first).ok);assert(g.undo());assert.equal(g.remaining,initial);
 while(g.remaining){const a=g.hint();assert(a>=0,"deadlock "+level);assert(g.tap(a).ok);}
 assert.equal(g.progress,1);total+=p.paths.length;min=Math.min(min,p.paths.length);max=Math.max(max,p.paths.length);if(specForLevel(level).special)special++;
}
console.log(JSON.stringify({verifiedLevels:192,arrowCount:total,minArrows:min,maxArrows:max,specialEnabledLevels:special,checks:["no overlap","connected paths","full clear","undo","hint"]}));

