'use strict';
const main=document.querySelector('#main');
const stageById=id=>workshop.stages.find(s=>s.id===id);
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const limited=(value,max=1200)=>typeof value==='string'?value.slice(0,max):'';
const clamp=(v,min,max,fallback)=>Number.isFinite(Number(v))?Math.min(max,Math.max(min,Number(v))):fallback;
const freshState=()=>({names:['','',''],sheets:Array.from({length:3},()=>({intention:'',heard:'',changed:''})),done:[],last:'remember',clocks:{},active:null,visit:0,specimen:0,large:false,reveals:{},stress:0,sandbox:{name:'Your toast shop',line:'A useful promise goes here.',font:'sans',palette:0,size:52}});
let storageAvailable=true;
function loadState(){
  const base=freshState();
  try{
    const raw=JSON.parse(localStorage.getItem('fnf-session-v1')||'null');
    if(!raw||typeof raw!=='object')return base;
    base.names=base.names.map((_,i)=>limited(raw.names?.[i],32));
    base.sheets=base.sheets.map((sheet,i)=>Object.fromEntries(Object.keys(sheet).map(k=>[k,limited(raw.sheets?.[i]?.[k])])));
    base.done=[...new Set(Array.isArray(raw.done)?raw.done.filter(id=>stageById(id)):[])];
    base.last=stageById(raw.last)?raw.last:base.last;
    base.visit=raw.visit===1?1:0;
    base.specimen=Math.floor(clamp(raw.specimen,0,2,0));
    base.large=raw.large===true;
    base.stress=Math.floor(clamp(raw.stress,0,3,0));
    if(raw.reveals&&typeof raw.reveals==='object')for(const [key,value]of Object.entries(raw.reveals))if(value===true&&/^(specimen-[0-2]|voice-example)$/.test(key))base.reveals[key]=true;
    const d=raw.sandbox||{};
    base.sandbox={name:limited(d.name,32)||base.sandbox.name,line:limited(d.line,90)||base.sandbox.line,font:['sans','serif','mono'].includes(d.font)?d.font:'sans',palette:Math.floor(clamp(d.palette,0,3,0)),size:Math.floor(clamp(d.size,32,80,52))};
    for(const s of workshop.stages){
      const t=raw.clocks?.[s.id];
      if(!t||typeof t!=='object')continue;
      const remaining=Math.floor(clamp(t.remaining,0,7200,s.minutes*60));
      const deadline=Number.isFinite(t.deadline)&&t.deadline>0&&t.deadline<=Date.now()+7200000?t.deadline:0;
      base.clocks[s.id]={remaining,deadline:raw.active===s.id?deadline:0};
    }
    base.active=stageById(raw.active)&&base.clocks[raw.active]?.deadline?raw.active:null;
    return base;
  }catch{storageAvailable=false;return base;}
}
let state=loadState();
let toastTimeout;
function persist(){
  try{localStorage.setItem('fnf-session-v1',JSON.stringify(state));storageAvailable=true;}
  catch{storageAvailable=false;}
  const el=document.querySelector('#storage-message');
  if(el)el.textContent=storageAvailable?'Saved only in this browser. Export a copy before you leave.':'Saving is unavailable. Keep notes on paper or export before leaving this page.';
}
function toast(text){const el=document.querySelector('#toast');el.textContent=text;el.classList.add('visible');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.classList.remove('visible'),4500);}
function person(i){return state.names[i]||'Person '+(i+1);}
function route(){const [name,id]=location.hash.slice(1).split('/');return{name:name||'home',id};}
function clockFor(id){return state.clocks[id]||(state.clocks[id]={remaining:stageById(id).minutes*60,deadline:0});}
function remaining(t){return t.deadline?Math.max(0,Math.ceil((t.deadline-Date.now())/1000)):t.remaining;}
function clockText(seconds){return Math.floor(seconds/60).toString().padStart(2,'0')+':'+(seconds%60).toString().padStart(2,'0');}
function pauseClock(){
  if(!state.active)return;
  const t=clockFor(state.active);t.remaining=remaining(t);t.deadline=0;state.active=null;persist();
}
function toggleClock(id){
  const t=clockFor(id);
  if(state.active===id&&t.deadline){pauseClock();}
  else{pauseClock();if(t.remaining<=0){toast('This timer has finished. Add a minute or reset it whenever you are ready.');return;}t.deadline=Date.now()+t.remaining*1000;state.active=id;persist();}
  paintClock();
}
function adjustClock(id,reset=false){
  const t=clockFor(id);
  if(reset){pauseClock();t.remaining=stageById(id).minutes*60;t.deadline=0;}
  else{const seconds=Math.min(7200,remaining(t)+60);t.remaining=seconds;if(t.deadline)t.deadline=Date.now()+seconds*1000;}
  persist();paintClock();
}
function paintClock(){
  if(state.active){
    const t=clockFor(state.active);
    if(t.deadline&&remaining(t)===0){t.remaining=0;t.deadline=0;state.active=null;persist();toast('Time is up. Finish the thought; move on when you are ready.');}
  }
  const {name,id}=route();if(name!=='session'||!stageById(id))return;
  const t=clockFor(id),seconds=remaining(t),display=document.querySelector('#clock-display'),toggle=document.querySelector('#clock-toggle'),status=document.querySelector('#clock-status');
  if(display)display.textContent=clockText(seconds);
  if(toggle)toggle.textContent=t.deadline?'Pause timer':seconds===0?'Timer finished':seconds<stageById(id).minutes*60?'Resume timer':'Start timer';
  if(status)status.textContent=seconds===0?'Time is up. Continue when ready.':t.deadline?'Timer running. You decide when to move on.':'Optional. Start when everyone is ready.';
}
function art(){return '<svg class="session-art" viewBox="0 0 660 230" aria-hidden="true" focusable="false"><rect width="660" height="230" fill="#e6e8e0"/><g stroke="#b7c0b1" stroke-width=".6"><path d="M0 57.5h660M0 115h660M0 172.5h660M55 0v230M110 0v230M165 0v230M220 0v230M275 0v230M330 0v230M385 0v230M440 0v230M495 0v230M550 0v230M605 0v230"/></g><circle cx="110" cy="115" r="78" fill="#c64930"/><path d="M110 37a78 78 0 0 1 0 156Z" fill="#e3b65e"/><circle cx="110" cy="115" r="28" fill="#e6e8e0"/><path d="M256 37h148v156H256z" fill="#3a5147"/><circle cx="330" cy="115" r="53" fill="#a6bfc3"/><circle cx="330" cy="115" r="19" fill="#e6e8e0"/><path d="m471 193 79-156 79 156Z" fill="#e3b65e"/><circle cx="550" cy="135" r="28" fill="#c64930"/></svg>';}
function agendaRows(){
  let start=0;
  return workshop.stages.map(s=>{const end=start+s.minutes;const row=`<a class="agenda-row ${s.id==='break'?'is-break':''}" href="#session/${s.id}"><span class="agenda-time">${start}–${end} min</span><span>${s.title}</span><small>${s.medium}</small><span class="agenda-duration">${s.minutes} min</span></a>`;start=end;return row;}).join('');
}
function home(){
  const count=state.done.filter(id=>id!=='break').length;
  return `<div class="home"><section class="welcome"><div class="welcome-copy"><p class="intro-line">A two-hour session for three curious people.</p><h1>Make a brand.<br><em>See what happens.</em></h1><p class="lead">Talk a little. Sketch a little. Make three different versions of one small toast shop—and find out what someone else sees.</p><p>No experience needed. A handwritten name is enough.</p><div class="actions"><a class="btn primary" href="#session/${state.last}">${count||state.last!=='remember'?'Continue the session':'Start the session'}</a><a class="text-link" href="#kit">Get the paper ready</a></div><p class="small-note">${count?count+' of 8 activities finished. ':''}One shared screen. Paper and pens. No account.</p></div><div class="welcome-poster">${art()}<p>Same starting point.<br><em>Three ways of seeing it.</em></p><div class="poster-foot"><span>People · promises · perceptions</span><span>FNF</span></div></div></section><section class="preparation" aria-labelledby="prep-title"><div><h2 id="prep-title">Before you begin</h2><p>Put a pen and a worksheet in front of each person. Add scratch paper. Use colored pens if you have them; black and white is fine.</p><a class="text-link" href="print-pack.html" target="_blank" rel="noopener">Open the five-page print pack</a></div><div><h3>Who is around the table?</h3><p class="small-note">Optional names, used in the feedback rotation and takeaways.</p><div class="name-fields">${state.names.map((n,i)=>`<label for="name-${i}">Person ${i+1}<input id="name-${i}" data-name="${i}" type="text" maxlength="32" autocomplete="off" placeholder="First name" value="${escapeHTML(n)}"></label>`).join('')}</div><p class="small-note">Write privately first. Share afterward. Let everyone finish a thought.</p></div></section><section class="agenda" aria-labelledby="agenda-title"><div class="section-heading"><h2 id="agenda-title">The afternoon, at a glance.</h2><p>Eight activities, a break, and room to change your mind.</p></div>${agendaRows()}<p class="small-note">Times are suggestions. Every activity is open; move at your own pace.</p></section><section class="closing-note"><h2>Leave with a rough idea.<br><em>And a reason behind it.</em></h2><p>By the end, each person will have a small brand sketch, someone else’s interpretation, and one change they can explain. A beginning you can hold in your hands.</p></section></div>`;
}
function stageNumber(s){return workshop.stages.filter(x=>x.id!=='break').findIndex(x=>x.id===s.id)+1;}
function sidebar(current){return `<aside class="session-sidebar"><a class="text-link" href="#home">Session overview</a><nav aria-label="Session activities">${workshop.stages.map(s=>`<a class="stage-link ${s.id==='break'?'is-break':''}" href="#session/${s.id}" ${s.id===current?'aria-current="step"':''}><span class="stage-marker" aria-hidden="true">${state.done.includes(s.id)?'✓':s.id==='break'?'☕':stageNumber(s)}</span><span>${s.short}<small>${s.minutes} min</small></span></a>`).join('')}</nav><a class="text-link" href="print-pack.html" target="_blank" rel="noopener">Paper pack & run sheet</a><p class="small-note">The timer pauses when you move to another activity.</p></aside>`;}
function timer(s){return `<section class="timer" aria-label="Activity timer"><div class="timer-heading"><span>${s.minutes}-minute activity</span><output id="clock-display" aria-label="Time remaining">${clockText(remaining(clockFor(s.id)))}</output></div><div class="timer-controls"><button type="button" class="btn compact" id="clock-toggle" data-action="timer" data-id="${s.id}">Start timer</button><button type="button" class="quiet-button" data-action="minute" data-id="${s.id}">+1 min</button><button type="button" class="quiet-button" data-action="reset-timer" data-id="${s.id}">Reset</button></div><p id="clock-status" class="small-note">Optional. Start when everyone is ready.</p></section>`;}
function session(id){
  const s=stageById(id);if(!s)return notFound();
  const index=workshop.stages.indexOf(s),next=workshop.stages[index+1],prev=workshop.stages[index-1];
  return `<div class="session-layout">${sidebar(id)}<article class="activity"><div class="activity-heading"><p class="intro-line">${s.id==='break'?'Halfway. Take a breath.':'Activity '+stageNumber(s)+' of 8'} · ${s.medium}</p><h1>${s.title}</h1><p class="lead">${s.lead}</p></div><div class="activity-columns"><section class="instructions" aria-labelledby="instructions-title"><h2 id="instructions-title">Here is what to do.</h2><ol class="instruction-list">${s.steps.map(x=>`<li>${x}</li>`).join('')}</ol><blockquote class="conversation-prompt">${s.prompt}</blockquote><details class="host-notes"><summary>A note for whoever is guiding</summary><p>${s.host}</p></details>${timer(s)}</section><section class="activity-play" aria-label="Activity materials" style="--activity-color:${s.color}"><div id="activity-demo">${activityDemo(s.id)}</div></section></div><section class="debrief"><div><p class="intro-line">Before moving on</p><h2>${s.debrief}</h2></div><div><p>${s.takeaway}</p><p class="small-note">Keep: ${s.output}</p></div></section><nav class="activity-bottom" aria-label="Activity navigation">${prev?`<a class="text-link" href="#session/${prev.id}">Previous activity</a>`:'<a class="text-link" href="#home">Back to the overview</a>'}<button type="button" class="btn primary" data-action="finish" data-id="${id}">${next?(s.id==='break'?'Back to making things':'Finish & continue'):'Finish & see our takeaways'}</button>${next?`<a class="text-link" href="#session/${next.id}">Skip for now</a>`:''}</nav></article></div>`;
}
function choiceButton(label,action,value,pressed){return `<button type="button" data-action="${action}" data-value="${value}" aria-pressed="${pressed}">${label}</button>`;}
function specimenSVG(detail=false){
  if(!detail)return '<svg viewBox="0 0 240 180" class="ambiguous-mark" aria-hidden="true"><circle cx="80" cy="55" r="15" fill="currentColor"/><circle cx="160" cy="55" r="15" fill="currentColor"/><path d="M65 105q55 70 110 0" stroke="currentColor" stroke-width="10" fill="none"/></svg>';
  return '<svg viewBox="0 0 200 200" class="detail-mark" aria-hidden="true"><circle cx="100" cy="100" r="91" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" stroke-width="1"/><path d="m52 94 48-40 48 40v50H52Z" fill="none" stroke="currentColor" stroke-width="4"/><path d="M70 91h20v20H70zm40 0h20v20h-20zM88 122h24v22H88zM37 153h126M44 162h112M62 173h76" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="35" r="9" fill="none" stroke="currentColor" stroke-width="3"/><path d="M31 86q22 15 0 30m138-30q-22 15 0 30" fill="none" stroke="currentColor" stroke-width="3"/></svg>';
}
function specimenDemo(){
  const i=state.specimen,revealed=!!state.reveals['specimen-'+i];
  const titles=['A shape without its name','A name without a space','A mark at the wrong size'];
  const meanings=['The fictional maker meant two buttons and a loose thread for a sewing studio. Some people may see a face. Which shape or arrangement gave you your reading?','The intended name is “NOW HERE,” a local walking club. Without the space, “NOWHERE” changes the reading. Neither the maker’s explanation nor familiarity is available to a new reader.','This invented guesthouse mark contains a house, windows, a sun, and ornamental lines. Small details can disappear at icon size. What is the minimum you need to keep it recognizable?'];
  const visual=i===0?specimenSVG():i===1?'<div class="word-specimen">NOWHERE</div>':`<div class="size-specimen ${state.large?'large':''}">${specimenSVG(true)}</div><p class="small-note">${state.large?'200px detail view':'24px icon view'} · Try the size it needs to work at.</p><button type="button" class="quiet-button" data-action="size">${state.large?'See it small':'See the detail'}</button>`;
  return `<div class="segmented" role="group" aria-label="Choose a specimen">${['Shape','Spacing','Size'].map((n,j)=>choiceButton(n,'specimen',j,i===j)).join('')}</div><div class="specimen-board"><p class="intro-line">Specimen ${i+1} / ${titles[i]}</p><div class="specimen-visual">${visual}</div><p>Write what you see before discussing it.</p></div><button type="button" class="btn" data-action="reveal" data-key="specimen-${i}">${revealed?'Hide the intended meaning':'Reveal the intended meaning'}</button>${revealed?`<div class="reveal" role="status"><h3>What the maker meant</h3><p>${meanings[i]}</p></div>`:''}<p class="small-note">Original fictional designs. Your first reading is something to explore.</p>`;
}
function customerList(){return workshop.customers.map((c,i)=>`<details class="customer-card"><summary>Card ${i+1}: ${c.title}</summary><p>${c.situation}</p><p><strong>Consider:</strong> ${c.question}</p><p class="small-note">${c.boundary}</p></details>`).join('');}
const sandboxPalettes=[{name:'Brick & chalk',bg:'#f2f2ee',fg:'#272e29',accent:'#b83d28'},{name:'Night window',bg:'#283c35',fg:'#f4f0dc',accent:'#e3b65e'},{name:'Butter & ink',bg:'#e3b65e',fg:'#292c25',accent:'#a63225'},{name:'Blue counter',bg:'#a6bfc3',fg:'#20343a',accent:'#9a3425'}];
const fontStacks={sans:'Arial, sans-serif',serif:'Georgia, serif',mono:'Courier New, monospace'};
function luminance(hex){return [.2126,.7152,.0722].reduce((sum,w,i)=>{const v=parseInt(hex.slice(i*2+1,i*2+3),16)/255;return sum+w*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4);},0);}
function contrast(fg,bg){const a=luminance(fg),b=luminance(bg);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);}
function sandboxPreview(){
  const d=state.sandbox,p=sandboxPalettes[d.palette];
  return `<div class="toast-sign" style="--sign-bg:${p.bg};--sign-fg:${p.fg};--sign-accent:${p.accent};--sign-font:${fontStacks[d.font]};--sign-size:${d.size}px"><div class="sign-top"><span>Toast, after hours.</span><span aria-hidden="true">✳</span></div><h3>${escapeHTML(d.name)}</h3><p>${escapeHTML(d.line)}</p><div class="sign-foot">A fictional shop. A first sketch.</div></div><p class="small-note">Main text contrast: ${contrast(p.fg,p.bg).toFixed(1)}:1. This checks one text/background pair.</p>`;
}
function sandbox(){
  const d=state.sandbox;
  return `<p class="intro-line">Optional shared sketch</p><h2>Same words.<br>Different choices.</h2><p>Your individual brand lives on your paper. Use this together to compare type and color without changing the words.</p><div class="sandbox-fields"><label for="shop-name">Shop name<input type="text" id="shop-name" data-design="name" value="${escapeHTML(d.name)}" maxlength="32"></label><label for="shop-line">One useful line<input type="text" id="shop-line" data-design="line" value="${escapeHTML(d.line)}" maxlength="90"></label></div><div class="segmented" role="group" aria-label="Type choice">${['sans','serif','mono'].map(f=>choiceButton({sans:'Sans',serif:'Serif',mono:'Mono'}[f],'font',f,d.font===f)).join('')}</div><div class="palette-buttons" role="group" aria-label="Color palette">${sandboxPalettes.map((p,i)=>`<button type="button" data-action="palette" data-value="${i}" aria-pressed="${i===d.palette}"><span class="swatch" style="background:${p.bg};border-color:${p.fg}" aria-hidden="true"></span>${p.name}</button>`).join('')}</div><label class="range-label" for="sign-size">Name size <output id="size-value">${d.size}px</output><input id="sign-size" type="range" min="32" max="80" value="${d.size}" data-design="size"></label><div id="sandbox-preview">${sandboxPreview()}</div>`;
}
function stressDemo(){
  const cards=[['The order is wrong.','The customer received something they cannot eat. What do you say, and what do you actually do next?'],['The queue is growing.','Someone has eight minutes before their train. How do they find out the real wait before paying?'],['A favorite sells out.','Your sign still advertises it. Where do you update the information, and what useful alternative do you offer?'],['The logo disappears.','Cover the mark. Which words, choices, or behaviors still make this feel like the same place?']];
  const c=cards[state.stress];
  return `<p class="intro-line">Who does what?</p><table class="rotation"><thead><tr><th>Round</th><th>Maker</th><th>Visitor</th><th>Observer</th></tr></thead><tbody>${[0,1,2].map(i=>`<tr><th>${i+1}</th><td>${escapeHTML(person(i))}</td><td>${escapeHTML(person((i+1)%3))}</td><td>${escapeHTML(person((i+2)%3))}</td></tr>`).join('')}</tbody></table><div class="visitor-prompts"><h3>Visitor, start here.</h3><p>“The first thing I noticed was…”</p><p>“I would expect this place to…”</p><p>“The detail that made me think that was…”</p></div><div class="complication"><p class="intro-line">Then the brand has a bad day.</p><h2>${c[0]}</h2><p>${c[1]}</p><button type="button" class="quiet-button" data-action="stress">Try another complication</button></div><p class="small-note">Three five-minute rounds. Keep five minutes at the end to revise.</p>`;
}
function activityDemo(id){
  if(id==='remember')return `<div class="prompt-poster amber"><span class="poster-symbol" aria-hidden="true">?</span><h2>Don’t tell us<br>who it is.</h2><p>Tell us what happened.</p></div><div class="material-notes"><h3>Need a starting point?</h3><p>A helpful return. A confusing checkout. A place that remembers you. A product you keep coming back to.</p><p class="small-note">Everyone gets a turn. A correct guess is optional.</p></div>`;
  if(id==='encounters'){
    const v=workshop.encounters[state.visit];
    return `<div class="segmented" role="group" aria-label="Choose a visit">${[0,1].map(i=>choiceButton('Visit '+(i+1),'visit',i,state.visit===i)).join('')}</div><div class="mend-receipt"><div class="mend-logo">mend<span aria-hidden="true">✳</span></div><p class="receipt-sub">Small repairs. Clear answers.</p><p class="receipt-caption">${v.name} · same shop, same identity</p><dl>${v.rows.map(([k,t])=>`<div><dt>${k}</dt><dd>${t}</dd></div>`).join('')}</dl></div><p class="small-note">Fictional encounters. Write three impression words for each, then compare.</p>`;
  }
  if(id==='misread')return specimenDemo();
  if(id==='people')return `<div class="business-brief"><p class="intro-line">The shared starting point</p><h2>Toast.<br>After hours.</h2><p>A small toast shop near a busy transit stop. It opens late, has a limited menu, and needs to remain affordable.</p><ul><li>One small shop, with limited space.</li><li>A short menu and takeaway available.</li><li>No delivery. You choose how ordering and the space work.</li></ul><p>You name it. You choose what it should feel like.</p></div><h3 class="material-heading">Take a different situation each.</h3>${customerList()}<a class="text-link" href="print-pack.html" target="_blank" rel="noopener">Print and cut the customer cards</a>`;
  if(id==='voice')return `<div class="writing-prompts"><p class="intro-line">Write these for your own shop.</p><h2>Warm and direct.<br><em>Never dismissive.</em></h2><p>That is one possible direction. Choose your own two traits and one boundary.</p><ol><li>A welcome someone can read from the door.</li><li>A clear message when the favorite item sells out.</li><li>An apology when an order goes wrong.</li></ol></div><button type="button" class="btn" data-action="reveal" data-key="voice-example">${state.reveals['voice-example']?'Hide the example':'We have written. Show an example.'}</button>${state.reveals['voice-example']?'<div class="reveal" role="status"><h3>One possible apology</h3><p>“We got your order wrong. We’re sorry. We can remake it or refund it—whichever works for you.”</p><p class="small-note">Clear ownership and a choice. The shop would need the ability to deliver either option. This is a discussion example, not the correct voice for every brand.</p></div>':''}`;
  if(id==='break')return '<div class="prompt-poster green"><span class="poster-symbol" aria-hidden="true">○</span><h2>A little<br>breathing room.</h2><p>Water. Stretch. Back in five.</p></div>';
  if(id==='make')return sandbox();
  if(id==='test')return stressDemo();
  return `<div class="reflection-poster"><p class="intro-line">The before-and-after</p><h2>I wanted…<br>They understood…<br><em>So I changed…</em></h2><p>One reasoned change is enough to talk about.</p><a class="btn" href="#takeaways">Keep our takeaways</a></div><p class="small-note">Paper is a complete way to do this session. Digital notes are optional.</p>`;
}
function kit(){return `<div class="page kit-page"><p class="intro-line">A little preparation</p><h1>Put the paper<br><em>on the table.</em></h1><p class="lead">One shared screen, three people, and a pen each. Everything else is optional.</p><div class="kit-layout"><section><h2>The five-page pack</h2><ul class="kit-list"><li><strong>Three brand worksheets.</strong> One per person, with space for intention, identity, an encounter, and revision.</li><li><strong>One customer-card sheet.</strong> Cut the three cards and deal a different situation to each person.</li><li><strong>One facilitator run sheet.</strong> The full 120-minute schedule, prompts, and feedback rotation.</li></ul><div class="actions"><a class="btn primary" href="print-pack.html" target="_blank" rel="noopener">Open the printable pack</a><a class="btn ghost" href="print-pack.html" download="fnf-branding-print-pack.html">Download the pack</a></div><p class="small-note">Print at 100% on A4 or Letter, with browser headers and footers off. The pack uses black ink and works offline once downloaded.</p></section><section><h2>No printer? Still ready.</h2><p>Give everyone a blank sheet and scratch paper. Fold the main sheet into four areas: intention, identity, encounter, and revision.</p><p>Choose a different customer situation each on the screen. Write it privately. Fold the intention away before the feedback round.</p><h3>On the table</h3><p>Three main sheets, three scratch sheets, three pens. Optional colored pencils and scissors for the cards.</p></section></div><div class="callout"><h2>One person can guide.<br>All three can make.</h2><p>Read the instructions aloud, then join in. Each activity has an optional timer and a note for whoever is guiding. There are no locked steps and no scores.</p></div><div class="offline-backup"><h2>A backup for the day.</h2><p>Save the offline session and print pack in the same folder. Open session-offline.html in your browser. All activities work without an internet connection, with system fonts.</p><a class="text-link" href="session-offline.html" download="session-offline.html">Download the offline session</a></div><a class="btn" href="#session/${state.last}">Go to the session</a></div>`;}
function takeaways(){
  return `<div class="page"><p class="intro-line">What changed around the table?</p><h1>Keep the idea.<br><em>Keep the reason.</em></h1><p class="lead">An optional digital copy of the final reflection. Your paper sheets and photos can be the whole record.</p><p class="small-note" id="storage-message">${storageAvailable?'Saved only in this browser. Export a copy before you leave.':'Saving is unavailable. Keep notes on paper or export before leaving this page.'}</p><div class="takeaway-sheets">${state.sheets.map((s,i)=>`<section class="takeaway-sheet"><h2>${escapeHTML(person(i))}</h2><label for="intention-${i}">I wanted people to expect…<textarea id="intention-${i}" data-person="${i}" data-sheet="intention" maxlength="1200" placeholder="The expectation you were trying to create.">${escapeHTML(s.intention)}</textarea></label><label for="heard-${i}">Someone else interpreted…<textarea id="heard-${i}" data-person="${i}" data-sheet="heard" maxlength="1200" placeholder="Their words, before you explained.">${escapeHTML(s.heard)}</textarea></label><label for="changed-${i}">I changed… because…<textarea id="changed-${i}" data-person="${i}" data-sheet="changed" maxlength="1200" placeholder="One revision and its reason.">${escapeHTML(s.changed)}</textarea></label></section>`).join('')}</div><div class="actions"><button class="btn primary" type="button" data-action="export">Export our takeaways</button><a class="text-link" href="#session/reflect">Back to the last activity</a></div><p class="small-note">Notes do not sync across phones or computers. Download a copy if you want to keep them.</p></div>`;
}
function notesText(){return '# Our FNF Branding Session\n\n'+state.sheets.map((s,i)=>'## '+person(i)+'\n\nI wanted people to expect:\n'+(s.intention||'(Not recorded)')+'\n\nSomeone else interpreted:\n'+(s.heard||'(Not recorded)')+'\n\nI changed, because:\n'+(s.changed||'(Not recorded)')).join('\n\n')+'\n';}
function downloadNotes(){const url=URL.createObjectURL(new Blob([notesText()],{type:'text/markdown;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='fnf-session-takeaways.md';link.click();setTimeout(()=>URL.revokeObjectURL(url),1500);toast('Your takeaways are downloading.');}
function sources(){return `<div class="page sources-page"><p class="intro-line">Ideas behind the afternoon</p><h1>A few good<br><em>starting points.</em></h1><p class="lead">This is an independent beginner workshop. The prompts, fictional businesses, and design specimens were made for this session.</p>${workshop.sources.map(s=>`<section class="source-entry"><h2><a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></h2><p>${s.note}</p></section>`).join('')}<p class="small-note">These activities introduce ideas through practice. They do not produce a finished brand strategy or validate a business with real customers.</p><a class="text-link" href="#home">Back to the session</a></div>`;}
function notFound(){return '<div class="page"><p class="intro-line">This is a new session.</p><h1>Find your place<br>at the table.</h1><p class="lead">That activity could not be found. The session overview has everything you need.</p><a class="btn primary" href="#home">See the session</a></div>';}
function render(){
  const r=route();if(r.name==='main'){main.focus();return;}
  const s=r.name==='session'?stageById(r.id):null;
  if(s){state.last=s.id;persist();}
  main.innerHTML=r.name==='home'?home():s?session(s.id):r.name==='kit'?kit():r.name==='takeaways'?takeaways():r.name==='sources'?sources():notFound();
  document.title=(s?s.title:r.name==='home'?workshop.title:({kit:'Paper & preparation',takeaways:'Our takeaways',sources:'Ideas behind the session'})[r.name]||'Find your place')+' — FNF Branding';
  document.querySelectorAll('[data-nav]').forEach(el=>{el.removeAttribute('aria-current');if(el.dataset.nav===(s?'home':r.name))el.setAttribute('aria-current','page');});
  window.scrollTo({top:0,behavior:'instant'});paintClock();
}
function refreshDemo(focus){
  const s=stageById(route().id),el=document.querySelector('#activity-demo');
  if(s&&el)el.innerHTML=activityDemo(s.id);
  if(focus)document.querySelector(focus)?.focus({preventScroll:true});
}
document.addEventListener('input',e=>{
  const el=e.target,d=el.dataset;
  if(d.name!==undefined){const i=Number(d.name);if(Number.isInteger(i)&&i>=0&&i<3)state.names[i]=limited(el.value,32);}
  if(d.sheet){const i=Number(d.person);if(Number.isInteger(i)&&i>=0&&i<3&&['intention','heard','changed'].includes(d.sheet))state.sheets[i][d.sheet]=limited(el.value);}
  if(d.design&&['name','line','size'].includes(d.design)){
    state.sandbox[d.design]=d.design==='size'?Math.floor(clamp(el.value,32,80,52)):limited(el.value,d.design==='name'?32:90);
    const preview=document.querySelector('#sandbox-preview');if(preview)preview.innerHTML=sandboxPreview();
    const size=document.querySelector('#size-value');if(size)size.textContent=state.sandbox.size+'px';
  }
  persist();
});
document.addEventListener('click',e=>{
  const skip=e.target.closest('a[href="#main"]');if(skip){e.preventDefault();main.focus();main.scrollIntoView({block:'start'});return;}
  const b=e.target.closest('button[data-action]');if(!b)return;
  const a=b.dataset.action,id=b.dataset.id,v=b.dataset.value;
  if(a==='timer'&&stageById(id))toggleClock(id);
  if(a==='minute'&&stageById(id))adjustClock(id);
  if(a==='reset-timer'&&stageById(id))adjustClock(id,true);
  if(a==='finish'&&stageById(id)){if(!state.done.includes(id))state.done.push(id);pauseClock();persist();const next=workshop.stages[workshop.stages.findIndex(s=>s.id===id)+1];location.hash=next?'#session/'+next.id:'#takeaways';}
  if(a==='visit'){state.visit=v==='1'?1:0;persist();refreshDemo('[data-action="visit"][data-value="'+state.visit+'"]');}
  if(a==='specimen'){state.specimen=Math.floor(clamp(v,0,2,0));persist();refreshDemo('[data-action="specimen"][data-value="'+state.specimen+'"]');}
  if(a==='size'){state.large=!state.large;persist();refreshDemo('[data-action="size"]');}
  if(a==='reveal'&&/^(specimen-[0-2]|voice-example)$/.test(b.dataset.key)){state.reveals[b.dataset.key]=!state.reveals[b.dataset.key];persist();refreshDemo('[data-key="'+b.dataset.key+'"]');}
  if(a==='font'&&fontStacks[v]){state.sandbox.font=v;persist();refreshDemo('[data-action="font"][data-value="'+v+'"]');}
  if(a==='palette'){state.sandbox.palette=Math.floor(clamp(v,0,3,0));persist();refreshDemo('[data-action="palette"][data-value="'+state.sandbox.palette+'"]');}
  if(a==='stress'){state.stress=(state.stress+1)%4;persist();refreshDemo('[data-action="stress"]');}
  if(a==='export')downloadNotes();
});
window.addEventListener('hashchange',()=>{const r=route();if(r.name!=='main'&&state.active&&r.id!==state.active)pauseClock();render();main.focus({preventScroll:true});});
setInterval(paintClock,500);
render();
