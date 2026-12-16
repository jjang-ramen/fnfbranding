'use strict';
const ColorChapter=(()=>{
 const key='fnf-color-v1';
 const book={
  id:'color',name:'Color Theory',number:'06',file:'',tagline:'Build a palette for a record shop.',
  description:'Explore how color works, how we see it and how artists use it. Then give Side B, an independent record shop, a visual identity of its own.',
  prerequisite:'No coding or design experience needed. Use the color controls to experiment. Bring a friend for the last exercise, or try it on your own.',
  outcome:'A record sleeve, a ticket and a palette you can explain and download.',
  chapters:[
   {id:'basics',title:'Color basics',description:'Explore hue, value and relationships on a color wheel.'},
   {id:'science',title:'Light and perception',description:'Follow light from a screen or printed surface to the eye and brain.'},
   {id:'studio',title:'The artist’s eye',description:'Experiment with context, proportion and the mood of a design.'},
   {id:'brief',title:'A brand in color',description:'Choose an audience, build a palette and put it to the test.'}
  ]
 };
 books.push(book);
 const references=[
  [
    "https://www.w3.org/TR/css-color-4/",
    "W3C · Color models and sRGB ↗"
  ],
  [
    "https://helpx.adobe.com/creative-cloud/apps/colors/understand-color-modes.html",
    "Adobe · Screen and print ↗"
  ],
  [
    "https://www.nei.nih.gov/research-and-training/research-news/envision-color-activity-patterns-brain-are-specific-color-you-see",
    "National Eye Institute · How we see color ↗"
  ],
  [
    "https://www.albersfoundation.org/learning/workshops/one-color-becomes-two",
    "Albers Foundation · One Color Becomes Two ↗"
  ],
  [
    "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
    "W3C · Contrast minimum ↗"
  ],
  [
    "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html",
    "W3C · Use of color ↗"
  ]
];
 function study(chapter,id,record){
  const [ref,refName]=references[record.reference];
  addLesson('color',chapter,'color-'+id,{mode:'color',files:[],ref,refName,short:record.intro,...record});
 }
 study(1,'dials',{
  title:"One color, three dials",
  intro:"Mix a screen color with hue, saturation and lightness.",
  minutes:5,
  explain:"A hue is a color family, like orange or violet. Picture those families around a circle. A full trip is 360 degrees. Saturation controls how colorful the sample looks at a given hue and lightness. Lightness runs from black to white. These three controls form the HSL model.",
  task:"Pull saturation to zero. Move hue. Bring saturation back. Why did the hue change seem to disappear?",
  predict:"Which dial can make every hue look gray?",
  hint:"Try setting saturation to zero before moving hue.",
  expected:"At zero saturation the swatch is gray. Restore saturation to see the new hue.",
  notice:"What changed in the RGB recipe as you turned each dial?",
  more:"The six characters after # describe a screen color. Each pair encodes red, green or blue, in that order. In this numbering system A through F follow 9. The pair 00 means zero and FF means 255. The same swatch has both a hex code and an RGB recipe.",
  reference:0,
  panel:"Color mixer",
  label:"Remove the color",
  preset:{"s":0},
  fields:["h","s","l","turn"]
 });
 study(1,'value',{
  title:"Paint a value scale",
  intro:"Mix a tint and a shade from one starting color.",
  minutes:5,
  explain:"Artists use value to talk about how light or dark something looks. Adding white makes a tint. Adding black makes a shade. Mixing with gray makes a tone. Here the left side mixes your color toward black and the right side toward white. The center keeps the original.",
  task:"Choose a pale background for a poster. Now push it into shadow. Which step still looks related to the original?",
  predict:"Which end of the scale will make a tint?",
  hint:"Start at Pure, then slide toward white.",
  expected:"The scale keeps the base color in the center. The new swatch mixes it with white or black.",
  notice:"Which shade would you use for a line of text?",
  more:"This scale blends the stored sRGB numbers. Equal numerical steps can look uneven. Real pigments also scatter and absorb light differently, so a tube of paint will give you its own scale.",
  reference:0,
  panel:"Value scale",
  label:"Mix in 60% white",
  preset:{"tint":160},
  fields:["tint"]
 });
 study(1,'wheel',{
  title:"Pick your neighbors",
  intro:"Build a color family by changing the distance between hues.",
  minutes:6,
  explain:"A color wheel orders hues around a circle. Analogous colors sit close together. Complementary hues sit opposite each other on this wheel. A triad spaces three hues evenly. A monochrome scheme varies one hue.",
  task:"Compare Neighbors with Opposites. Keep your favorite arrangement for the brand brief. If all three look gray, bring saturation back up in Exercise 01.",
  predict:"How far apart will two opposite hues be?",
  hint:"Follow the dots. Gray swatches need more saturation.",
  expected:"Opposite hues are 180° apart. A triad uses three equal steps of 120°.",
  notice:"Which relationship would you try for a quiet brand?",
  more:"The wheel here uses HSL angles. Other wheels, including painters’ wheels, put different colors opposite each other. A geometric relationship gives you a starting point. It cannot tell you whether a line of type is readable.",
  reference:0,
  panel:"Color wheel",
  label:"Make a triad",
  preset:{"relation":3},
  fields:["relation"]
 });
 study(2,'mix',{
  title:"Light adds. Ink absorbs",
  intro:"Compare overlapping light with overlapping ink.",
  minutes:6,
  explain:"On a screen, red, green and blue light add together. With no light you see black. All three channels at full strength give the display’s white. On white paper, light passes through ink and reflects back. Cyan absorbs mostly red, magenta mostly green, and yellow mostly blue. Each layer takes some light away.",
  task:"Switch off the third channel. Compare the overlap of two lights with the overlap of two inks. Now turn everything off.",
  predict:"What happens where red and green light meet?",
  hint:"In Screen mode, leave red and green on. Switch blue off.",
  expected:"Red and green light make yellow. In Paper mode, cyan and magenta overlap to make blue in this model.",
  notice:"What color is the surface when all three channels are off?",
  more:"The ink diagram uses ideal filters. Real inks rarely make a rich neutral black together. Process printing adds a black plate, K, for density and detail. A device’s range of reproducible colors is its gamut. A vivid screen green can fall outside a printer’s gamut. Ask for a proof on the intended paper before committing to a print run.",
  reference:1,
  panel:"Mixing desk",
  label:"Mix two lights",
  preset:{"channels":3,"mode":0},
  fields:["mode","channels"]
 });
 study(2,'vision',{
  title:"Two routes to yellow",
  intro:"See how different mixtures of light can look alike.",
  minutes:5,
  explain:"Light can contain many wavelengths. In daylight, most people use three types of cone cells in the retina. Their sensitivities overlap, with peaks in the short, medium and long wavelength ranges. The brain compares their signals. A narrow band near yellow and a carefully adjusted mixture of red and green light can produce a similar response. We call different spectra that match for an observer metamers.",
  task:"Switch between the two light recipes. Count the bands. What information about the light is missing from a hex code?",
  predict:"Must two matching yellows contain the same wavelengths?",
  hint:"Watch the lines above the spectrum while switching recipes.",
  expected:"The diagram changes from one band to two. The screen sample stays the same yellow.",
  notice:"Why could two fabrics match inside a store and differ outdoors?",
  more:"The diagram is conceptual. Your screen uses the same RGB yellow for both swatches. It cannot emit a single yellow wavelength using just its red and green primaries. Two printed samples can also match in one light and separate under another. Check a label in daylight and under the shop’s lamps.",
  reference:2,
  panel:"Light recipes",
  label:"Show two bands",
  preset:{"joined":1},
  fields:["joined"]
 });
 study(2,'light',{
  title:"Halfway to white",
  intro:"Compare a digital midpoint with a midpoint in light.",
  minutes:6,
  explain:"A screen value of 128 sits near the middle of 0 to 255. It produces only about 22% of white’s relative luminance in sRGB. The numbers are encoded with a curve. Relative luminance measures light weighted for human vision, with black at 0 and white at 1. Green contributes much more than blue in sRGB.",
  task:"Switch from a midpoint in code to a midpoint in light. Compare the two grays. Then compare yellow and blue, both at 50% HSL lightness.",
  predict:"Which gray do you expect to be lighter?",
  hint:"Read the channel number and the light percentage together.",
  expected:"128 gives about 22% light. A value near 188 gives about 50%.",
  notice:"Which of the two saturated colors looks brighter to you?",
  more:"First undo the sRGB curve to recover linear red, green and blue values between 0 and 1. Multiply each by its weight and add them. Y = 0.2126 R + 0.7152 G + 0.0722 B. This is the luminance used for web contrast. Perceived brightness also depends on adaptation and surroundings.",
  reference:4,
  panel:"Luminance",
  label:"Show half the light",
  preset:{"mid":1},
  fields:["mid"]
 });
 study(3,'context',{
  title:"One color, two appearances",
  intro:"Test how the surroundings change a color’s appearance.",
  minutes:5,
  explain:"Look at the small squares, first on the left and then on the right. Does one look lighter or warmer? Surrounding colors change how we perceive a patch. This is simultaneous contrast. Artist and teacher Josef Albers explored this effect with colored paper.",
  task:"Decide which square seems lighter. Join the squares to check. Switch surrounds and compare again.",
  predict:"Which of the two center squares looks darker?",
  hint:"Join the squares and follow the strip from end to end.",
  expected:"One unbroken color connects the squares. The surrounds change how they look.",
  notice:"Which pair of backgrounds made the illusion stronger?",
  more:"Cut two small squares from one piece of colored paper. Place each on a different magazine page. Ask a friend to match the squares using other scraps. Which surrounds produce the biggest disagreement?",
  reference:3,
  panel:"Surrounds",
  label:"Join the squares",
  preset:{"link":1},
  fields:["field","link"]
 });
 study(3,'area',{
  title:"How loud is a color?",
  intro:"Change the visual weight of a color by changing its area.",
  minutes:5,
  explain:"A small accent can draw the eye first. Spread it across the whole surface and it becomes the atmosphere. The other color may start to feel like the accent. Designers use proportion to give colors jobs. Dominant colors occupy the field. Supporting colors organize it. Accents interrupt it.",
  task:"Start at 10% and move past 70%. When does the orange stop feeling like a signal?",
  predict:"Can a small patch attract attention first?",
  hint:"Keep an eye on the white ring as you move the boundary.",
  expected:"The colors stay fixed as their shares of the background change.",
  notice:"When did the orange feel like a background instead of an accent?",
  more:"Cut three sheets of colored paper into strips. Make three arrangements without adding new colors. Try one that whispers, one that shouts and one that feels undecided. There is no required ratio.",
  reference:3,
  panel:"Proportion",
  label:"Make orange dominant",
  preset:{"amount":80},
  fields:["amount"]
 });
 study(3,'mood',{
  title:"Give a sound a color",
  intro:"Art direct a record sleeve using color alone.",
  minutes:6,
  explain:"What would a bass line look like? Think about the color of the room, the time of day and the people in it. A warm red might suggest a familiar kitchen to one person and a warning to someone else. Keep the composition fixed. Change the palette, then exchange the background and lettering. Notice when your interpretation changes.",
  task:"Choose a pairing for a quiet acoustic set. Ask a friend which genre they expect before you say yours. Compare the details that led you there.",
  predict:"Which pairing suggests a late-night show?",
  hint:"Choose one pair, then swap the ink and the paper.",
  expected:"The artwork stays fixed while the visual hierarchy shifts.",
  notice:"Which part of your interpretation comes from a personal memory?",
  more:"Write down a personal color memory. Pick a hue from that scene, a dark color from a shadow and a light one from a reflection. Use them for the next brief.",
  reference:3,
  panel:"Art direction",
  label:"Try the midnight pairing",
  preset:{"story":1,"swap":0},
  fields:["story","swap"]
 });
 study(4,'palette',{
  title:"Give each color a job",
  intro:"Design a three-color identity for Side B, an independent record shop.",
  minutes:12,
  explain:"Start with a brief. Choose paper for the main surface, ink for text, and an accent for a recognizable detail. Use the swatches or type six hex digits. The sleeve and ticket update together.",
  task:"Make a first version. Put it aside with Save A. Change just one role to make version B, then compare from across the room.",
  predict:"Which color should people recognize from across the room?",
  hint:"Select an audience, then use its starting colors or bring in your wheel from Exercise 03.",
  expected:"The same three colors appear on a sleeve and a ticket. Save A keeps a copy while you edit B.",
  notice:"Where does the smallest amount of color have the biggest effect?",
  more:"Use my wheel transfers Exercise 03’s colors, in order, into paper, ink and accent. Treat them as raw material. Similar lightness often needs correcting before a palette works for type.",
  reference:0,
  panel:"Brand palette",
  label:"Try the archive brief",
  preset:{"brief":2,"palette":["#d4e0cb","#193d35","#856541"]},
  fields:["brief","palette","alt"]
 });
 study(4,'contrast',{
  title:"Read the fine print",
  intro:"Check your brand colors on a small event listing.",
  minutes:8,
  explain:"For normal text, WCAG 2.2 level AA calls for at least 4.5 to 1 against its background. Large text needs 3 to 1. Use the normal threshold for ticket information. Keep words or symbols alongside color cues. A visitor should still know which date is sold out if the colors are hard to tell apart.",
  task:"Try the grayscale proof. Can you read the date? Check each pair for its intended use. If the ink fails on paper, test black or white. Recheck the accent afterward.",
  predict:"Which line will be hardest to read?",
  hint:"Look for Normal + large beside each pair you want to use for fine print.",
  expected:"The grayscale proof keeps differences in luminance. The scores reflect your original colors.",
  notice:"Where would a label or symbol help a reader?",
  more:"For opaque sRGB colors, add 0.05 to each relative luminance, then divide the lighter result by the darker one. Decisions here use the unrounded ratio. Large means at least 18 pt regular or 14 pt bold. Decorative shapes need no text score. Grayscale helps check value, but does not simulate every kind of color vision.",
  reference:4,
  panel:"Text contrast",
  label:"Proof in grayscale",
  preset:{"gray":1},
  fields:["gray","palette"]
 });
 study(4,'critique',{
  title:"Test the promise",
  intro:"Test your design with someone who has not seen the brief.",
  minutes:10,
  explain:"Show the design without the brief. Ask someone to name the place, its audience and the first thing they noticed. Compare those words with your intention. For three people, take turns as designer, visitor and observer. The visitor gets five seconds. The observer writes down the first three words. The designer listens before explaining.",
  task:"Change one color in Exercise 10 based on the feedback. Download your final palette and keep the reason behind it.",
  predict:"What three words would you like a visitor to use?",
  hint:"Show design only hides your notes and brief. Give your visitor five seconds to look.",
  expected:"You can compare their reaction with your intention and export the final design and notes.",
  notice:"Which single change made the biggest difference?",
  more:"Review the palette without your notes first. If working alone, take a short break and return to the design. Write down the first thing you notice.",
  reference:5,
  panel:"Design review",
  label:"Show design only",
  preset:{},
  fields:["reason","feedback"]
 });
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
 let lesson,undo;
 const pickers=()=>'<div class="ct-pickers">'+['Paper','Ink','Accent'].map((name,i)=>`<div><label>${name}<input type="color" data-ct-color="${i}" aria-label="${name} color"></label><input type="text" data-ct-code="${i}" maxlength="7" spellcheck="false" aria-label="${name} hex code"></div>`).join('')+'</div><small id="ct-invalid" role="status"></small>';
 const downloads=()=>'<div class="ct-buttons">'+action('download','Palette · SVG')+action('notes','Notes · TXT')+'</div>';
 function layout(n){
  const hslControls=slider('h','Hue',359)+slider('s','Saturation')+slider('l','Lightness');
  switch(n){
   case 1:return [hslControls+'<details open><summary>Spin the print</summary>'+target('plate')+slider('turn','Angle',359)+'</details>',target('sample')];
   case 2:return [slider('tint','Black ↔ white',200)+target('recipe')+'<a href="#lesson/color-dials">Change the starting color ↗</a>',target('steps')+'<p class="ct-legend">Original / Mixed</p>'+target('mix')];
   case 3:return [radios('relation',['One hue','Neighbors','Opposites','Triad'])+hslControls,target('wheel')];
   case 4:return [radios('mode',['Screen · RGB','Paper · CMY'])+'<p>Toggle the channels</p>'+target('channels')+target('mixture'),target('lights')];
   case 5:return [radios('joined',['One band','Two bands'])+target('bands')+'<p>The lines illustrate wavelengths. The yellow sample comes from your screen in both cases.</p>',target('spectrum')];
   case 6:return [radios('mid',['Half the code','Half the light'])+target('graycode')+'<p>Y measures relative luminance. Both colors below the gray strip have 50% HSL lightness.</p>',target('lightness')];
   case 7:return [radios('field',['Light & dark','Warm & cool'])+target('bridge'),target('context')];
   case 8:return [slider('amount','Orange area',90,5)+target('shares')+'<p>Compare the two fields behind the white ring. Only the width of each field changes.</p>',target('area')];
   case 9:return [radios('story',['Pair 01','Pair 02','Pair 03'])+target('flip')+target('pair'),target('posters')];
   case 10:return [
    radios('brief',['Sunday','Midnight','Archive'])+target('briefcopy')+
    '<div class="ct-buttons">'+action('starter','Use brief colors')+action('carry','Use my wheel')+action('exchange','Swap paper & ink')+'</div>'+
    pickers()+'<div class="ct-buttons">'+action('keep','Save A')+action('recover','Swap A and B')+'</div>',
    target('identity')+target('compare')];
   case 11:return [pickers()+'<div class="ct-buttons">'+action('gray','Toggle grayscale')+action('fix','Use clearer ink')+'</div><p>Use clearer ink picks whichever of black or white gives stronger contrast on your paper.</p>',target('proof')+target('checks')];
   case 12:return [target('briefcopy')+
    '<label class="ct-note">What should a visitor expect, and why?<textarea data-ct-note="reason" rows="3" maxlength="500" placeholder="The pale paper reminds me of…">'+esc(state.reason)+'</textarea></label>'+
    '<label class="ct-note">What did they see? What did you change?<textarea data-ct-note="feedback" rows="3" maxlength="500" placeholder="They noticed the date last, so…">'+esc(state.feedback)+'</textarea></label>'+
    '<a href="#lesson/color-palette">Edit the palette ↗</a>',target('final')];
  }
 }
 function workbench(l){
  if(!state)restore();
  lesson=l;undo=null;
  const [tools,art]=layout(l.order+1);
  return `<section class="workbench ct" aria-label="Color and result">
   <div class="bench-toolbar"><span class="bench-title">Color + result</span><div class="bench-actions">
    <button type="button" class="button small" data-ct="example">${esc(l.label)}</button>
    ${l.order>=9?downloads():''}</div></div>
   <div class="panes">
    <section class="code-pane" aria-label="Color controls">
     <div class="file-tabs"><span>${l.panel}</span><button class="reset-button" data-ct="reset">Reset</button></div>
     <div class="ct-tools" tabindex="-1">${tools}</div>
     <div class="editor-foot"><span>Color Theory / ${two(l.order+1)}</span><button data-ct="undo" hidden>Undo reset</button></div>
    </section>
    <section class="preview-pane" aria-label="Live preview">
     <div class="preview-toolbar"><strong>Preview</strong><button id="focus-preview" data-action="focus" aria-pressed="false">Focus preview</button></div>
     <div class="ct-paper"><div>${art}</div></div>
    </section>
   </div>
   <div class="bench-status"><span id="ct-save"></span><span>Live preview</span></div>
   <dialog id="ct-dialog" aria-label="Design review"><div id="ct-review"></div><form method="dialog"><button>Close review</button></form></dialog>
  </section>`;
 }
 function refresh(){
  $('.ct-tools').innerHTML=layout(lesson.order+1)[0];
  $('[data-ct="undo"]').hidden=!undo;
  paint();save();
 }
 function example(){
  if(lesson.order===11){put('review',identity(state.palette));$('#ct-dialog').showModal();return;}
  Object.assign(state,structuredClone(lesson.preset));refresh();
 }
 function reset(){
  undo={};
  for(const k of lesson.fields){
   undo[k]=structuredClone(state[k]);
   state[k]=structuredClone(defaults[k]);
  }
  refresh();notify('Starter restored. Undo reset is available below the controls.');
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
 // The handle center travels between the two inset stops, even at min and max.
 function rail(key,s){
  const gradient=(...colors)=>{
   colors[0]+=' var(--stop)';
   colors[colors.length-1]+=' calc(100% - var(--stop))';
   return 'linear-gradient(to right, '+colors.join(', ')+')';
  };
  switch(key){
   case 'h':return gradient('#ff3030','#ffff30','#30ff30','#30ffff','#3030ff','#ff30ff','#ff3030');
   case 's':return gradient(hsl(s.h,0,s.l),hsl(s.h,100,s.l));
   case 'l':return gradient('#000000',hsl(s.h,s.s,50),'#ffffff');
   case 'tint':return gradient('#000000',base(),'#ffffff');
   case 'turn':return 'repeating-linear-gradient(to right, #20362e 0 1px, transparent 1px 4.166667%), '+gradient('#82bfa3','#dfe99c','#82bfa3');
   case 'amount':{
    const t=(s.amount-5)/85;
    const split='calc('+t*100+'% + '+(1-2*t)+' * var(--stop))';
    return 'linear-gradient(to right, #ff5224 '+split+', #303250 '+split+')';
   }
  }
 }
 function paint(group='all'){
  const s=state,all=group==='all';
  for(const k of ['turn','h','s','l','tint','amount']){
   const el=$('#ct-value-'+k),input=$('[data-ct-range="'+k+'"]');
   if(!input||!el)continue;
   const value=k==='tint'?(s.tint===100?'Pure':Math.abs(s.tint-100)+'% '+(s.tint<100?'black':'white')):s[k]+(k==='turn'||k==='h'?'°':'%');
   el.textContent=value;input.value=s[k];input.style.backgroundImage=rail(k,s);input.setAttribute('aria-valuetext',value);
  }
  if(all||group==='turn')put('plate',flower(s.turn));
  if(all||['h','l','s','tint','relation'].includes(group)){
   const c=base();
   put('recipe','<p>Base color</p>'+sample(c)+'<p>RGB &nbsp; '+rgb(c).join(' / ')+'</p>');
   put('sample',`<div class="ct-main-color" style="background:${c};color:${readable(c)}"><b>${c}</b><span>RGB &nbsp; ${rgb(c).join(' / ')}</span></div>`);
   put('steps','<div class="ct-steps">'+[-90,-70,-50,-30,-10,0,10,30,50,70,90].map(n=>'<i style="background:'+scale(n)+'"></i>').join('')+'</div>');
   put('mix',row([c,scale(s.tint-100)]));put('wheel',wheel());
  }
  if(all||group==='mode'||group==='channels'){
   put('lights',lights());
   const overlap=hex([1,2,4].map(bit=>Boolean(bit&s.channels)!==Boolean(s.mode)?255:0));
   put('mixture','<p>Combined result</p>'+sample(overlap));
   put('channels','<div class="ct-buttons">'+(s.mode?['Cyan','Magenta','Yellow']:['Red','Green','Blue']).map((c,i)=>action('channel-'+i,c,s.channels&(1<<i))).join('')+'</div>');
  }
  if(all||group==='joined'){
   put('bands','<p>'+(s.joined?'Two bands · green and red':'One band · yellow')+'</p>');put('spectrum',`<div class="ct-spectrum"><div>${(s.joined?[35,78]:[60]).map(n=>'<i style="left:'+n+'%"></i>').join('')}</div><p>Shorter ← Wavelength → Longer</p></div>${sample('#ffed00','Yellow · same screen sample')}<small>Illustration only · Band positions and heights are schematic.</small>`);
  }
  if(all||group==='mid'){
   const c=s.mid?'#BCBCBC':'#808080';
   put('graycode',sample(c)+'<p>Relative luminance · '+luminance(c).toFixed(3)+'</p>');put('lightness','<div class="ct-ramp">'+sample('#000000','0')+sample(c,(s.mid?'188':'128')+' · '+Math.round(luminance(c)*100)+'% light')+sample('#ffffff','255')+'</div><div class="ct-row">'+['#ffff00','#0000ff'].map(col=>sample(col,'Y = '+luminance(col).toFixed(3))).join('')+'</div>');
  }
  if(all||group==='link'||group==='field'){
   put('context',`<div class="ct-context ${s.link?'ct-joined':''}" style="background:linear-gradient(90deg,${s.field?'#de4b2d 50%,#4052a7':'#21201c 50%,#fffef7'} 50%)"><i></i><i></i></div>`);
   put('bridge',action('link',s.link?'Separate squares':'Join the squares')+(s.link?'<small>Both squares and the bridge are #A69B89.</small>':''));
  }
  if(all||group==='amount')put('shares',row(['#ff5224','#303250'])+'<p>'+s.amount+'% orange / '+(100-s.amount)+'% blue</p>');
  if(all||group==='amount')put('area',`<div class="ct-area" style="background:linear-gradient(90deg,#ff5224 ${s.amount}%,#303250 ${s.amount}%)"><i></i></div>`);
  if(all||group==='story'||group==='swap'){
   const p=[...sets[s.story]];if(s.swap)[p[0],p[1]]=[p[1],p[0]];
   put('pair',row(p));put('posters',sleeve(p));put('flip',action('swap','Exchange background and type',s.swap));
  }
  if(all||group==='palette'||group==='brief'||group==='gray'){
   const p=s.palette;
   const [name,who,goal]=briefs[s.brief];
   put('briefcopy',`<p><b>${name}</b> · ${who}</p><p>${goal}</p>`);
   p.forEach((c,i)=>{
    const input=$('[data-ct-code="'+i+'"]');
    if(!input)return;
    if(document.activeElement!==input){input.value=c.toUpperCase();input.removeAttribute('aria-invalid');}
    $('[data-ct-color="'+i+'"]').value=c;
   });
   put('identity',identity(p));put('final',identity(p));
   const swapButton=$('[data-ct="recover"]');if(swapButton)swapButton.disabled=!s.alt;
   put('compare',s.alt?'<div class="ct-compare"><div>A · Saved'+sleeve(s.alt)+'</div><div>B · Current'+sleeve(p)+'</div></div>':'<small>Save A to compare it with your next edit.</small>');
   const [paper,ink,accent]=s.gray?p.map(neutral):p;
   put('proof',`<div class="ct-proof" style="color:${ink};background:${paper}"><b>Side B / Listening room</b><span>21 June &nbsp; ● &nbsp; Available</span><span style="color:${accent}">22 June &nbsp; × &nbsp; Sold out</span><span style="background:${accent}">Doors open 15 minutes early</span></div>`);
   $('[data-ct="gray"]')?.setAttribute('aria-pressed',!!s.gray);
   put('checks',[[1,0,'Ink on paper'],[2,0,'Accent on paper'],[1,2,'Ink on accent']].map(([a,b,label])=>{
    const r=ratio(p[a],p[b]);return `<p><span>${label}</span><b>${(Math.floor(r*100)/100).toFixed(2)} ∶ 1</b><span>${r>=4.5?'Normal + large':r>=3?'Large only':'Too low'}</span></p>`;
   }).join('')+'<small>AA text checks · Ratios shown to two decimals, rounded down. Use a weak accent for decoration or change it in Exercise 10.</small>');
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
  const b=e.target.closest('button[data-ct]');if(!b)return;
  const [id,n]=b.dataset.ct.split('-');
  let group='palette',s=state;
  if(id==='reset'){reset();return;}
  if(id==='undo'&&undo){Object.assign(state,undo);undo=null;refresh();notify('Your changes are back.');return;}
  if(id==='example'){example();return;}
  if(['relation','mode','joined','mid','field','story','brief'].includes(id)){s[id]=Number(n);group=id;}
  else if(id==='channel'){s.channels^=1<<Number(n);group='channels';}
  else if(['link','swap','gray'].includes(id)){s[id]=1-s[id];group=id;}
  
  else if(id==='starter')s.palette=[...sets[s.brief]];
  else if(id==='exchange')[s.palette[0],s.palette[1]]=[s.palette[1],s.palette[0]];
  else if(id==='carry')s.palette=family();
  else if(id==='keep'){s.alt=[...s.palette];notify('Saved the current colors as A. Edit B to compare.');}
  else if(id==='recover'&&s.alt)[s.alt,s.palette]=[s.palette,s.alt];
  else if(id==='fix')s.palette[1]=readable(s.palette[0]);
  
  else if(id==='download'||id==='notes'){download(id==='notes');return;}
  if($('#ct-invalid')&&['palette','brief','gray'].includes(group))$('#ct-invalid').textContent='';
  paint(group);save();
  if(!b.isConnected)$('[data-ct="'+b.dataset.ct+'"]')?.focus({preventScroll:true});
 }
 function mount(){
  const root=$('.ct');
  root.addEventListener('input',handleInput);
  root.addEventListener('click',handleClick);
  paint();save();
 }
 return {workbench,example,mount,ratio,hsl,neutral,flower};
})();
