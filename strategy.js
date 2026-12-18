'use strict';
// Keep the two audiences independent so trying another direction never replaces an earlier brief.
const StrategyBook=(()=>{
 const book={
  id:'strategy',number:'06',name:'Brand Strategy',file:'',
  tagline:'Give people a reason to choose Side B.',
  description:'Why would someone come back to a record shop? Listen to a visitor, decide what Side B can promise and try that promise on someone new.',
  prerequisite:'No design or coding experience needed. Work alone or trade roles with two friends. The shop and its visitors are fictional.',
  outcome:'Leave with a brief you can download and use in Color Theory and Typography.',
  chapters:[
   {id:'brand',title:'The brand in the room',description:'Hear a first impression. Separate what happened from what you assumed. Choose a visitor.'},
   {id:'position',title:'A reason to choose',description:'Look at the other options. Find a difference that matters and make a promise you can keep.'},
   {id:'character',title:'Personality in practice',description:'Give the shop a voice and see whether its behavior matches its words.'},
   {id:'brief',title:'The Side B brief',description:'Test the idea without a logo, change one sentence and take the result into design.'}
  ]
 };
 books.push(book);
 const references={
  brand:['https://www.nngroup.com/articles/brand-intention-interpretation/','NN/g · Brand intention and interpretation'],
  discover:['https://www.designcouncil.org.uk/resources/the-double-diamond/','Design Council · The Double Diamond'],
  position:['https://www.aprildunford.com/post/a-quickstart-guide-to-positioning','April Dunford · Positioning'],
  voice:['https://styleguide.mailchimp.com/voice-and-tone/','Mailchimp · Voice and tone'],
  test:['https://www.strategyzer.com/library/validate-your-ideas-with-the-test-card','Strategyzer · The Test Card']
 };
 // Lesson resets affect only the listed decisions. Project switches keep both drafts intact.
 const settings={
  reputation:['At the counter','Hear the visitor','brand',['reply','heard']],
  listening:['Field notes','Ask the visitor','discover',['note','asked']],
  audience:['Choose a visitor','Switch visitor','discover',['selected']],
  alternatives:['Other options','Swap alternative','position',['alt']],
  difference:['From feature to benefit','So what?','position',['feature','why','reason']],
  promise:['Promise and proof','Compare claims','brand',['kind','custom']],
  personality:['How we act','Try another trait','voice',['trait']],
  voice:['At the door','Compare signs','voice',['sign','message']],
  journey:['A visit in three stops','Next stop','brand',['stop','fix']],
  test:['First impressions','Show the card','test',['recall']],
  revision:['One change','Read both aloud','test',['revision','keep']],
  brief:['Design direction','Download brief','discover',['cue']]
 };
 function study(chapter,id,copy){
  const [panel,label,key,fields]=settings[id], [ref,name]=references[key];
  addLesson('strategy',chapter,'strategy-'+id,{...copy,mode:'strategy',files:[],short:copy.intro,panel,label,fields,ref,refName:name+' ↗'});
 }
 const projects=[
  {
   name:'Sunday',audience:'People buying their first record',time:'Sunday / 10 AM',
   quote:'I know one song I love. How do I pick a whole record?',need:'Try a record without feeling silly for asking.',
   alternatives:[
    ['Stream at home','Play any track instantly without paying for a record.','A chance to hear the actual copy you’ll take home.'],
    ['Ask a friend','Get a pick from someone who knows your taste.','Try a few records together, even when your friend is busy.']
   ],
   features:[
    ['Listening booth','A booth by the counter lets you play both sides of any used record.','You can check the songs and the scratches before you spend anything.','Hear your first record before you buy it.','the listening booth','A second clerk unlocks the booth and shows each person how to use it.'],
    ['Staff picks','Tell us one song you love. Staff pull two records and play a track from each.','You have a manageable choice even if you don’t know a single album title.','Bring one song you love. Leave with two records to choose from.','a pair of staff picks','We’ll take your song now and call you when both picks are ready.']
   ],
   cue:'Make it easy to find the listening booth without asking for help.'
  },
  {
   name:'Midnight',audience:'DJs looking for a limited pressing',time:'Saturday / Midnight',
   quote:'I’ve got twenty minutes before my set. Is it worth joining this line?',need:'Know whether the trip and the wait are worth it.',
   alternatives:[
    ['Order online','Skip the line and compare prices across stores.','Take the pressing to tonight’s set without waiting for shipping.'],
    ['Ask another DJ','Get a trusted opinion on how a track plays in a room.','Check what is available to take away today.']
   ],
   features:[
    ['Stock board','The board outside shows how many copies remain. Staff update it after every sale.','You can decide whether to join the line before you lose time.','See how many copies are left before you queue.','the live stock count','One person updates the board while another serves the line.'],
    ['Listening booth','At the door, headphones play a short clip of each side before you enter the line.','You can check whether the track fits tonight’s set before committing to the wait.','Hear both sides before you join the line.','the listening booth','We open a second pair of headphones beside the line.']
   ],
   cue:'Make the number of remaining copies readable from the back of the line.'
  }
 ];
 const voices=[
  ['Warm','We greet each person and tell them how long the wait will be.','Come in. We’ll find something together.','We’re out of copies. Leave your name and we’ll call when more arrive.'],
  ['Precise','We post the wait time at the door and update it every five minutes.','Doors open on time. Check the board for today’s picks.','Sold out. Join the restock list at the counter for an email update.'],
  ['Playful','We invite each person waiting to pick the next track.','Your next favorite record is hiding in here.','The last copy just danced out. Add your name at the desk for the encore.']
 ];
 const notes=[
  ['The visitor was too shy to ask.','You can see them pause. How they felt is still a guess.'],
  ['The visitor put a record back and looked at the counter twice.','A camera could have recorded both actions. You still need to ask why.'],
  ['The record was too expensive for them.','A price tag is visible. Their budget is a guess.']
 ];
 const key='fnf-strategy-v1';
 const limits={reason:150,custom:110,message:160,recall:220,revision:110,cue:180};
 const empty=i=>({alt:0,feature:0,why:0,reason:'',kind:1,custom:'',trait:i,sign:0,message:'',stop:0,fix:-1,recall:'',revision:'',keep:0,cue:''});
 const start={reply:0,heard:0,note:-1,asked:0,selected:-1};
 const ranges={selected:[-1,1],note:[-1,2],kind:[0,2],trait:[0,2],stop:[0,2],fix:[-1,1]};
 function clean(defaults,input){
  const out={...defaults};
  for(const field of Object.keys(defaults)){
   const v=input?.[field],[min,max]=ranges[field]||[0,1];
   if(limits[field])out[field]=typeof v==='string'?v.slice(0,limits[field]):'';
   else if(Number.isInteger(v)&&v>=min&&v<=max)out[field]=v;
  }
  return out;
 }
 function restore(){
  let raw;
  try{raw=JSON.parse(localStorage.getItem(key));}catch{}
  return {...clean(start,raw),drafts:[0,1].map(i=>clean(empty(i),raw?.drafts?.[i]))};
 }
 let state,lesson,undo;
 const getState=()=>state??=restore();
 const index=()=>Math.max(0,getState().selected);
 const project=()=>projects[index()];
 const draft=()=>state.drafts[index()];
 const which=()=>lesson.id.slice('strategy-'.length);
 const save=()=>{
  const el=$('#bs-save');
  try{localStorage.setItem(key,JSON.stringify(state));el.textContent='Saved in this browser';}
  catch{el.textContent='In memory only · Download your brief to keep it';}
 };
 const largeClaim='The best record shop in town.';
 function decisions(){
  const i=index(),p=project(),s=draft(),f=p.features[s.feature],v=voices[s.trait];
  const original=s.kind===0?largeClaim:s.kind===2&&s.custom.trim()?s.custom.trim():f[3];
  const promise=s.keep&&s.revision.trim()?s.revision.trim():original;
  const cue=s.cue.trim()||(s.feature?'Draw attention to '+f[4]+' so a visitor can find it right away.':p.cue);
  return {brief:i,audience:p.audience,promise,original,proof:f[1],benefit:s.reason.trim()||f[2],trait:v[0],cue,
   alternative:p.alternatives[s.alt][0],message:s.message.trim()||v[3],action:v[1]};
 }
 function getBrief(){return getState().selected<0?null:decisions();}
 const button=(k,text,on)=>`<button type="button" data-bs="${k}"${on===undefined?'':' aria-pressed="'+!!on+'"'}>${esc(text)}</button>`;
 const row=(...buttons)=>'<div class="ct-buttons">'+buttons.join('')+'</div>';
 const label=text=>`<span class="bs-label">${esc(text)}</span>`;
 const help=text=>`<small class="bs-help">${esc(text)}</small>`;
 const group=(title,k,names,n=draft()[k])=>`<div class="bs-choices" role="group" aria-label="${esc(title)}">${label(title)}${row(...names.map((v,i)=>button(k+'-'+i,v,n===i)))}</div>`;
 const field=(k,title,placeholder)=>`<label class="bs-field">${label(title)}<textarea data-bs-field="${k}" rows="3" maxlength="${limits[k]}" placeholder="${esc(placeholder)}">${esc(draft()[k])}</textarea></label>`;
 const link=(id,text)=>`<a class="bs-link" href="${lessonLink(id)}">${text} ↗</a>`;
 function picker(){
  return group('Which visit are you designing for?','selected',['Sunday','Midnight'],state.selected)+
   help(state.selected<0?'You’re previewing Sunday. Pick an audience to use your brief in other books.':'Each audience has its own saved draft. Switch back any time.');
 }
 function controls(){
  const p=project(),s=draft(),d=decisions();
  const intro=lesson.order>2&&which()!=='brief'?`<div class="bs-context"><a href="${lessonLink('strategy-audience')}">${p.name}${state.selected<0?' example':''} ↗</a> · ${p.audience}</div>`:'';
  return intro+panel();
  function panel(){
   switch(which()){
    case 'reputation':return `<p class="bs-quote">“I’m buying my first record. Can I hear this one?”</p>`+
     group('How does the clerk respond?','reply',['Brush them off','Offer a listen'],state.reply)+
     help('Guess what the visitor will tell a friend. Then choose Hear the visitor above.');
    case 'listening':return group('Which note records something you could see?','note',notes.map(v=>v[0]),state.note)+
     help('Try each note. What would you ask before changing the shop?');
    case 'audience':return picker()+`<p class="bs-quote">“${p.quote}”</p>`+help('Choose one person to help first. Their situation will follow you through this book.');
    case 'alternatives':return group('If Side B closed tomorrow…','alt',p.alternatives.map(a=>a[0]))+
     help('Give the other option a fair hearing. Which advantage would be hardest for a small shop to beat?');
    case 'difference':return group('What will Side B offer?','feature',p.features.map(f=>f[0]))+
     field('reason','Why make the trip?','That helps me because…')+help('Write as the visitor. Choose So what? above to compare with an example.')+
     link('strategy-alternatives','Compare alternatives');
    case 'promise':return group('What goes in the window?','kind',['Big claim','Specific promise','My own'])+
     field('custom','Write your own promise',p.features[s.feature][3])+help('Typing selects your own version. A blank line uses the specific example.')+
     link('strategy-difference','Change the proof');
    case 'personality':return group('How should the shop feel?','trait',voices.map(v=>v[0]))+help('The queue reaches the door. What would a shop with that personality do first?');
    case 'voice':return group('A '+d.trait.toLowerCase()+' voice','sign',['Invitation','Sold out'])+
     field('message','Write your sold out sign',voices[s.trait][3])+help('Your note appears on the door as you type. Clear it to try the example again.')+link('strategy-personality','Change the personality');
    case 'journey':return group('Walk through the shop','stop',['Window','Counter','Exit'])+
     group('What would you change for a busy day?','fix',['Put up a bigger sign','Change the service'])+
     help('Check all three stops after the change. Which part of the visit still needs work?');
    case 'test':return help('Show only the card to a visitor. Ask who would come here and what they expect to happen. Close it before taking notes.')+
     field('recall','What did they say?','Use their words. Leave this blank until you have a response.');
    case 'revision':return field('revision','Try one change',d.original)+row(button('keep-0','Keep original',!s.keep||!s.revision.trim()),button('keep-1','Use revision',s.keep&&!!s.revision.trim()))+
     help('Say each version out loud. Keep the one your shop can deliver. Your original stays here for comparison.')+link('strategy-test','Repeat the test');
    case 'brief':return picker()+field('cue','One instruction for a designer',d.cue)+
     help('A blank instruction uses the example. In Naming & Voice, choose Use my brief. In Color Theory or Typography, choose Use my audience.')+
     `<div class="bs-next">${link('naming-mixer','Find a name for this audience')}${link('color-palette','Try it in Color Theory')}${link('type-wordmark','Try it in Typography')}</div>`;
   }
  }
 }

 // The same shop front appears in both greetings. Only the clerk's response changes.
 function cover(){
  return `<svg class="bs-cover" viewBox="0 0 104 104" aria-hidden="true">
   <g fill="none" stroke="currentColor" stroke-width="3">${[45,35,25,15].map(r=>`<circle cx="48" cy="56" r="${r}"/>`).join('')}</g>
   <path fill="currentColor" d="M60 27 83 4l1 12 12 1-23 23-11 1Z"/>
   <path d="M48 56 97 7" stroke="currentColor" stroke-width="5"/><circle cx="48" cy="56" r="6" fill="currentColor"/>
  </svg>`;
 }
 const disk=(x,y,r,fill='#ff8554')=>`<g transform="translate(${x} ${y})" stroke="none"><circle r="${r}" fill="#20251f"/>
  ${[.59,.73,.8,.92].map(t=>`<circle r="${r*t}" fill="none" stroke="#ffffff" stroke-opacity=".4" stroke-width=".75"/>`).join('')}
  <circle r="${r*.36}" fill="${fill}"/><circle r="${r*.07}" fill="#20251f"/></g>`;
 const illustration=(label,contents,height=170)=>`<svg role="img" aria-label="${esc(label)}" viewBox="0 0 420 ${height}" class="bs-art" xmlns="http://www.w3.org/2000/svg"><g fill="#20251f" stroke="#20251f" stroke-width="2" stroke-linejoin="round">${contents}</g></svg>`;
 function windowScene(){
  return illustration('Side B record shop. A sign reads Everyone welcome.',`
   <rect x="1" y="1" width="418" height="176" fill="#c5cdfc"/>
   <path fill="#fff2c8" d="M16 42H264V162H16Z M280 42H404V177H280Z"/>
   <path fill="#ffe096" d="M290 53H394V155H290Z"/>
   <path d="M300 125v19" stroke-linecap="round" stroke-width="5"/>
   ${disk(344,103,36)}
   <path d="M25 148h229M263 39v123" fill="none"/>
   <g font-family="Arial,sans-serif" text-anchor="middle" stroke="none">
    <text font-weight="900" x="140" y="102" font-size="62" letter-spacing="-4">Side B</text>
    <text font-size="20" x="140" y="130">Everyone welcome</text>
   </g>
   ${Array.from({length:14},(_,n)=>`<path d="M${n*30+1} 1h29v30a14.5 14.5 0 0 1-29 0Z" stroke-width="1.5" fill="${n%2?'#f6f2e7':'#20251f'}"/>`).join('')}
   <path d="M1 177H419" stroke-width="3"/>`,179);
 }
 function sleeve(){
  const night=index(),p=project(),a=night?'#232441':'#ffda84',b=night?'#c5cdfc':'#ed5326';
  return illustration(p.name+' record sleeve and vinyl',`
   ${disk(312,100,96,b)}
   <g stroke="none"><rect x="12" width="247" height="200" fill="${a}"/>
   <circle cx="136" cy="80" r="57" fill="${b}"/>
   ${night?'<circle cx="156" cy="64" r="42" fill="#232441"/>':Array.from({length:6},(_,n)=>`<rect x="71" y="${88+n*9}" width="130" height="${2+n}" fill="${a}"/>`).join('')}
   <text x="136" y="180" text-anchor="middle" fill="${night?'#fff2c8':'#20251f'}" font-size="39" font-family="Arial,sans-serif" letter-spacing="-2" font-weight="bold">${p.name}</text></g>`,200);
 }
 const kicker=v=>`<div class="bs-kicker">${esc(v)}</div>`;
 const headline=v=>`<h2 class="bs-head">${esc(v)}</h2>`;
 const ticket=(title,text)=>`<div class="bs-line">${kicker(title)}<p>${esc(text)}</p></div>`;
 const block=(title,text,style='')=>`<section class="bs-block ${style}">${kicker(title)}${headline(text)}</section>`;
 function journey(s,d,f){
  const resolved=s.fix===1,louder=s.fix===0,stage=['Window','Counter','Exit'];
  const delays=[
   ['The booth is locked and the only staff member is ringing up sales.','The line is long and nobody can stop to play two picks.'],
   ['The board still says ten copies. The clerk just sold the last one.','One pair of headphones is broken. The listening line is barely moving.']
  ];
  const exits=[
   ['“I got a turn before I paid. I even caught a skip on side two.”','“I came in with one song and heard two records I’d never have found.”'],
   ['“I saw the zero on the board and made it to my set on time.”','“I heard both sides and got back to the booth in time.”']
  ];
  const before=[d.promise,delays[index()][s.feature],index()?'“I lost time I needed for my set.”':'“I put it back. I still didn’t know what I was buying.”'];
  const after=[d.promise,f[5],exits[index()][s.feature]];
  const stamp=['The shop says','On a busy day','A visitor might say'];
  return `<div class="bs-route">${stage.map((name,i)=>`<span class="${i===s.stop?'here':''}">${name}</span>`).join('')}</div>`+
   (s.fix<0?block(stamp[s.stop],before[s.stop])+ticket('First visit','Walk all three stops before choosing a change.'):
    s.stop===0?block('The shop says',d.promise,louder?'large':'')+
     ticket('What changed?',louder?'The lettering is bigger. The service stays the same.':'The sign stays the same. Check the counter to see what the staff do differently.'):
    ticket('Before / '+stage[s.stop],before[s.stop])+
     block('After / '+(resolved?'New service':'Bigger sign'),resolved?after[s.stop]:before[s.stop],resolved?'soft':'')+
     ticket('Think back',resolved?'What does it cost the staff to keep doing this?':'Why might the bigger sign make the disappointment worse?'));
 }
 function briefLines(){
  const d=decisions(),p=project(),s=draft();
  return [
   ['Audience',p.audience],['Design direction',d.cue],['What they need',p.need],['Their alternative',d.alternative],
   ['Why visit Side B?',d.benefit],['Our promise',d.promise],['How we deliver',d.proof],
   ['Personality',d.trait+' · '+d.action],['Sold out sign',d.message],
   ...(s.fix>=0?[['Busy day plan',s.fix===1?p.features[s.feature][5]:'Put the same promise on a bigger sign.']]:[]),
   ['Reader’s words',s.recall.trim()||'No response recorded yet.']
  ];
 }
 function preview(){
  const d=decisions(),s=draft(),p=project(),alt=p.alternatives[s.alt],f=p.features[s.feature],v=voices[s.trait];
  switch(which()){
   case 'reputation':return windowScene()+ticket('The clerk says',state.reply?'“Of course. Try it on our turntable. I’ll show you how.”':'“You don’t know this one? Try looking it up first.”')+
    (state.heard?block('Later, to a friend',state.reply?'“They played it with me. Let’s go back together.”':'“I felt like I had to pass a test to shop there.”','soft'):help('What do you think the visitor would say to a friend?'));
   case 'listening':return `<div class="bs-pad">${kicker('Side B / Field notes · 10:15 AM')}${state.note===-1?headline('What could a camera capture?'):headline(notes[state.note][0])}</div>`+
    (state.note>=0?ticket('Check the note',notes[state.note][1]):'')+
    (state.asked?block('Visitor / Imagined reply','“I wanted to ask if I could hear it, but the clerk was on the phone.”','soft'):'');
   case 'audience':return sleeve()+ticket(p.time,p.audience)+block('What would help?',p.need,'soft');
   case 'alternatives':return block('The other option',alt[0])+ticket('What it offers',alt[1])+ticket('What could bring them in',alt[2]);
   case 'difference':return ticket('Instead of Side B',alt[0])+block(f[0],f[1])+ (s.reason.trim()?ticket('In your words',s.reason.trim()):'')+(s.why?block('One possible benefit',f[2],'soft'):s.reason.trim()?'':ticket('So what?','What would this let someone do that they couldn’t do before?'));
   case 'promise':return block('Side B / Window lettering',d.original,'sign')+ticket('Proof in the shop',d.proof)+
     (s.keep&&s.revision.trim()?link('strategy-revision','You selected a revision in 11. Compare it here'):ticket('A question to take inside',s.kind===0?'How would you check “best”?':'What would you need to see to believe the sign?'));
   case 'personality':return `<div class="bs-staff">${kicker('Side B / Staff note')}${headline(v[0])}${ticket('When the line reaches the door',v[1])}</div>`+
     block('What we say',['“Glad you made it. I’ll come find you when it’s your turn.”','“Four ahead of you. About eight minutes to go.”','“While you wait, you’re the DJ. What’s next?”'][s.trait],'soft');
   case 'voice':return block('Side B / '+(s.sign?'Sold out':'Invitation'),s.sign?d.message:v[2],'sign')+ticket('Voice / '+v[0],s.sign?'Can someone tell what to do next?':'Read this aloud, then switch to the sold out sign.');
   case 'journey':return journey(s,d,f);
   case 'test':return block('Intended visitor',d.audience)+ticket('What the reader said',s.recall.trim()||'Show the card first. Leave your explanation until the end.')+ticket('Promise being tested',d.promise);
   case 'revision':return ticket('Reader’s words',s.recall.trim()||'No response yet. Try the card in exercise 10.')+
    `<div class="bs-compare">${block('A / Original',d.original,!s.keep||!s.revision.trim()?'soft':'plain')}${block('B / Revision',s.revision.trim()||'Write a second version.',s.keep&&s.revision.trim()?'soft':'plain')}</div>`+
    ticket('Proof for both versions',d.proof);
   case 'brief':return `<div class="bs-brief">${kicker((state.selected<0?'Example':'Strategy')+' / Design brief')}${headline('Side B · '+p.name)}
    ${briefLines().map(([k,value])=>ticket(k,value)).join('')}</div>`;
  }
 }
 function workbench(l){
  getState();lesson=l;undo=null;
  return `<section class="workbench ct bs" aria-label="Strategy and result">
   <div class="bench-toolbar"><span class="bench-title">Strategy + result</span><div class="bench-actions">
    ${button('example',l.label)}
    ${which()==='brief'?button('print','Print brief'):''}
   </div></div>
   <div class="panes">
    <section class="code-pane" aria-label="Strategy controls">
     <div class="file-tabs"><span>${l.panel}</span><button type="button" class="reset-button" data-bs="reset">Reset</button></div>
     <div id="bs-tools" class="ct-tools" tabindex="-1">${controls()}</div>
     <div class="editor-foot"><span>Strategy / ${two(l.order+1)}</span><button type="button" data-bs="undo" hidden>Undo reset</button></div>
    </section>
    <section class="preview-pane" aria-label="Live preview">
     <div class="preview-toolbar"><strong>${which()==='brief'?'Your brief':'Preview'}</strong><button id="focus-preview" data-action="focus" aria-pressed="false">Focus preview</button></div>
     <div class="ct-paper"><div id="bs-result" aria-live="polite"></div></div>
    </section>
   </div>
   <div class="bench-status"><span id="bs-save"></span><span>Live preview</span></div>
   <dialog id="bs-dialog" aria-label="Reading card"><div id="bs-card"></div><form method="dialog"><button>Close card</button></form></dialog>
  </section>`;
 }
 function show(content){
  $('#bs-card').innerHTML=content;
  $('#bs-dialog').showModal();
 }
 function download(){
  const p=project(),body=['Side B / '+p.name+' / '+(state.selected<0?'Example brief':'Brand strategy'),...briefLines().map(([k,value])=>k+'\n'+value)].join('\n\n');
  const url=URL.createObjectURL(new Blob([body+'\n'],{type:'text/plain;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='side-b-'+p.name.toLowerCase()+'-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
 }
 function paint(){
  $('#bs-result').innerHTML=preview();
  const toggle={reputation:[state.heard,'Hide the reply'],listening:[state.asked,'Hide the answer'],difference:[draft().why,'Hide the benefit']}[which()];
  if(toggle){
   const control=$('[data-bs="example"]');
   control.textContent=toggle[0]?toggle[1]:lesson.label;
   control.setAttribute('aria-expanded',String(Boolean(toggle[0])));
  }
 }
 function sync(){
  $('#bs-tools').innerHTML=controls();
  $('[data-bs="undo"]').hidden=!undo;
  paint();save();
 }
 function example(){
  const s=draft(),d=decisions();
  switch(which()){
   case 'reputation':state.heard=1-state.heard;break;
   case 'listening':state.asked=1-state.asked;break;
   case 'audience':state.selected=1-index();undo=null;break;
   case 'alternatives':s.alt=1-s.alt;break;
   case 'difference':s.why=1-s.why;break;
   case 'promise':return show(block('Big claim',largeClaim,'plain')+block('Specific promise',project().features[s.feature][3],'soft')+ticket('Check against',d.proof));
   case 'personality':s.trait=(s.trait+1)%3;break;
   case 'voice':return show(block('Invitation',voices[s.trait][2],'plain')+block('Sold out',d.message,'soft'));
   case 'journey':s.stop=(s.stop+1)%3;break;
   case 'test':return show(block('What you can expect',d.promise,'soft')+ticket('What happens in the shop',d.proof));
   case 'revision':return show(block('A',d.original,'plain')+block('B',s.revision.trim()||'Write a second version.','soft'));
   case 'brief':return download();
  }
  sync();
 }
 function input(e){
  const el=e.target,k=el.dataset.bsField;
  if(!Object.hasOwn(limits,k))return;
  const s=draft();
  s[k]=el.value.slice(0,limits[k]);
  if(k==='custom'||k==='message'){
   const selector=k==='custom'?'kind':'sign';
   s[selector]=k==='custom'?(s.custom.trim()?2:1):1;
   document.querySelectorAll('[data-bs^="'+selector+'-"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.bs===selector+'-'+s[selector]));
  }
  if(k==='revision'){
   s.keep=0;
   $('[data-bs="keep-0"]').setAttribute('aria-pressed',true);
   $('[data-bs="keep-1"]').setAttribute('aria-pressed',false);
  }
  paint();save();
 }
 function click(e){
  const b=e.target.closest('button[data-bs]');if(!b)return;
  const name=b.dataset.bs,[k,v]=name.split('-'),s=draft();
  const owner=field=>Object.hasOwn(start,field)?state:s;
  if(k==='example'){example();return;}
  if(k==='print'){window.print();return;}
  if(k==='reset'){
   undo=lesson.fields.map(field=>[field,owner(field)[field]]);
   for(const field of lesson.fields)owner(field)[field]=Object.hasOwn(start,field)?start[field]:empty(index())[field];
   notify('Starter restored. Undo reset is below the controls.');
  }else if(k==='undo'&&undo){
   for(const [field,value] of undo)owner(field)[field]=value;
   undo=null;
  }else if(v!==undefined&&Object.hasOwn(owner(k),k)){
   if(k==='keep'&&v==='1'&&!s.revision.trim()){notify('Write a revision first.');return;}
   if(k==='reply')state.heard=0;
   if(k==='feature')s.why=0;
   if(k==='selected'&&Number(v)!==index())undo=null;
   owner(k)[k]=Number(v);
  }else return;
  sync();
  if(!b.isConnected)$('[data-bs="'+name+'"]')?.focus({preventScroll:true});
 }
 function mount(){
  const desk=$('.bs');
  desk.addEventListener('click',click);desk.addEventListener('input',input);
  paint();save();
 }
 return {study,cover,workbench,mount,example,getBrief};
})();
const strategyStudy=StrategyBook.study;
