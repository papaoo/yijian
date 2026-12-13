(function(root){
"use strict";
const C=typeof module!=="undefined"&&module.exports?require("../docs/cubit-core.js"):root.CubitCore;
function specForLevel(level){
  if(!Number.isSafeInteger(level)||level<1)throw Error("invalid level");
  const n=level<=2?2:level<=6?3:level<=10?4:level<=20?5:level<=30?6:level<=60?7:level<=100?8:Math.min(12,9+Math.floor((level-101)/50));
  return {n,maxLen:Math.min(n+2,12),seed:BigInt(level)*7919n+20261213n,special:level>=21};
}
function occupancy(p){const a=new Int32Array(p.cube.size).fill(-1);p.paths.forEach((v,i)=>v.forEach(c=>a[c]=i));return a;}
function remove(p,occ,gone,a){let ids=p.cleared(a,gone).filter(i=>!gone[i]);for(const i of ids){gone[i]=true;p.paths[i].forEach(c=>occ[c]=-1);}return ids;}
function solve(p){const occ=occupancy(p),gone=Array(p.paths.length).fill(false),moves=[];let remaining=p.paths.length;
  while(remaining){const a=gone.findIndex((v,i)=>!v&&p.way(i,occ,gone)!==C.STUCK);if(a<0)return null;remaining-=remove(p,occ,gone,a).length;moves.push(a);}
  return moves;
}
function make(spec){for(let k=0;k<20;k++){const p=C.generate({...spec,seed:spec.seed+BigInt(k)*1299709n,locks:false});const order=solve(p);if(order&&p.paths.length>1)return {p,order,seed:spec.seed+BigInt(k)*1299709n};}throw Error("No validated seed");}
const catalog=["玉鱼（示意）","红山玉龙","良渚玉琮","翠玉白菜","妇好鸮尊","四羊方尊","后母戊鼎","铜犀尊","人面鱼纹彩陶盆","鹰形陶鼎","斗彩鸡缸杯","青花花觚"];
class Game{
  constructor(level=1,spec=null){this.level=level;this.spec=spec||specForLevel(level);const built=make(this.spec);this.p=built.p;this.seed=built.seed;this.occ=occupancy(this.p);this.gone=Array(this.p.paths.length).fill(false);this.history=[];this.remaining=this.gone.length;}
  tap(a){if(!Number.isInteger(a)||a<0||a>=this.gone.length||this.gone[a])return {ok:false,ignored:true};const dir=this.p.way(a,this.occ,this.gone);if(dir===C.STUCK)return {ok:false,blockers:this.p.blockers(a,this.occ)};const removed=remove(this.p,this.occ,this.gone,a);this.history.push(removed);this.remaining-=removed.length;return {ok:true,removed,dir,won:this.remaining===0};}
  hint(){return this.gone.findIndex((v,i)=>!v&&this.p.way(i,this.occ,this.gone)!==C.STUCK);}
  undo(){const ids=this.history.pop();if(!ids)return false;for(const i of ids){this.gone[i]=false;this.p.paths[i].forEach(c=>this.occ[c]=i);}this.remaining+=ids.length;return true;}
  get progress(){return 1-this.remaining/this.gone.length;}
}
const api={Game,specForLevel,make,solve,occupancy,catalog};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.Yijian=api;
})(typeof globalThis!=="undefined"?globalThis:this);
