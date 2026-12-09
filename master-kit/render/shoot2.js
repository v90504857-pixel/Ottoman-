const fs=require('fs'); const path=require('path');
const {chromium}=require('/home/claude/.npm-global/lib/node_modules/playwright');
const dir=__dirname; const data=JSON.parse(fs.readFileSync(path.join(dir,'frames.json'),'utf8')); const outDir=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
const mw=process.argv[3]||3840, mh=process.argv[4]||2160;
fs.writeFileSync(path.join(dir,'page.html'),'<body style="margin:0;background:#000"><div id="w" style="width:1920px;height:1080px;position:relative;overflow:hidden"><img id="m" src="map.png" style="position:absolute;left:0;top:0;width:'+mw+'px;height:'+mh+'px;transform-origin:0 0;display:none"><div id="s" style="position:absolute;left:0;top:0"></div></div></body>');
await p.goto('file://'+path.join(dir,'page.html')); await p.waitForTimeout(600);
for(const d of data){ await p.evaluate((d)=>{const m=document.getElementById('m'); if(d.map){m.style.display='block'; m.style.transform='translate('+d.map.tx+'px,'+d.map.ty+'px) scale('+d.map.s+')';} else m.style.display='none'; document.getElementById('s').innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080" font-family="Poppins, Arial, sans-serif">'+d.svg+'</svg>';},d);
 await p.screenshot({path:outDir+'/'+String(d.f).padStart(6,'0')+'.png'}); }
await b.close();})();
