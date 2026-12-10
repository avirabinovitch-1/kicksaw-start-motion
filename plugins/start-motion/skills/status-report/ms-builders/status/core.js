/* Weekly status report core. Copied from James Forde's MS Weekly Status Report Builder
   (https://claude.ai/artifact/7VLzsSesVNSN2bMvD8giQ4, version 1796747747-a16e). Keep in step with it: see shared/ms-builders.json. */
const LOGO={word:[
 ['M3.35,26.167l11.221-7.845a1.66,1.66,0,1,1,2.011,2.64l-9.84,6.884L17.42,35.563a1.655,1.655,0,1,1-2.011,2.628L3.35,29.511v7.311a1.675,1.675,0,1,1-3.35,0V11.358a1.675,1.675,0,1,1,3.35,0Z',0,-2.137],
 ['M22.892,19.707a1.675,1.675,0,1,1,3.35,0v17.11a1.675,1.675,0,1,1-3.35,0Zm3.77-7.717a1.894,1.894,0,0,1-2.095,2.086,1.893,1.893,0,0,1-2.093-2.086A1.9,1.9,0,0,1,24.567,9.9a1.9,1.9,0,0,1,2.095,2.088',-0.449,-2.141],
 ['M46.733,21.758H36.675A1.468,1.468,0,0,0,35,23.428V33.45a1.467,1.467,0,0,0,1.675,1.667h10.05A1.466,1.466,0,0,0,48.4,33.45a1.675,1.675,0,1,1,3.35,0c0,3.17-1.834,5.006-5.025,5.006H36.675c-3.181,0-5.025-1.828-5.025-5.006V23.428c0-3.172,1.834-5.008,5.025-5.008h10.05c3.2,0,5.029,1.83,5.029,5.008a1.675,1.675,0,1,1-3.35,0,1.462,1.462,0,0,0-1.671-1.669',-0.633,-2.312],
 ['M59.962,26.167l11.221-7.839a1.659,1.659,0,1,1,2.009,2.64l-9.84,6.884L74.03,35.569A1.654,1.654,0,1,1,72.021,38.2l-12.059-8.68v7.311a1.675,1.675,0,1,1-3.35,0V11.358a1.675,1.675,0,1,1,3.35,0V26.167Z',-1.132,-2.137],
 ['M81.974,38.449a4.619,4.619,0,0,1-4.524-2.461c-1-1.962,1.968-3.588,2.973-1.625a1.52,1.52,0,0,0,1.551.749H92.232a1.466,1.466,0,0,0,1.675-1.667v-2.09a1.467,1.467,0,0,0-1.675-1.669H81.974c-3.183,0-5.025-1.828-5.025-5.008V23.428c0-3.172,1.834-5.008,5.025-5.008h9.463a4.616,4.616,0,0,1,4.522,2.461c1,1.962-1.968,3.588-2.973,1.625a1.52,1.52,0,0,0-1.549-.751H81.8a1.467,1.467,0,0,0-1.675,1.669v1.251A1.467,1.467,0,0,0,81.8,26.344H92.016c3.181,0,5.023,1.828,5.023,5.008v2.1c0,3.17-1.834,5.006-5.023,5.006l-10.042-.006Z',-1.539,-2.312],
 ['M118.683,29.689H106.539a1.467,1.467,0,0,0-1.675,1.669V33.45a1.466,1.466,0,0,0,1.675,1.667h12.142l0-5.428Zm-1.675-11.267c3.183,0,5.025,1.828,5.025,5.008V36.78a1.467,1.467,0,0,1-1.675,1.669h-13.82c-3.183,0-5.025-1.828-5.025-5.006V31.356c0-3.172,1.834-5.008,5.025-5.008h12.142v-2.92a1.467,1.467,0,0,0-1.675-1.669H106.958a1.511,1.511,0,0,0-1.549.751c-1,1.96-3.978.333-2.973-1.625a4.615,4.615,0,0,1,4.522-2.463h10.05Z',-2.03,-2.312],
 ['M146.895,32.769l4.731-13.521a1.669,1.669,0,1,1,3.142,1.127l-6.282,17.319a1.688,1.688,0,0,1-3.183,0l-4.772-13.606-4.774,13.606a1.686,1.686,0,0,1-3.181,0l-6.282-17.319a1.668,1.668,0,1,1,3.14-1.127l4.731,13.521,4.774-13.521a1.687,1.687,0,0,1,3.183,0l4.772,13.521Z',-2.523,-2.306]],
 blade:[
 ['M199.038,24.687l-16.032-22.7H151.884L183.005,47.1Z',-3.038,-1.983,'#10B0E6'],
 ['M167.606,25.15l15.4,22.41H152.046Z',-3.041,-2.446,'#0071B8'],
 ['M199.038,24.687l-16.032-22.7H151.884Z',-3.038,-1.983,'#44C7F4'],
 ['M183.251,47.56l-15.4-22.41-3.7,5.335Z',-3.283,-2.446,'#005485']],
 bgOp:[.16,.2,.12,.28]};
/* Official Kicksaw logo (kicksaw.com), 196 x 45.1. word = wordmark colour. */
function logoSvg(word,h){return '<svg class="ks-logo" viewBox="0 0 196 45.114" height="'+h+'" role="img" aria-label="Kicksaw"><g fill="'+word+'">'+LOGO.word.map(([d,x,y])=>'<path transform="translate('+x+' '+y+')" d="'+d+'"/>').join('')+'</g>'+LOGO.blade.map(([d,x,y,c])=>'<path transform="translate('+x+' '+y+')" fill="'+c+'" d="'+d+'"/>').join('')+'</svg>'}
/* The blade mark alone, large and faint, as the cover background (as on the Start Motion page). */
const COVER_SVG='<svg class="blades" viewBox="148.6 0 47.5 45.2" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">'+LOGO.blade.map(([d,x,y,c],i)=>'<path transform="translate('+x+' '+y+')" fill="'+c+'" opacity="'+LOGO.bgOp[i]+'" d="'+d+'"/>').join('')+'</svg>';

/* Weekly status report core: fields, list definitions, hours maths, HTML preview and PDF (pdf-lib). */
const META=[
 {g:'Report',id:'client',l:'Client name',ph:'[Client]',req:1},
 {g:'Report',id:'weekOf',l:'Week of',ph:'[Week of]',t:'date',req:1,hint:'The Monday of the week this report covers.'},
 {g:'Report',id:'preparedBy',l:'Prepared by',ph:'[Name]',req:1},
 {g:'Report',id:'termMonth',l:'Month of the term',ph:'[X]',t:'int',hint:'Such as 3, for month 3 of 12.'},
 {g:'Report',id:'termTotal',l:'Term length (months)',ph:'[12]',t:'int'},
 {g:'Hours',id:'allot',l:'Monthly allotment',ph:'[X]',t:'num',req:1,suf:'hours'},
 {g:'Hours',id:'used',l:'Hours used this month',ph:'[X]',t:'num',req:1,suf:'hours',hint:'From time tracking, as of the date below.'},
 {g:'Hours',id:'asOf',l:'Hours as of',ph:'[Date]',t:'date',hint:'Usually the Friday of the report week. Sets how much of the month has passed.'},
 {g:'Hours',id:'hoursNote',l:'Note on hours',ph:'',area:1,opt:1,hint:'Optional. Such as an overage request, or why hours are ahead or behind.'},
 {g:'Risks and decisions',id:'escalation',l:'Escalation needed',ph:'',area:1,opt:1,hint:'Leave blank for "None this period".'},
 {g:'Risks and decisions',id:'decided',l:'Decided this period',ph:'',area:1,opt:1,hint:'Decision, who decided, and when. Blank shows "None".'},
 {g:'Looking ahead',id:'board',l:'Work board link',ph:'',opt:1,hint:'Link to the Jira board. Shown as text in the PDF.'}
];
const LISTS={
 done:{t:'Completed this period',add:'Add completed item',cols:[
   {k:'key',l:'Ticket',w:.1,ph:'KEY-1',s:'k'},{k:'item',l:'Work item',w:.27,ph:'Work item',req:1,s:'b'},
   {k:'owner',l:'Owner',w:.13,ph:'Owner'},{k:'update',l:'What was delivered',w:.5,ph:'What was delivered and what it means for the client',area:1}]},
 prog:{t:'In progress',add:'Add item in progress',cols:[
   {k:'key',l:'Ticket',w:.1,ph:'KEY-2',s:'k'},{k:'item',l:'Work item',w:.27,ph:'Work item',req:1,s:'b'},
   {k:'owner',l:'Owner',w:.13,ph:'Owner'},{k:'update',l:'Where it stands',w:.5,ph:'Where it stands, with dates',area:1}]},
 risks:{t:'Risks and issues',add:'Add risk or issue',cols:[
   {k:'type',l:'Type',w:.1,opts:['Risk','Issue'],def:'Risk',s:'pill'},{k:'level',l:'Level',w:.08,opts:['High','Medium','Low'],def:'Medium',s:'lvl'},
   {k:'what',l:"What's happening and why it matters",w:.33,ph:'Such as access still outstanding, or holiday time off',req:1,area:1},
   {k:'next',l:'Next step',w:.2,ph:'Next step',area:1},{k:'owner',l:'Owner',w:.11,ph:'Owner',req:1},
   {k:'due',l:'Due',w:.08,t:'date'},{k:'status',l:'Status',w:.1,opts:['Open','Monitoring','Closed'],def:'Open',s:'pill'}]},
 acts:{t:'Open actions and decisions',add:'Add action or decision',grp:'party',cols:[
   {k:'party',l:'For',w:0,opts:['Client','Kicksaw'],def:'Client'},
   {k:'type',l:'Type',w:.1,opts:['Action','Decision'],def:'Action',s:'ghost'},
   {k:'what',l:'Action or decision needed',w:.36,ph:"What's needed, with Kicksaw's recommendation for a decision",req:1,area:1},
   {k:'owner',l:'Owner',w:.12,ph:'Owner',req:1},{k:'due',l:'Due',w:.09,t:'date'},
   {k:'impact',l:'If it slips',w:.23,ph:'Impact if it slips',area:1},{k:'status',l:'Status',w:.1,opts:['Open','Done'],def:'Open',s:'pill'}]},
 next:{t:'Upcoming work',sub:'In priority order',add:'Add upcoming item',order:1,cols:[
   {k:'key',l:'Ticket',w:.09,ph:'KEY-3',s:'k'},{k:'item',l:'Work item',w:.25,ph:'Work item',req:1,s:'b'},
   {k:'pri',l:'Priority',w:.09,opts:['High','Medium','Low'],def:'Medium',s:'lvl'},{k:'owner',l:'Owner',w:.12,ph:'Owner'},
   {k:'dep',l:'Next step or dependency',w:.29,ph:"Next step, or what it's waiting on",area:1},{k:'due',l:'Due',w:.09,t:'date',want:1}]},
 sess:{t:"Next week's sessions",add:'Add session',cols:[
   {k:'when',l:'Date and time',w:.16,t:'datetime'},{k:'name',l:'Session',w:.2,ph:'Session',req:1,s:'b'},
   {k:'agenda',l:'Agenda',w:.28,ph:'Topics',area:1},{k:'who',l:'Client attendees',w:.18,ph:'Names'},{k:'prep',l:'Prep or pre-reads',w:.18,ph:'Pre-reads'}]}
};
const LIST_ORDER=['done','prog','risks','acts','next','sess'];
const MFIELD=Object.fromEntries(META.map(f=>[f.id,f]));

/* ---------- formats ---------- */
const isoOk=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'')&&!isNaN(new Date(s+'T12:00:00'));
const pad2=n=>String(n).padStart(2,'0');
const toIso=d=>d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
const pDate=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const fDate=(s,short)=>isoOk(s)?pDate(s).toLocaleDateString('en-US',short?{month:'short',day:'numeric'}:{year:'numeric',month:'long',day:'numeric'}):s;
const fDT=s=>{if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s||''))return s||'';const d=new Date(s);return d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})+' · '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).replace(':00','').replace(' ','').toLowerCase()};
const num=s=>{const n=parseFloat(String(s??'').replace(/[^0-9.\-]/g,''));return isNaN(n)?null:n};
const r1=n=>Math.round(n*10)/10;
const fH=n=>n==null?'':(Number.isInteger(r1(n))?String(r1(n)):r1(n).toFixed(1));
const tz=()=>{try{return new Intl.DateTimeFormat('en-US',{timeZoneName:'short'}).formatToParts(new Date()).find(p=>p.type==='timeZoneName').value}catch(e){return ''}};

/* Hours maths: expected hours = allotment x share of the month passed. */
function hours(v){
  const A=num(v.allot),U=num(v.used);
  const asOf=isoOk(v.asOf)?v.asOf:isoOk(v.weekOf)?toIso(new Date(pDate(v.weekOf).getTime()+4*864e5)):null;
  let day=null,dim=null,el=null,E=null,pace=null,R=null;
  if(asOf){const d=pDate(asOf);dim=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();day=d.getDate();el=day/dim}
  if(A!=null&&el!=null)E=r1(A*el);
  if(A!=null&&U!=null)R=r1(A-U);
  if(A!=null&&U!=null&&E!=null){pace=U>A?'Over allotment':U>E*1.1+.5?'Running ahead':U<E*.9-.5?'Running behind':'On pace'}
  return {A,U,E,R,day,dim,el,pace,asOf,month:asOf?pDate(asOf).toLocaleDateString('en-US',{month:'long'}):null};
}
const PACE_NOTE={'On pace':'Hours are in line with how much of the month has passed.','Running ahead':'More hours used than expected for this point in the month. Raise any overage now, not at month end.','Running behind':'Fewer hours used than expected. Check for blocked work or missing priorities.','Over allotment':'Over the monthly allotment. Overage hours need written approval.'};

function issues(v){const out=[],err=(id,m)=>out.push({id,m,hard:1}),warn=(id,m)=>out.push({id,m});
  META.forEach(f=>{const s=String(v[f.id]??'').trim();if(!s)return;
    if(f.t==='date'&&!isoOk(s))err(f.id,'Pick a date from the calendar.');
    if((f.t==='num'||f.t==='int')&&(num(s)==null||num(s)<0))err(f.id,'Enter a number.');
    if(f.t==='int'&&num(s)!=null&&!Number.isInteger(num(s)))err(f.id,'Enter a whole number.')});
  const tm=num(v.termMonth),tt=num(v.termTotal);if(tm&&tt&&tm>tt)err('termMonth','The month of the term can\'t be after the last month.');
  if(isoOk(v.weekOf)&&pDate(v.weekOf).getDay()!==1)warn('weekOf','This isn\'t a Monday.');
  if(isoOk(v.asOf)&&isoOk(v.weekOf)){const a=pDate(v.asOf),w=pDate(v.weekOf);if(a<w||a-w>6*864e5)warn('asOf','This date falls outside the report week.')}
  const h=hours(v);if(h.pace==='Over allotment')warn('used','Over the allotment by '+fH(h.U-h.A)+' hours. Overage needs written approval: note it below.');
  else if(h.pace==='Running ahead'&&!String(v.hoursNote||'').trim())warn('hoursNote','Hours are running ahead. Add a note on what is driving it or an overage request.');
  LIST_ORDER.forEach(L=>(v[L]||[]).forEach((r,i)=>LISTS[L].cols.forEach(c=>{const s=String(r[c.k]??'').trim();
    if(c.req&&!s)out.push({id:L+'.'+i+'.'+c.k,m:c.l+' is blank.',list:L});
    if(c.want&&!s)out.push({id:L+'.'+i+'.'+c.k,m:'Every upcoming item needs a due date: when the client needs it.',list:L});})));
  return out}

/* ---------- HTML preview ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const chip=(t,id)=>'<span class="fill" data-f="'+esc(id)+'">'+esc(t)+'</span>';
const mv=(v,id)=>{const f=MFIELD[id],s=String(v[id]??'').trim();if(!s)return chip(f.ph,id);
  const t=f.t==='date'?fDate(s):s;return '<span class="val" data-f="'+id+'">'+esc(t)+'</span>'};
function cellText(c,r){const s=String(r[c.k]??'').trim();if(!s)return '';if(c.t==='date')return fDate(s,1);if(c.t==='datetime')return fDT(s);return s}
function renderHtml(v){
  const h=hours(v),A=h.A,U=h.U;
  const pct=A?Math.min(U||0,A*1.25)/(A*1.25)*100:0,mark=h.el!=null?h.el*100/1.25:null;
  let o='<header class="banner">'+COVER_SVG+'<div class="mark">'+logoSvg('#FFFFFF',30)+'</div>'+
   '<p class="eyebrow">'+mv(v,'client')+' · Managed services</p><h1>Weekly status report</h1>'+
   '<p class="meta"><span>Week of <b>'+mv(v,'weekOf')+'</b></span><span>Prepared by <b>'+mv(v,'preparedBy')+'</b>, Kicksaw</span>'+
   ((v.termMonth||v.termTotal)?'<span>Month <b>'+mv(v,'termMonth')+'</b> of <b>'+mv(v,'termTotal')+'</b></span>':'')+'</p></header><div class="body">';
  o+='<section class="hrs"><div class="hrs-top"><h2>Hours in '+(h.month?esc(h.month):chip('[Month]','asOf'))+'</h2>'+(h.pace?'<span class="pace p-'+h.pace.split(' ')[1].toLowerCase()+'">'+h.pace+'</span>':'')+'</div>'+
   '<div class="tiles"><div><small>Hours used</small><strong>'+(U!=null?fH(U):chip('[X]','used'))+'</strong><span> of '+(A!=null?fH(A):chip('[X]','allot'))+'</span></div>'+
   '<div><small>Expected by now</small><strong>'+(h.E!=null?fH(h.E):'—')+'</strong><span> hours</span></div>'+
   '<div><small>Month passed</small><strong>'+(h.el!=null?Math.round(h.el*100)+'%':'—')+'</strong><span>'+(h.day?' day '+h.day+' of '+h.dim:'')+'</span></div>'+
   '<div><small>Hours left</small><strong'+(h.R!=null&&h.R<0?' class="neg"':'')+'>'+(h.R!=null?fH(h.R):'—')+'</strong><span> hours</span></div></div>'+
   '<div class="hbar" role="img" aria-label="Hours used against the monthly allotment"><i style="width:'+pct+'%"></i><b class="cap" style="left:'+(100/1.25)+'%"></b>'+(mark!=null?'<b class="now" style="left:'+mark+'%"><em>Today</em></b>':'')+'</div>'+
   '<div class="legend"><span>Bar: hours used</span><span>Solid line: monthly allotment · Orange line: how much of the month has passed</span></div>'+
   '<p class="hnote">'+(h.pace?esc(PACE_NOTE[h.pace]):'')+(String(v.hoursNote||'').trim()?' '+esc(v.hoursNote.trim()):'')+'</p></section>';
  const tbl=(L,rows)=>{const D=LISTS[L],cols=D.cols.filter(c=>c.w);
    let t='<div class="scroll"><table class="stack"><thead><tr>'+(D.order?'<th>#</th>':'')+cols.map(c=>'<th>'+esc(c.l)+'</th>').join('')+'</tr></thead><tbody>';
    if(!rows.length)t+='<tr><td class="none" colspan="'+(cols.length+(D.order?1:0))+'">None this period.</td></tr>';
    let g=null;rows.forEach((r,i)=>{if(D.grp&&r[D.grp]!==g){g=r[D.grp];t+='<tr class="grp"><td colspan="'+cols.length+'">'+(g==='Client'?mv(v,'client'):esc(g))+'</td></tr>'}
      t+='<tr>'+(D.order?'<td class="k">'+(i+1)+'</td>':'')+cols.map(c=>{const s=cellText(c,r),id=L+'.'+r._i+'.'+c.k;
        if(!s)return '<td>'+(c.req||c.want?chip('['+(c.ph||c.l)+']',id):'')+'</td>';
        if(c.s==='pill')return '<td><span class="pill '+esc(s.toLowerCase())+'">'+esc(s)+'</span></td>';
        if(c.s==='ghost')return '<td><span class="pill ghost">'+esc(s)+'</span></td>';
        if(c.s==='lvl')return '<td><span class="lvl '+esc(s.toLowerCase())+'">'+esc(s)+'</span></td>';
        return '<td'+(c.s?' class="'+c.s+'"':'')+(c.t?' style="white-space:nowrap"':'')+'>'+esc(s)+'</td>'}).join('')+'</tr>'});
    return t+'</tbody></table></div>'};
  const rows=L=>{let a=(v[L]||[]).map((r,i)=>({...r,_i:i}));if(LISTS[L].grp)a=a.slice().sort((x,y)=>(x.party==='Kicksaw')-(y.party==='Kicksaw'));return a};
  o+='<section><h2>Completed and in progress</h2><h3>Completed this period</h3>'+tbl('done',rows('done'))+'<h3>In progress</h3>'+tbl('prog',rows('prog'))+'</section>';
  o+='<section><h2>Risks, actions and decisions</h2><h3>Risks and issues</h3>'+tbl('risks',rows('risks'))+
   '<div class="esc"><b>Escalation needed:</b> '+(String(v.escalation||'').trim()?esc(v.escalation):'None this period.')+'</div>'+
   '<h3>Open actions and decisions</h3>'+tbl('acts',rows('acts'))+'<p class="small"><b>Decided this period:</b> '+(String(v.decided||'').trim()?esc(v.decided):'None.')+'</p></section>';
  o+='<section><h2>Looking ahead</h2><h3>Upcoming work <small>In priority order</small></h3>'+tbl('next',rows('next'))+
   (String(v.board||'').trim()?'<p class="small"><b>Full work queue:</b> '+esc(v.board)+'</p>':'')+
   '<h3>Next week\'s sessions</h3>'+tbl('sess',rows('sess'))+'<p class="small">Times are '+esc(tz()||'local')+'. Agendas go out 24 hours before each session.</p></section>';
  return o+'</div><footer><span>'+mv(v,'client')+' × Kicksaw · Weekly status report</span><span>Confidential</span></footer>';
}

/* ---------- PDF (letter landscape) ---------- */
async function buildPdf(PDFLib,fontkit,fontsB64,v){
  const {PDFDocument,rgb,StandardFonts,pushGraphicsState,popGraphicsState,rectangle,clip,endPath}=PDFLib;
  const doc=await PDFDocument.create();
  const client=String(v.client||'').trim();
  doc.setTitle((client?client+' ':'')+'Weekly status report'+(isoOk(v.weekOf)?', week of '+fDate(v.weekOf):''));doc.setAuthor('Kicksaw');doc.setCreator('Kicksaw');
  let F,custom=false;
  if(fontkit&&fontsB64){try{doc.registerFontkit(fontkit);const e=async k=>doc.embedFont(Uint8Array.from(atob(fontsB64[k]),c=>c.charCodeAt(0)),{subset:false});
    F={body:await e('ss-reg'),semi:await e('ss-semi'),bold:await e('ss-bold'),hSemi:await e('in-semi'),hBold:await e('in-bold')};custom=true}catch(err){F=null}}
  if(!F){const h=await doc.embedFont(StandardFonts.Helvetica),hb=await doc.embedFont(StandardFonts.HelveticaBold);F={body:h,semi:hb,bold:hb,hSemi:hb,hBold:hb};
    if(buildPdf.metrics){const M=buildPdf.metrics,map={body:'ss-reg',semi:'ss-semi',bold:'ss-bold',hSemi:'in-semi',hBold:'in-bold'};for(const k in map){const real=F[k];F[k]=Object.assign(Object.create(real),{widthOfTextAtSize:(t,z)=>[...t].reduce((a,c)=>a+(M[map[k]][c]??.5),0)*z})}}}
  const hex=s=>rgb(parseInt(s.slice(1,3),16)/255,parseInt(s.slice(3,5),16)/255,parseInt(s.slice(5,7),16)/255);
  const C={navy:hex('#03355E'),blue:hex('#0071B9'),cyan:hex('#44C8F5'),orange:hex('#DD6443'),ink:hex('#343335'),ink2:hex('#414042'),muted:hex('#676668'),rule:hex('#DDE3E9'),tint:hex('#EEF6FB'),fill:hex('#FCEDE8'),fillink:hex('#9A3D23'),white:rgb(1,1,1),green:hex('#1F7A4A'),red:hex('#C2362B'),amber:hex('#B7791F'),grey:hex('#8A939C')};
  const W=792,H=612,MX=40,CW=W-2*MX,TOP=36,BOT=42;
  const pages=[];let page,y;const newPage=()=>{page=doc.addPage([W,H]);pages.push(page);y=TOP};const PY=t=>H-t;
  const safe=t=>custom?t:String(t).replace(/[^\x20-\x7E\xA0-\xFF–—‘’“”•…×·]/g,'');
  /* wrapping with optional chips: runs [{t,chip}] */
  function wrap(rs,base,width){const lines=[[]];let lw=0;const size=base.size;
    for(const r of rs){const font=r.chip?F.semi:(r.font||base.font),color=r.chip?C.fillink:(r.color||base.color);
      for(const tk of safe(r.t).split(/(\s+)/).filter(Boolean)){const sp=/^\s+$/.test(tk),t=sp?' ':tk;let w=font.widthOfTextAtSize(t,size);
        if(!sp&&w>width){let cut=t;while(cut.length>1&&font.widthOfTextAtSize(cut,size)>width)cut=cut.slice(0,-1);
          // hard-break very long tokens such as links
          let rest=t;while(rest.length){let c=rest;while(c.length>1&&lw+font.widthOfTextAtSize(c,size)>width)c=c.slice(0,-1);if(lw>0&&c.length<rest.length&&lw+font.widthOfTextAtSize(c,size)>width){lines.push([]);lw=0;continue}
            const cw=font.widthOfTextAtSize(c,size);lines[lines.length-1].push({t:c,w:cw,font,color,bg:r.chip});lw+=cw;rest=rest.slice(c.length);if(rest.length){lines.push([]);lw=0}}continue}
        if(!sp&&lw+w>width&&lines[lines.length-1].length){const L=lines[lines.length-1];while(L.length&&L[L.length-1].sp){lw-=L.pop().w}lines.push([]);lw=0}
        if(sp&&!lines[lines.length-1].length)continue;lines[lines.length-1].push({t,w,sp,font,color,bg:r.chip});lw+=w}}
    const L=lines[lines.length-1];while(L.length&&L[L.length-1].sp)L.pop();return lines}
  function drawLines(lines,x,top,size,lh,op){lines.forEach((L,i)=>{const base=top+i*lh+(lh-size)/2+size*.8;let cx=x;
    let j=0;while(j<L.length){if(L[j].bg){let k=j,w=0;while(k<L.length&&L[k].bg){w+=L[k].w;k++}const sx=x+L.slice(0,j).reduce((a,p)=>a+p.w,0);page.drawRectangle({x:sx-1.5,y:PY(base+size*.27),width:w+3,height:size*1.18,color:C.fill});j=k}else j++}
    for(const p of L){if(!p.sp)page.drawText(p.t,{x:cx,y:PY(base),size,font:p.font,color:p.color,opacity:op||1});cx+=p.w}})}
  const T=(rs,base,width)=>{if(typeof rs==='string')rs=[{t:rs}];const lines=wrap(rs,base,width);return {h:lines.length*base.lh,w:Math.max(0,...lines.map(L=>L.reduce((a,p)=>a+p.w,0))),draw:(x,t)=>drawLines(lines,x,t,base.size,base.lh,base.op)}};
  const P={font:F.body,size:9.5,lh:13.2,color:C.ink};
  const mr=id=>{const f=MFIELD[id],s=String(v[id]??'').trim();return s?{t:f.t==='date'?fDate(s):s}:{t:f.ph,chip:1}};
  const blocks=[];const add=b=>{blocks.push(b);return b};

  /* header band */
  newPage();
  const bandH=118;
  page.drawRectangle({x:0,y:PY(bandH),width:W,height:bandH,color:C.navy});
  {const bh=bandH*1.35,sc=bh/45.2,bx=W-47.5*sc*.8-148.6*sc,by=-bandH*.18;
   page.pushOperators(pushGraphicsState(),rectangle(0,PY(bandH),W,bandH),clip(),endPath());
   LOGO.blade.forEach(([d,x,yy,c],i)=>page.drawSvgPath(d,{x:bx+x*sc,y:PY(by+yy*sc),scale:sc,color:hex(c),opacity:LOGO.bgOp[i]}));page.pushOperators(popGraphicsState());}
  {const sc=20/45.114;LOGO.word.forEach(([d,x,yy])=>page.drawSvgPath(d,{x:MX+x*sc,y:PY(24+yy*sc),scale:sc,color:C.white}));LOGO.blade.forEach(([d,x,yy,c])=>page.drawSvgPath(d,{x:MX+x*sc,y:PY(24+yy*sc),scale:sc,color:hex(c)}))}
  T([mr('client'),{t:' · Managed services'}],{font:F.semi,size:10,lh:12,color:C.cyan},CW-200).draw(MX,54);
  page.drawText('Weekly status report',{x:MX,y:PY(68+24),size:26,font:F.hBold,color:C.white});
  {let mx=MX;const parts=[['Week of ',mr('weekOf')],['Prepared by ',mr('preparedBy'),', Kicksaw']];if(v.termMonth||v.termTotal)parts.push(['Month ',mr('termMonth'),' of ',mr('termTotal')]);
   parts.forEach(p=>{const rs=p.map((x,i)=>typeof x==='string'?{t:x,color:C.white,font:i?F.body:F.body}:{...x,font:F.semi,color:C.white});
     const t=T(rs,{font:F.body,size:9.5,lh:12,color:C.white,op:.85},400);t.draw(mx,99);mx+=t.w+22})}
  y=bandH+16;

  /* hours box */
  {const h=hours(v),pad=12,bw=CW,tiles=[['Hours used',h.U!=null?fH(h.U):null,' of '+(h.A!=null?fH(h.A):'[X]'),'used'],['Expected by now',h.E!=null?fH(h.E):'—',' hours'],['Month passed',h.el!=null?Math.round(h.el*100)+'%':'—',h.day?'  day '+h.day+' of '+h.dim:''],['Hours left',h.R!=null?fH(h.R):'—',' hours']];
   const boxH=pad+18+8+44+12+14+12+(h.pace?13:0)+(String(v.hoursNote||'').trim()?0:0);
   const noteT=T((h.pace?PACE_NOTE[h.pace]:'')+(String(v.hoursNote||'').trim()?' '+v.hoursNote.trim():''),{...P,size:9},bw-2*pad);
   const BH=pad+18+8+44+30+10+noteT.h+pad;
   page.drawRectangle({x:MX,y:PY(y+BH),width:bw,height:BH,color:C.tint,borderColor:C.rule,borderWidth:.8});page.drawRectangle({x:MX,y:PY(y+3),width:bw,height:3,color:C.navy});
   let t=y+pad+2;page.drawText(safe('Hours in '+(h.month||'[Month]')),{x:MX+pad,y:PY(t+13),size:14,font:F.hBold,color:C.navy});
   if(h.pace){const pc={'On pace':C.blue,'Running ahead':C.amber,'Running behind':C.grey,'Over allotment':C.red}[h.pace],tw=F.hSemi.widthOfTextAtSize(h.pace,8.5)+16;
     page.drawRectangle({x:MX+bw-pad-tw,y:PY(t+15),width:tw,height:15,color:C.white,borderColor:pc,borderWidth:1.2});page.drawText(h.pace,{x:MX+bw-pad-tw+8,y:PY(t+11),size:8.5,font:F.hSemi,color:pc})}
   t+=18+8;const g=8,tw=(bw-2*pad-3*g)/4;
   tiles.forEach(([lab,val,suf,id],i)=>{const x=MX+pad+i*(tw+g);page.drawRectangle({x,y:PY(t+44),width:tw,height:44,color:C.white,borderColor:C.rule,borderWidth:.8});
     page.drawText(lab,{x:x+10,y:PY(t+13),size:8,font:F.body,color:C.muted});
     if(val==null){T([{t:'[X]',chip:1}],{font:F.hBold,size:15,lh:18,color:C.navy},tw).draw(x+10,t+19)}else{const vc=i===3&&h.R<0?C.red:C.navy;page.drawText(val,{x:x+10,y:PY(t+35),size:17,font:F.hBold,color:vc});
       page.drawText(safe(suf),{x:x+12+F.hBold.widthOfTextAtSize(val,17),y:PY(t+35),size:8.5,font:F.body,color:C.muted})}});
   t+=44+16;const bx=MX+pad,bW=bw-2*pad,bH=12,scale=h.A?bW/(h.A*1.25):0;
   page.drawRectangle({x:bx,y:PY(t+bH),width:bW,height:bH,color:C.white,borderColor:C.rule,borderWidth:.8});
   if(h.A&&h.U!=null){const uw=Math.min(h.U,h.A*1.25)*scale;page.drawRectangle({x:bx,y:PY(t+bH),width:uw,height:bH,color:h.U>h.A?C.red:C.blue});
     const capx=bx+bW/1.25;page.drawLine({start:{x:capx,y:PY(t-3)},end:{x:capx,y:PY(t+bH+3)},thickness:1.4,color:C.navy})}
   if(h.el!=null){const mx2=bx+bW/1.25*h.el;page.drawLine({start:{x:mx2,y:PY(t-8)},end:{x:mx2,y:PY(t+bH+3)},thickness:1.6,color:C.orange});page.drawText('Today',{x:mx2+3,y:PY(t-2),size:7,font:F.hSemi,color:C.orange})}
   t+=bH+5;page.drawText('Bar: hours used.  Navy line: monthly allotment.  Orange line: how much of the month has passed.',{x:bx,y:PY(t+7),size:7.5,font:F.body,color:C.muted});
   t+=15;noteT.draw(MX+pad,t);y+=BH+4}

  /* blocks */
  const h2=s=>add({mt:18,h:16*1.15+5+2+9,keep:1,draw(t){page.drawText(s,{x:MX,y:PY(t+15),size:16,font:F.hBold,color:C.navy});page.drawRectangle({x:MX,y:PY(t+16*1.15+5+2),width:28,height:2,color:C.orange})}});
  const h3=(s,sub)=>add({mt:9,h:11*1.3+4,keep:1,draw(t){page.drawText(s,{x:MX,y:PY(t+11),size:11,font:F.hSemi,color:C.blue});if(sub)page.drawText(sub.toUpperCase(),{x:MX+F.hSemi.widthOfTextAtSize(s,11)+8,y:PY(t+10.5),size:7,font:F.hSemi,color:C.orange})}});
  const para=(rs,base=P,mt=4)=>{const t=T(rs,base,CW);add({mt,h:t.h+2,draw(tt){t.draw(MX,tt)}})};
  function note(lab,txt){const t=T([{t:lab+' ',font:F.bold},{t:txt}],P,CW-24);const hh=t.h+14;add({mt:6,h:hh,draw(tt){page.drawRectangle({x:MX,y:PY(tt+hh),width:CW,height:hh,color:C.tint});page.drawRectangle({x:MX,y:PY(tt+hh),width:2.6,height:hh,color:C.orange});t.draw(MX+12,tt+7)}})}
  const PILL={done:C.green,closed:C.green,open:C.orange,monitoring:C.blue,risk:C.navy,issue:C.red};
  function table(L){const D=LISTS[L],cols=D.cols.filter(c=>c.w);let rows=(v[L]||[]).map((r,i)=>({...r,_i:i}));if(D.grp)rows=rows.slice().sort((x,y)=>(x.party==='Kicksaw')-(y.party==='Kicksaw'));
    const ordW=D.order?.04:0,tot=cols.reduce((a,c)=>a+c.w,0)+ordW,cw=cols.map(c=>c.w/tot*CW),ow=ordW/tot*CW,pX=6,pY=5;
    const hh=8*1.3+2*pY;const head={h:hh,draw(t){page.drawRectangle({x:MX,y:PY(t+hh),width:CW,height:hh,color:C.navy});let x=MX;if(D.order){page.drawText('#',{x:x+pX,y:PY(t+pY+7.6),size:8,font:F.hSemi,color:C.white});x+=ow}
      cols.forEach((c,i)=>{page.drawText(c.l,{x:x+pX,y:PY(t+pY+7.6),size:8,font:F.hSemi,color:C.white});x+=cw[i]})}};
    add({mt:3,h:hh,keep:1,draw:head.draw});
    if(!rows.length){add({mt:0,h:22,draw(t){T('None this period.',{...P,color:C.muted},CW).draw(MX+pX,t+5);page.drawLine({start:{x:MX,y:PY(t+22)},end:{x:MX+CW,y:PY(t+22)},thickness:.7,color:C.rule})}});return}
    let g=null,zebra=0;rows.forEach((r,ri)=>{
      if(D.grp&&r[D.grp]!==g){g=r[D.grp];const lab=g==='Client'?[mr('client')]:[{t:g}];add({mt:0,h:18,keep:1,header:head,draw(t){T(lab,{font:F.hSemi,size:9,lh:11,color:C.blue},CW).draw(MX+pX,t+5)}});zebra=0}
      const cells=cols.map((c,i)=>{const s=cellText(c,r),wd=cw[i]-2*pX;
        if(!s)return (c.req||c.want)?T([{t:'['+(c.ph||c.l)+']',chip:1}],P,wd):{h:P.lh,draw(){}};
        if(c.s==='pill'||c.s==='ghost'){const col=c.s==='ghost'?C.blue:(PILL[s.toLowerCase()]||C.blue),tw=F.hSemi.widthOfTextAtSize(s.toUpperCase(),6.8)+10;
          return {h:13,draw(x,t){if(c.s==='ghost')page.drawRectangle({x,y:PY(t+12.5),width:tw,height:12,borderColor:col,borderWidth:.9});else page.drawRectangle({x,y:PY(t+12.5),width:tw,height:12,color:col});
            page.drawText(s.toUpperCase(),{x:x+5,y:PY(t+9.2),size:6.8,font:F.hSemi,color:c.s==='ghost'?col:C.white})}}}
        if(c.s==='lvl'){const col={high:C.red,medium:C.amber,low:C.grey}[s.toLowerCase()]||C.ink;return T([{t:s.toUpperCase(),font:F.hSemi,color:col}],{...P,size:7.8},wd)}
        const base=c.s==='k'?{...P,font:F.semi,color:C.navy}:c.s==='b'?{...P,font:F.semi}:P;return T(s,base,wd)});
      const rh=Math.max(...cells.map(c=>c.h))+2*pY,z=zebra++%2,last=ri===rows.length-1;
      add({mt:0,h:rh,keep:(ri===0||ri===rows.length-2)&&rows.length>1?1:0,header:head,draw(t){if(z)page.drawRectangle({x:MX,y:PY(t+rh),width:CW,height:rh,color:C.tint});
        page.drawLine({start:{x:MX,y:PY(t+rh)},end:{x:MX+CW,y:PY(t+rh)},thickness:.7,color:C.rule});let x=MX;
        if(D.order){page.drawText(String(ri+1),{x:x+pX,y:PY(t+pY+P.size*.95),size:P.size,font:F.semi,color:C.navy});x+=ow}
        cells.forEach((c,i)=>{c.draw(x+pX,t+pY);x+=cw[i]})}});
    });
  }
  h2('Completed and in progress');h3('Completed this period');table('done');h3('In progress');table('prog');
  h2('Risks, actions and decisions');h3('Risks and issues');table('risks');
  note('Escalation needed:',String(v.escalation||'').trim()||'None this period.');
  h3('Open actions and decisions');table('acts');para([{t:'Decided this period: ',font:F.bold},{t:String(v.decided||'').trim()||'None.'}],P,6);
  h2('Looking ahead');h3('Upcoming work','In priority order');table('next');
  if(String(v.board||'').trim())para([{t:'Full work queue: ',font:F.bold},{t:v.board.trim()}],P,5);
  h3("Next week's sessions");table('sess');para('Times are '+(tz()||'local')+'. Agendas go out 24 hours before each session.',{...P,size:8.5,color:C.muted},5);

  for(let i=0;i<blocks.length;i++){const b=blocks[i];let mt=y<=TOP+.5?0:b.mt;
    let need=b.h;if(b.keep){let j=i+1,acc=b.h;while(j<blocks.length){const n=blocks[j];acc+=n.mt+n.h;if(!n.keep)break;j++}need=acc}
    if(y+mt+need>H-BOT&&y>TOP+.5){newPage();mt=0;if(b.header&&!blocks[i-1]?.isHead&&b!==b.header){/* repeat table header */b.header.draw(y);y+=b.header.h}}
    y+=mt;b.draw(y);y+=b.h}
  const lt=(client?client+' × Kicksaw · ':'')+'Weekly status report'+(isoOk(v.weekOf)?' · Week of '+fDate(v.weekOf):'')+' · Confidential';
  pages.forEach((p,i)=>{const r='Page '+(i+1)+' of '+pages.length;p.drawText(safe(lt),{x:MX,y:22,size:7.5,font:F.hSemi,color:C.muted});p.drawText(r,{x:W-MX-F.hSemi.widthOfTextAtSize(r,7.5),y:22,size:7.5,font:F.hSemi,color:C.muted})});
  return {bytes:await doc.save(),custom,pages:pages.length};
}
if(typeof module!=='undefined')module.exports={META,LISTS,LIST_ORDER,hours,issues,renderHtml,buildPdf,isoOk,fDate};
