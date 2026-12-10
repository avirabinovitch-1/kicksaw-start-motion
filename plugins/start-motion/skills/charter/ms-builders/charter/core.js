/* Charter core: fields, content model, HTML preview and PDF builder (pdf-lib).
   Copied from James Forde's Service Charter Builder (https://claude.ai/artifact/8hNR7tckLZj4SaRKLGRrkF,
   version 1796762300-1a7b). Keep in step with it: see shared/ms-builders.json. */
const FIELDS=[
 {g:'Engagement',id:'client',l:'Client name',ph:'[Client]'},
 {g:'Engagement',id:'date',l:'Charter date',ph:'[Date]',t:'date'},
 {g:'Engagement',id:'version',l:'Version',ph:'[Version]',def:'1.0',t:'ver'},
 {g:'Contract',id:'hours',l:'Monthly hours',ph:'[X]',t:'int',hint:'The usual month. Use the field below if some months differ.'},
 {g:'Contract',id:'ramp',l:'Months that differ (optional)',ph:'',opt:1,area:1,max:200,hint:'Only if the contract ramps, such as a heavier first month. Written as a sentence.'},
 {g:'Contract',id:'start',l:'Start date',ph:'[Start date]',t:'date'},
 {g:'Contract',id:'end',l:'End date',ph:'[End date]',t:'date'},
 {g:'Contract',id:'fee',l:'Monthly fee',ph:'[Fee]',t:'money'},
 {g:'Contract',id:'rate',l:'Hourly rate',ph:'[hourly rate]',t:'money'},
 {g:'Contract',id:'overage',l:'Overage rate (per hour)',ph:'[overage rate]',t:'money'},
 {g:'Contract',id:'billing',l:'Billing',ph:'[Monthly / quarterly]',opts:['Monthly','Quarterly']},
 {g:'Contract',id:'invoiced',l:'Invoiced',ph:'[in advance / in arrears]',opts:['in advance','in arrears']},
 {g:'Contract',id:'rollover',l:'Unused hours',ph:'[Rollover terms]',opts:["Unused hours don't roll over.","Up to 20% of unused hours roll over to the next month, capped at your monthly allotment."]},
 {g:'Contract',id:'renewal',l:'Renewal',ph:'[Renewal type]',opts:['Renews automatically','Ends unless renewed']},
 {g:'Contract',id:'renewTerm',l:'Auto-renews for',ph:'[X months]',t:'months',hint:'Only used when the contract renews automatically.'},
 {g:'Contract',id:'notice',l:'Renewal notice by',ph:'[Date]',t:'date',hint:'Automatic renewal: the last day to give notice. Otherwise: the date to renew by to keep the same team.'},
 {g:'People',id:'dm',l:'Client decision maker',ph:'[Name]',t:'name'},
 {g:'People',id:'d2d',l:'Client day-to-day contact',ph:'[Name]',t:'name'},
 {g:'People',id:'fa',l:'Kicksaw functional architect',ph:'[Name]',t:'name'},
 {g:'People',id:'cons',l:'Kicksaw consultants',ph:'[Names]',t:'name',hint:'Separate names with commas.'},
 {g:'People',id:'dev',l:'Developer or specialist',ph:'[Name or TBD]',t:'name',sug:['As needed','TBD']},
 {g:'People',id:'esc',l:'Kicksaw escalation point',ph:'[Name]',t:'name'},
 {g:'People',id:'acct',l:'Account contact (if assigned)',ph:'[Name]',t:'name',sug:['Not assigned']},
 {g:'Ways of working',id:'scope',l:'Scope from the SOW or order form',ph:'[Scope from the SOW]',area:1,max:240,hint:'One sentence in the client\'s terms. Replaces the example scope bullet.'},
 {g:'Ways of working',id:'cycle',l:'Planning cycle',ph:'[month / two-week cycle]',opts:['month','two-week cycle']},
 {g:'Ways of working',id:'checkin',l:'Planning check-in',ph:'[Weekly / every two weeks]',opts:['Weekly','Every two weeks']},
 {g:'Ways of working',id:'statusDay',l:'Status report goes out every',ph:'[day]',opts:['Monday','Tuesday','Wednesday','Thursday','Friday']},
 {g:'Ways of working',id:'review',l:'Service review',ph:'[Monthly / quarterly / twice a year]',opts:['Monthly','Quarterly','Twice a year, before renewal']},
 {g:'Ways of working',id:'intake',l:'Intake channel',ph:'[intake channel]',sug:['the Kicksaw Jira service desk','the client\'s Jira project','the shared Slack channel'],hint:'Reads after "Send every new request through…"'},
 {g:'Ways of working',id:'chat',l:'Day-to-day chat',ph:'[Slack / Teams / email]',opts:['Slack','Teams','email']},
 {g:'Ways of working',id:'hoursTz',l:'Business hours and time zone',ph:'[business hours, time zone]',t:'bhours'},
 {g:'Ways of working',id:'systems',l:'Systems we need access to',ph:'[systems]',sug:['Salesforce production and sandboxes','Salesforce production, sandboxes and connected apps']}
];
const FMAP=Object.fromEntries(FIELDS.map(f=>[f.id,f]));
/* Stored values: dates as YYYY-MM-DD, money and counts as plain numbers. */
const isoOk=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(new Date(s+'T12:00:00'));
const pad2=n=>String(n).padStart(2,'0');
const toIso=d=>d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
function normalize(f,raw){const s=String(raw??'').trim();if(!s||!f)return s;
  if(f.t==='date'){if(isoOk(s))return s;const d=new Date(s);return isNaN(d)?s:toIso(d)}
  if(f.t==='money'){const n=s.replace(/[^0-9.\-]/g,'');return n&&!isNaN(+n)?String(+n):s}
  if(f.t==='int'||f.t==='months'){const m=s.match(/\d+(\.\d+)?/);return m?m[0]:s}
  return s}
function fmtVal(f,s){if(!f)return s;
  if(f.t==='date'&&isoOk(s)){const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}
  if(f.t==='money'&&s!==''&&!isNaN(+s))return '$'+(+s).toLocaleString('en-US',{minimumFractionDigits:+s%1?2:0,maximumFractionDigits:2});
  if(f.t==='months'&&/^\d+$/.test(s))return s+(s==='1'?' month':' months');
  return s}
function issues(v){const out=[],g=id=>String(v[id]??'').trim(),err=(id,m)=>out.push({id,m,hard:1}),warn=(id,m)=>out.push({id,m});
  FIELDS.forEach(f=>{const s=g(f.id);if(!s)return;
    if(f.t==='date'&&!isoOk(s))err(f.id,'Pick a date from the calendar.');
    if(f.t==='money'&&(isNaN(+s)||+s<=0))err(f.id,'Enter an amount in dollars, above zero.');
    if(f.t==='int'&&!(/^\d+$/.test(s)&&+s>=1&&+s<=744))err(f.id,'Enter whole hours between 1 and 744.');
    if(f.t==='months'&&!(/^\d+$/.test(s)&&+s>=1&&+s<=60))err(f.id,'Enter whole months between 1 and 60.');
    if(f.t==='name'&&/[@\d]/.test(s)&&!/^(TBD|As needed)$/i.test(s))warn(f.id,'Use names here, not emails or numbers.');
    if(f.max&&s.length>f.max)warn(f.id,'Keep this under '+f.max+' characters so it reads as one bullet ('+s.length+' now).');
    if(f.t==='bhours'&&!/^\d{1,2}(:\d{2})?(am|pm) to \d{1,2}(:\d{2})?(am|pm) [A-Z]{2,4}$/.test(s))err(f.id,'Pick a start time, end time and time zone.');
    if(f.t==='ver'&&!/^\d+(\.\d+)*$/.test(s))err(f.id,'Use a number such as 1.0 or 1.1.');});
  const S=g('start'),E=g('end'),N=g('notice');
  if(isoOk(S)&&isoOk(E)&&E<=S)err('end','The end date must be after the start date.');
  if(isoOk(N)&&isoOk(E)&&N>E)err('notice','The notice date must be on or before the end date.');
  if(isoOk(N)&&isoOk(S)&&N<S)err('notice','The notice date must be after the start date.');
  const F=+g('fee'),Hh=+g('hours'),R=+g('rate');
  if(F>0&&Hh>0&&R>0&&Math.abs(F-Hh*R)>.5)warn('fee','This doesn\'t equal '+Hh+' hours × '+fmtVal(FMAP.rate,String(R))+' = '+fmtVal(FMAP.fee,String(Hh*R))+'. Check the order form.');
  if(/^Up to 20%/.test(g('rollover'))&&Hh>0&&Hh<100)warn('rollover','The 20% rollover applies to contracts of 100+ hours a month. This one is '+Hh+'.');
  const O=+g('overage');if(O>0&&R>0&&O<R)warn('overage','This is below the hourly rate. Check the order form.');
  return out}

/* Content model. Text uses {field} tokens and **bold**. */
function model(v){
  const has=id=>!!(v[id]&&String(v[id]).trim());
  const chatWord=has('chat')?(v.chat==='email'?'email':v.chat):null;
  return {sections:[
  {h:'How managed services works',b:[
    {p:'You get {hours} hours each month to spend on your priorities.'+(has('ramp')?' {ramp}':'')+' Unlike a fixed project, priorities can change. We keep working with you to decide what matters most, and spend your hours on that.'},
    {card:'What we do',items:[
      has('scope')?'{scope}':'{scope}, e.g. Salesforce administration, enhancements, configuration, reporting, user support, small builds',
      'Plan, build, test and release changes in priority order',
      'Recommend improvements as we learn your business',
      'Keep you informed every week on progress, risks and hours used']},
    {h3:'Priorities can change'},
    {p:"You can add, drop or reorder priorities at any time. That's the point of managed services. Each change does cost some ramp-up time, though, so the more often priorities change, the less gets finished."},
    {h3:'How we plan capacity and use hours'},
    {ul:['At the start of each {cycle}, we agree your top priorities and plan the hours against them.',
      'Hours count when our team works on your requests: planning, building, testing, meetings and support.',
      'Going over your monthly hours needs your approval first.',
      "Your monthly commitment stays the same whether or not the hours are used. If we can't reach you, or don't have priorities from you, we can't put those hours to work."]}
  ]},
  {h:'Getting the most from your investment',b:[
    {p:"We do our best work when you're closely involved. Here's what we need from you, and the most common reasons hours go to waste."},
    {h3:'What we need from you'},
    {ul:['**One decision maker** who understands your business priorities and can make the call when requests compete.',
      '**Clear priorities**, kept up to date at each planning check-in.',
      '**Timely access** to systems, data, environments and the people who know the process.',
      '**Materials when we need them:** examples, sample data, documents and sign-offs.',
      '**Quick responses and testing**, so finished work can be accepted and released.']},
    {h3:'Common pitfalls to avoid'},
    {table:['Pitfall','What happens'],w:[.38,.62],rows:[
      ['No clear priorities',"We can't plan, and your hours aren't spent on what matters most"],
      ['Several stakeholders giving competing direction','Work stalls or gets redone. One decision maker avoids this'],
      ['Changing priorities often','Each switch costs ramp-up time, so less gets finished'],
      ['Slow replies, rescheduled meetings, missing access',"Work waits, and the month's hours go unused"],
      ["Time off on either side that isn't planned for",'Hours pile up late in the month or go unused. Tell us about vacations early so we can plan around them'],
      ['Testing or acceptance delayed',"Finished work can't be released, and hours go into following up"]]}
  ]},
  {h:'Working together',b:[
    {h3:"Who's who"},
    {table:['Role','Kicksaw','Client'],w:[.56,.22,.22],rows:[
      ['Decision maker: sets priorities and approves overages','','{dm}'],
      ['Day-to-day contact: submits and accepts requests','','{d2d}'],
      ['Functional architect: leads solution design, recommends improvements and owns delivery of your priorities','{fa}',''],
      ['Consultants: build, test, release and support your Salesforce day to day','{cons}',''],
      ['Developer or specialist, as needed: code, integrations or specialist work','{dev}',''],
      ['Escalation point: your senior Kicksaw contact for concerns','{esc}',''],
      ['Account contact, if assigned: contract, renewal and new work','{acct}','']]},
    {h3:'How to request work'},
    {p:"Send every new request through {intake}. Please don't email requests to individuals. Requests in the intake channel are tracked with their priority, estimate, status and acceptance, so you can always see where things stand. Mark urgent issues \"urgent\" in {intake}."},
    {h3:'What to expect from us'},
    {p:'We work Monday to Friday during {hoursTz}, excluding agreed holidays. These are typical response targets, not guarantees of completion: delivery timing depends on priority, your monthly hours, scope, your inputs, third parties and approvals.'},
    {table:['Type of request','Typical response'],w:[.42,.58],rows:[
      ['Urgent: a production or business process is disrupted with no practical workaround','Acknowledged the same business day, with daily updates until resolved'],
      ['Normal request','Acknowledged within 24 business hours, with weekly updates until resolved'],
      ['Planned enhancement','Acknowledged within 48 business hours, then estimated, prioritized and scheduled through the backlog. No delivery date until scope, hours and your inputs are confirmed']]},
    {note:'The clock starts once we have the information, access and approvals we need, and pauses while we wait on you or a third party. Not included: 24/7 support, vendor or platform outages, net-new implementations, and work beyond your monthly hours unless separately agreed.'},
    {h3:'How we stay in touch'},
    {table:['What','When','Who'],w:[.3,.32,.38],rows:[
      ['Priority and planning check-in','{checkin}','Decision maker, day-to-day contact, Kicksaw team'],
      ['Weekly status report','Every {statusDay}','From your Kicksaw team'],
      ['Demos of finished work','When work is ready for review','Day-to-day contact and users'],
      ['Service review','{review}','Sponsor, decision maker, escalation point, account contact'],
      ['Day-to-day questions','Business hours, in {chat}','Everyone']]},
    {h3:'Your weekly status report'},
    {status:[['Hours','Hours used against hours expected for how far into the month we are.'],
      ['Completed and in progress',"What was finished this week and what's underway."],
      ['Risks, actions and decisions',"What could get in the way, and what's needed from whom."],
      ['Looking ahead',"Upcoming work in priority order with due dates, and next week's sessions."]]}
  ]},
  {h:'Your contract',newpage:1,together:1,b:[
    {p:'This is a plain-language summary of what you signed. Your SOW, order form and MSA are the binding documents; if anything here differs, they take precedence.'},
    {table:['Term','Your contract'],w:[.26,.74],rows:[
      ['Start and end date','{start} to {end}'],
      ['Monthly hours','{hours} hours a month'+(has('ramp')?'. {ramp}':'')],
      ['Monthly fee','{fee}, equal to about {hours} hours at {rate}'],
      ['Billing','{billing}, invoiced {invoiced}'],
      ['Going over your hours','Only with written approval from {dm}. Overage hours are billed at {overage} an hour, and only for hours used'],
      ['Unused hours','{rollover}'],
      ['Renewal',v.renewal==='Ends unless renewed'?'Your contract ends on {end}. To keep the same team without a break, renew by {notice}':v.renewal==='Renews automatically'?'Your contract renews automatically for {renewTerm} unless you give notice by {notice}':'{renewal}. Renew, or give notice, by {notice}'],
      ['Larger changes','Work well beyond your monthly hours is scoped and agreed in advance as a change order']]},
    {note:'**Overages and change orders.** Overages cover small extra needs in a month: if we expect to need more hours, we\'ll tell you how many and ask first. If you approve 10 extra hours and we use 7.5, you pay for 7.5. A bigger piece of work is scoped separately and agreed as a change order before we start.'}
  ]},
  {h:'Ready to start',tight:1,b:[
    {p:'We start work once these are in place:'},
    {check:['Decision maker and day-to-day contact named','Access granted to {systems}',
      (chatWord?'Intake and '+chatWord+' channels set up, with the right people added':'Intake and {chat} channels set up, with the right people added'),
      'Recurring planning check-in booked','Status report recipients confirmed','This charter acknowledged']}
  ]},
  {h:'Acknowledgement',tight:1,b:[
    {ack:["Please reply to the email or message this charter came with to confirm you've read it and understand how managed services works, what we need from you, and your contract terms.",
      "If we haven't heard back, we'll take five minutes on our first call to walk through it together and answer any questions."]}
  ]}
 ]};
}

/* Text runs: {t, k:'txt'|'b'|'val'|'blank'} */
function runs(str,v){
  const out=[];
  String(str).split(/(\*\*[^*]+\*\*|\{[a-zA-Z0-9]+\})/).forEach(s=>{
    if(!s)return;
    if(s.startsWith('**'))out.push({t:s.slice(2,-2),k:'b'});
    else if(/^\{[a-zA-Z0-9]+\}$/.test(s)){const id=s.slice(1,-1),val=fmtVal(FMAP[id],(v[id]||'').toString().trim());
      out.push(val?{t:val,k:'val',id}:{t:(FMAP[id]||{}).ph||s,k:'blank',id});}
    else out.push({t:s,k:'txt'});
  });
  return out;
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rh(str,v){return runs(str,v).map(r=>r.k==='b'?'<b>'+esc(r.t)+'</b>':r.k==='val'?'<span class="val" data-f="'+r.id+'">'+esc(r.t)+'</span>':r.k==='blank'?'<span class="fill" data-f="'+r.id+'">'+esc(r.t)+'</span>':esc(r.t)).join('');}

function usedFields(v){ // every field the content references, for these values
  const all=new Set();const m=model(v||{});
  const walk=x=>{if(typeof x==='string'){(x.match(/\{([a-zA-Z0-9]+)\}/g)||[]).forEach(t=>all.add(t.slice(1,-1)))}else if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object')Object.values(x).forEach(walk)};
  walk(m);['client','date','version','hours','start','end','billing','notice','chat','renewal'].forEach(i=>all.add(i));return all;
}
const noticeLabel=v=>v.renewal==='Ends unless renewed'?'Renew by':'Renewal notice by';
function renderHtml(v){
  const m=model(v);const f=id=>rh('{'+id+'}',v);
  let h='<header class="cover">'+COVER_SVG+'<div class="mark">'+logoSvg('#FFFFFF',34)+'</div><h1>Kicksaw Managed Services - Service Charter</h1><div class="rule"></div>'+
   '<p class="sub">How we\'ll work together, how to get the most from your hours, and what your contract includes.</p>'+
   '<div class="meta"><span>Prepared for <b>'+f('client')+'</b></span><span>Version <b>'+f('version')+'</b></span><span>Date <b>'+f('date')+'</b></span></div></header>'+
   '<div class="glance"><div><small>Monthly hours</small><strong>'+f('hours')+' hours</strong></div><div><small>Term</small><strong>'+f('start')+' to '+f('end')+'</strong></div><div><small>Billing</small><strong>'+f('billing')+'</strong></div><div><small>'+noticeLabel(v)+'</small><strong>'+f('notice')+'</strong></div></div>'+
   '<div class="body"><p class="intro">'+rh('This charter covers how Kicksaw managed services works for {client}, how to get the most from your hours, how we\'ll work together, and what your contract includes. Please confirm you\'ve read it before we begin.',v)+'</p>';
  for(const s of m.sections){
    h+='<section'+(s.newpage?' class="newpage"':'')+'><h2>'+esc(s.h)+'</h2>';
    for(const b of s.b){
      if(b.p)h+='<p>'+rh(b.p,v)+'</p>';
      else if(b.h3)h+='<h3>'+esc(b.h3)+'</h3>';
      else if(b.ul)h+='<ul>'+b.ul.map(i=>'<li>'+rh(i,v)+'</li>').join('')+'</ul>';
      else if(b.card)h+='<div class="card"><h3>'+esc(b.card)+'</h3><ul>'+b.items.map(i=>'<li>'+rh(i,v)+'</li>').join('')+'</ul></div>';
      else if(b.table)h+='<table class="stack"><thead><tr>'+b.table.map(c=>'<th>'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+b.rows.map(r=>'<tr>'+r.map(c=>'<td>'+rh(c,v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
      else if(b.note)h+='<div class="note">'+rh(b.note,v)+'</div>';
      else if(b.status)h+='<ol class="status s4">'+b.status.map(([t,d])=>'<li><b>'+esc(t)+'</b>'+esc(d)+'</li>').join('')+'</ol>';
      else if(b.check)h+='<ul class="check">'+b.check.map(i=>'<li>'+rh(i,v)+'</li>').join('')+'</ul>';
      else if(b.ack)h+='<div class="ack"><p>'+rh(b.ack[0],v)+'</p><p class="small">'+rh(b.ack[1],v)+'</p></div>';
    }
    h+='</section>';
  }
  return h+'</div><footer><span>'+f('client')+' · Kicksaw Managed Services - Service Charter</span><span>Confidential</span></footer>';
}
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

/* ---------- PDF ---------- */
async function buildPdf(PDFLib,fontkit,fontsB64,v){
  const {PDFDocument,rgb,StandardFonts}=PDFLib;
  const doc=await PDFDocument.create();
  doc.setTitle(((v.client||'').trim()?v.client.trim()+' ':'')+'Kicksaw Managed Services - Service Charter');doc.setAuthor('Kicksaw');doc.setCreator('Kicksaw');
  let F,custom=false;
  if(fontkit&&fontsB64){
    try{doc.registerFontkit(fontkit);const e=async k=>doc.embedFont(Uint8Array.from(atob(fontsB64[k]),c=>c.charCodeAt(0)),{subset:false});
      F={body:await e('ss-reg'),semi:await e('ss-semi'),bold:await e('ss-bold'),hSemi:await e('in-semi'),hBold:await e('in-bold')};custom=true;
    }catch(err){F=null}
  }
  if(!F){const h=await doc.embedFont(StandardFonts.Helvetica),hb=await doc.embedFont(StandardFonts.HelveticaBold);F={body:h,semi:hb,bold:hb,hSemi:hb,hBold:hb};
    if(buildPdf.metrics){const M=buildPdf.metrics,wrapF=(f,k)=>({widthOfTextAtSize:(t,z)=>[...t].reduce((a,c)=>a+(M[k][c]??.5),0)*z,_f:f});
      const map={body:'ss-reg',semi:'ss-semi',bold:'ss-bold',hSemi:'in-semi',hBold:'in-bold'};for(const k in map){const real=F[k];F[k]=Object.assign(Object.create(real),wrapF(real,map[k]))}}}
  const hex=s=>rgb(parseInt(s.slice(1,3),16)/255,parseInt(s.slice(3,5),16)/255,parseInt(s.slice(5,7),16)/255);
  const C={navy:hex('#03355E'),blue:hex('#0071B9'),cyan:hex('#44C8F5'),orange:hex('#DD6443'),ink:hex('#343335'),ink2:hex('#414042'),muted:hex('#676668'),rule:hex('#DDE3E9'),tint:hex('#EEF6FB'),fill:hex('#FCEDE8'),fillink:hex('#9A3D23'),white:rgb(1,1,1),mid:hex('#2A8FD0')};
  const W=612,H=792,MX=51,CW=W-2*MX,TOP=45,BOT=54;
  const pages=[];let page,y;
  const newPage=()=>{page=doc.addPage([W,H]);pages.push(page);y=TOP;};
  const PY=t=>H-t;

  /* rich text wrapping */
  function styleOf(r,base){
    if(r.k==='b')return {font:base.boldFont||F.bold,color:base.color};
    if(r.k==='blank')return {font:F.semi,color:C.fillink,bg:true};
    if(r.k==='val')return {font:base.valFont||base.font,color:base.color};
    return {font:base.font,color:base.color};
  }
  function wrap(str,base,width){
    const rs=typeof str==='string'?runs(str,v):str;const size=base.size;
    const lines=[[]];let lw=0;
    for(const r of rs){const st=styleOf(r,base);
      const toks=r.t.split(/(\s+)/).filter(Boolean);
      for(const tk of toks){const isSp=/^\s+$/.test(tk);const t=isSp?' ':tk;
        const tw=st.font.widthOfTextAtSize(t,size);
        if(!isSp&&lw+tw>width&&lines[lines.length-1].length){
          const L=lines[lines.length-1];while(L.length&&L[L.length-1].sp){lw-=L.pop().w}
          lines.push([]);lw=0;}
        if(isSp&&!lines[lines.length-1].length)continue;
        lines[lines.length-1].push({t,w:tw,sp:isSp,...st});lw+=tw;
      }}
    const L=lines[lines.length-1];while(L.length&&L[L.length-1].sp)L.pop();
    return lines;
  }
  function drawLines(lines,x,top,size,lh,opacity){
    lines.forEach((L,i)=>{let cx=x;const base=top+i*lh+(lh-size)/2+size*.8;
      // chip backgrounds: merge contiguous bg pieces
      let j=0;while(j<L.length){if(L[j].bg){let k=j,w=0;while(k<L.length&&L[k].bg){w+=L[k].w;k++}
          let sx=x+L.slice(0,j).reduce((a,p)=>a+p.w,0);
          page.drawRectangle({x:sx-1.6,y:PY(base+size*.27),width:w+3.2,height:size*1.18,color:C.fill});j=k}else j++}
      for(const p of L){if(!p.sp)page.drawText(p.t,{x:cx,y:PY(base),size,font:p.font,color:p.color,opacity:opacity||1});cx+=p.w;}
    });
  }
  const text=(str,base,width)=>{const lines=wrap(str,base,width);return {lines,h:lines.length*base.lh,draw:(x,t)=>drawLines(lines,x,t,base.size,base.lh,base.opacity)}};

  const P={font:F.body,size:10.5,lh:15.2,color:C.ink};
  const blocks=[];const add=b=>{blocks.push(b);return b};

  /* --- block builders --- */
  const h2=(s,opt)=>{const z=opt.size||19;return add({mt:opt.mt??27,h:z*1.15+6+2.2+(z<19?8:11),keep:1,brk:opt.newpage&&!opt.together,draw(t){page.drawText(s,{x:MX,y:PY(t+z*.95),size:z,font:F.hBold,color:C.navy});page.drawRectangle({x:MX,y:PY(t+z*1.15+6+2.2),width:32,height:2.2,color:C.orange})}})};
  const h3=s=>add({mt:15,h:11.5*1.3+5,keep:1,draw(t){page.drawText(s,{x:MX,y:PY(t+11.5*1.02),size:11.5,font:F.hSemi,color:C.navy})}});
  const para=(s,base=P,mt=0,keep=0)=>{const T=text(s,base,CW);add({mt,keep,h:T.h+6,draw(t){T.draw(MX,t)}})};
  const bullets=(items,x0,width,list)=>items.map((s,i)=>{const T=text(s,P,width-13);const b={mt:i?3:0,h:T.h+(i===items.length-1?6:0),draw(t){page.drawCircle({x:x0+4,y:PY(t+P.lh/2+.4),size:1.7,color:C.blue});T.draw(x0+13,t)}};return list?b:add(b)});
  function card(title,items){const pad=13,its=bullets(items,MX+pad,CW-2*pad,true);
    const side=(t0,t1)=>{page.drawLine({start:{x:MX,y:PY(t0)},end:{x:MX,y:PY(t1)},thickness:.8,color:C.rule});page.drawLine({start:{x:MX+CW,y:PY(t0)},end:{x:MX+CW,y:PY(t1)},thickness:.8,color:C.rule})};
    const th=3+pad+11.5*1.3+6;
    add({mt:6,h:th,keep:1,draw(t){page.drawRectangle({x:MX,y:PY(t+3),width:CW,height:3,color:C.blue});side(t+3,t+th);page.drawText(title,{x:MX+pad,y:PY(t+3+pad+11.5*1.02),size:11.5,font:F.hSemi,color:C.navy})}});
    its.forEach((b,i)=>{const last=i===its.length-1,h=b.h+(last?pad-4:0);
      add({mt:b.mt,h:h+(last?8:0),keep:i===0||i===its.length-2?1:0,draw(t){side(t-b.mt,t+h);b.draw(t);if(last)page.drawLine({start:{x:MX,y:PY(t+h)},end:{x:MX+CW,y:PY(t+h)},thickness:.8,color:C.rule})}})});
  }
  function table(head,w,rows,tight){
    const pX=8.5,pY=tight?4.8:6.2,cs={font:F.body,size:9.75,lh:13.4,color:C.ink},c0={font:F.semi,size:9.75,lh:13.4,color:C.navy,valFont:F.semi,boldFont:F.bold};
    const cw=w.map(f=>f*CW);
    const hh=8.5*1.3+2*pY;
    const header={h:hh,draw(t){page.drawRectangle({x:MX,y:PY(t+hh),width:CW,height:hh,color:C.navy});let x=MX;head.forEach((c,i)=>{page.drawText(c,{x:x+pX,y:PY(t+pY+8.5*.95),size:8.5,font:F.hSemi,color:C.white});x+=cw[i]})}};
    add({mt:4,h:hh,keep:1,draw:header.draw});
    rows.forEach((r,ri)=>{const cells=r.map((c,i)=>text(c,i?cs:c0,cw[i]-2*pX));const rhh=Math.max(...cells.map(c=>c.h))+2*pY;
      add({mt:0,keep:(ri===0||ri===rows.length-2)&&rows.length>1?1:0,h:rhh+(ri===rows.length-1?8:0),header,draw(t){if(ri%2)page.drawRectangle({x:MX,y:PY(t+rhh),width:CW,height:rhh,color:C.tint});
        page.drawLine({start:{x:MX,y:PY(t+rhh)},end:{x:MX+CW,y:PY(t+rhh)},thickness:.7,color:C.rule});
        let x=MX;cells.forEach((c,i)=>{c.draw(x+pX,t+pY);x+=cw[i]})}});});
  }
  function note(s,tight){const T=text(s,{...P,size:10,lh:14.4},CW-26);const h=T.h+18;add({mt:tight?2:6,h:h+(tight?2:8),draw(t){page.drawRectangle({x:MX,y:PY(t+h),width:CW,height:h,color:C.tint});page.drawRectangle({x:MX,y:PY(t+h),width:2.4,height:h,color:C.cyan});T.draw(MX+13,t+9)}})}
  function status(items){const g=8.5,bw=(CW-3*g)/4,pad=10;
    const cells=items.map(([a,b])=>({a:text(a,{font:F.hSemi,size:10.5,lh:13,color:C.navy},bw-2*pad),b:text(b,{font:F.body,size:9.5,lh:13.2,color:C.ink},bw-2*pad)}));
    const h=Math.max(...cells.map(c=>c.a.h+3+c.b.h))+2*pad;
    add({mt:4,h:h+8,draw(t){cells.forEach((c,i)=>{const x=MX+i*(bw+g);page.drawRectangle({x,y:PY(t+h),width:bw,height:h,color:C.tint});c.a.draw(x+pad,t+pad);c.b.draw(x+pad,t+pad+c.a.h+3)})}})}
  function check(items){const g=20,cw=(CW-g)/2,half=Math.ceil(items.length/2);
    const T=items.map(s=>text(s,P,cw-19));const colH=c=>c.reduce((a,x)=>a+x.h+4,0);
    const cols=[T.slice(0,half),T.slice(half)];const h=Math.max(...cols.map(colH));
    add({mt:2,h:h+4,keep:1,draw(t){cols.forEach((col,ci)=>{let yy=t;const x=MX+ci*(cw+g);col.forEach(c=>{page.drawRectangle({x,y:PY(yy+2.5+11),width:11,height:11,borderColor:C.blue,borderWidth:1.4});c.draw(x+19,yy);yy+=c.h+4})})}})}
  function ack(a,b){const pad=13;const A=text(a,P,CW-2*pad-4),B=text(b,{...P,size:10,lh:14.4,color:C.muted},CW-2*pad-4);const h=pad+A.h+4+B.h+pad-2;
    add({mt:4,h,draw(t){page.drawRectangle({x:MX,y:PY(t+h),width:CW,height:h,color:C.tint,borderColor:C.rule,borderWidth:.8});page.drawRectangle({x:MX,y:PY(t+h),width:3.4,height:h,color:C.orange});A.draw(MX+pad+4,t+pad);B.draw(MX+pad+4,t+pad+A.h+4)}})}

  /* --- cover (page 1, drawn directly) --- */
  newPage();y=0;
  const title=text('Kicksaw Managed Services - Service Charter',{font:F.hBold,size:34,lh:36,color:C.white},CW-60);
  const sub=text("How we'll work together, how to get the most from your hours, and what your contract includes.",{font:F.body,size:12.5,lh:18,color:C.white,opacity:.85},340);
  const metaY=45+16+85+title.h+12+3+12+sub.h+24;
  const bandH=metaY+12+34;
  page.drawRectangle({x:0,y:PY(bandH),width:W,height:bandH,color:C.navy});
  // background: the blade mark, large and faint, bleeding off the right edge
  { const bh=bandH*1.18,sc=bh/45.2,bx=W-47.5*sc*.78-148.6*sc,by=-bandH*.09;
    const {pushGraphicsState,popGraphicsState,rectangle,clip,endPath}=PDFLib;
    page.pushOperators(pushGraphicsState(),rectangle(0,PY(bandH),W,bandH),clip(),endPath());
    LOGO.blade.forEach(([d,x,y,c],i)=>page.drawSvgPath(d,{x:bx+x*sc,y:PY(by+y*sc),scale:sc,color:hex(c),opacity:LOGO.bgOp[i]}));
    page.pushOperators(popGraphicsState()); }
  // logo
  { const sc=26/45.114;LOGO.word.forEach(([d,x,y])=>page.drawSvgPath(d,{x:MX+x*sc,y:PY(42+y*sc),scale:sc,color:C.white}));
    LOGO.blade.forEach(([d,x,y,c])=>page.drawSvgPath(d,{x:MX+x*sc,y:PY(42+y*sc),scale:sc,color:hex(c)})); }
  let ty=45+16+85;title.draw(MX,ty);ty+=title.h+12;
  page.drawRectangle({x:MX,y:PY(ty+3),width:46,height:3,color:C.orange});ty+=3+12;
  sub.draw(MX,ty);
  // meta line
  let mx=MX;const mY=metaY;const mBase={font:F.body,size:9.5,lh:12,color:C.white};
  [['Prepared for ','{client}'],['Version ','{version}'],['Date ','{date}']].forEach(([lab,tok])=>{
    page.drawText(lab,{x:mx,y:PY(mY+9.5*.8),size:9.5,font:F.body,color:C.white,opacity:.72});mx+=F.body.widthOfTextAtSize(lab,9.5);
    const L=wrap(tok,{...mBase,font:F.semi,valFont:F.semi},300);drawLines(L,mx,mY-(12-9.5)/2,9.5,12);mx+=L[0].reduce((a,p)=>a+p.w,0)+22;});
  // glance strip
  const gW=W/4,gcells=[['Monthly hours','{hours} hours'],['Term','{start} to {end}'],['Billing','{billing}'],[noticeLabel(v),'{notice}']].map(([a,b],i)=>{const pl=i?17:MX;return {a,pl,T:text(b,{font:F.hSemi,size:13,lh:16,color:C.navy,valFont:F.hSemi},gW-pl-14)}});
  const gH=14+11+4+Math.max(...gcells.map(c=>c.T.h))+14;
  gcells.forEach((c,i)=>{const x=i*gW;if(i)page.drawLine({start:{x,y:PY(bandH)},end:{x,y:PY(bandH+gH)},thickness:.8,color:C.rule});
    page.drawText(c.a,{x:x+c.pl,y:PY(bandH+14+8.5),size:8.5,font:F.body,color:C.muted});c.T.draw(x+c.pl,bandH+14+11+4)});
  page.drawLine({start:{x:0,y:PY(bandH+gH)},end:{x:W,y:PY(bandH+gH)},thickness:.8,color:C.rule});
  y=bandH+gH+25;
  const intro=text('This charter covers how Kicksaw managed services works for {client}, how to get the most from your hours, how we\'ll work together, and what your contract includes. Please confirm you\'ve read it before we begin.',{font:F.body,size:12,lh:17.5,color:C.ink2},CW);
  intro.draw(MX,y);y+=intro.h+4;

  /* --- body blocks --- */
  const m=model(v);
  for(const s of m.sections){
    const start=blocks.length;h2(s.h,{mt:s.tight?11:27,size:s.tight?15:19,newpage:s.newpage,together:s.together});
    for(const b of s.b){
      if(b.p)para(b.p,P,0,s.tight?1:0);else if(b.h3)h3(b.h3);else if(b.ul)bullets(b.ul,MX,CW);else if(b.card)card(b.card,b.items);
      else if(b.table)table(b.table,b.w,b.rows,s.newpage);else if(b.note)note(b.note,s.newpage);else if(b.status)status(b.status);
      else if(b.check)check(b.check);else if(b.ack)ack(b.ack[0],b.ack[1]);
    }
    if(s.together)for(let k=start;k<blocks.length-1;k++)blocks[k].keep=1;
  }
  // the last two sections stay together with the page they land on
  const limit=()=>H-BOT;
  for(let i=0;i<blocks.length;i++){const b=blocks[i];
    if(b.brk&&y>TOP+1)newPage();
    let mt=y<=TOP+.5?0:b.mt;
    let need=b.h;if(b.keep){let j=i+1,acc=b.h;while(j<blocks.length){const n=blocks[j];acc+=n.mt+n.h;if(!n.keep)break;j++}need=acc}
    if(buildPdf.debug)console.log(i,Math.round(y),Math.round(mt),Math.round(need),b.keep||0);
    if(y+mt+need>limit()&&y>TOP+.5){newPage();mt=0;if(b.header&&!b.keep){b.header.draw(y);y+=b.header.h}}
    y+=mt;b.draw(y);y+=b.h;
  }
  // footers
  const client=(v.client||'').trim();const lt=(client?client+' · ':'')+'Kicksaw Managed Services - Service Charter · Confidential';
  pages.forEach((p,i)=>{if(!i)return;const r='Page '+(i+1)+' of '+pages.length;
    p.drawText(lt,{x:MX,y:26,size:7.5,font:F.hSemi,color:C.muted});
    p.drawText(r,{x:W-MX-F.hSemi.widthOfTextAtSize(r,7.5),y:26,size:7.5,font:F.hSemi,color:C.muted});});
  return {bytes:await doc.save(),custom,pages:pages.length};
}
if(typeof module!=='undefined')module.exports={FIELDS,model,runs,renderHtml,buildPdf,usedFields,normalize,fmtVal,issues};
