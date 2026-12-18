'use strict';
// Book 09. A chosen name is a snapshot, independent of subsequent shortlist edits.
const NamingBook=(()=>{
 const book={
  id:'naming',number:'09',name:'Naming & Voice',file:'',
  tagline:'Name the shop. Write the words people hear.',
  description:'Side B is a working name. Try three alternatives in the window, say them out loud and test what sticks. Then give the shop a voice people can recognize without seeing its name.',
  prerequisite:'No other book required. Start with a first-time record buyer or a working DJ. You can also bring in your Brand Strategy brief.',
  outcome:'Leave with a shop sign, a writing guide and a name to use in Color Theory or Typography.',
  chapters:[
   {id:'ideas',title:'Finding names',description:'Start with a clue, combine words and build a shortlist.'},
   {id:'tests',title:'Testing names',description:'Listen for spelling, check recall and make a choice.'},
   {id:'language',title:'Writing a voice',description:'Give the shop a personality and adjust its tone to the moment.'},
   {id:'brief',title:'A voice in use',description:'Write two messages, test them without a name and make a guide for the next writer.'}
  ]
 };
 books.push(book);
 const refs={
  kinds:['https://whitebearstudio.com/article/types-of-brand-name/','White Bear · Types of brand name'],
  names:['https://wearemotto.com/blog/the-motto-guide-to-brand-naming','Motto · A guide to brand naming'],
  sound:['https://namingforce.com/blog/if-you-have-to-explain-your-name-you-already-lost','Naming Force · Testing a name'],
  plain:['https://digital.gov/guides/plain-language/principles/short-simple/','Digital.gov · Short and simple'],
  tone:['https://styleguide.mailchimp.com/voice-and-tone/','Mailchimp · Voice and tone'],
  guide:['https://styleguide.mailchimp.com/tldr/','Mailchimp · A short style guide']
 };
 const lessonsById={
  clues:['Window sign','Show description','kinds',['clue','descriptor']],
  mixer:['Two words','Shuffle','names',['left','right','mix','promise','trait']],
  shortlist:['Three candidates','Bring in my mix','names',['a','b','c','slot']],
  sound:['Say it aloud','Next name','sound',['heard0','heard1','heard2','spoken0','spoken1','spoken2','slot']],
  recall:['Memory test','Run recall test','sound',['memory0','memory1','memory2','seen0','seen1','seen2','slot']],
  choice:['Make a choice','Choose this name','names',['name','reason','slot']],
  voice:['Shop personality','Compare voices','tone',['voice']],
  words:['Word choice','Show examples','plain',['use','avoid','rule']],
  tone:['Change the tone','Other situation','tone',['scenario','energy','calm']],
  messages:['Two messages','Read together','plain',['invite','delay','message']],
  reader:['Reader test','Show both messages','tone',['match','response']],
  guide:['Writing guide','Download guide','guide',['rule']]
 };
 function study(chapter,id,copy){
  const [panel,label,key,fields]=lessonsById[id],[ref,source]=refs[key];
  addLesson('naming',chapter,'naming-'+id,{...copy,mode:'naming',files:[],panel,label,fields,short:copy.intro,ref,refName:source+' ↗'});
 }
 const types=['Literal','Suggestive','Invented'];
 const starters=['Corner Records','Second Spin','Veylo'];
 const clues=[
  '“Records” tells you what you can buy. What makes this corner different from the next one?',
  '“Spin” hints at a turntable. “Second” could suggest used records or another listen.',
  'There’s no familiar product word here. What would a stranger need to guess what’s inside?'
 ];
 const groups=[
  {name:'Sunday',who:'People buying a first record',promise:'Hear your first record before you buy it.',seeds:starters,
   left:['First','Easy','Little','Porch','Sunday'],right:['Spin','Room','Needle','Radio','Side']},
  {name:'Midnight',who:'DJs looking for a limited pressing',promise:'Check the stock before you queue.',seeds:['Night Records','Last Copy','Ruvo'],
   left:['Late','Last','Deep','Night','Low'],right:['Cut','Signal','Stack','Room','Frequency']}
 ];
 const voices=[
  {name:'Warm',line:'We’re open. Come in and play a side with us.',use:'Come in for a listen.',avoid:'Listening facilities available.',rule:'Talk to one visitor. Offer to do something together.'},
  {name:'Precise',line:'Open now. Two turntables are ready to use.',use:'Try a record here.',avoid:'Explore the possibilities.',rule:'Lead with the useful fact. Give one clear next step.'},
  {name:'Playful',line:'Doors open. Needles down. You pick the first track.',use:'Take a side for a spin.',avoid:'Try our product.',rule:'Play with record words when the news is good. Keep bad news direct.'}
 ];
 const tones=[
  ['Your record is here. Pick it up at the counter.','Your record just arrived. Come pick it up at the counter.','It’s here! Your record is waiting at the counter!'],
  ['Your record is late. Pick it up tomorrow.','Sorry for the wait. Your record will be ready tomorrow.','One more sleep! Your record will be here tomorrow!']
 ];
 const guidance=[
  ['The information is clear. Would a little excitement add to the moment?', 'The news comes first, followed by an action.', 'Could the excitement feel personal? What if this was their tenth order?'],
  ['The new day is clear. Does the customer feel heard?', 'An apology acknowledges the trouble. The next sentence gives a new day.', 'Who is excited about the delay? Consider how it sounds to someone who made the trip.']
 ];
 const key='fnf-naming-v1',slots=['a','b','c'],letters=['A','B','C'];
 const limits={answer:48,spoken0:24,spoken1:24,spoken2:24,seen0:24,seen1:24,seen2:24,mix:24,name:24,a:24,b:24,c:24,reason:160,promise:150,trait:20,use:86,avoid:86,rule:144,
  invite:156,delay:156,match:160,response:160,heard0:48,heard1:48,heard2:48,memory0:48,memory1:48,memory2:48};
 const max={slot:2,clue:2,descriptor:1,left:4,right:4,voice:2,scenario:1,calm:2,energy:2,message:1};
 function blank(i){
  const d={};
  for(const k of Object.keys(limits))if(k!=='answer')d[k]='';
  for(const k of Object.keys(max))d[k]=0;
  return {...d,energy:1,calm:1,voice:i,a:groups[i].seeds[0],b:groups[i].seeds[1],c:groups[i].seeds[2]};
 }
 function clip(value,field){
  return Array.from(value.replace(/[\u0000-\u001F\u007F]/g,' ')).slice(0,limits[field]).join('');
 }
 function restore(){
  let raw;
  try{raw=JSON.parse(localStorage.getItem(key));}catch{}
  const drafts=[0,1].map(i=>{
   const d=blank(i),cached=raw?.drafts?.[i];
   for(const k of Object.keys(d)){
    const v=cached?.[k];
    if(limits[k]&&typeof v==='string')d[k]=clip(v,k);
    if(Number.isInteger(v)&&v>=0&&v<=max[k])d[k]=v;
   }
   return d;
  });
  return {audience:raw?.audience===1?1:0,drafts};
 }
 let data,lesson,undo,timer,trial,dialog;
 const store=()=>data??=restore();
 const group=()=>groups[store().audience];
 const draft=()=>store().drafts[data.audience];
 const getName=()=>ShopName.clean(draft().name);
 const displayName=()=>getName()||'Side B';
 const which=()=>lesson.id.slice('naming-'.length);
 const candidates=()=>slots.map((k,i)=>ShopName.clean(draft()[k])||group().seeds[i]);
 const current=()=>candidates()[draft().slot];
 const mix=()=>draft().mix.trim()||group().left[draft().left]+' '+group().right[draft().right];
 const voice=()=>voices[draft().voice];
 const words=field=>draft()[field].trim()||voice()[field];
 function messages(){
  const night=store().audience,s=draft(),day=night?'Saturday':'Sunday',time=night?'11 PM':'10 AM',later=night?'11:30 PM':'10:30 AM';
  const openings=['Save a seat beside us.','Listening session.','Bring your ears. We’ll bring the vinyl.'];
  const delays=['Sorry for the wait.','New start time.','Hold that beat.'];
  return {day,time,later,
   invite:s.invite.trim()||openings[s.voice]+' Join us '+day+' at '+time+'.',
   delay:s.delay.trim()||delays[s.voice]+' Our '+day+' session starts 30 minutes late, at '+later+'.'};
 }
 function save(){
  const el=$('#nv-save');
  try{localStorage.setItem(key,JSON.stringify(data));el.textContent='Saved in this browser';}
  catch{el.textContent='In memory only · Download to keep your work';}
 }
 const button=(k,text,on)=>`<button type="button" data-nv="${k}"${on===undefined?'':' aria-pressed="'+!!on+'"'}>${esc(text)}</button>`;
 const row=(...items)=>'<div class="ct-buttons">'+items.join('')+'</div>';
 const hint=t=>`<small class="nv-hint">${esc(t)}</small>`;
 const link=(id,text)=>`<a class="nv-link" href="${lessonLink(id)}">${esc(text)} ↗</a>`;
 const pick=(k,title,options,selected=draft()[k])=>`<div class="nv-pick" role="group" aria-label="${esc(title)}"><span>${esc(title)}</span>${row(...options.map((text,i)=>button(k+'-'+i,text,selected===i)))}</div>`;
 const abc=()=>pick('slot','Name to try',letters);
 const field=(k,title,placeholder='',value=draft()[k])=>{
  const attr=`data-nv-field="${k}" maxlength="${limits[k]*2}" placeholder="${esc(placeholder)}" autocomplete="off"`;
  return `<label class="nv-field"><span>${esc(title)}</span>${limits[k]<=48?`<input type="text" ${attr} value="${esc(value)}">`:`<textarea rows="${limits[k]<100?2:3}" ${attr}>${esc(value)}</textarea>`}</label>`;
 };
 function controls(){
  const s=draft(),g=group(),m=messages(),v=voice(),energy=s.scenario?s.calm:s.energy,brief=StrategyBook.getBrief();
  const context=lesson.order<2?'':`<div class="nv-context">${link('naming-mixer',g.name)} · ${lesson.order<6?g.who:esc(displayName())}</div>`;
  return context+panel();
  function panel(){
   switch(which()){
    case 'clues':return pick('clue','What does the name tell you?',types)+
     hint('Imagine you’re across the street. What would you expect to find inside? Add the description above to check your guess.');
    case 'mixer':return pick('audience','Who is walking past?',['Sunday','Midnight'],data.audience)+
     (brief?row(button('brief','Use my brief'))+hint(groups[brief.brief].name+' · '+brief.promise):link('strategy-brief','Start with a strategy brief'))+
     pick('left','First word',g.left)+pick('right','Second word',g.right)+
     field('mix','My version',g.left[s.left]+' '+g.right[s.right])+hint('Each audience has its own names and writing. Shuffle changes the two source words. Clear your version to use the mix.')+
     link('naming-shortlist','Take it to the shortlist');
    case 'shortlist':return pick('slot','Where should your mix go?',letters)+hint('Your mix is “'+mix()+'”. Bring it into the selected slot or type a new name below.')+
     slots.map((k,i)=>field(k,'Name '+letters[i],g.seeds[i])).join('')+hint('Up to 24 characters per name. Empty slots use the sample name.');
    case 'sound':return abc()+field('heard'+s.slot,'What they wrote','Read a sentence out loud first',s['spoken'+s.slot]===current()?s['heard'+s.slot]:'')+
     hint('Keep the screen out of sight. Ask someone to write the name the way they heard it. Each name keeps its own result.')+link('naming-shortlist','Edit the names');
    case 'recall':return abc()+hint('Choose a name, then run the test. Invite the reader over only once the test screen is open. They can choose a timed or untimed look.')+
     (s['seen'+s.slot]===current()&&s['memory'+s.slot]?row(button('review','Review last attempt')):'')+link('naming-shortlist','Edit the names');
    case 'choice':return abc()+field('reason','Why this name?','Which clue mattered most?')+
     `<div class="nv-choice" id="nv-chosen">${chosenLabel()}</div>`+
     hint('“Choose this name” saves a copy. Editing your shortlist later leaves that copy intact.')+link('naming-shortlist','Revisit the shortlist');
    case 'voice':return pick('voice','Whose voice fits?',voices.map(item=>item.name))+
     (s.trait?hint('Your brief suggests '+s.trait+'. Try it beside another voice.'):'')+
     hint('The shop just opened for the day. Which greeting sounds like someone you would ask for help?')+link('naming-choice','Choose a shop name');
    case 'words':return field('use','Say this',v.use)+field('avoid','Avoid this',v.avoid)+field('rule','A rule for the next writer',v.rule)+
     hint('Both signs should invite someone to listen. Empty fields show the '+v.name.toLowerCase()+' examples.');
    case 'tone':return pick('scenario','What happened?',['Good news','Delay'])+
     `<label class="ct-slider"><span>Energy</span><input type="range" min="0" max="2" step="1" value="${energy}" aria-label="Energy" aria-valuetext="${levels[energy]}" data-nv-field="energy"><output id="nv-energy">${levels[energy]}</output></label>`+
     hint('Each situation keeps its own setting. Read the message as the customer who placed the order.');
    case 'messages':return pick('message','Notice to edit',['Invitation','Delay'])+
     hint(m.day+' listening session · '+m.time+'. A late delivery pushes the start to '+m.later+'.')+
     (s.message?field('delay','Delay notice',m.delay):field('invite','Invitation text',m.invite))+
     hint('The shop name goes on the sign separately. Leave it out of your wording so you can test the voice on its own.')+link('naming-words','Review the writing rule');
    case 'reader':return hint('Choose Show both messages before inviting someone over. Ask which words sound alike and what time they would arrive.')+
     field('match','Which words sound like the same person?')+field('response','What would the reader do?')+link('naming-messages','Revise the notices');
    case 'guide':return field('rule','A rule for the next writer',v.rule)+hint('Download the guide as plain text or save the sign as an SVG you can scale.')+
     (getName()?hint('In either design exercise, select Use my name to try “'+getName()+'” on your work.'):hint('Side B is the working name. Choose a name in 06 to use it in the other books.'))+
     `<div class="nv-links">${link('naming-choice','Choose a name')}${link('color-palette','Try the record sleeve')}${link('type-wordmark','Try the wordmark')}</div>`;
   }
  }
 }
 const levels=['Quiet','Steady','Excited'];
 const chosenLabel=()=>getName()?'Chosen name · '+esc(getName()):'Still using Side B';

 function cover(){
  return `<svg class="nv-cover" viewBox="0 0 108 100" aria-hidden="true" fill="currentColor">
   <path d="M5 9H95V72H47L23 92V72H5Z"/>
   <g fill="var(--voice-paper)">${[21,51].map(x=>`<path transform="translate(${x} 22)" d="M0 35V22C0 9 8 1 22 0V8C15 10 11 14 11 18H22V35Z"/>`).join('')}</g>
  </svg>`;
 }
 const tag=t=>`<div class="nv-tag">${esc(t)}</div>`;
 const line=(title,value)=>`<div class="nv-line">${tag(title)}<p dir="auto">${esc(value)}</p></div>`;
 const note=(title,value,cls='')=>`<div class="nv-print ${cls}">${tag(title)}<h2 dir="auto">${esc(value)}</h2></div>`;
 const entry=(k,t)=>`<div class="nv-entry"><span>${esc(k)}</span><span>${esc(t)}</span></div>`;
 function sign(name,describe=true){
  const paper='#233377',cream='#ffefbb',ink='#20251f',accent='#ff774c';
  const font='Arial, Helvetica, sans-serif',size=Math.min(106,575/Math.max(1,ShopName.width(name,font,900)));
  const baseline=Math.round((describe?203:223)+size*.34);
  const text=esc(name);
  return `<svg class="nv-sign" xmlns="http://www.w3.org/2000/svg" width="720" height="376" viewBox="0 0 720 376" role="img" aria-label="${text}${describe?', Independent record shop':''}">
   <g fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round">
    <path d="M10 15h700M115 15v94M605 15v94"/>
    <path d="M101 36h28v17h-28zM591 36h28v17h-28z" fill="${cream}" stroke-width="5"/>
   </g>
   <rect x="15" y="89" width="690" height="278" rx="26" fill="${ink}"/>
   <rect x="10" y="78" width="690" height="276" rx="26" fill="${paper}" stroke="${ink}" stroke-width="6"/>
   <rect x="24" y="92" width="662" height="248" rx="15" fill="none" stroke="${cream}" stroke-width="2.5"/>
   <g fill="${cream}">${[115,605].map(x=>`<circle cx="${x}" cy="107" r="6"/>`).join('')}</g>
   <path d="M296 114h118" stroke="${cream}" stroke-width="2"/>
   <circle cx="355" cy="114" r="23" fill="${cream}"/><circle cx="355" cy="114" r="18" fill="${paper}"/>
   <circle cx="355" cy="114" r="10" fill="${accent}"/><circle cx="355" cy="114" r="3" fill="${paper}"/>
   <g text-anchor="middle" fill="${cream}" font-family="${font}">
    <text x="355" y="${baseline}" font-size="${size.toFixed(2)}" font-weight="900" letter-spacing="-.035em">${text}</text>
    ${describe?'<text x="355" y="304" font-size="27" letter-spacing="1.2">Independent record shop</text>':''}
   </g></svg>`;
 }
 function guide(){
  const s=draft(),g=group(),m=messages(),v=voice();
  return [
   ['Audience',g.who],['Promise',s.promise||g.promise],['Why this name',s.reason.trim()||'No decision note yet.'],
   ['Voice',v.name],['Writing rule',words('rule')],['Say this',words('use')],['Avoid this',words('avoid')],
   ['Good news / '+levels[s.energy],tones[0][s.energy]],['Delay / '+levels[s.calm],tones[1][s.calm]],
   ['Invitation',m.invite],['New start time',m.delay],['What sounded familiar',s.match.trim()||'Not tested yet.'],
   ['What the reader would do',s.response.trim()||'Not tested yet.']
  ];
 }
 function receipt(name){
  return `<div class="nv-receipt"><strong dir="auto">${esc(name)}</strong>${entry('Listening room','01')+entry('Used LP','18.00')+entry('Total','18.00')}<i aria-hidden="true"></i></div>`;
 }
 function preview(){
  const s=draft(),g=group(),v=voice(),m=messages(),name=current(),n=s.slot,chosen=displayName(),heard=s['spoken'+n]===name?s['heard'+n].trim():'',memory=s['seen'+n]===name?s['memory'+n].trim():'';
  switch(which()){
   case 'clues':return sign(starters[s.clue],!!s.descriptor)+line(types[s.clue],clues[s.clue]);
   case 'mixer':return tag('Word mix / '+g.name)+`<div class="nv-mix">${['left','right'].map(k=>`<div>${[-1,0,1].map(i=>`<span>${g[k][(s[k]+i+5)%5]}</span>`).join('')}</div>`).join('')}</div>`+
    note(s.mix.trim()?'Your version':'On the door',mix(),'nv-ink')+line('Promise to '+g.who.toLowerCase(),s.promise||g.promise);
   case 'shortlist':return tag('Shortlist / '+g.name)+`<div class="nv-set">${candidates().map((item,i)=>`<div class="nv-sleeve ${i===s.slot?'nv-current':''}"><span>${letters[i]}</span><b dir="auto">${esc(item)}</b><i aria-hidden="true"></i></div>`).join('')}</div>`+hint('Could a stranger tell the three apart after hearing them once?');
   case 'sound':return `<div class="nv-bubbles">${['Meet me at '+name+'.','Is this '+name+'?','I found this record at '+name+'!'].map(t=>`<p dir="auto">${esc(t)}</p>`).join('')}</div>`+line('Spoken name',name)+line('What they wrote',heard||'Waiting for a spelling.');
   case 'recall':return note('Name '+letters[n]+' / Memory test','Ready for a reader?','nv-ink')+line('Before you begin','The reader will see the name by itself. Ask them to type what they remember once it disappears.')+
    (memory?line('Last attempt',memory):hint('Choose Run recall test to open a clean screen.'));
   case 'choice':return sign(name)+receipt(name)+line('Spelling / Recall',(heard||'No spelling yet')+'  /  '+(memory||'No recall yet'))+
    (s.reason.trim()?line('Decision note',s.reason.trim()):'');
   case 'voice':return `<div class="nv-counter">${tag(chosen+' / At the counter')}<i aria-hidden="true">“</i><h2>${esc(v.line)}</h2><b>${esc(v.name)}</b></div>`+
    line('The same news','The shop is open. What gives the speaker away?');
   case 'words':return note('Say this',words('use'))+note('Avoid this',words('avoid'),'nv-coral')+line('Rule for a '+v.name.toLowerCase()+' voice',words('rule'));
   case 'tone':{
    const e=s.scenario?s.calm:s.energy;
    return `<div class="nv-text">${tag('Message from '+chosen)}<div class="nv-wave" aria-hidden="true">${Array.from({length:39},(_,i)=>`<i style="height:${10+Math.round((e+1)*27*Math.abs(Math.cos(i*.78)*Math.sin(i*.19)))}%"></i>`).join('')}</div><p>${esc(tones[s.scenario][e])}</p></div>`+
     line(levels[e]+' / '+(s.scenario?'Delay':'Good news'),guidance[s.scenario][e]);
   }
   case 'messages':{
    const copy=s.message?m.delay:m.invite;
    return `<div class="nv-poster ${s.message?'nv-late':''}">${tag(chosen)}<div class="nv-record" aria-hidden="true"></div><h2 dir="auto">${esc(copy)}</h2>${tag('Listening room / '+(s.message?'Update':'Invitation'))}</div>`+
     hint(Array.from(copy).length+' characters · Would someone know when to arrive?');
   }
   case 'reader':return note('First message',m.invite)+note('Update',m.delay,'nv-coral')+
    line('Familiar words',s.match.trim()||'Record what the reader noticed.')+(s.response.trim()?line('Next step',s.response.trim()):'');
   case 'guide':return `<div class="nv-guide">${tag(g.name+' / Writing guide')}<h2 dir="auto">${esc(chosen)}</h2>${line('Writing rule',words('rule'))}${guide().filter(([title])=>title!=='Writing rule').map(([title,copy])=>line(title,copy)).join('')}</div>`;
  }
 }
 function workbench(l){
  store();clearTimeout(timer);lesson=l;undo=null;dialog=null;
  return `<section class="workbench ct nv" aria-label="Naming and result">
   <div class="bench-toolbar"><span class="bench-title">Words + result</span><div class="bench-actions">
    ${button('example',l.label)}${which()==='guide'?button('sign','Save sign'):''}
   </div></div>
   <div class="panes">
    <section class="code-pane" aria-label="Naming controls">
     <div class="file-tabs"><span>${l.panel}</span><button type="button" class="reset-button" data-nv="reset">Reset</button></div>
     <div class="ct-tools" id="nv-tools" tabindex="-1">${controls()}</div>
     <div class="editor-foot"><span>Naming / ${two(l.order+1)}</span><button type="button" data-nv="undo" hidden>Undo change</button></div>
    </section>
    <section class="preview-pane" aria-label="Live preview">
     <div class="preview-toolbar"><strong>Preview</strong><button id="focus-preview" data-action="focus" aria-pressed="false">Focus preview</button></div>
     <div class="ct-paper"><div id="nv-result" aria-live="polite"></div></div>
    </section>
   </div>
   <div class="bench-status"><span id="nv-save"></span><span>Live preview</span></div>
   <dialog id="nv-dialog" aria-label="Reading room"><div id="nv-card" aria-live="polite"></div><form method="dialog"><button>Close</button></form></dialog>
  </section>`;
 }
 function paint(){
  $('#nv-result').innerHTML=preview();
  if(which()==='clues'){
   const b=$('[data-nv="example"]');
   b.textContent=draft().descriptor?'Hide description':'Show description';
   b.setAttribute('aria-pressed',!!draft().descriptor);
  }
 }
 function sync(){
  $('#nv-tools').innerHTML=controls();
  $('[data-nv="undo"]').hidden=!undo;
  paint();save();
 }
 function show(html){
  dialog=$('#nv-dialog');$('#nv-card').innerHTML=html;
  if(!dialog.open)dialog.showModal();
 }
 function recall(){
  trial={name:current(),index:draft().slot,value:''};
  show(note('Memory test','One look. Then type what you remember.')+row(button('reveal','Reveal name'),button('manual','Untimed look')));
 }
 function hideName(){
  clearTimeout(timer);
  if(!dialog?.open)return;
  show(field('answer','What name do you remember?','Type from memory','')+row(button('compare','Compare'),button('again','Try again')));
  $('[data-nv-field="answer"]').focus();
 }
 function reveal(timed){
  clearTimeout(timer);
  show(`<div class="nv-reveal" dir="auto">${esc(trial.name)}</div>`+(timed?'':row(button('hide','Hide name'))));
  if(timed)timer=setTimeout(hideName,3000);
  else $('[data-nv="hide"]').focus();
 }
 function compare(value){
  show(note('On the sign',trial.name)+note('From memory',value||'Nothing recalled','nv-coral')+row(button('again','Try again')));
  $('[data-nv="again"]').focus();
 }
 function download(svg){
  const text=[displayName()+' / Writing guide',group().name,...guide().map(([title,value])=>title+'\n'+value)].join('\n\n');
  const blob=new Blob([svg?sign(displayName()):text+'\n'],{type:svg?'image/svg+xml;charset=utf-8':'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=svg?'shop-sign.svg':'shop-voice.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
 }
 function checkpoint(fields=lesson.fields){
  const s=draft();undo=Object.fromEntries(fields.map(k=>[k,s[k]]));
 }
 function example(){
  const s=draft(),m=messages();
  switch(which()){
   case 'clues':s.descriptor=1-s.descriptor;break;
   case 'mixer':{
    const i=(s.left*5+s.right+1+Math.floor(Math.random()*24))%25;
    s.left=Math.floor(i/5);s.right=i%5;break;
   }
   case 'shortlist':{
    const k=slots[s.slot];
    checkpoint([k]);s[k]=mix();notify('Added to '+letters[s.slot]+'. Undo change is below the controls.');break;
   }
   case 'sound':s.slot=(s.slot+1)%3;break;
   case 'recall':return recall();
   case 'choice':checkpoint(['name']);s.name=ShopName.clean(current());notify('Chosen name saved. You can now use it in Color Theory and Typography.');break;
   case 'voice':return show(voices.map(v=>note(v.name,v.line)).join(''));
   case 'words':return show(note('Say this',voice().use)+note('Avoid this',voice().avoid,'nv-coral')+line('Why',voice().rule));
   case 'tone':s.scenario=1-s.scenario;break;
   case 'messages':
   case 'reader':return show(note('01',m.invite)+note('02',m.delay,'nv-coral'));
   case 'guide':return download(false);
  }
  sync();
 }
 function input(e){
  const el=e.target,k=el.dataset.nvField,s=draft();
  if(!k||e.isComposing)return;
  if(k==='energy'){
   const value=Math.min(2,Math.max(0,Math.round(Number(el.value))));
   s[s.scenario?'calm':'energy']=value;
   $('#nv-energy').textContent=levels[value];el.setAttribute('aria-valuetext',levels[value]);
  }else{
   if(!Object.hasOwn(limits,k))return;
   const next=clip(el.value,k);
   if(el.value!==next)el.value=next;
   if(k==='answer'){trial.value=next;return;}
   if(k.startsWith('heard'))s['spoken'+s.slot]=current();
   s[k]=next;
  }
  paint();save();
 }
 function click(e){
  const b=e.target.closest('button[data-nv]');if(!b)return;
  const id=b.dataset.nv,[k,v]=id.split('-'),s=draft();
  if(k==='example'){example();return;}
  if(k==='sign'){download(true);return;}
  if(k==='reveal'||k==='manual'){reveal(k==='reveal');return;}
  if(k==='hide'){hideName();return;}
  if(k==='again'){recall();return;}
  if(k==='review'){trial={name:current(),index:s.slot};compare(s['memory'+s.slot]);return;}
  if(k==='compare'){
   const value=trial.value.trim()||'Nothing recalled';
   s['seen'+trial.index]=trial.name;s['memory'+trial.index]=value;
   compare(value);sync();return;
  }
  if(k==='reset'){
   checkpoint();const defaults=blank(data.audience);
   for(const field of lesson.fields)s[field]=defaults[field];
   notify('Starter restored. Undo change is below the controls.');
  }else if(k==='undo'&&undo){Object.assign(s,undo);undo=null;}
  else if(k==='audience'){data.audience=Number(v);undo=null;}
  else if(k==='brief'){
   const brief=StrategyBook.getBrief();if(!brief)return;
   data.audience=brief.brief;
   checkpoint(['promise','trait']);
   draft().promise=brief.promise;draft().trait=brief.trait;
   notify('Audience, promise and suggested voice copied from Brand Strategy.');
  }else if(v!==undefined&&Object.hasOwn(max,k))s[k]=Number(v);
  else return;
  sync();
  if(!b.isConnected)$('[data-nv="'+id+'"]')?.focus({preventScroll:true});
 }
 function mount(){
  const desk=$('.nv');
  desk.addEventListener('click',click);desk.addEventListener('input',input);desk.addEventListener('compositionend',input);
  $('#nv-dialog').addEventListener('close',()=>clearTimeout(timer));
  paint();save();
 }
 return {study,workbench,mount,cover,example,getName};
})();
const namingStudy=NamingBook.study;
