'use strict';
// Book 08 shares the lesson desk, progress and navigation with the rest of FNF.
const TypographyBook=(()=>{
 const book={
  id:'typography',number:'08',name:'Typography',file:'',tagline:'Give a record shop a voice in type.',
  description:'Look closely at letters, tune the gaps between them and decide what someone should read first. Finish with a poster and ticket for Side B, a neighborhood record shop.',
  prerequisite:'Start here with no design or coding experience. You can bring a palette from Color Theory or use the colors in this book.',
  outcome:'Take home a poster, a ticket and notes from a five-second reading test.',
  chapters:[
   {id:'letters',title:'Reading letterforms',description:'Compare the shapes of letters, name their parts and try different styles.'},
   {id:'space',title:'Working with space',description:'Adjust a pair of letters, a whole word and the distance between lines.'},
   {id:'readers',title:'Designing for readers',description:'Set a paragraph, direct the eye and pair two typefaces.'},
   {id:'brief',title:'A brand in type',description:'Give Side B a wordmark. Try it on a poster and a ticket, then test what people remember.'}
  ]
 };
 books.push(book);
 const refs={
  basics:['https://www.adobe.com/creativecloud/design/discover/typography.html','Adobe · Typography basics'],
  anatomy:['https://fonts.google.com/knowledge/glossary/x_height','Google Fonts · X-height'],
  space:['https://helpx.adobe.com/indesign/using/kerning-tracking.html','Adobe · Kerning and tracking'],
  leading:['https://helpx.adobe.com/indesign/using/leading.html','Adobe · Leading'],
  readers:['https://designsystem.digital.gov/components/typography/','U.S. Web Design System · Typography'],
  presentation:['https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html','W3C · Visual presentation']
 };
 const settings={
  families:['Type sampler','Try iiiWWW',{sample:'iiiWWW'},'basics',['sample']],
  anatomy:['Letter anatomy','Find the descender',{guide:4},'anatomy',['guide']],
  styles:['Weight and style','Try bold italic',{bold:1,italic:1},'basics',['face','bold','italic']],
  kerning:['One pair','Bring them closer',{gap:-8},'space',['pair','gap']],
  tracking:['Whole word','Open up the capitals',{tracking:16,lower:0},'space',['tracking','lower']],
  leading:['Between lines','Give it room',{leading:155},'leading',['leading']],
  measure:['Line length','Try short lines',{measure:15},'presentation',['measure','align']],
  hierarchy:['Reading order','Lead with the time',{order:2},'readers',['order']],
  pairing:['Type pairing','Try a serif title',{title:0,body:1},'basics',['title','body']],
  wordmark:['Shop name','Try a bold wordmark',{mark:1,heavy:1,caps:1,spacing:-4},'basics',['brief','shopName','mark','heavy','caps','spacing']],
  poster:['Event design','Try the ticket',{format:1},'readers',['priority','title','body','detail','palette','format']],
  proof:['Visitor test','Five-second test',{},'readers',['memory','revision','again']]
 };
 function study(chapter,id,copy){
  const [panel,label,preset,source,fields]=settings[id], [ref,refName]=refs[source];
  addLesson(book.id,chapter,'type-'+id,{...copy,mode:'typography',files:[],short:copy.intro,panel,label,preset,fields,ref,refName:refName+' ↗'});
 }
 const storage='fnf-type-v1';
 const initial={sample:'Rag',guide:0,face:0,bold:0,italic:0,pair:0,gap:8,tracking:0,lower:0,leading:95,measure:28,align:0,order:0,
  title:1,body:1,brief:0,shopName:'',mark:0,heavy:0,caps:0,spacing:0,priority:0,detail:18,palette:null,format:0,memory:'',revision:'',again:''};
 const bounds={guide:[0,4],gap:[-48,24],tracking:[-10,22],leading:[85,205],measure:[12,44],order:[0,2],title:[0,2],body:[0,2],mark:[0,2],spacing:[-8,16],detail:[12,22]};
 const validPalette=p=>Array.isArray(p)&&p.length===3&&p.every(c=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c));
 let s,lesson,undo,clock,fromColor;
 function read(key){
  try{return JSON.parse(localStorage.getItem(key))||{};}catch{return {};}
 }
 function restore(){
  const data=read(storage),out={...initial};
  for(const k of Object.keys(initial)){
   const v=data[k],[min,max]=bounds[k]||[0,1];
   if(typeof initial[k]==='string'&&typeof v==='string')out[k]=v.slice(0,k==='sample'?12:600);
   if(typeof initial[k]==='number'&&Number.isInteger(v)&&v>=min&&v<=max)out[k]=v;
  }
  out.shopName=ShopName.clean(data.shopName);
  if(validPalette(data.palette))out.palette=data.palette;
  return out;
 }
 function save(){
  const el=$('#ty-save');
  try{localStorage.setItem(storage,JSON.stringify(s));el.textContent='Saved in this browser';}
  catch{el.textContent='In memory only · Download your final design to keep it';}
 }
 const families=['Serif','Sans serif','Monospace'];
 const faces=['Georgia, "Times New Roman", serif','Arial, Helvetica, sans-serif','"Courier New", Courier, monospace'];
 const font=i=>esc(faces[i]);
 const tone=['First Spin','After Hours'];
 const time=['10 AM','12 AM'];
 const day=['SUN 21 JUN','SAT 20 JUN'];
 const audience=['Sunday · Welcome someone buying a record for the first time.','Midnight · Help a DJ spot a limited release before the doors open.'];
 const shopName=()=>s.shopName||'Side B';
 const word=()=>s.caps?shopName().toUpperCase():shopName();
 // Reserve the widest setting so the size stays steady while learners adjust tracking.
 function markWidth(){
  const name=word();
  return ShopName.width(name,faces[s.mark],s.heavy?700:400)+Array.from(name).length*bounds.spacing[1]/100+.2;
 }
 const colors=()=>s.palette||(s.brief?['#251937','#fff2c8','#ff6747']:['#ffdb93','#24201f','#e7461c']);
 const action=(name,text,pressed)=>`<button type="button" data-ty="${name}"${pressed===undefined?'':' aria-pressed="'+!!pressed+'"'}>${text}</button>`;
 const row=(...items)=>'<div class="ct-buttons">'+items.join('')+'</div>';
 const choice=(k,name,list)=>`<div class="ty-choice" role="group" aria-label="${name}"><span>${name}</span>${row(...list.map((v,i)=>action(k+'-'+i,v,s[k]===i)))}</div>`;
 const note=text=>`<small class="ty-note">${text}</small>`;
 const tag=text=>`<div class="ty-tag">${text}</div>`;
 const pairedFaces=()=>choice('title','Title',families)+choice('body','Details',families);
 function unit(k){
  if(k==='leading')return (s[k]/100).toFixed(2)+' ×';
  if(k==='measure')return s[k]+' ch';
  if(k==='tracking'||k==='spacing')return (s[k]>0?'+':'')+s[k]+' / 100 em';
  return s[k]+' px';
 }
 function slider(k,label){
  const [min,max]=bounds[k];
  return `<label class="ct-slider"><span>${label}</span><input type="range" min="${min}" max="${max}" value="${s[k]}" data-ty-input="${k}" aria-label="${label}" aria-valuetext="${unit(k)}"><output id="ty-${k}">${unit(k)}</output></label>`;
 }
 const comment=(k,label)=>`<label class="ct-note">${label}<textarea rows="3" maxlength="600" data-ty-input="${k}">${esc(s[k])}</textarea></label>`;
 const audienceText=()=>`<p id="ty-brief">${audience[s.brief]}</p>`;
 function controls(){
  switch(lesson.id){
   case 'type-families':return `<label class="ty-text">Your sample<input data-ty-input="sample" maxlength="12" autocomplete="off" spellcheck="false" value="${esc(s.sample)}"></label>`+
    row(action('rag','Rag'),action('widths','iiiWWW'),action('shape','aegR'))+
    note('Compare the feet of the R and the width of each i. All three rows use the same size. The fonts come from your device.');
   case 'type-anatomy':return choice('guide','Highlight a part',['Baseline','X-height','Cap height','Ascender','Descender'])+note('Follow the orange line or stroke in the drawing. Find the same part in your own handwriting.');
   case 'type-styles':return choice('face','Family',families.slice(0,2))+row(action('bold','Bold',s.bold),action('italic','Italic',s.italic))+note('The first line stays regular and upright. Change one switch at a time.');
   case 'type-kerning':return choice('pair','Letter pair',['AV','To'])+slider('gap','Pair gap')+row(action('zero','No adjustment'))+note('The top pair stays loose. Zero uses the letters’ own widths with automatic kerning off. Move left to tuck the second letter in.');
   case 'type-tracking':return choice('lower','Letter case',['Capitals','Lowercase'])+slider('tracking','Letter spacing')+row(action('close','Tight'),action('open','Loose'))+note('One em is the current type size. Here each step adds or removes one hundredth of an em between letters.');
   case 'type-leading':return slider('leading','Line height')+row(action('tight','Tight'),action('room','Roomy'))+note('At 1.50 ×, the distance from one baseline to the next is one and a half times the type size.');
   case 'type-measure':return slider('measure','Line length')+row(action('short','Short'),action('long','Long'))+choice('align','Alignment',['Left','Center'])+note('One ch is the width of the digit 0 in this font. The column stops at the edge of the paper. Choose Focus preview for extra room.');
   case 'type-hierarchy':return choice('order','What stands out?',['All equal','Title first','Time first'])+note('Ask someone to glance at the notice. Which line can they repeat without looking back?');
   case 'type-pairing':return pairedFaces()+row(action('one','Match the title'))+note('The wording, sizes and positions stay fixed. Keep an eye on the time and place as you change the details.');
   case 'type-wordmark':return choice('brief','Audience',['Sunday','Midnight'])+audienceText()+SideBGuide.controls(action)+ShopName.controls(action,s.shopName)+choice('mark','Wordmark',families)+row(action('heavy','Bold',s.heavy),action('caps','Capitals',s.caps))+slider('spacing','Letter spacing')+'<a href="'+lessonLink('type-poster')+'">See it on the poster ↗</a>';
   case 'type-poster':return choice('format','View',['Poster','Ticket'])+choice('priority','Reading order',['Title first','Time first'])+slider('detail','Detail size')+pairedFaces()+
    row(action('palette','Use my colors',!!s.palette),action('house','House colors',!s.palette))+
    '<small id="ty-color-status" role="status"></small><p><a href="'+lessonLink('type-wordmark')+'">Edit audience and wordmark ↗</a></p><a href="'+lessonLink('color-palette')+'">Make a palette in Color Theory ↗</a>';
   case 'type-proof':return audienceText()+row(action('look','Show without timer'))+comment('memory','What, when and where did the visitor remember?')+comment('revision','What did you change on the second pass?')+comment('again','What did the visitor recall this time?')+'<a href="'+lessonLink('type-poster')+'">Revise one decision ↗</a>'+row(action('notes','Notes · TXT'));
  }
 }
 function workbench(l){
  if(!s)s=restore();
  clearTimeout(clock);lesson=l;undo=null;
  fromColor=read('fnf-color-v1').palette;
  const exportable=l.order>=10;
  return `<section class="workbench ct ty" aria-label="Typography and result">
    <div class="bench-toolbar"><span class="bench-title">Type + result</span><div class="bench-actions">
     <button type="button" class="button small" data-ty="example">${esc(l.label)}</button>
     ${exportable?row(action('poster','Poster · SVG'),action('ticket','Ticket · SVG')):''}</div></div>
    <div class="panes">
     <section class="code-pane" aria-label="Type controls">
      <div class="file-tabs"><span>${l.panel}</span><button type="button" class="reset-button" data-ty="reset">Reset</button></div>
      <div class="ct-tools" tabindex="-1">${controls()}</div>
      <div class="editor-foot"><span>Typography / ${two(l.order+1)}</span><button type="button" data-ty="undo" hidden>Undo reset</button></div>
     </section>
     <section class="preview-pane" aria-label="Live preview">
      <div class="preview-toolbar"><strong>Preview</strong><button id="focus-preview" data-action="focus" aria-pressed="false">Focus preview</button></div>
      <div class="ct-paper"><div id="ty-art"></div></div>
     </section>
    </div>
    <div class="bench-status"><span id="ty-save"></span><span>Live preview</span></div>
    <dialog id="ty-dialog" aria-label="Reading test"><div id="ty-test" aria-live="polite"></div><form method="dialog"><button>Close test</button></form></dialog>
   </section>`;
 }
 function cover(){
  return `<svg viewBox="0 0 128 112" class="ty-cover" aria-hidden="true">
    <path stroke="currentColor" stroke-dasharray="3 3" d="M0 18H128M0 44H128M0 93H128"/>
    <text x="5" y="92" fill="currentColor" font-family="Georgia,serif" font-size="105" font-style="italic">A</text>
    <text x="67" y="93" fill="currentColor" font-family="Arial,sans-serif" font-weight="bold" font-size="90">a</text>
   </svg>`;
 }
 function anatomy(){
  const labels=['Baseline','X-height','Cap height','Ascender','Descender'];
  const tips=['The line the letters rest on. The p continues below it.','From the baseline to the top of the lowercase x.','From the baseline to the top of the capital H.','The stem of the b rises above the x-height.','The stem of the p drops below the baseline.'];
  const g=s.guide,ink='#211e1e',spot='#d33a12';
  const lines=[176,95,38,26,238].map((y,i)=>`<path d="M4 ${y}H436" fill="none" stroke="${i===g?spot:'#a39d91'}" stroke-width="${i===g?2.5:1}" stroke-dasharray="${i===g?'none':'4 4'}"/>`).join('');
  const span=g===1||g===2?`<path d="M427 176V${g===1?95:38}m-5 0h10M422 176h10" stroke="${spot}" stroke-width="3"/>`:'';
  return tag('Anatomy / '+labels[g])+`<svg class="ty-anatomy" viewBox="0 0 440 264" role="img" aria-label="H x b p. ${tips[g]}">
   <g fill="${ink}">
    <path d="M16 38h20v59h54V38h20v138H90v-60H36v60H16Z"/>
    <path d="M128 95h23l19 27 18-27h23l-30 40 31 41h-24l-19-28-19 28h-23l31-41Z"/>
    <path d="M228 26h18v150h-18Z M337 95h18v143h-18Z"/>
    <path fill-rule="evenodd" d="M228 135.5a42 40.5 0 1 0 84 0a42 40.5 0 1 0-84 0 M246 135.5a24 24 0 1 0 48 0a24 24 0 1 0-48 0 M337 135.5a42 40.5 0 1 0 84 0a42 40.5 0 1 0-84 0 M355 135.5a24 24 0 1 0 48 0a24 24 0 1 0-48 0"/>
    ${g===3?'<rect x="228" y="26" width="18" height="69" fill="'+spot+'"/>':g===4?'<rect x="337" y="176" width="18" height="62" fill="'+spot+'"/>':''}
   </g>${lines}${span}
  </svg>`+note(tips[g]);
 }
 function specimens(){
  const value=s.sample||'Rag',size=Math.min(20,90/Math.max(1,Array.from(value).length));
  return families.map((family,i)=>tag(family)+`<div class="ty-specimen" dir="auto" style="font:normal ${size}cqw/1.12 ${font(i)}">${esc(value)}</div>`).join('');
 }
 function compare(label,reference,attempt){
  return '<div class="ty-example">'+tag('Original')+reference+tag(label)+attempt+'</div>';
 }
 function styles(){
  const text=(bold,italic)=>`<div class="ty-title" style="font-family:${font(s.face)};font-weight:${bold?700:400};font-style:${italic?'italic':'normal'}">Big Band</div>`;
  return compare((s.bold?'Bold':'Regular')+(s.italic?' italic':' upright'),text(0,0),text(s.bold,s.italic));
 }
 function pair(){
  const [a,b]=s.pair?'To':'AV';
  const display=gap=>`<div class="ty-pair"><span>${a}</span><span style="margin-left:${gap}px">${b}</span></div>`;
  return compare('Your pair',display(18),display(s.gap));
 }
 function track(){
  const display=k=>`<div class="ty-track" style="letter-spacing:${k/100}em">${s.lower?'stereo':'STEREO'}</div>`;
  return compare('Your spacing',display(0),display(s.tracking));
 }
 const story='Every Sunday, we play a record from the first track to the last. Bring a friend, pull up a chair and stay for the quiet space between songs. When the needle lifts, the next pick is yours.';
 function reading(lines){
  const style=lines?'line-height:'+s.leading/100:'width:'+s.measure+'ch;text-align:'+(s.align?'center':'left');
  return tag('Side B / Listening notes')+`<article class="ty-reading"><p style="${style}">${story}</p></article>`+note(lines?'Listen for the pause between lines as you read.':'Find the start of the line after “friend”. Did your eyes have to search for it?');
 }
 function notice(pairing){
  const title=pairing?s.title:1,details=pairing?s.body:1;
  const copy=['First Spin','10 AM','Sun 21 Jun','Side B'];
  const emphasis=pairing?1:s.order;
  return `<div class="ty-notice">
   <div class="ty-disc" aria-hidden="true"></div>
   <div>${copy.map((line,i)=>`<div class="${i+1===emphasis?'ty-loud':''}" style="font-family:${font(i?details:title)}">${line}</div>`).join('')}</div>
  </div>`+note(pairing?families[title]+' title / '+families[details]+' details':['One size, one weight','Title first','Time first'][emphasis]);
 }
 function markStudy(){
  const mark=`<span dir="auto" style="--mark-width:${markWidth()};font-family:${font(s.mark)};font-weight:${s.heavy?700:400};letter-spacing:${s.spacing/100}em">${esc(word())}</span>`;
  const [bg,ink,accent]=colors();
  return tag('Shop sign')+`<div class="ty-sign" style="background:${bg};color:${ink}">${mark}</div>`+
   tag('Record spine')+`<div class="ty-spine" style="background:${ink};color:${bg}">${mark}<i style="background:${accent}"></i><b>${s.shopName?'№ 007':'SB—007'}</b></div>`+
   note('Same name, same spacing. Read the spine from an arm’s length away.');
 }
 // Separate SVG layouts keep the ticket and the full-size poster usable away from the desk.
 function print(ticket=false,clipId='ty-window'){
  const [paper,ink,accent]=colors(),i=s.brief;
  const w=ticket?532:432,h=ticket?214:550;
  const title=tone[i],when=time[i],date=day[i],venue=shopName()+' / Room 2';
  const location=s.shopName?'Listening room 2':venue;
  const type=(text,x,y,size,family,weight=400,extra='')=>`<text x="${x}" y="${y}" font-family="${font(family)}" font-size="${size}" font-weight="${weight}" fill="${ink}" ${extra}>${esc(text)}</text>`;
  const width=markWidth(),showLabel=!ticket&&width*36<=260;
  const size=Math.min(ticket?25:36,(ticket?352:384)/width);
  const shop=type(word(),20,ticket?35:47,size,s.mark,s.heavy?700:400,'letter-spacing="'+(s.spacing/100)+'em"');
  const line=(y,x)=>`<path stroke="${ink}" stroke-width="1.5" d="M20 ${y}H${x}"/>`;
  const vinyl=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${accent}"/>${Array.from({length:9},(_,n)=>`<circle r="${r*(.42+.06*n)}" fill="none" stroke="${ink}" stroke-width="${n%3===0?2.7:1}"/>`).join('')}<circle r="${r*.32}" fill="${ink}"/><circle r="${r*.058}" fill="${paper}"/></g>`;
  const headline=s.priority?when:title,secondary=s.priority?title:when;
  const mainFace=s.priority?s.body:s.title,secondFace=s.priority?s.title:s.body;
  const large=s.priority?96:(i?57:67);
  const data=ticket?
   shop+line(46,377)+type(headline,18,111,large*.88,mainFace,700)+
   type(secondary,20,149,27,secondFace,700)+line(162,377)+
   type(date,20,193,s.detail*.84,s.body)+type(location,377,193,s.detail*.84,s.body,400,'text-anchor="end"')+
   `<path stroke="${ink}" stroke-dasharray="6 5" d="M396 0V214"/>`+
   vinyl(464,85,53)+type('ADMIT ONE',464,176,15,2,700,'text-anchor="middle"')+type('№ 013',464,196,12,2,400,'text-anchor="middle"'):
   shop+(showLabel?type('LISTENING ROOM',412,42,14,2,700,'text-anchor="end"'):'')+line(62,412)+
   type(headline,18,152,large,mainFace,700)+
   `<defs><clipPath id="${clipId}"><rect x="20" y="175" width="392" height="230"/></clipPath></defs>
   <g clip-path="url(#${clipId})">${vinyl(95,275,192)}${vinyl(345,323,163)}</g>`+
   type(secondary,18,470,s.priority?45:60,secondFace,700)+line(489,412)+
   type(date,20,524,s.detail,s.body)+type(location,412,524,s.detail,s.body,400,'text-anchor="end"');
  return `<svg class="ty-print" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}, ${date}, ${when}, ${esc(venue)}"><rect width="100%" height="100%" fill="${paper}"/>${data}</svg>`;
 }
 function renderArt(){
  switch(lesson.id){
   case 'type-families':return specimens();
   case 'type-anatomy':return anatomy();
   case 'type-styles':return styles();
   case 'type-kerning':return pair();
   case 'type-tracking':return track();
   case 'type-leading':return reading(true);
   case 'type-measure':return reading(false);
   case 'type-hierarchy':return notice(false);
   case 'type-pairing':return notice(true);
   case 'type-wordmark':return markStudy();
   case 'type-poster':return print(!!s.format);
   case 'type-proof':return `<div class="ty-ready">
    <strong aria-hidden="true">05</strong><b>Ready for a first look?</b>
    <p>Ask a visitor to look at the screen. Start when they’re ready. The poster will disappear after five seconds.</p>
    ${action('start','Start the test')}
   </div>`;
  }
 }
 function paint(){
  $('#ty-art').innerHTML=renderArt();
  if(lesson.id==='type-poster'){
   $('#ty-color-status').textContent=s.palette?'Your Color Theory swatches are on this design.':validPalette(fromColor)?'A palette from Color Theory is ready to try.':'Use house colors or make a palette in Color Theory first.';
  }
 }
 function sync(){
  $('.ty .ct-tools').innerHTML=controls();
  $('[data-ty="undo"]').hidden=!undo;
  paint();save();
 }
 function test(timed){
  clearTimeout(clock);
  const dialog=$('#ty-dialog'),art=$('#ty-test');
  art.innerHTML=print(false,'ty-test-window');
  dialog.showModal();
  if(timed)clock=setTimeout(()=>{
   if(dialog.isConnected&&dialog.open)art.innerHTML='<div class="ct-memory"><b>What did you see?</b><p>What’s happening? When is it? Where would you go?</p></div>';
  },5000);
 }
 function example(){
  if(lesson.id==='type-proof'){test(true);return;}
  Object.assign(s,lesson.preset);sync();
 }
 function download(which){
  const notes=which==='notes';
  const text=[shopName()+' / Typography',audience[s.brief],tone[s.brief]+' · '+day[s.brief]+' · '+time[s.brief]+' · '+shopName()+' / Room 2','',
   'Wordmark · '+word()+' / '+families[s.mark]+(s.heavy?' bold':' regular')+' / '+s.spacing+' hundredths of an em',
   'Title · '+families[s.title],'Details · '+families[s.body]+' / '+s.detail+' px on poster',s.priority?'Time first':'Title first',
   'Paper / ink / accent · '+colors().join(' / '),'','First look',s.memory,'','One revision',s.revision,'','Second look',s.again].join('\n');
  const blob=new Blob([notes?text:print(which==='ticket')],{type:notes?'text/plain;charset=utf-8':'image/svg+xml;charset=utf-8'});
  const a=document.createElement('a'),url=URL.createObjectURL(blob);
  a.href=url;a.download=(s.shopName?'fnf-':'side-b-')+which+(notes?'.txt':'.svg');a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 }
 function adjust(e){
  const el=e.target,k=el.dataset.tyInput;
  if(!k)return;
  if(typeof initial[k]==='string'){
   s[k]=el.value.slice(0,k==='sample'?12:600);
   if(k==='sample')paint();
  }else if(bounds[k]){
   const [min,max]=bounds[k];s[k]=Math.max(min,Math.min(max,Math.round(Number(el.value))));
   $('#ty-'+k).textContent=unit(k);el.setAttribute?.('aria-valuetext',unit(k));
   paint();
  }
  save();
 }
 function click(e){
  const b=e.target.closest('button[data-ty]');if(!b)return;
  const key=b.dataset.ty,[k,i]=key.split('-');
  if(k==='example'){example();return;}
  if(k==='start'||k==='look'){test(k==='start');return;}
  if(['poster','ticket','notes'].includes(k)){download(k);return;}
  const presets={rag:{sample:'Rag'},widths:{sample:'iiiWWW'},shape:{sample:'aegR'},zero:{gap:0},open:{tracking:20},close:{tracking:-8},room:{leading:160},tight:{leading:90},short:{measure:14},long:{measure:44},one:{body:s.title},house:{palette:null}};
  if(k==='reset'){
   undo={};for(const field of lesson.fields){undo[field]=s[field];s[field]=initial[field];}
   notify('Starter restored. Undo reset is below the controls.');
  }else if(k==='undo'&&undo){Object.assign(s,undo);undo=null;}
  else if(k==='strategy')SideBGuide.apply(s);
  else if(k==='name'){
   const name=ShopName.read();
   if(!name){notify('Choose a name in Naming & Voice first.');return;}
   s.shopName=name;
  }else if(k==='sideb')s.shopName='';
  else if(k==='palette'){
   const incoming=read('fnf-color-v1').palette;
   if(!validPalette(incoming)){
    $('#ty-color-status').textContent='Open Make a palette in Color Theory below, then return here. Your type choices will stay saved.';
    return;
   }
   fromColor=incoming;s.palette=[...incoming];
  }else if(i!==undefined&&Object.hasOwn(initial,k))s[k]=Number(i);
  else if(['bold','italic','caps','heavy'].includes(k))s[k]=1-s[k];
  else if(Object.hasOwn(presets,k))Object.assign(s,presets[k]);
  else return;
  sync();
  if(!b.isConnected)$('[data-ty="'+key+'"]')?.focus({preventScroll:true});
 }
 function mount(){
  const desk=$('.ty');
  desk.addEventListener('input',adjust);desk.addEventListener('click',click);
  $('#ty-dialog').addEventListener('close',()=>clearTimeout(clock));
  paint();save();
 }
 return {study,workbench,mount,cover,example};
})();
const typeStudy=TypographyBook.study;
