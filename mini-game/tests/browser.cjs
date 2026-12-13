const fs=require("node:fs"),path=require("node:path"),{spawn}=require("node:child_process");
(async()=>{
const root=path.resolve(__dirname,".."),file="file:///E:/git/yijian-dev/mini-game/index.html";
const profile=path.join(root,".qa-chrome-"+Date.now());fs.mkdirSync(profile,{recursive:true});
const child=spawn("C:/Program Files/Google/Chrome/Application/chrome.exe",["--headless=new","--disable-gpu","--no-first-run","--remote-debugging-address=127.0.0.1","--remote-debugging-port=0","--user-data-dir="+profile,"about:blank"],{stdio:"ignore"});
let ws;
try{
 const portFile=path.join(profile,"DevToolsActivePort");
 for(let k=0;k<100&&!fs.existsSync(portFile);k++)await new Promise(r=>setTimeout(r,100));
 const port=fs.readFileSync(portFile,"utf8").split(/\r?\n/)[0],tabs=await(await fetch("http://127.0.0.1:"+port+"/json/list")).json();
 ws=new WebSocket(tabs.find(t=>t.type==="page").webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
 let seq=0,pending=new Map(),errors=[];ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id){let p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);}}else if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);};
 const call=(method,params={})=>new Promise((resolve,reject)=>{let id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
 const js=async expression=>(await call("Runtime.evaluate",{expression,returnByValue:true})).result.value;
 await call("Runtime.enable");await call("Page.enable");await call("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:1,mobile:true});
 await call("Page.navigate",{url:file});for(let k=0;k<100;k++){if(await js("typeof Yijian!=='undefined' && document.readyState==='complete'"))break;await new Promise(r=>setTimeout(r,100));}
 const home=await js("({width:innerWidth,height:innerHeight,app:document.getElementById('app').getBoundingClientRect().width,overflow:document.documentElement.scrollWidth>innerWidth,nav:[...document.querySelectorAll('nav button')].every(x=>x.getBoundingClientRect().right<=innerWidth+1),canvas:document.getElementById('homeCube').width})");
 const snap=async name=>{const r=await call("Page.captureScreenshot",{format:"png",fromSurface:true});fs.writeFileSync(path.join(root,name),Buffer.from(r.data,"base64"));};
 await snap("home-390x844.png");
 await js("document.getElementById('start').click()");await new Promise(r=>setTimeout(r,180));let gameplay=await js("({visible:!document.getElementById('play').classList.contains('hidden'),progress:document.getElementById('progressText').textContent,canvas:document.getElementById('gameCube').width})");
 await js("document.getElementById('hint').click()");const hint=await js("document.getElementById('toast').textContent");
 await snap("game-390x844.png");
 await js("document.getElementById('back').click();document.querySelector('[data-action=collection]').click()");const collection=await js("({open:document.getElementById('modal').open,count:document.querySelectorAll('.item').length})");
 console.log(JSON.stringify({home,gameplay,hint,collection,errors}));
 if(!home.nav||home.overflow||!gameplay.visible||collection.count!==12||errors.length)process.exitCode=1;
 }finally{if(ws)ws.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
