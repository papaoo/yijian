(function(){
"use strict";
const C=CubitCore;
class CubeView{
 constructor(canvas,game,onTap){this.cv=canvas;this.ctx=canvas.getContext("2d");this.game=game;this.onTap=onTap;this.yaw=-.65;this.pitch=.46;this.hits=[];this.fx=[];this.highlight=-1;this.blocked=[];this.raf=0;
  this.observer=new ResizeObserver(()=>this.draw());this.observer.observe(canvas);
  let down=null;
  canvas.addEventListener("pointerdown",e=>{if(down)return;canvas.setPointerCapture(e.pointerId);down={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false};});
  canvas.addEventListener("pointermove",e=>{if(!down||e.pointerId!==down.id)return;let dx=e.clientX-down.lastX,dy=e.clientY-down.lastY;if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>7)down.moved=true;if(down.moved&&this.onTap){this.yaw+=dx*.009;this.pitch=Math.max(-1.55,Math.min(1.55,this.pitch+dy*.009));this.draw();}down.lastX=e.clientX;down.lastY=e.clientY;});
  canvas.addEventListener("pointerup",e=>{if(!down||down.id!==e.pointerId)return;const moved=down.moved;down=null;if(!moved){const b=canvas.getBoundingClientRect();const x=e.clientX-b.left,y=e.clientY-b.top;this.onTap?.(this.pick(x,y),x,y);}});
  canvas.addEventListener("pointercancel",()=>down=null);
 }
 setGame(g){this.game=g;this.highlight=-1;this.blocked=[];this.fx=[];this.reset();}
 reset(){this.yaw=-.65;this.pitch=.46;this.draw();}
 rot(v){let c=Math.cos(this.yaw),s=Math.sin(this.yaw),x=v[0]*c+v[2]*s,z=-v[0]*s+v[2]*c,y=v[1];c=Math.cos(this.pitch);s=Math.sin(this.pitch);return [x,y*c-z*s,y*s+z*c];}
 project(v){const r=this.rot(v),k=this.F/(5-r[2]);return [this.W/2+r[0]*k,this.H*.45-r[1]*k,r[2]];}
 center(c){const a=this.game.p.cube;return [a.px[c]/a.n,a.py[c]/a.n,a.pz[c]/a.n];}
 poly(c,scale=.95){const a=this.game.p.cube,f=a.face[c],d=f>>1,p=this.center(c),r=scale/a.n;return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{let q=p.slice();q[(d+1)%3]+=r*u;q[(d+2)%3]+=r*v;return this.project(q);});}
 path(poly){const g=this.ctx;g.beginPath();poly.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();}
 visible(f){return this.rot([C.DX[f],C.DY[f],C.DZ[f]])[2]>.035;}
 pick(x,y){for(let k=this.hits.length-1;k>=0;k--){const {poly,a}=this.hits[k];let sign=0,ok=true;for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length],z=(q[0]-p[0])*(y-p[1])-(q[1]-p[1])*(x-p[0]);if(Math.abs(z)<.001)continue;if(sign&&Math.sign(z)!==sign){ok=false;break;}sign=Math.sign(z);}if(ok)return a;}return -1;}
 faceArrow(a){const p=this.game.p,f=p.cube.face[p.paths[a].at(-1)];if(this.visible(f)){this.highlight=a;this.draw();return;}this.yaw=[-Math.PI/2,Math.PI/2,0,0,0,Math.PI][f];this.pitch=[.16,.16,Math.PI/2-.03,-Math.PI/2+.03,.15,.15][f];this.highlight=a;this.draw();}
 feedback(x,y,ok){if(ok){for(let i=0;i<12;i++){const t=i*Math.PI/6;this.fx.push({x,y,vx:Math.cos(t)*(25+i*3),vy:Math.sin(t)*(25+i*3),age:0});}this.animate();}else this.draw();}
 animate(){if(this.raf)return;let prev=performance.now();const loop=now=>{let dt=Math.min(.04,(now-prev)/1000);prev=now;this.fx=this.fx.filter(p=>(p.age+=dt)<.5);this.fx.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt});this.draw();this.raf=this.fx.length?requestAnimationFrame(loop):0;};this.raf=requestAnimationFrame(loop);}
 treasure(){const g=this.ctx,x=this.W/2,y=this.H*.45,s=Math.min(this.W,this.H)*.15;g.save();g.translate(x,y);g.scale(s,s);const grd=g.createLinearGradient(-1,-1,1,1);grd.addColorStop(0,"#edf3cf");grd.addColorStop(.45,"#8bb7a2");grd.addColorStop(1,"#315e4e");g.fillStyle=grd;g.strokeStyle="#c2d6ae";g.lineWidth=.035;g.beginPath();g.ellipse(-.15,0,.78,.46,-.17,0,Math.PI*2);g.fill();g.stroke();g.beginPath();g.moveTo(.47,-.05);g.quadraticCurveTo(1.05,-.85,1.06,-.3);g.quadraticCurveTo(.87,.1,1.17,.42);g.quadraticCurveTo(.88,.65,.46,.14);g.fill();g.stroke();g.fillStyle="#c7b17b";g.beginPath();g.arc(-.55,-.12,.065,0,Math.PI*2);g.fill();g.strokeStyle="#e7efcf99";for(let i=0;i<4;i++){g.beginPath();g.arc(-.25+i*.17,0,.26,-.85,.85);g.stroke();}g.restore();}
 draw(){const b=this.cv.getBoundingClientRect();if(!b.width||!b.height)return;const d=Math.min(devicePixelRatio||1,2);this.W=b.width;this.H=b.height;const w=Math.round(b.width*d),h=Math.round(b.height*d);if(this.cv.width!==w||this.cv.height!==h){this.cv.width=w;this.cv.height=h;}const g=this.ctx;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,this.W,this.H);this.F=Math.min(this.W*1.45,this.H*1.5);this.hits=[];this.treasure();
 const p=this.game.p,a=p.cube,n=a.n,paint=["#467b69","#ded0ac","#a84d40","#789986"];const cells=[];for(let c=0;c<a.size;c++){const id=this.game.occ[c];if(id>=0&&this.visible(a.face[c]))cells.push({c,id,z:this.project(this.center(c))[2]});}cells.sort((a,b)=>a.z-b.z);
 for(const {c,id} of cells){let poly=this.poly(c,.91);this.path(poly);let grad=g.createLinearGradient(poly[0][0],poly[0][1],poly[2][0],poly[2][1]);grad.addColorStop(0,paint[id%paint.length]);grad.addColorStop(1,id%4===1?"#b49e77":"#244d43");g.fillStyle=grad;g.fill();g.strokeStyle=id===this.highlight?"#fff3a5":"#d0b47c";g.lineWidth=id===this.highlight?2:0.75;g.stroke();this.hits.push({poly,a:id});}
 for(let i=0;i<p.paths.length;i++){if(this.game.gone[i])continue;const path=p.paths[i];g.lineJoin="round";g.lineCap="round";g.strokeStyle=this.blocked.includes(i)?"#fca49b":i===this.highlight?"#fff3a5":i%4===1?"#6a5131":"#f9e6b7";g.fillStyle=g.strokeStyle;g.lineWidth=Math.max(1.5,Math.min(4.6,this.W/n*.032));
 for(let j=0;j<path.length-1;j++){let a0=path[j],a1=path[j+1],f0=a.face[a0],f1=a.face[a1];const v0=this.center(a0),v1=this.center(a1);if(f0===f1){if(this.visible(f0)){const q0=this.project(v0),q1=this.project(v1);g.beginPath();g.moveTo(q0[0],q0[1]);g.lineTo(q1[0],q1[1]);g.stroke();}}else{const edge=v0.map((v,k)=>Math.abs(v)===1?v:Math.abs(v1[k])===1?v1[k]:(v+v1[k])/2);const q=this.project(edge);for(const [f,v] of [[f0,v0],[f1,v1]])if(this.visible(f)){const z=this.project(v);g.beginPath();g.moveTo(z[0],z[1]);g.lineTo(q[0],q[1]);g.stroke();}}}
 const h=path.at(-1);if(this.visible(a.face[h])){const dir=p.dirs[i],v=this.center(h),u=v.map((z,k)=>z+[C.DX[dir],C.DY[dir],C.DZ[dir]][k]*.52/n),q=this.project(v),t=this.project(u),dx=t[0]-q[0],dy=t[1]-q[1],l=Math.hypot(dx,dy)||1,l2=Math.max(3,Math.min(8,this.W/n*.11)),ux=dx/l,uy=dy/l;g.beginPath();g.moveTo(t[0],t[1]);g.lineTo(t[0]-ux*l2-uy*l2*.6,t[1]-uy*l2+ux*l2*.6);g.lineTo(t[0]-ux*l2+uy*l2*.6,t[1]-uy*l2-ux*l2*.6);g.closePath();g.fill();if(p.bombs[i]||p.twoWay[i]){g.beginPath();g.arc(q[0],q[1],Math.max(2,l2*.36),0,Math.PI*2);g.fill();}}}
 for(const s of this.fx){g.fillStyle="rgba(255,226,150,"+(1-s.age*2)+")";g.beginPath();g.arc(s.x,s.y,2.4*(1-s.age),0,Math.PI*2);g.fill();}
 }
}
window.CubeView=CubeView;
})();