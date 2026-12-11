#!/usr/bin/env python3
"""0.2.1: the page's main button makes the PDF, saves it to the client's Drive folder and downloads a copy.
Applies to both builder page templates in shared/ms-builders. Run once from the repo root; then run sync-agents.py."""
import re, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent / 'plugins/start-motion/shared/ms-builders'

NEW_JS = r"""  /* Make the PDF: build it here, save it to the client's Drive folder (Google Drive connector, the folder Claude found), download a copy, and note it on the page so Claude can report it. */
  let mcpP=null;try{mcpP=(window.claude&&typeof window.claude.use==='function')?window.claude.use('mcp'):null}catch(e){}
  const SAVE=(pre.pdf&&typeof pre.pdf==='object')?pre.pdf:{};
  const PDOC=DOC.replace(/^drafts\//,'pdfs/');
  const b64=u=>{let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
  const hhmm=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0')};
  let madeHere=0;
  const doneEl=$('#done');
  function showDone(parts){doneEl.textContent='';parts.forEach(p=>{if(typeof p==='string'){doneEl.appendChild(document.createTextNode(p));return}
    const a=document.createElement('a');a.textContent=p.t;a.href=p.href;a.target='_blank';a.rel='noopener';doneEl.appendChild(a)});doneEl.hidden=!parts.length}
  const DRIVE_MSG={needs_reauth:'Google Drive needs reconnecting in claude.ai Settings, Connectors.',server_not_connected:'Google Drive isn\'t connected. Check claude.ai Settings, Connectors.',
    selection_required:'Choose which Google Drive to use when claude.ai asks, then press Make the PDF again.',approval_required:'Saving to Drive needs your OK. Press Make the PDF again and choose Allow.',
    not_in_manifest:'Saving to Drive is turned off for this page.',blocked_by_policy:'Saving to Drive isn\'t available for this page.',held_export:'Saving to Drive isn\'t available for this page.',
    not_granted:'Saving to Drive isn\'t available in this view.',capability_disabled:'Saving to Drive isn\'t available in this view.'};
  async function toDrive(bytes,name){
    if(!SAVE.folderId)return{skip:'No Drive folder was set for this page, so it wasn\'t saved to Drive.'};
    let m=null;try{m=mcpP?await Promise.race([mcpP,new Promise(r=>setTimeout(()=>r(null),15000))]):null}catch(e){m=null}
    if(!m)return{skip:'Saving to Drive isn\'t available in this view.'};
    let file=null;try{const lt=await m.listTools();if(lt&&lt.fileArgs)file={$file:{data:new Blob([bytes],{type:'application/pdf'}),name:name,type:'application/pdf'}}}catch(e){}
    try{const res=await m.callTool('Google Drive','create_file',{title:name,parentId:String(SAVE.folderId),base64Content:file||b64(bytes),contentMimeType:'application/pdf',disableConversionToGoogleType:true});
      const p=(res&&res.payload&&typeof res.payload==='object')?res.payload:{};const f=(p.file&&typeof p.file==='object')?p.file:p;
      const id=typeof f.id==='string'?f.id:'';const link=(typeof f.webViewLink==='string'&&f.webViewLink.startsWith('https://'))?f.webViewLink:(id?'https://drive.google.com/file/d/'+encodeURIComponent(id)+'/view':'');
      return{ok:true,id:id,link:link}}
    catch(e){const c=e&&e.code;
      if(c==='tool_error')return{fail:'Drive refused the file'+(e.message&&e.message.length<160&&!/^\s*[{[]/.test(e.message)?': '+e.message:'.')};
      if(c==='server_unavailable'||c==='upstream_error'||c==='cancelled'||c==='response_too_large')return{fail:'Drive didn\'t answer. The PDF may already be in the folder; check it before pressing again.'};
      return{fail:DRIVE_MSG[c]||'Couldn\'t save to Drive.'}}}
  async function notePdf(rec){if(!pdb||!pdbReady)return;try{const s=await pdb.doc(PDOC).get();const prev=s.exists&&s.data()&&Array.isArray(s.data().files)?s.data().files:[];
    await pdb.doc(PDOC).set({files:prev.concat([rec]).slice(-20)})}catch(e){}}
  async function makePdf(){
    pdfBtn.disabled=true;msg('Making your PDF…');showDone([]);
    try{
      await getLibs();if(!window.PDFLib)throw new Error('lib');
      const r=await buildPdf(window.PDFLib,window.fontkit||null,fonts,v);
      let name=PDFNAME();if(madeHere)name=name.replace(/\.pdf$/,' '+hhmm()+'.pdf');
      const font=r.custom?'':' It used a standard font because the brand fonts didn\'t load.';
      msg('Saving to Drive…');
      const d=await toDrive(r.bytes,name);
      let dlNote='';const dl=dlP?await dlP.catch(()=>null):null;
      if(dl){try{await dl.save({filename:name,data:new Blob([r.bytes],{type:'application/pdf'})});dlNote=' A copy downloaded.'}
        catch(e){const c=e&&e.code;dlNote=c==='declined'?' Download skipped.':c==='rate_limited'?' A download prompt is already open.':''}}
      madeHere++;
      if(d.ok){await notePdf({name:name,link:d.link,id:d.id,pages:r.pages,at:new Date().toISOString()});
        msg('');showDone(['PDF saved to '+(SAVE.folderName?SAVE.folderName:'the client\'s Drive folder')+': '+name+' ('+r.pages+' pages). ',...(d.link?[{t:'Open in Drive',href:d.link}]:[]),dlNote+font])}
      else{await notePdf({name:name,link:'',pages:r.pages,at:new Date().toISOString(),drive:'not saved'});
        msg('');showDone([(d.fail||d.skip)+(dlNote?dlNote+' Add it to the client\'s Drive folder, or ask Claude in the chat to make the PDF.':' Ask Claude in the chat to make the PDF, or open this page on claude.ai in a browser.')+font])}
    }catch(e){msg(e&&String(e.message).includes('http')||e&&e.message==='lib'?'Couldn\'t load the PDF library. Check your connection and try again.':'Couldn\'t build the PDF. Try again.');libs=null}
    finally{pdfBtn.disabled=false}
  }
"""
DONE_CSS = ".done{flex-basis:100%;font:500 13.5px Inter,sans-serif;color:#fff;background:rgba(68,200,245,.18);border:1px solid rgba(68,200,245,.5);padding:8px 12px;border-radius:4px}.done a{color:#fff;font-weight:600}\n"
NAMES = {
 'charter': "  const PDFNAME=()=>{const c=String(v.client||'').trim().replace(/[^\\p{L}\\p{N} ._-]/gu,'');return (c?c+' ':'')+'Kicksaw Managed Services - Service Charter'+(String(v.version||'').trim()?' v'+String(v.version).trim().replace(/[^0-9A-Za-z.]/g,''):'')+'.pdf'};\n",
 'status': "  const PDFNAME=()=>{const c=String(v.client||'').trim().replace(/[^\\p{L}\\p{N} ._-]/gu,'');return (c?c+' ':'')+'Weekly Status Report'+(isoOk(v.weekOf)?' '+v.weekOf:'')+'.pdf'};\n",
}
SEARCH = {
 'charter': ('and a button downloads it as a paginated PDF.', 'and a Make the PDF button saves it as a paginated PDF to the client\'s Drive folder and downloads a copy.'),
 'status': ('A button downloads it as a landscape PDF.', 'A Make the PDF button saves it as a landscape PDF to the client\'s Drive folder and downloads a copy.'),
}
for kind in ('charter','status'):
    p = ROOT/kind/'page.template.html'; s = p.read_text(); o = s
    if 'id="done"' in s: print(kind,'already patched'); continue
    s = s.replace('id="b-pdf" type="button">Download PDF</button>','id="b-pdf" type="button">Make the PDF</button>',1)
    s = s.replace('id="d-go" type="button">Download anyway</button>','id="d-go" type="button">Make it anyway</button>',1)
    s = s.replace('<div class="msg" id="msg" role="status"></div>','<div class="msg" id="msg" role="status"></div>\n  <div class="done" id="done" role="status" hidden></div>',1)
    s = s.replace('.msg:empty{display:none}\n','.msg:empty{display:none}\n'+DONE_CSS,1)
    s = s.replace(' before downloading: ',' before making the PDF: ',1)
    a,b = SEARCH[kind]; s = s.replace(a,b,1)
    m = re.search(r"\n  async function makePdf\(\)\{.*?\n(?=  pdfBtn\.addEventListener\('click')", s, re.S)
    if not m: sys.exit(kind+': makePdf not found')
    s = s[:m.start()] + '\n' + NAMES[kind] + NEW_JS + s[m.end():]
    if kind=='charter':
        s=s.replace('    const parts=[];if(b.length)parts.push(',"    const parts=[];const open=NOTES.filter((n,i)=>!(noteAuto(n)||(v.__checks||{})[i]));if(open.length)parts.push(open.length+(open.length===1?' item under Check before sending isn\\'t':' items under Check before sending aren\\'t')+' ticked yet.');\n    if(b.length)parts.push(",1)
    for need in ['Make the PDF</button>','Make it anyway','id="done"','.done{','before making the PDF','PDFNAME','toDrive', b]:
        if need not in s: sys.exit(kind+': missing '+need)
    p.write_text(s); print(kind,'patched', len(o), '->', len(s))
