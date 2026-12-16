'use strict';
const ColorChapter=(()=>{
 const key='fnf-color-v1';
 const sections=['Basics','Science','Studio','Brief'];
 const ids=['basics','science','studio','brief'];
 const briefs=[
  ['Sunday morning','Neighbors who have never bought a record','Make a first visit feel easy. Invite someone to stay for a whole side.'],
  ['Midnight release','DJs hunting for an unannounced pressing','Make a short, crowded event feel urgent. The door time must be easy to find.'],
  ['Archive sale','Collectors looking for rare recordings','Signal care and precision. Make a tiny edition number feel worth finding.']
 ];
 const sets=[['#f9e6bd','#252337','#e04b24'],['#231538','#eeff73','#fa61ae'],['#d4e0cb','#193d35','#856541']];
 const defaults={h:15,s:85,l:52,tint:36,relation:1,mode:0,channels:7,joined:0,mid:0,field:0,link:0,amount:18,story:0,swap:0,brief:0,palette:sets[0],alt:null,reason:'',feedback:'',gray:0,turn:0};
 let state,canSave=true;
 const hexOK=c=>typeof c==='string'&&/^#[\da-f]{6}$/i.test(c);
 const paletteOK=a=>Array.isArray(a)&&a.length===3&&a.every(hexOK);
 function restore(){
  state={...defaults,palette:[...defaults.palette]};
  try{
   const d=JSON.parse(localStorage.getItem(key)||'{}');
   for(const k in defaults){
    if(typeof defaults[k]==='number'&&Number.isInteger(d[k])&&d[k]>=0&&d[k]<=({h:359,s:100,l:100,tint:200,relation:3,channels:7,amount:90,story:2,brief:2,turn:359}[k]??1))state[k]=d[k];
    if(typeof defaults[k]==='string'&&typeof d[k]==='string')state[k]=d[k].slice(0,500);
   }
   if(paletteOK(d.palette))state.palette=d.palette;
   if(paletteOK(d.alt))state.alt=d.alt;
  }catch{canSave=false;}
 }
 function save(){
  try{localStorage.setItem(key,JSON.stringify(state));canSave=true;}catch{canSave=false;}
  const msg=$('#ct-save');
  if(msg)msg.textContent=canSave?'Saved in this browser':'Temporary session · Download your palette to keep it';
 }
 const hex=a=>'#'+a.map(n=>Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0')).join('').toUpperCase();
 const rgb=c=>c.slice(1).match(/../g).map(n=>parseInt(n,16));
 function hsl(h,s,l){
  s/=100;l/=100;
  const a=s*Math.min(l,1-l);
  return hex([0,8,4].map(n=>{const k=(n+h/30)%12;return 255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)));}));
 }
 function luminance(c){
  const v=rgb(c).map(n=>n/255).map(n=>n<=0.04045?n/12.92:((n+0.055)/1.055)**2.4);
  return v[0]*0.2126+v[1]*0.7152+v[2]*0.0722;
 }
 function ratio(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
 const readable=c=>luminance(c)>.179?'#000000':'#FFFFFF';
 const neutral=c=>{const y=luminance(c);return hex(Array(3).fill(255*(y<=.0031308?12.92*y:1.055*y**(1/2.4)-.055)));};
 const base=()=>hsl(state.h,state.s,state.l);
 const blend=(a,b,f)=>hex(rgb(a).map((n,i)=>n*(1-f)+rgb(b)[i]*f));
 const scale=n=>blend(base(),n<0?'#000000':'#FFFFFF',Math.abs(n)/100);
 const offsets=[[0,0,0],[330,0,30],[0,180,0],[0,120,240]];
 const family=()=>offsets[state.relation].map((n,i)=>hsl((state.h+n)%360,state.s,state.relation===0?[24,52,80][i]:state.relation===2&&i===2?80:state.l));
 const action=(id,name,pressed)=>`<button type="button" data-ct="${id}" ${pressed===undefined?'':'aria-pressed="'+!!pressed+'"'}>${name}</button>`;
 const radios=(id,labels)=>`<div class="ct-buttons">${labels.map((name,i)=>action(id+'-'+i,name,state[id]===i)).join('')}</div>`;
 const slider=(k,name,max=100,min=0)=>`<label class="ct-slider ct-${k}"><span>${name}</span><input type="range" data-ct-range="${k}" min="${min}" max="${max}" value="${state[k]}"><output id="ct-value-${k}"></output></label>`;
 const target=id=>`<div id="ct-${id}"></div>`;
 const sample=(c,name=c.toUpperCase())=>`<div class="ct-chip" style="background:${c};color:${readable(c)}">${name}</div>`;
 const row=colors=>`<div class="ct-row">${colors.map(c=>sample(c)).join('')}</div>`;
 function flower(turn=0){
  return `<svg viewBox="-200 -200 400 400" aria-hidden="true" class="ct-flower"><g transform="rotate(${turn})">${Array.from({length:24},(_,i)=>`<ellipse cx="0" cy="-90" rx="45" ry="100" fill="${hsl(i*15,90,58)}" transform="rotate(${15*i})"/>`).join('')}</g><circle r="37" fill="#f6f2e7"/><circle r="8" fill="#1c211c"/></svg>`;
 }
 function entry(){
  return `<section class="ct-entry"><div class="section-heading"><h2>Branding</h2><span>Start here · No coding needed</span></div><a href="#branding/color"><div class="book-spine">CHAPTER 01</div><div><strong>Color <i>Theory</i></strong><p>From light and perception to a record shop’s identity.</p><b>Open chapter ↗</b></div>${flower()}</a></section>`;
 }
 const section=(n,title,sub)=>`<section class="ct-section" id="ct-part-${ids[n-1]}" tabindex="-1"><div class="ct-section-title"><span>0${n} / ${sections[n-1]}</span><h2>${title}</h2><p>${sub}</p></div>`;
 const study=(n,title,copy,task,lab,more='')=>`<article class="ct-study"><div class="ct-copy"><span class="ct-number">Study ${String(n).padStart(2,'0')}</span><h3>${title}</h3>${copy.split('|').map(p=>'<p>'+p+'</p>').join('')}<p class="ct-try"><b>Try it</b> ${task}</p>${more?'<details><summary>Go deeper</summary><p>'+more+'</p></details>':''}</div><div class="ct-lab">${lab}</div></article>`;
 function page(){
  restore();
  return `<div class="ct">
  <header class="ct-hero"><div><p class="ct-kicker">Branding &nbsp; / &nbsp; Chapter 01 &nbsp; / &nbsp; 12 studies</p><h1>Color<br><i>Theory</i></h1>
  <p>Can you make a record shop feel like a quiet Sunday morning, then turn it into a midnight party? Keep the name. Change the colors.</p>
  <a href="#branding/color/basics">Start experimenting ↓</a></div>
  <div class="ct-cover"><div id="ct-plate">${flower(state.turn)}</div>${slider('turn','Spin the print',359)}</div></header>
  <nav class="ct-nav" aria-label="Color chapter"><a href="#branding/color" aria-label="Chapter cover">↑</a>${sections.map((s,i)=>`<a href="#branding/color/${ids[i]}"><span>0${i+1} </span>${s}</a>`).join('')}<small id="ct-save"></small></nav>
  ${section(1,'Name what you see.','Choose a color. Carry it through the next three studies and change one thing at a time.')}
  ${study(1,'One color, three dials.',
  'A <b>hue</b> is a color family, like orange or violet. Picture those families around a circle. A full trip is 360 degrees.|<b>Saturation</b> controls how colorful the sample looks at a given hue and lightness. <b>Lightness</b> runs from black to white. These three controls form the HSL model.',
  'Pull saturation to zero. Move hue. Bring saturation back. Why did the hue change seem to disappear?',
  target('sample')+slider('h','Hue',359)+slider('s','Saturation')+slider('l','Lightness')+action('resetbase','Restore orange'),
  'The six characters after # describe a screen color. Each pair encodes red, green or blue, in that order. In this numbering system A through F follow 9. The pair 00 means zero and FF means 255. The same swatch above has both a hex code and an RGB recipe.')}
  ${study(2,'Paint a value scale.',
  'Artists use <b>value</b> to talk about how light or dark something looks. Adding white makes a tint. Adding black makes a shade. Mixing with gray makes a tone.|Here the left side mixes your color toward black and the right side toward white. The center keeps the original.',
  'Choose a pale background for a poster. Now push it into shadow. Which step still looks related to the original?',
  target('steps')+slider('tint','Black ↔ white',200)+target('mix'),
  'This scale blends the stored sRGB numbers. Equal numerical steps can look uneven. Real pigments also scatter and absorb light differently, so a tube of paint will give you its own scale.')}
  ${study(3,'Pick your neighbors.',
  'A color wheel orders hues around a circle. <b>Analogous</b> colors sit close together. <b>Complementary</b> hues sit opposite each other on this wheel. A <b>triad</b> spaces three hues evenly. A <b>monochrome</b> scheme varies one hue.',
  'Compare Neighbors with Opposites. Keep your favorite arrangement for the brand brief. If all three look gray, bring saturation back up in Study 01.',
  target('wheel')+radios('relation',['One hue','Neighbors','Opposites','Triad']),
  'The wheel here uses HSL angles. Other wheels, including painters’ wheels, put different colors opposite each other. A geometric relationship gives you a starting point. It cannot tell you whether a line of type is readable.')}
  </section>
  ${section(2,'What reaches the eye?','Trace the journey from a light source to a surface, then from the retina to the brain.')}
  ${study(4,'Light adds. Ink absorbs.',
  'On a screen, <b>red, green and blue</b> light add together. With no light you see black. All three channels at full strength give the display’s white.|On white paper, light passes through ink and reflects back. <b>Cyan</b> absorbs mostly red, <b>magenta</b> mostly green, and <b>yellow</b> mostly blue. Each layer takes some light away.',
  'Switch off the third channel. Compare the overlap of two lights with the overlap of two inks. Now turn everything off.',
  radios('mode',['Screen · RGB','Paper · CMY'])+target('lights')+target('channels'),
  'The ink diagram uses ideal filters. Real inks rarely make a rich neutral black together. Process printing adds a black plate, K, for density and detail. A device’s range of reproducible colors is its gamut. A vivid screen green can fall outside a printer’s gamut. Ask for a proof on the intended paper before committing to a print run.')}
  ${study(5,'Two routes to yellow.',
  'Light can contain many wavelengths. In daylight, most people use three types of cone cells in the retina. Their sensitivities overlap, with peaks in the short, medium and long wavelength ranges.|The brain compares their signals. A narrow band near yellow and a carefully adjusted mixture of red and green light can produce a similar response. We call different spectra that match for an observer <b>metamers</b>.',
  'Switch between the two light recipes. Count the bands. What information about the light is missing from a hex code?',
  radios('joined',['One band','Two bands'])+target('spectrum'),
  'The diagram is conceptual. Your screen uses the same RGB yellow for both swatches. It cannot emit a single yellow wavelength using just its red and green primaries. Two printed samples can also match in one light and separate under another. Check a label in daylight and under the shop’s lamps.')}
  ${study(6,'Halfway to white.',
  'A screen value of 128 sits near the middle of 0 to 255. It produces only about 22% of white’s relative luminance in sRGB. The numbers are encoded with a curve.|<b>Relative luminance</b> measures light weighted for human vision, with black at 0 and white at 1. Green contributes much more than blue in sRGB.',
  'Switch from a midpoint in code to a midpoint in light. Compare the two grays. Then compare yellow and blue, both at 50% HSL lightness.',
  radios('mid',['Half the code','Half the light'])+target('lightness'),
  'First undo the sRGB curve to recover linear red, green and blue values between 0 and 1. Multiply each by its weight and add them. Y = 0.2126 R + 0.7152 G + 0.0722 B. This is the luminance used for web contrast. Perceived brightness also depends on adaptation and surroundings.')}
  </section>
  ${section(3,'Make the eye work.','Three studio exercises. Look before reading the numbers. Invite someone else to describe what they see.')}
  ${study(7,'One color, two appearances.',
  'Look at the small squares, first on the left and then on the right. Does one look lighter or warmer?|Surrounding colors change how we perceive a patch. This is <b>simultaneous contrast</b>. Artist and teacher Josef Albers explored this effect with colored paper.',
  'Decide which square seems lighter. Join the squares to check. Switch surrounds and compare again.',
  target('context')+radios('field',['Light & dark','Warm & cool'])+target('bridge'),
  'Cut two small squares from one piece of colored paper. Place each on a different magazine page. Ask a friend to match the squares using other scraps. Which surrounds produce the biggest disagreement?')}
  ${study(8,'How loud is a color?',
  'A small accent can draw the eye first. Spread it across the whole surface and it becomes the atmosphere. The other color may start to feel like the accent.|Designers use <b>proportion</b> to give colors jobs. Dominant colors occupy the field. Supporting colors organize it. Accents interrupt it.',
  'Start at 10% and move past 70%. When does the orange stop feeling like a signal?',
  target('area')+slider('amount','Orange area',90,5),
  'Cut three sheets of colored paper into strips. Make three arrangements without adding new colors. Try one that whispers, one that shouts and one that feels undecided. There is no required ratio.')}
  ${study(9,'Give a sound a color.',
  'What would a bass line look like? Think about the color of the room, the time of day and the people in it. A warm red might suggest a familiar kitchen to one person and a warning to someone else.|Keep the composition fixed. Change the palette, then exchange the background and lettering. Notice when your interpretation changes.',
  'Choose a pairing for a quiet acoustic set. Ask a friend which genre they expect before you say yours. Compare the details that led you there.',
  target('posters')+radios('story',['Pair 01','Pair 02','Pair 03'])+target('flip'),
  'Write down a personal color memory. Pick a hue from that scene, a dark color from a shadow and a light one from a reflection. Use them for the next brief.')}
  </section>
  ${section(4,'Make it mean something.','Side B is an independent record shop. Choose an audience, design a palette and test whether someone else reads it the way you intended.')}
  ${study(10,'Give each color a job.',
  'Start with a brief. Choose <b>paper</b> for the main surface, <b>ink</b> for text, and an <b>accent</b> for a recognizable detail. Use the swatches or type six hex digits. The sleeve and ticket update together.',
  'Make a first version. Put it aside with Save A. Change just one role to make version B, then compare from across the room.',
  radios('brief',['Sunday','Midnight','Archive'])+target('briefcopy')+
  '<div class="ct-buttons">'+action('starter','Use brief colors')+action('carry','Use my wheel')+action('exchange','Swap paper & ink')+'</div>'+
  '<div class="ct-pickers">'+['Paper','Ink','Accent'].map((name,i)=>`<div><label>${name}<input type="color" data-ct-color="${i}" aria-label="${name} color"></label><input type="text" data-ct-code="${i}" maxlength="7" spellcheck="false" aria-label="${name} hex code"></div>`).join('')+'</div><small id="ct-invalid" role="status"></small>'+
  target('identity')+'<div class="ct-buttons">'+action('keep','Save A')+action('recover','Swap A and B')+'</div>'+target('compare'),
  'Use my wheel transfers Study 03’s colors, from left to right, into paper, ink and accent. Treat them as raw material. Similar lightness often needs correcting before a palette works for type.')}
  ${study(11,'Read the fine print.',
  'For normal text, WCAG 2.2 level AA calls for at least <b>4.5 to 1</b> against its background. Large text needs <b>3 to 1</b>. Use the normal threshold for ticket information.|Keep words or symbols alongside color cues. A visitor should still know which date is sold out if the colors are hard to tell apart.',
  'Try the grayscale proof. Can you read the date? Check each pair for its intended use. If the ink fails on paper, test black or white. Recheck the accent afterward.',
  target('proof')+target('checks')+'<div class="ct-buttons">'+action('gray','Toggle grayscale')+action('fix','Use clearer ink')+'</div>',
  'For opaque sRGB colors, add 0.05 to each relative luminance, then divide the lighter result by the darker one. Decisions here use the unrounded ratio. Large means at least 18 pt regular or 14 pt bold. Decorative shapes need no text score. Grayscale helps check value, but does not simulate every kind of color vision.')}
  ${study(12,'Test the promise.',
  'Show the design without the brief. Ask someone to name the place, its audience and the first thing they noticed. Compare those words with your intention.|For three people, take turns as designer, visitor and observer. The visitor gets five seconds. The observer writes down the first three words. The designer listens before explaining.',
  'Change one color in Study 10 based on the feedback. Download your final palette and keep the reason behind it.',
  target('final')+'<div class="ct-buttons">'+action('show','Show design only')+'</div>'+
  '<label class="ct-note">What should a visitor expect, and why?<textarea data-ct-note="reason" rows="3" maxlength="500" placeholder="The pale paper reminds me of…">'+esc(state.reason)+'</textarea></label>'+
  '<label class="ct-note">What did they see? What did you change?<textarea data-ct-note="feedback" rows="3" maxlength="500" placeholder="They noticed the date last, so…">'+esc(state.feedback)+'</textarea></label>'+
  '<div class="ct-buttons">'+action('download','Download palette · SVG')+action('notes','Save notes & codes · TXT')+'</div>')}
  </section>
  <dialog id="ct-dialog" aria-label="Design review"><div id="ct-review"></div><form method="dialog"><button>Close review</button></form></dialog>
  <aside class="ct-sources"><h2>Further reading</h2><div>
  <a href="https://www.w3.org/TR/css-color-4/">W3C · Color models and sRGB ↗</a>
  <a href="https://helpx.adobe.com/creative-cloud/apps/colors/understand-color-modes.html">Adobe · Screen and print ↗</a>
  <a href="https://www.nei.nih.gov/research-and-training/research-news/envision-color-activity-patterns-brain-are-specific-color-you-see">National Eye Institute · How we see color ↗</a>
  <a href="https://www.albersfoundation.org/learning/workshops/one-color-becomes-two">Albers Foundation · One Color Becomes Two ↗</a>
  <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">W3C · Contrast minimum ↗</a>
  <a href="https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html">W3C · Use of color ↗</a></div></aside>
  <div class="ct-end"><a href="#branding/color">Back to cover ↑</a><a href="#books">Explore FNF →</a></div></div>`;
 }
 function sleeve(p){
  const [paper,ink,accent]=p;
  return `<svg class="ct-sleeve" viewBox="0 0 400 400" role="img" aria-label="Side B record sleeve with a repeating circular motif" style="background:${paper};color:${ink}"><g fill="currentColor" font-family="Arial, sans-serif"><text x="16" y="98" font-size="107" font-weight="900" letter-spacing="-7">Side B</text><circle cx="368" cy="34" r="12" fill="${accent}"/><path stroke="currentColor" stroke-width="2" d="M20 116H380 M20 352H380"/><g transform="translate(200 234) rotate(-24) scale(.86)">${Array.from({length:9},(_,i)=>`<ellipse cx="${i*20-80}" rx="60" ry="104" fill="${i===8?accent:paper}" stroke="currentColor" stroke-width="3"/>`).join('')}<ellipse cx="80" rx="12" ry="21"/><circle cx="80" r="3" fill="${paper}"/></g><g font-size="15" font-family="monospace"><text x="20" y="380">INDEPENDENT RECORDS</text><text x="380" y="380" text-anchor="end">SB—001 / 33⅓</text></g></g></svg>`;
 }
 function identity(p){
  return `<div class="ct-identity">${sleeve(p)}<div class="ct-ticket" style="background:${p[0]};color:${p[1]};border-color:${p[1]}"><b>Side B</b><span>Listening room<br>21 June · ${['10 AM','12 AM','2 PM'][state.brief]}</span><i style="background:${p[2]}"></i><strong>Admit one<br>№ 013 / 100</strong></div></div>`;
 }
 function wheel(){
  const colors=family();
  const dots=offsets[state.relation].map(n=>{const a=(n+state.h)*Math.PI/180;return [100+77*Math.sin(a),100-77*Math.cos(a)];});
  return `<div class="ct-wheel"><svg viewBox="0 0 200 200" role="img" aria-label="Hue wheel showing the selected angles">${Array.from({length:72},(_,i)=>`<path transform="rotate(${5*i} 100 100)" d="M96 6H104L102.7 39H97.3Z" fill="${hsl(5*i,85,55)}"/>`).join('')}<polygon points="${dots.map(p=>p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.5"/>${dots.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" stroke="#191c19" stroke-width="2" fill="white"/>`).join('')}</svg><div>${colors.map(c=>sample(c)).join('')}</div></div>`;
 }
 function lights(){
  const ink=state.mode;
  const colors=ink?['cyan','magenta','yellow']:['red','lime','blue'];
  return `<div class="ct-lights" style="background:${ink?'white':'black'}"><svg viewBox="0 0 360 230" role="img" aria-label="Mix of ${colors.filter((c,i)=>state.channels&(1<<i)).join(', ').replace('lime','green')||'no channels'}">${[[143,87],[217,87],[180,148]].map(([x,y],i)=>state.channels&(1<<i)?`<circle cx="${x}" cy="${y}" r="74" fill="${colors[i]}" style="mix-blend-mode:${ink?'multiply':'screen'}"/>`:'').join('')}</svg></div>`;
 }
 const put=(id,html)=>{const el=$('#ct-'+id);if(el&&el.innerHTML!==html)el.innerHTML=html;};
 function paint(group='all'){
  const s=state,all=group==='all';
  for(const k of ['turn','h','s','l','tint','amount']){
   const el=$('#ct-value-'+k),input=$('[data-ct-range="'+k+'"]');
   const value=k==='tint'?(s.tint===100?'Pure':Math.abs(s.tint-100)+'% '+(s.tint<100?'black':'white')):s[k]+(k==='turn'||k==='h'?'°':'%');
   el.textContent=value;input.value=s[k];input.setAttribute('aria-valuetext',value);
  }
  if(all||group==='turn')put('plate',flower(s.turn));
  if(all||['h','l','s','tint','relation'].includes(group)){
   const c=base();
   put('sample',`<div class="ct-main-color" style="background:${c};color:${readable(c)}"><b>${c}</b><span>RGB &nbsp; ${rgb(c).join(' / ')}</span></div>`);
   put('steps','<div class="ct-steps">'+[-90,-70,-50,-30,-10,0,10,30,50,70,90].map(n=>'<i style="background:'+scale(n)+'"></i>').join('')+'</div>');
   put('mix',row([c,scale(s.tint-100)]));put('wheel',wheel());
  }
  if(all||group==='mode'||group==='channels'){
   put('lights',lights());
   put('channels','<div class="ct-buttons">'+(s.mode?['Cyan','Magenta','Yellow']:['Red','Green','Blue']).map((c,i)=>action('channel-'+i,c,s.channels&(1<<i))).join('')+'</div>');
  }
  if(all||group==='joined'){
   put('spectrum',`<div class="ct-spectrum"><div>${(s.joined?[35,78]:[60]).map(n=>'<i style="left:'+n+'%"></i>').join('')}</div><p>Shorter ← Wavelength → Longer</p></div>${sample('#ffed00','Yellow · same screen sample')}<small>Illustration only · Band positions and heights are schematic.</small>`);
  }
  if(all||group==='mid'){
   const c=s.mid?'#BCBCBC':'#808080';
   put('lightness','<div class="ct-ramp">'+sample('#000000','0')+sample(c,(s.mid?'188':'128')+' · '+Math.round(luminance(c)*100)+'% light')+sample('#ffffff','255')+'</div><div class="ct-row">'+['#ffff00','#0000ff'].map(col=>sample(col,'Y = '+luminance(col).toFixed(3))).join('')+'</div>');
  }
  if(all||group==='link'||group==='field'){
   put('context',`<div class="ct-context ${s.link?'ct-joined':''}" style="background:linear-gradient(90deg,${s.field?'#de4b2d 50%,#4052a7':'#21201c 50%,#fffef7'} 50%)"><i></i><i></i></div>`);
   put('bridge',action('link',s.link?'Separate squares':'Join the squares')+(s.link?'<small>Both squares and the bridge are #A69B89.</small>':''));
  }
  if(all||group==='amount')put('area',`<div class="ct-area" style="background:linear-gradient(90deg,#ff5224 ${s.amount}%,#303250 ${s.amount}%)"><i></i></div>`);
  if(all||group==='story'||group==='swap'){
   const p=[...sets[s.story]];if(s.swap)[p[0],p[1]]=[p[1],p[0]];
   put('posters',sleeve(p));put('flip',action('swap','Exchange background and type',s.swap));
  }
  if(all||group==='palette'||group==='brief'||group==='gray'){
   const p=s.palette;
   const [name,who,goal]=briefs[s.brief];
   put('briefcopy',`<p><b>${name}</b> · ${who}</p><p>${goal}</p>`);
   p.forEach((c,i)=>{
    const input=$('[data-ct-code="'+i+'"]');
    if(document.activeElement!==input){input.value=c.toUpperCase();input.removeAttribute('aria-invalid');}
    $('[data-ct-color="'+i+'"]').value=c;
   });
   put('identity',identity(p));put('final',identity(p));
   $('[data-ct="recover"]').disabled=!s.alt;
   put('compare',s.alt?'<div class="ct-compare"><div>A · Saved'+sleeve(s.alt)+'</div><div>B · Current'+sleeve(p)+'</div></div>':'<small>Save A to compare it with your next edit.</small>');
   const [paper,ink,accent]=s.gray?p.map(neutral):p;
   put('proof',`<div class="ct-proof" style="color:${ink};background:${paper}"><b>Side B / Listening room</b><span>21 June &nbsp; ● &nbsp; Available</span><span style="color:${accent}">22 June &nbsp; × &nbsp; Sold out</span><span style="background:${accent}">Doors open 15 minutes early</span></div>`);
   $('[data-ct="gray"]').setAttribute('aria-pressed',!!s.gray);
   put('checks',[[1,0,'Ink on paper'],[2,0,'Accent on paper'],[1,2,'Ink on accent']].map(([a,b,label])=>{
    const r=ratio(p[a],p[b]);return `<p><span>${label}</span><b>${(Math.floor(r*100)/100).toFixed(2)} ∶ 1</b><span>${r>=4.5?'Normal + large':r>=3?'Large only':'Too low'}</span></p>`;
   }).join('')+'<small>AA text checks · Ratios shown to two decimals, rounded down. Use a weak accent for decoration or change it in Study 10.</small>');
  }
  for(const k of ['relation','mode','mid','joined','field','story','brief'])document.querySelectorAll('[data-ct^="'+k+'-"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ct===k+'-'+s[k]));
 }
 function download(notes){
  const [paper,ink,accent]=state.palette;
  const roles=['Paper','Ink','Accent'];
  const brief=briefs[state.brief];
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720" width="1200" height="720"><rect width="1200" height="720" fill="#f6f2e7"/><g transform="translate(60 60) scale(1.5)"><rect width="400" height="400" fill="${paper}"/>${sleeve(state.palette).replace('<svg ','<svg width="400" height="400" ')}</g><g font-family="Arial,sans-serif" fill="#20251f"><text x="720" y="114" font-size="42" font-weight="bold">Side B</text><text x="720" y="160" font-size="24">${brief[0]} / Color study</text>${state.palette.map((c,i)=>`<rect x="720" y="${210+i*132}" width="100" height="100" fill="${c}"/><text x="850" y="${245+i*132}" font-size="24">${roles[i]}</text><text x="850" y="${285+i*132}" font-family="monospace" font-size="32">${c.toUpperCase()}</text>`).join('')}<text x="720" y="650" font-size="20">Ink on paper · ${(Math.floor(ratio(paper,ink)*100)/100).toFixed(2)} to 1</text></g></svg>`;
  const report=['Side B',...brief,'',...state.palette.map((c,i)=>roles[i]+'   '+c.toUpperCase()+'   RGB '+rgb(c).join(', ')),state.alt?'Saved A   '+state.alt.join('   '):'','','Intention',state.reason,'','Feedback and changes',state.feedback].join('\n');
  const a=document.createElement('a');a.download=notes?'side-b-notes.txt':'side-b-palette.svg';
  const url=URL.createObjectURL(new Blob([notes?report:svg],{type:notes?'text/plain;charset=utf-8':'image/svg+xml;charset=utf-8'}));
  a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 }
 function handleInput(e){
  const el=e.target,d=el.dataset;
  if(d.ctRange){state[d.ctRange]=Number(el.value);paint(d.ctRange);}
  else if(d.ctColor!=null){state.palette[d.ctColor]=el.value;$('#ct-invalid').textContent='';paint('palette');}
  else if(d.ctCode!=null){
   const code='#'+el.value.trim().replace(/^#/,'');
   el.setAttribute('aria-invalid',!hexOK(code));
   $('#ct-invalid').textContent=hexOK(code)?'':'Use six hex digits, like #F9E6BD. The last valid color stays in use.';
   if(!hexOK(code))return;
   state.palette[d.ctCode]=code;paint('palette');
  }else if(d.ctNote)state[d.ctNote]=el.value;
  else return;
  save();
 }
 function handleClick(e){
  const link=e.target.closest('a[href^="#branding/color"]');
  if(link&&link.hash===location.hash){
   e.preventDefault();
   const id=link.hash.split('/')[2];
   (ids.includes(id)?$('#ct-part-'+id):$('.ct')).scrollIntoView({behavior:'instant'});
   return;
  }
  const b=e.target.closest('button[data-ct]');if(!b)return;
  const [id,n]=b.dataset.ct.split('-');
  let group='palette',s=state;
  if(['relation','mode','joined','mid','field','story','brief'].includes(id)){s[id]=Number(n);group=id;}
  else if(id==='channel'){s.channels^=1<<Number(n);group='channels';}
  else if(['link','swap','gray'].includes(id)){s[id]=1-s[id];group=id;}
  else if(id==='resetbase'){s.h=defaults.h;s.s=defaults.s;s.l=defaults.l;group='h';}
  else if(id==='starter')s.palette=[...sets[s.brief]];
  else if(id==='exchange')[s.palette[0],s.palette[1]]=[s.palette[1],s.palette[0]];
  else if(id==='carry')s.palette=family();
  else if(id==='keep'){s.alt=[...s.palette];notify('Saved the current colors as A. Edit B to compare.');}
  else if(id==='recover'&&s.alt)[s.alt,s.palette]=[s.palette,s.alt];
  else if(id==='fix')s.palette[1]=readable(s.palette[0]);
  else if(id==='show'){put('review',identity(s.palette));$('#ct-dialog').showModal();return;}
  else if(id==='download'||id==='notes'){download(id==='notes');return;}
  if(group==='palette'||group==='brief'||group==='gray')$('#ct-invalid').textContent='';
  paint(group);save();
  if(!b.isConnected)$('[data-ct="'+b.dataset.ct+'"]')?.focus({preventScroll:true});
 }
 function trackPart(){
  const nav=$('.ct-nav');
  if(!nav)return;
  const current=ids.filter(id=>$('#ct-part-'+id).getBoundingClientRect().top<=100).at(-1);
  const url='#branding/color'+(current?'/'+current:'');
  for(const a of nav.querySelectorAll('a')){
   if(a.hash===url)a.setAttribute('aria-current','location');
   else a.removeAttribute('aria-current');
  }
 }
 if(typeof window!=='undefined')window.addEventListener('scroll',trackPart,{passive:true});
 function mount(part){
  const root=$('.ct');root.addEventListener('input',handleInput);root.addEventListener('click',handleClick);
  const current=ids.includes(part)?'#branding/color/'+part:'#branding/color';
  $('.ct-nav a[href="'+current+'"]').setAttribute('aria-current','location');
  paint();save();
  if(ids.includes(part))$('#ct-part-'+part).scrollIntoView({behavior:'instant'});
 }
 return {page,entry,mount,ratio,hsl,neutral};
})();
