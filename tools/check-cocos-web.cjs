const fs=require("node:fs"),path=require("node:path"),{spawn}=require("node:child_process");
(async()=>{
 const root=path.resolve(__dirname,'..'), url='http://127.0.0.1:5173/cocos-game/build/web-mobile/';
 const profile=path.join(root,'cocos-game','.qa-'+Date.now());fs.mkdirSync(profile,{recursive:true});
 const chrome=spawn("C:/Program Files/Google/Chrome/Application/chrome.exe",["--headless=new","--disable-gpu","--no-first-run","--remote-debugging-port=0","--user-data-dir="+profile,"about:blank"],{stdio:"ignore"});
 let ws;try{
 const portFile=path.join(profile,'DevToolsActivePort');
 for(let i=0;i<120&&!fs.existsSync(portFile);i++)await new Promise(r=>setTimeout(r,100));
 const port=fs.readFileSync(portFile,"utf8").split(/\r?\n/)[0];
 const tabs=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
 let seq=0,pending=new Map(),exceptions=[],consoleErrors=[],failed=[];
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);}}
 else if(m.method==='Runtime.exceptionThrown')exceptions.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
 else if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')consoleErrors.push(m.params.args.map(x=>x.value||x.description).join(' ').slice(0,350));
 else if(m.method==='Network.loadingFailed')failed.push(m.params.errorText)
 };
 const call=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
 const js=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true})).result.value;
 await call('Runtime.enable');await call('Page.enable');await call('Network.enable');
 await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
 await call('Page.navigate',{url});
 await new Promise(r=>setTimeout(r,12500));
 const page=await js("({title:document.title,ready:document.readyState,width:innerWidth,height:innerHeight,canvas:[...document.querySelectorAll('canvas')].map(c=>[c.width,c.height]),text:document.body?.innerText?.slice(0,200),resourceCount:performance.getEntriesByType('resource').length})");
 const shot=await call('Page.captureScreenshot',{format:'png',fromSurface:true});fs.writeFileSync(path.join(root,'cocos-game','p1-cocos-check.png'),Buffer.from(shot.data,'base64'));
 console.log(JSON.stringify({page,exceptions,consoleErrors,failed},null,2));
 if(exceptions.length||failed.length)process.exitCode=1;
 }finally{ws?.close();chrome.kill();}
})().catch(e=>{console.error(String(e));process.exitCode=1;});
