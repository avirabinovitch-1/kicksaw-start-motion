#!/usr/bin/env node
/* Renders a builder's PDF outside the browser.
   node build-pdf.js <charter|status> <values.json> <out.pdf>
   values.json is the builder's prefill block: {"values":{...},"sources":{...}}.
   Needs pdf-lib and @pdf-lib/fontkit (npm i pdf-lib @pdf-lib/fontkit). */
const fs=require('fs'),path=require('path');
const [kind,valuesPath,out]=process.argv.slice(2);
if(!kind||!valuesPath||!out){console.error('usage: build-pdf.js <charter|status> <values.json> <out.pdf>');process.exit(2)}
const req=m=>{try{return require(m)}catch(e){return require(path.join(process.cwd(),'node_modules',m))}};
const PDFLib=req('pdf-lib'),fontkit=req('@pdf-lib/fontkit');
global.atob=global.atob||(s=>Buffer.from(s,'base64').toString('binary'));
const root=path.join(__dirname,'..');
const core=require(path.join(root,kind,'core.js'));
const fonts=JSON.parse(fs.readFileSync(path.join(root,'fonts.json'),'utf8'));
const pre=JSON.parse(fs.readFileSync(valuesPath,'utf8'));
let v={};
if(core.FIELDS)core.FIELDS.forEach(f=>{v[f.id]=core.normalize(f,(pre.values||{})[f.id]??f.def??'')});
else{v=JSON.parse(JSON.stringify(pre.values||{}));(core.LIST_ORDER||[]).forEach(L=>{if(!Array.isArray(v[L]))v[L]=[]})}
(async()=>{
  const hard=core.issues(v).filter(i=>i.hard);
  if(hard.length){console.error('Fix before building: '+hard.map(i=>i.id+' ('+i.m+')').join('; '));process.exit(3)}
  const r=await core.buildPdf(PDFLib,fontkit,fonts,v);
  fs.writeFileSync(out,r.bytes);
  console.log(JSON.stringify({pdf:out,pages:r.pages,brandFonts:r.custom}));
})().catch(e=>{console.error(e.stack||e);process.exit(1)});
