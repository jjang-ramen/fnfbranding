'use strict';
// Color and type borrow a name only when the learner selects it.
const ShopName=(()=>{
 let pen;
 function clean(v){
  if(typeof v!=='string')return '';
  const line=v.replace(/[\u0000-\u001f\u007f-\u009f\ud800-\udfff\ufffe\uffff]/gu,' ').replace(/\s+/gu,' ').trim();
  return Array.from(line).slice(0,24).join('').trim();
 }
 const read=()=>typeof NamingBook==='undefined'?'':clean(NamingBook.getName());
 function width(text,family,weight){
  if(pen===undefined)pen=document.createElement('canvas').getContext?.('2d')||null;
  if(!pen)return Array.from(text).length;
  pen.font=(weight||400)+' 100px '+family;
  return pen.measureText(text).width/100;
 }
 function controls(action,current){
  const fromBook=read();
  if(!fromBook&&!current)return '<small class="ct-handoff"><a href="'+lessonLink('naming-choice')+'">Choose a shop name ↗</a></small>';
  const name=fromBook||current;
  return '<div class="ct-handoff"><small><a href="'+lessonLink('naming-choice')+'">Shop name ↗</a> · '+esc(name)+'</small>'+
   '<div class="ct-buttons">'+(fromBook?action('name','Use my name',current===fromBook):'')+action('sideb','Use Side B',!current)+'</div></div>';
 }
 return {clean,read,width,controls};
})();
// Both design desks can borrow a Side B audience without changing the strategy.
const SideBGuide=(()=>{
 function read(){
  const b=typeof StrategyBook==='undefined'?null:StrategyBook.getBrief();
  return b&&(b.brief===0||b.brief===1)?b:null;
 }
 function controls(action){
  const b=read();
  if(!b)return '<small class="ct-handoff"><a href="'+lessonLink('strategy-brief')+'">Build a Side B brief ↗</a></small>';
  const name=b.brief?'Midnight':'Sunday';
  return `<div class="ct-handoff">
   <small><b>${name}</b> · ${esc(b.audience)}</small>
   ${[b.promise,b.cue].filter(Boolean).map(line=>'<p>'+esc(line)+'</p>').join('')}
   <div class="ct-buttons">${action('strategy','Use my audience')}<a href="${lessonLink('strategy-brief')}">My brief ↗</a></div>
  </div>`;
 }
 function apply(state){
  const b=read();
  if(!b)return;
  state.brief=b.brief;
  notify((b.brief?'Midnight':'Sunday')+' audience selected.');
 }
 return {controls,apply};
})();
const ColorChapter=(()=>{
 const key='fnf-color-v1';
 const book={
  id:'color',name:'Color Theory',number:'07',file:'',tagline:'Build a palette for a record shop.',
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
  ],
  ["https://persci.mit.edu/gallery/checkershadow/", "MIT · Checker shadow illusion ↗"],
  ["https://web.stanford.edu/~wandell/data/papers/Wandell-CVSS-2015.pdf#page=22", "Stanford · Metamerism ↗"]
 ];
 function study(chapter,id,record){
  const [ref,refName]=references[record.reference];
  addLesson('color',chapter,'color-'+id,{mode:'color',files:[],ref,refName,short:record.intro,...record});
 }
 study(1,'dials',{
  title:"One color, three dials",
  intro:"Can you mix the violet on the right? Start with just one dial.",
  minutes:5,
  explain:"Hue chooses a color family. Slide through red, green and blue and you’ll come back to red after 360°. Saturation takes you from gray to vivid color. Lightness runs from black through the color to white. Together they’re called HSL.",
  task:"Choose Remove the color. Move Hue toward violet, then bring Saturation back. Adjust Lightness until the seam between your mix and the target disappears.",
  predict:"If you turn saturation all the way down, will moving hue still change the patch?",
  hint:"For an exact match, try 270°, 80%, 50%. Use the arrow keys for small steps.",
  expected:"At 0% saturation, the hue dial still moves but the patch stays gray. With saturation back up, the two patches can meet without a visible edge.",
  notice:"Keep the hue fixed. Can you make the same violet look like lilac and then like dark ink?",
  more:"A screen builds a color from red, green and blue light. RGB gives each one a number from 0 to 255. A hex code is a shorter way to write those same numbers. Each pair after # describes a channel in order. A through F come after 9, so 00 means zero and FF means 255.",
  reference:0,
  panel:"Color mixer",
  label:"Remove the color",
  preset:{"s":0},
  fields:["h","s","l","turn"]
 });
 study(1,'value',{
  title:"Paint a value scale",
  intro:"Find two versions of your color that can carry a concert poster.",
  minutes:5,
  explain:"Value is how light or dark a color looks. A tint mixes a color with white. A shade mixes it with black. The middle swatch is your original color. Each step away from it adds another 20% white or black.",
  task:"Pick 60% white on the strip. Read both lines on the poster. Now pick 60% black. Find a mix where the two lines compete for attention.",
  predict:"Would a white headline be easier to spot on a tint or a shade?",
  hint:"The strip jumps in big steps. Drag the slider to explore the colors in between. If your starting color is black or white, try a vivid color in 01.",
  expected:"The two lines keep their own colors. The darker the poster gets, the more the white letters stand out. On pale paper, the black letters stand out.",
  notice:"Which mix would you print if the headliner had to be readable from the back of the room?",
  more:"This scale blends the stored sRGB numbers. Equal numerical steps can look uneven. Real pigments also scatter and absorb light differently, so a tube of paint will give you its own scale.",
  reference:0,
  panel:"Value scale",
  label:"Mix in 60% white",
  preset:{"tint":160},
  fields:["tint"]
 });
 study(1,'wheel',{
  title:"Pick your neighbors",
  intro:"Use one starting hue to make four different palettes.",
  minutes:6,
  explain:"Imagine the wheel as a clock. Neighbors sit one hour to either side of your starting hue. These are analogous colors. Opposites sit six hours apart and are called complementary. For a triad, take three equal steps around the dial. One hue uses light and dark versions of a single color.",
  task:"Try Neighbors, then Opposites. Turn Hue and watch the line swing with it. Switch to Triad. Keep a combination to try on your record sleeve in 10.",
  predict:"As you move Hue, will the angle between the dots change?",
  hint:"Choose Show vivid colors if everything looks gray. The wheel marks hue positions. The swatches show the colors you’ll take with you.",
  expected:"The distance stays fixed as you rotate. Neighbors sit 30° to either side. Opposites span 180°. The triangle has three 120° steps.",
  notice:"If one color had to interrupt the others, which would you choose and why?",
  more:"The wheel here uses HSL angles. Other wheels, including painters’ wheels, put different colors opposite each other. A geometric relationship gives you a starting point. It cannot tell you whether a line of type is readable.",
  reference:0,
  panel:"Color wheel",
  label:"Make a triad",
  preset:{"relation":3},
  fields:["relation","h","s","l"]
 });
 study(2,'mix',{
  title:"Light adds. Ink absorbs",
  intro:"Turn on a light and add the ink that absorbs it.",
  minutes:6,
  explain:"A dark screen gets brighter when you add red, green or blue light. White paper gets darker as ink absorbs some of the light that would bounce back. Cyan ink absorbs mostly red, magenta absorbs mostly green, and yellow absorbs mostly blue.",
  task:"Start with No channels. Turn on Red, then Green. Find the overlap in each diagram. Add Blue and watch the center of each change again.",
  predict:"With everything switched off, which surface will stay white?",
  hint:"Choose Screen · RGB to use the light names. Each switch also controls the ink that absorbs that light. Red and cyan share a switch.",
  expected:"Red and green light meet in yellow. Cyan and magenta inks leave blue. With all three on, the screen center is white and the ideal ink center is black.",
  notice:"If you want white lettering, what should happen at those letters on a screen? What should happen on white paper?",
  more:"The ink diagram uses ideal filters. Real inks rarely make a rich neutral black together. Process printing adds a black plate, K, for density and detail. A device’s range of reproducible colors is its gamut. A vivid screen green can fall outside a printer’s gamut. Ask for a proof on the intended paper before committing to a print run.",
  reference:1,
  panel:"Mixing desk",
  label:"Mix two lights",
  preset:{"channels":3,"mode":0},
  fields:["mode","channels"]
 });
 study(2,'vision',{
  title:"Two routes to yellow",
  intro:"Can you tell what made a yellow just by looking at it?",
  minutes:5,
  explain:"Light can contain many wavelengths. In daylight most people use three types of cone cells in the eye. Each responds to a broad range of wavelengths. Different mixtures can give the same three responses and look alike to one observer. Those matches are called metamers.",
  task:"Compare the yellow samples. Reveal the light recipes and count the peaks. Then switch to Fabric test. Choose Daylight to see what can happen to a match made in the shop.",
  predict:"If two yellow samples look identical, must their light contain the same wavelengths?",
  hint:"A peak marks a band of light. Look at where the peaks sit, then look back at the yellow samples.",
  expected:"The drawings show two possible recipes for a similar yellow. Your screen uses one identical yellow for both. The fabric example shows a different kind of match that can break when the lamp changes.",
  notice:"You’re ordering matching fabric and paper labels. Where would you compare the samples before approving them?",
  more:"A narrow band near yellow can look similar to a carefully balanced mix of red and green light. These diagrams illustrate the idea. Your screen can’t reproduce both spectra. Fabrics reflect different fractions of each wavelength. Changing the lamp changes the light available to reflect, so a match under one lamp can disappear under another.",
  reference:7,
  panel:"Light recipes",
  label:"Show both spectra",
  preset:{"joined":1,"fabric":0},
  fields:["joined","fabric","day"]
 });
 study(2,'light',{
  title:"Halfway to white",
  intro:"Find the gray that gives off half as much light as screen white.",
  minutes:6,
  explain:"Gray uses equal amounts of red, green and blue. Each channel has a number from 0 to 255. Halfway up that scale is about 128. A screen color system called sRGB uses a curve to turn those numbers into light. The meter measures relative luminance, a measure of light weighted for human vision.",
  task:"Choose Half the code. Move the slider until the light meter reaches 50%. Check with Half the light. Then turn the yellow and blue patches gray.",
  predict:"If the channel number doubles, does the amount of light double too?",
  hint:"Watch the meter, not just the color. Use the right arrow key when you get close to the center mark.",
  expected:"128 gives about 22% of white’s luminance. 188 gives about 50%. Even though yellow and blue both have 50% HSL lightness, yellow becomes a much lighter gray.",
  notice:"What could go wrong if you picked a background and text color using only the HSL lightness number?",
  more:"First undo the sRGB curve to recover linear red, green and blue values between 0 and 1. Multiply each by its weight and add them. Y = 0.2126 R + 0.7152 G + 0.0722 B. This is the luminance used for web contrast. Perceived brightness also depends on adaptation and surroundings.",
  reference:4,
  panel:"Luminance",
  label:"Show half the light",
  preset:{"level":188},
  fields:["level","desat"]
 });
 study(3,'context',{
  title:"One color, two appearances",
  intro:"Which tile is lighter, A or B? Make a call before you reveal the answer.",
  minutes:5,
  explain:"On this floor a shadow falls across the right side. When you judge a tile, your eyes use clues from its neighbors and the lighting around it. Look at the marked tiles before you isolate them.",
  task:"Pick the tile that looks lighter. Bring back the surroundings and look again. Try Gray strip and follow it from left to right. Does it seem to change along the way?",
  predict:"If you cut out the two tiles and put them next to each other, would you change your answer?",
  hint:"Step back a little or use Focus preview. Toggle the surroundings a few times. If the tiles look alike, try the strip or the warm and cool backgrounds.",
  expected:"A and B use the same gray. One reads as a dark tile in the light, the other as a light tile in shadow. The reveal keeps both in place and connects them. In Gray strip, the background changes continuously while the strip stays uniform.",
  notice:"Imagine one logo printed on a pale bag and a dark bag. Which comparison would you show your client?",
  more:"The floor is an original variation on Edward Adelson’s checker shadow illusion. A shadow can make us interpret equal light from two tiles as different surface colors. The strip and the warm and cool studies explore simultaneous contrast. Try this with paper too. Cut two squares from one sheet and move them across different magazine pages.",
  reference:6,
  panel:"Surrounds",
  label:"Check the colors",
  preset:{"link":1},
  fields:["field","link"]
 });
 study(3,'area',{
  title:"How loud is a color?",
  intro:"Can an accent become the background without changing color?",
  minutes:5,
  explain:"A small patch of orange can interrupt a large blue field. Give orange more space and blue may become the interruption. Designers use the word proportion for this relationship between areas. The color that covers the most space can be different from the one you notice first.",
  task:"Set the right poster to 10% to match the left. Drag it to 50%, then 80%. Look away and glance back. Which color did you see first each time?",
  predict:"Which poster will catch your eye first from a distance?",
  hint:"Hide the print to compare the color fields alone. Put the print back and check whether the ring changes where you look.",
  expected:"The left poster stays fixed. The right uses exactly the same two colors and print, but the roles of orange and blue can switch as the boundary moves.",
  notice:"Where would you stop the slider for a quiet listening session? What about a one-night sale?",
  more:"Cut three sheets of colored paper into strips. Make three arrangements without adding new colors. Try one that whispers, one that shouts and one that feels undecided. There is no required ratio.",
  reference:3,
  panel:"Proportion",
  label:"Make orange dominant",
  preset:{"amount":80},
  fields:["amount","bare"]
 });
 study(3,'mood',{
  title:"Give a sound a color",
  intro:"Design two different sounds with one drawing.",
  minutes:6,
  explain:"A record sleeve sets expectations before anyone hears a note. Color can remind us of a room, an hour or a particular show. The same red might feel like a familiar kitchen to one listener and a warning to another. Here the drawing and type stay fixed.",
  task:"Pick a palette for a quiet set and pin it as A. Change B for a midnight dance set. Swap the background and type. Ask a friend to match the two sleeves to the two shows without giving away your choices.",
  predict:"Which sleeve belongs to a quiet acoustic set? What detail made you decide?",
  hint:"Try the same palette on both sides. Exchange the background and type on B so you can judge the effect of that one change.",
  expected:"A holds your first idea. B changes as you work. The accent stays put when paper and ink trade roles. You can bring B into the next exercise.",
  notice:"Did you and your friend hear the same music in these colors? Which memory shaped your choice?",
  more:"Write down a personal color memory. Pick a hue from that scene, a dark color from a shadow and a light one from a reflection. Use them for the next brief.",
  reference:3,
  panel:"Art direction",
  label:"Try the midnight palette",
  preset:{"story":1,"swap":0},
  fields:["story","swap","pinned","pinSwap"]
 });
 study(4,'palette',{
  title:"Give each color a job",
  intro:"Give Side B, an independent record shop, a color identity.",
  minutes:12,
  explain:"Pick a brief, a short description of the visitor and what the shop wants them to do. Paper covers the main surface. Ink carries words and lines. Accent marks a detail that repeats on the record sleeve and the ticket. The three jobs link the two pieces.",
  task:"Choose an audience and a starting palette. Save A. Change just the accent in B by clicking its swatch or typing a hex code. Compare the sleeve and ticket at both sizes. Keep your preferred version as B.",
  predict:"Should someone notice the name, the door time or the edition number first?",
  hint:"Use my sleeve brings in B from 09. Use my wheel brings in 03. If you saved a name in Naming & Voice, try Use my name. The next exercise uses B.",
  expected:"The comparison names which roles changed. Changing only the accent updates the record, dot and ticket stamp while the lettering stays fixed.",
  notice:"What makes these pieces look like they came from the same shop when the name is too small to read?",
  more:"Choosing another brief changes the audience and the ticket time. Your colors stay yours until you pick a starting palette. Save A stores colors so you can compare both versions on the same brief.",
  reference:0,
  panel:"Brand palette",
  label:"Try the archive brief",
  preset:{"brief":2,"palette":["#d4e0cb","#193d35","#856541"]},
  fields:["brief","palette","alt","shopName"]
 });
 study(4,'contrast',{
  title:"Read the fine print",
  intro:"Can a visitor read the sold-out date at a glance?",
  minutes:8,
  explain:"Contrast tells you how far apart two colors are in relative luminance. For ordinary text, the WCAG AA minimum is 4.5 to 1. Large text needs 3 to 1. Treat every line of the listing as ordinary text. Look for the same line number in the results below.",
  task:"Choose Faded example. Find the missing date on line 2. Try Use ink for dates, then turn on grayscale. Return to your palette and make the same checks on your own ticket.",
  predict:"Which line would be hardest to read if the room were dim?",
  hint:"The example is a practice copy. On your palette, Use clearer ink picks black or white for paper. If line 3 still fails, adjust the accent or move the text off it.",
  expected:"In the example, the accent nearly disappears on paper. Writing the date in ink makes it readable while the accent can still decorate the line. The words “Sold out” keep the meaning in grayscale.",
  notice:"Which part of your design could lose all its color and still make sense?",
  more:"For opaque sRGB colors, add 0.05 to each relative luminance, then divide the lighter result by the darker one. Decisions here use the unrounded ratio. Large means at least 18 pt regular or 14 pt bold. Decorative shapes need no text score. Grayscale helps check value, but does not simulate every kind of color vision.",
  reference:4,
  panel:"Text contrast",
  label:"Find the missing date",
  preset:{"practice":1,"inkDate":0,"plainDoors":0,"gray":0},
  fields:["gray","palette","practice","inkDate","plainDoors"]
 });
 study(4,'critique',{
  title:"Test the promise",
  intro:"Find out what a visitor remembers after five seconds.",
  minutes:10,
  explain:"Write down the impression you want before you show the design. In a group of three, one person designs, one visits and one listens. The designer stays quiet. The visitor names the first three things they remember. The listener writes those words down.",
  task:"Start the five-second test. When the design disappears, ask who the shop is for and what stood out. Record the words before explaining. Change one color in 10 and run the test again.",
  predict:"What should someone remember first about this shop?",
  hint:"Working alone? Take a short break, then test yourself. Choose Show design only for an untimed look. Your notes stay hidden during either review.",
  expected:"Compare the visitor’s words with your intention. Save the palette as an SVG and the brief, impressions and changes as a text file.",
  notice:"Which piece of feedback changed your mind, and which design choice would you defend?",
  more:"Review the palette without your notes first. If working alone, take a short break and return to the design. Write down the first thing you notice.",
  reference:5,
  panel:"Design review",
  label:"Show design only",
  preset:{},
  fields:["reason","feedback","words"]
 });
 const briefs=[
  ['Sunday morning','Neighbors who have never bought a record','Make a first visit feel easy. Invite someone to stay for a whole side.'],
  ['Midnight release','DJs hunting for an unannounced pressing','Make a short, crowded event feel urgent. The door time must be easy to find.'],
  ['Archive sale','Collectors looking for rare recordings','Signal care and precision. Make a tiny edition number feel worth finding.']
 ];
 const sets=[['#f9e6bd','#252337','#e04b24'],['#231538','#eeff73','#fa61ae'],['#d4e0cb','#193d35','#856541']];
 const defaults={
  h:15,s:85,l:52,tint:36,relation:1,mode:0,channels:7,joined:0,fabric:0,day:0,
  level:128,desat:0,field:0,link:0,amount:35,bare:0,story:2,swap:0,pinned:0,pinSwap:0,
  brief:0,palette:sets[0],alt:null,shopName:'',reason:'',words:'',feedback:'',gray:0,turn:0,
  practice:0,inkDate:0,plainDoors:0
 };
 let state,canSave=true;
 const hexOK=c=>typeof c==='string'&&/^#[\da-f]{6}$/i.test(c);
 const paletteOK=a=>Array.isArray(a)&&a.length===3&&a.every(hexOK);
 function restore(){
  state={...defaults,palette:[...defaults.palette]};
  try{
   const d=JSON.parse(localStorage.getItem(key)||'{}');
   if(d.level==null&&d.mid===1)d.level=188;
   if(d.pinned==null&&d.story===0)d.pinned=1;
   const max={h:359,s:100,l:100,tint:200,relation:3,channels:7,amount:90,story:2,pinned:2,brief:2,turn:359,field:2,level:255};
   for(const k in defaults){
    if(typeof defaults[k]==='number'&&Number.isInteger(d[k])&&d[k]>=(k==='amount'?5:0)&&d[k]<=(max[k]??1))state[k]=d[k];
    if(typeof defaults[k]==='string'&&typeof d[k]==='string')state[k]=d[k].slice(0,500);
   }
   state.shopName=ShopName.clean(d.shopName);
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
 const caption=t=>'<small class="ct-caption">'+t+'</small>';
 const buttons=(...items)=>'<div class="ct-buttons">'+items.join('')+'</div>';
 const pairing=(story,swap)=>{const [a,b,c]=sets[story];return swap?[b,a,c]:[a,b,c];};
 const currentSleeve=()=>pairing(state.story,state.swap);
 function flower(turn=0){
  return `<svg viewBox="-200 -200 400 400" aria-hidden="true" class="ct-flower"><g transform="rotate(${turn})">${Array.from({length:24},(_,i)=>`<ellipse cx="0" cy="-90" rx="45" ry="100" fill="${hsl(i*15,90,58)}" transform="rotate(${15*i})"/>`).join('')}</g><circle r="37" fill="#f6f2e7"/><circle r="8" fill="#1c211c"/></svg>`;
 }
 let lesson,undo,guess=null;
 const pickers=()=>'<div class="ct-pickers">'+['Paper','Ink','Accent'].map((name,i)=>`<div><label>${name}<input type="color" data-ct-color="${i}" aria-label="${name} color"></label><input type="text" data-ct-code="${i}" maxlength="7" spellcheck="false" aria-label="${name} hex code"></div>`).join('')+'</div><small id="ct-invalid" role="status"></small>';
 const downloads=()=>'<div class="ct-buttons">'+action('download','Palette · SVG')+action('notes','Notes · TXT')+'</div>';
 function layout(n){
  const hslControls=slider('h','Hue',359)+slider('s','Saturation')+slider('l','Lightness');
  switch(n){
   case 1:return [hslControls+target('clue')+'<details><summary>Spin the print</summary>'+target('plate')+slider('turn','Angle',359)+'</details>',target('sample')];
   case 2:return [slider('tint','Black ↔ white',200)+target('recipe')+'<a href="'+lessonLink('color-dials')+'">Change the starting color ↗</a>',target('steps')+target('mix')];
   case 3:return [radios('relation',['One hue','Neighbors','Opposites','Triad'])+hslControls+action('vivid','Show vivid colors'),target('wheel')];
   case 4:return [radios('mode',['Screen · RGB','Paper · CMY'])+'<p>Choose which switches to name. Both diagrams change together.</p>'+target('channels')+buttons(action('none','No channels'),action('every','All three'))+target('mixture'),target('lights')];
   case 5:return [radios('fabric',['Yellow samples','Fabric test'])+target('bands'),target('spectrum')];
   case 6:return [slider('level','Gray channel',255)+buttons(action('half','Half the code'),action('linear','Half the light'))+target('graycode')+target('mono'),target('lightness')];
   case 7:return [radios('field',['Checkered floor','Warm & cool','Gray strip'])+target('bridge'),target('context')];
   case 8:return [slider('amount','Orange area',90,5)+buttons(...[10,50,80].map(n=>action('portion-'+n,n+'%')))+target('shares'),target('area')];
   case 9:return [radios('story',['Pair 01','Pair 02','Pair 03'])+target('flip')+target('pair')+buttons(action('pin','Pin B as A'))+caption('Change B, then bring it into 10 with Use my sleeve.'),target('posters')];
   case 10:return [
    radios('brief',['Sunday','Midnight','Archive'])+target('briefcopy')+SideBGuide.controls(action)+
     buttons(action('starter','Use brief colors'),action('carry','Use my wheel'),action('sleeve','Use my sleeve'),action('exchange','Swap paper & ink'))+
     pickers()+buttons(action('keep','Save A'),action('recover','Swap A and B'))+ShopName.controls(action,state.shopName),
     target('identity')+target('compare')];
   case 11:return [radios('practice',['My palette','Faded example'])+target('proofTools')+buttons(action('gray','Toggle grayscale'),action('inkDate','Use ink for dates'),action('plainDoors','Move doors to paper'))+target('proofHint'),target('proof')+target('checks')];
   case 12:return [target('briefcopy')+
     '<label class="ct-note">What should a visitor expect, and why?<textarea data-ct-note="reason" rows="2" maxlength="500" placeholder="The pale paper reminds me of…">'+esc(state.reason)+'</textarea></label>'+
     buttons(action('timed','Start five-second test'))+
     '<label class="ct-note">First three things they remember<textarea data-ct-note="words" rows="2" maxlength="500" placeholder="In their own words…">'+esc(state.words)+'</textarea></label>'+
     '<label class="ct-note">What did you change after hearing them?<textarea data-ct-note="feedback" rows="2" maxlength="500" placeholder="They noticed the date last, so…">'+esc(state.feedback)+'</textarea></label>'+
     '<a href="'+lessonLink('color-palette')+'">Edit the palette ↗</a>',target('final')];
  }
 }
 function workbench(l){
  if(!state)restore();
   lesson=l;undo=null;guess=null;
   // Each visit starts with the puzzle concealed. Keep the visitor’s palette and notes.
   if(l.order===6)Object.assign(state,{field:0,link:0});
   if(l.order===4)Object.assign(state,{joined:0,fabric:0,day:0});
   if(l.order===10&&state.practice)Object.assign(state,{practice:0,gray:0,inkDate:0,plainDoors:0});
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
   <dialog id="ct-dialog" aria-label="Design review"><div id="ct-review" aria-live="polite"></div><form method="dialog"><button>Close review</button></form></dialog>
  </section>`;
 }
 function refresh(){
  $('.ct-tools').innerHTML=layout(lesson.order+1)[0];
  $('[data-ct="undo"]').hidden=!undo;
  paint();save();
 }
 function example(){
  if(lesson.order===11){reviewDesign(false);return;}
  if(lesson.order===6){state.link=1-state.link;if(!state.link)guess=null;paint('link');save();return;}
  Object.assign(state,structuredClone(lesson.preset));refresh();
 }
 function reset(){
  undo={};guess=null;
  for(const k of lesson.fields){
   if(lesson.order===10&&k==='palette'&&state.practice)continue;
   undo[k]=structuredClone(state[k]);
   state[k]=structuredClone(defaults[k]);
  }
  refresh();notify('Starter restored. Undo reset is available below the controls.');
 }
 const shop=()=>state.shopName||'Side B';
 const markWidth=text=>Math.max(.1,ShopName.width(text,'Arial, sans-serif',900));
 // Bound editable SVG text even if another machine substitutes a wider font.
 function lettering(text,x,y,maxWidth,maxSize){
  const width=markWidth(text),size=Math.min(maxSize,maxWidth/width);
  return '<text x="'+x+'" y="'+y+'" font-size="'+size.toFixed(2)+'" font-weight="900" textLength="'+(size*width).toFixed(2)+'" lengthAdjust="spacingAndGlyphs">'+esc(text)+'</text>';
 }
 function sleeveName(text){
  if(text==='Side B')return '<text x="16" y="98" font-size="107" font-weight="900" letter-spacing="-7">Side B</text>';
  if(markWidth(text)<11)return lettering(text,18,91,321,93);
  const letters=Array.from(text),half=Math.ceil(letters.length/2);
  const gap=letters.findIndex((c,i)=>c===' '&&Math.abs(i-half)<=3);
  const cut=gap<0?half:gap;
  return lettering(letters.slice(0,cut).join('').trim(),18,51,321,45)+
   lettering(letters.slice(cut).join('').trim(),18,99,360,45);
 }
 function sleeve(p,name=shop()){
  const [paper,ink,accent]=p;
  return `<svg class="ct-sleeve" viewBox="0 0 400 400" role="img" aria-label="${esc(name)} record sleeve with a repeating circular motif" style="background:${paper};color:${ink}"><g fill="currentColor" font-family="Arial, sans-serif">${sleeveName(name)}<circle cx="368" cy="34" r="12" fill="${accent}"/><path stroke="currentColor" stroke-width="2" d="M20 116H380 M20 352H380"/><g transform="translate(200 234) rotate(-24) scale(.86)">${Array.from({length:9},(_,i)=>`<ellipse cx="${i*20-80}" rx="60" ry="104" fill="${i===8?accent:paper}" stroke="currentColor" stroke-width="3"/>`).join('')}<ellipse cx="80" rx="12" ry="21"/><circle cx="80" r="3" fill="${paper}"/></g><g font-size="15" font-family="monospace"><text x="20" y="380">INDEPENDENT RECORDS</text><text x="380" y="380" text-anchor="end">${name==='Side B'?'SB—':''}001 / 33⅓</text></g></g></svg>`;
 }
 const eventDay=()=>state.brief===1?20:21;
 function identity(p){
  return `<div class="ct-identity">${sleeve(p)}<div class="ct-ticket${state.shopName?' ct-named':''}" style="background:${p[0]};color:${p[1]};border-color:${p[1]};--ct-units:${markWidth(shop())}"><b>${esc(shop())}</b><span>Listening room<br>${eventDay()} June<br>${['10 AM','12 AM','2 PM'][state.brief]}</span><i style="background:${p[2]}"></i><strong>Admit one<br>№ 013 / 100</strong></div></div>`;
 }
 function wheel(){
  const colors=family(),r=state.relation,angles=offsets[r].map(n=>(n+state.h)%360);
  const dots=[...new Set(angles)].map(n=>{const a=n*Math.PI/180;return [100+77*Math.sin(a),100-77*Math.cos(a)];});
  const key=['One hue · 24%, 52%, 80% lightness','Neighbors · 30° on each side','Opposites · 180° apart, plus a pale version of the first hue','Triad · 120° between hues'][r];
  const ring=Array.from({length:72},(_,i)=>`<path transform="rotate(${5*i} 100 100)" d="M96 6H104L102.7 39H97.3Z" fill="${hsl(5*i,85,55)}"/>`).join('');
  return `<div class="ct-wheel"><svg viewBox="0 0 200 200" role="img" aria-label="Hue circle, ${key}">${ring}<polygon points="${dots.map(p=>p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.5"/>${dots.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" stroke="#191c19" stroke-width="2" fill="white"/>`).join('')}</svg><div>${colors.map((c,i)=>sample(c,angles[i]+'°<br>'+c)).join('')}</div></div>`+caption(key)+
   (state.s===0||(r!==0&&[0,100].includes(state.l))?caption('Hue can disappear in gray, black or white. Try Show vivid colors.'):'');
 }
 function lights(ink){
  const names=ink?['Cyan','Magenta','Yellow']:['Red','Green','Blue'];
  const result=(ink?['White','Cyan','Magenta','Blue','Yellow','Green','Red','Black']:['Black','Red','Green','Yellow','Blue','Magenta','Cyan','White'])[state.channels];
  // Paint each intersection explicitly so wide-gamut displays and sRGB show the same result.
  const mix=mask=>hex([1,2,4].map(bit=>Boolean(bit&mask)!==ink?255:0));
  const overlap=mix(state.channels);
  const on=names.filter((c,i)=>state.channels&(1<<i)).join(' + ')||'None';
  const prefix=ink?'ct-ink-':'ct-rgb-';
  const discs=[[115,95],[205,95],[160,167]];
  const clips=discs.map(([x,y],i)=>`<clipPath id="${prefix}${i}"><circle cx="${x}" cy="${y}" r="85"/></clipPath>`).join('');
  const regions=[1,2,4,3,5,6,7].filter(mask=>(mask&state.channels)===mask).map(mask=>{
   let patch=`<rect width="320" height="265" fill="${mix(mask)}"/>`;
   for(let i=0;i<3;i++)if(mask&(1<<i))patch=`<g clip-path="url(#${prefix}${i})">${patch}</g>`;
   return patch;
  }).join('');
  return `<div class="ct-lights" style="background:${ink?'white':'black'};color:${ink?'black':'white'}"><b>${ink?'Paper':'Screen'}</b><svg viewBox="0 0 320 265" role="img" aria-label="${on} gives ${result}"><defs>${clips}</defs>${regions}</svg><div style="background:${overlap};color:${readable(overlap)}">${result}</div></div>`;
 }
 const put=(id,html)=>{const el=$('#ct-'+id);if(el&&el.innerHTML!==html)el.innerHTML=html;};
 function mixer(s){
  const c=base(),goal=hsl(270,80,50),matched=c===goal;
  const tip=s.l===0||s.l===100?'Move lightness back toward the middle to see color.':
    s.s===0?'Notice how the three RGB numbers match. Move Hue, then bring Saturation back.':
    matched?'The two halves now have the same RGB values.':
    s.h!==270?'Move Hue toward violet. Try 270°.':s.s!==80?'Hue matches. Try 80% saturation.':'Just lightness left. Try 50%.';
  put('clue',caption(tip));
  put('sample',`<div class="ct-labels"><span>Your mix</span><span>Target</span></div>
   <div class="ct-match" style="background:linear-gradient(90deg,${c} 50%,${goal} 50%)"></div>
   <div class="ct-labels"><span>${c}</span><span>${goal}</span></div>`+
   caption('Your red, green, blue · '+rgb(c).join(' / '))+caption(matched?'Match · the seam is gone.':'Try to lose the seam down the middle.'));
 }
 function valueStudy(s){
  const mixed=scale(s.tint-100),step=s.tint-100;
  const stops=Array.from({length:11},(_,i)=>{
   const v=(i-5)*20,label=v===0?'Original':Math.abs(v)+'% '+(v<0?'black':'white');
   return `<button data-ct="step-${v+100}" title="${label}" aria-label="${label}" aria-pressed="${v===step}" style="background:${scale(v)};color:${readable(scale(v))}"></button>`;
  });
  put('steps','<div class="ct-steps">'+stops.join('')+'</div><div class="ct-labels"><span>Shade</span><span>Original</span><span>Tint</span></div>');
  put('recipe',caption('Original / Your mix')+row([base(),mixed])+caption('Pick a step in the preview or drag the slider.'));
  put('mix',`<div class="ct-gig" style="background:${mixed}"><span>Side B / Live</span><b>Midnight</b><b>Matinee</b></div>`+
    caption(step===0?'Original · '+mixed:(step<0?'Shade':'Tint')+' · '+mixed));
 }
 function recipes(s){
  if(s.fabric){
   put('bands',radios('day',['Shop light','Daylight'])+'<p>Two fabrics matched in the shop. Would you approve them for a window display?</p>');
   const colors=s.day?['#b1664a','#944767']:['#a15346','#a15346'];
   put('spectrum','<div class="ct-labels"><span>Fabric A</span><span>Fabric B</span></div><div class="ct-cloth">'+colors.map(c=>`<i style="background-color:${c}"></i>`).join('')+'</div>'+
    caption(s.day?'In daylight the match breaks. Check both fabrics where they’ll be used.':'Under the shop lamp these samples match.')+caption('Illustration only. These colors show a possible outcome under two lamps.'));
   return;
  }
  put('bands',action('reveal',s.joined?'Hide light recipes':'Reveal light recipes')+'<p>Imagine two lamps behind a screen. Is the light coming from each one made the same way?</p>');
  const chart=(peaks,label)=>`<div class="ct-spectrum"><div>${peaks.map(x=>`<i style="left:${x}%"></i>`).join('')}</div><p>${label}</p></div>`;
  put('spectrum','<div class="ct-labels"><span>Lamp A</span><span>Lamp B</span></div><div class="ct-yellow" role="img" aria-label="Two yellow patches touching at the center"></div>'+
   (s.joined?'<div class="ct-duo">'+chart([65],'Yellow')+chart([47,88],'Green + red')+'</div>'+caption('Each chart goes from shorter to longer wavelengths. The peaks are schematic. Both samples use the same screen yellow.') :caption('Two yellow patches meet at the center. Can you find the seam?')));
 }
 function grayStudy(s){
  const c=hex(Array(3).fill(s.level)),y=luminance(c),light=(100*y).toFixed(1);
  put('graycode',caption('Relative luminance · '+light+'% of white')+`<div class="ct-meter"><i style="width:${light}%"></i></div>`+
   '<div class="ct-labels"><span>0</span><span>50%</span><span>100%</span></div>');
  put('mono',action('desat',s.desat?'Restore yellow and blue':'Turn yellow and blue gray',s.desat));
  put('lightness','<div class="ct-labels"><span>Half the code</span><span>Your gray</span></div><div class="ct-duo ct-grays">'+sample('#808080','128 · 21.6%')+sample(c,s.level+' · '+light+'%')+'</div>'+
   caption('Both start at 50% HSL lightness')+'<div class="ct-duo">'+['#FFFF00','#0000FF'].map((col,i)=>sample(s.desat?neutral(col):col,(i?'Blue':'Yellow')+'<br>'+(luminance(col)*100).toFixed(1)+'% light')).join('')+'</div>');
 }
 // The foreground is drawn last, outside the shadow. The reveal changes only the surround and bridge.
 function contextStudy(s){
  const strip=s.field===2, floor=s.field===0;
  const gray=floor?'#646464':strip?'#808080':'#a6a09c';
  const pattern=Array.from({length:30},(_,i)=>`<rect x="${i%6*100}" y="${Math.floor(i/6)*100}" width="100" height="100" fill="${(i%6+Math.floor(i/6))%2?'#646464':'#fafafa'}"/>`).join('');
  const scene=floor?`<defs><linearGradient id="ct-shade" x1="41%" y1="47%" x2="59%" y2="53%"><stop stop-opacity="0"/><stop offset="1" stop-opacity=".6"/></linearGradient></defs><g shape-rendering="crispEdges">${pattern}</g><rect width="600" height="500" fill="url(#ct-shade)"/>`:
   strip?'<defs><linearGradient id="ct-fade"><stop/><stop offset="1" stop-color="#fff"/></linearGradient></defs><rect width="600" height="500" fill="url(#ct-fade)"/>':
   '<path fill="#fa6f20" d="M0 0H300V500H0Z"/><path fill="#1650bd" d="M300 0H600V500H300Z"/>';
  const prompts=['Which tile looks lighter?','Which patch looks warmer?','Which end looks darker?'];
  const toggle=s.link?'Show surroundings':'Hide surroundings';
  const note=s.link?(strip?'Whole strip':'Both patches')+' · '+gray.toUpperCase():prompts[s.field];
  const field=s.link?'<rect width="600" height="500" fill="#dadada"/>':scene;
  const marks=strip?'<rect x="50" y="228" width="500" height="44"/>':
    '<rect x="100" y="200" width="100" height="100"/><rect x="400" y="200" width="100" height="100"/>'+(s.link?'<rect x="150" y="200" width="300" height="100"/>':'');
  const letters=strip?'':`<g font-family="Arial,sans-serif" font-size="36" text-anchor="middle" fill="${readable(gray)}"><text x="150" y="263">A</text><text x="450" y="263">B</text></g>`;
  put('context',`<svg viewBox="0 0 600 500" role="img" aria-label="${['Two marked tiles on a floor with a shadow','Two patches on orange and blue','A horizontal strip across a gradient'][s.field]}. ${note}">${field}<g fill="${gray}">${marks}</g>${letters}</svg>`+
    '<div class="ct-reveal">'+action('link',toggle)+caption(note)+'</div>');
  const choices=strip?['Left end','Right end','They match']:['A','B','They match'];
  const prompt=s.link?caption((guess===null?'':'Your call · '+choices[guess]+'. ')+(strip?'The whole strip is one gray.':floor?'Both tiles use the same gray. The shadow changes how the floor looks.':'Both patches use one color. The orange and blue around them can change how warm they look.')):
   '<p><b>'+prompts[s.field]+'</b></p>'+buttons(...choices.map((name,i)=>action('guess-'+i,name)))+caption('Pick what you see, then compare. There’s no score.');
  put('bridge','<p>'+['Compare the tile on the lit side with the one inside the shadow.','Cover one side, then the other. Do either of the patches seem tinted?','Trace the thin band from the dark end to the light end.'][s.field]+'</p>'+prompt);
  $('[data-ct="example"]').textContent=s.link?'Restore the scene':'Check the colors';
 }
 function areaStudy(s){
  const poster=n=>`<div class="ct-area" style="background:linear-gradient(90deg,#ff5224 ${n}%,#303250 ${n}%)">${s.bare?'':'<b>Side B</b><i></i><span>33 ⅓ &nbsp; / &nbsp; LIVE</span>'}</div>`;
  put('shares',row(['#ff5224','#303250'])+'<p>'+s.amount+'% orange / '+(100-s.amount)+'% blue</p>'+action('bare',s.bare?'Show the print':'Hide the print',s.bare));
  put('area','<div class="ct-duo">'+poster(10)+poster(s.amount)+'</div><div class="ct-labels"><span>Fixed · 10%</span><span>Yours · '+s.amount+'%</span></div>'+caption('Look away for a moment. Which poster pulls you back first?'));
 }
 function soundStudy(s){
  const p=currentSleeve(),pinned=pairing(s.pinned,s.pinSwap);
  put('pair',row(p));
  put('posters','<div class="ct-labels"><span>A · Pinned</span><span>B · Current</span></div><div class="ct-duo ct-gap">'+sleeve(pinned,'Side B')+sleeve(p,'Side B')+'</div>'+
   caption(p.join()===pinned.join()?'The sleeves match. Change B to give it a different sound.':'Which one would you play at midnight?'));
  put('flip',action('swap','Exchange background and type',s.swap));
 }
 function identityStudy(s){
  const [name,who,goal]=briefs[s.brief],p=s.palette;
  put('briefcopy',`<p><b>${name}</b> · ${who}</p><p>${goal}</p>`);
  if(lesson.order===11){put('final',identity(p));return;}
  put('identity',identity(p));
  $('[data-ct="recover"]').disabled=!s.alt;
  const changed=['Paper','Ink','Accent'].filter((_,i)=>s.alt&&s.alt[i].toLowerCase()!==p[i].toLowerCase());
  put('compare',s.alt?'<div class="ct-compare"><div>A · Saved'+sleeve(s.alt)+'</div><div>B · Current'+sleeve(p)+'</div></div>'+
    caption(changed.length?'Changed in B · '+changed.join(' / '):'Both versions match. Try changing just the accent.')+ticketPair(s.alt,p):caption('Save A to compare it with your next edit.'));
 }
 function ticketPair(...colors){
  return '<div class="ct-duo ct-gap">'+colors.map(([bg,ink,accent])=>`<div class="ct-stub" style="color:${ink};background:${bg}"><b>${esc(shop())}</b><i style="background:${accent}"></i><span>${eventDay()} JUN · ${['10 AM','12 AM','2 PM'][state.brief]}</span></div>`).join('')+'</div>';
 }
 function checkProof(s){
  const p=s.practice?['#faf4e9','#22202d','#efe6d8']:s.palette;
  const [paper,ink,accent]=s.gray?p.map(neutral):p;
  const date=s.inkDate?ink:accent,doors=s.plainDoors?paper:accent;
  put('proof',`<div class="ct-proof" style="color:${ink};background:${paper}"><b>${esc(shop())} / Listening room</b>
    <span>1 &nbsp; ${eventDay()} June · Available</span>
    <span style="color:${date}">2 &nbsp; ${eventDay()+1} June · Sold out <i style="background:${accent}"></i></span>
    <span style="background:${doors}">3 &nbsp; Doors open 15 minutes early</span></div>`);
  const pairs=[[1,0],[s.inkDate?1:2,0],[1,s.plainDoors?0:2]];
  const role=['paper','ink','accent'];
  const scores=pairs.map(([a,b])=>ratio(p[a],p[b]));
  put('checks',pairs.map(([a,b],i)=>{
   const r=scores[i];return `<p><span>${i+1} · ${role[a]} on ${role[b]}</span><b>${(Math.floor(r*100)/100).toFixed(2)} ∶ 1</b><span>${r>=4.5?'Pass':r>=3?'Large only':'Too low'}</span></p>`;
  }).join('')+caption('AA · '+scores.filter(r=>r>=4.5).length+' of 3 pass for ordinary text. Ratios use the original colors, displayed to two decimals rounded down.'));
  put('proofHint',caption(s.practice?'Practice only. These switches leave your saved palette untouched.':'Edits to your swatches carry into the final review. The layout switches only affect this listing.'));
  for(const k of ['gray','inkDate','plainDoors'])$('[data-ct="'+k+'"]').setAttribute('aria-pressed',!!s[k]);
 }
 let reviewTimer;
 function reviewDesign(timed){
  const dialog=$('#ct-dialog');
  clearTimeout(reviewTimer);
  put('review',identity(state.palette));
  dialog.showModal();
  if(timed)reviewTimer=setTimeout(()=>{
   if(dialog.isConnected&&dialog.open){
    put('review','<div class="ct-memory"><b>What do you remember?</b><p>Name the first three things that come to mind. Who would walk into this shop?</p></div>');
   }
  },5000);
 }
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
   case 'level':return gradient('#000000','#ffffff');
   case 'turn':return 'repeating-linear-gradient(to right, #20362e 0 1px, transparent 1px 4.166667%), '+gradient('#82bfa3','#dfe99c','#82bfa3');
   case 'amount':{
    const t=(s.amount-5)/85;
    const split='calc('+t*100+'% + '+(1-2*t)+' * var(--stop))';
    return 'linear-gradient(to right, #ff5224 '+split+', #303250 '+split+')';
   }
  }
 }
 function paint(group='all'){
  const s=state,n=lesson.order+1;
  for(const k of ['turn','h','s','l','tint','amount','level']){
   const el=$('#ct-value-'+k),input=$('[data-ct-range="'+k+'"]');
   if(!input||!el)continue;
   const value=k==='tint'?(s.tint===100?'Pure':Math.abs(s.tint-100)+'% '+(s.tint<100?'black':'white')):k==='level'?s.level+' / 255':s[k]+(k==='turn'||k==='h'?'°':'%');
   el.textContent=value;input.value=s[k];input.style.backgroundImage=rail(k,s);input.setAttribute('aria-valuetext',value);
  }
  switch(n){
   case 1:
    if(group==='all'||group==='turn')put('plate',flower(s.turn));
    mixer(s);break;
   case 2:valueStudy(s);break;
   case 3:put('wheel',wheel());break;
   case 4:{
    const names=s.mode?['Cyan','Magenta','Yellow']:['Red','Green','Blue'];
    put('channels',buttons(...names.map((c,i)=>action('channel-'+i,c,s.channels&(1<<i)))));
    put('mixture',caption('Shared switches · Red / Cyan, Green / Magenta, Blue / Yellow'));
    put('lights','<div class="ct-duo">'+lights(false)+lights(true)+'</div>'+caption('Read the overlap in each diagram. Paper uses ideal inks.'));
    break;
   }
   case 5:recipes(s);break;
   case 6:grayStudy(s);break;
   case 7:contextStudy(s);break;
   case 8:areaStudy(s);break;
   case 9:soundStudy(s);break;
   case 10:case 12:identityStudy(s);break;
   case 11:
    if(group==='all'||group==='practice'){
     put('proofTools',s.practice?'<p>Practice copy · Find the date that disappears into the paper.</p>':pickers()+buttons(action('fix','Use clearer ink')));
    }
    checkProof(s);break;
  }
  if(n===10||(n===11&&!s.practice)){
   s.palette.forEach((c,i)=>{
    const input=$('[data-ct-code="'+i+'"]');
    if(!input)return;
    if(document.activeElement!==input){input.value=c.toUpperCase();input.removeAttribute('aria-invalid');}
    $('[data-ct-color="'+i+'"]').value=c;
   });
  }
  for(const k of ['relation','mode','fabric','day','field','story','brief','practice'])document.querySelectorAll('[data-ct^="'+k+'-"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ct===k+'-'+s[k]));
  if(n===6){
   $('[data-ct="half"]').setAttribute('aria-pressed',s.level===128);
   $('[data-ct="linear"]').setAttribute('aria-pressed',s.level===188);
  }
 }
 function download(notes){
  const [paper,ink,accent]=state.palette;
  const roles=['Paper','Ink','Accent'];
  const brief=briefs[state.brief];
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720" width="1200" height="720"><rect width="1200" height="720" fill="#f6f2e7"/><g transform="translate(60 60) scale(1.5)"><rect width="400" height="400" fill="${paper}"/>${sleeve(state.palette).replace('<svg ','<svg width="400" height="400" ')}</g><g font-family="Arial,sans-serif" fill="#20251f">${lettering(shop(),720,114,420,42)}<text x="720" y="160" font-size="24">${brief[0]} / Color study</text>${state.palette.map((c,i)=>`<rect x="720" y="${210+i*132}" width="100" height="100" fill="${c}"/><text x="850" y="${245+i*132}" font-size="24">${roles[i]}</text><text x="850" y="${285+i*132}" font-family="monospace" font-size="32">${c.toUpperCase()}</text>`).join('')}<text x="720" y="650" font-size="20">Ink on paper · ${(Math.floor(ratio(paper,ink)*100)/100).toFixed(2)} to 1</text></g></svg>`;
  const report=[shop(),...brief,'',...state.palette.map((c,i)=>roles[i]+'   '+c.toUpperCase()+'   RGB '+rgb(c).join(', ')),state.alt?'Saved A   '+state.alt.join('   '):'','','Intention',state.reason,'','First impressions',state.words,'','Feedback and changes',state.feedback].join('\n');
  const a=document.createElement('a');a.download=(state.shopName?'shop':'side-b')+(notes?'-notes.txt':'-palette.svg');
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
  if(['relation','mode','fabric','day','field','story','brief','practice'].includes(id)){
   s[id]=Number(n);group=id;
   if(id==='field'){s.link=0;guess=null;}
   if(id==='practice')Object.assign(s,{gray:0,inkDate:0,plainDoors:0});
  }
  else if(id==='strategy'){SideBGuide.apply(s);group='brief';}
  else if(id==='name'||id==='sideb'){
   const candidate=id==='name'?ShopName.read():'';
   if(id==='name'&&!candidate)return;
   s.shopName=candidate;
   refresh();
   $('[data-ct="'+id+'"]')?.focus({preventScroll:true});
   return;
  }
  else if(id==='guess'){guess=Number(n);s.link=1;group='link';}
  else if(id==='channel'){s.channels^=1<<Number(n);group='channels';}
  else if(['link','swap','gray','desat','bare','inkDate','plainDoors'].includes(id)){s[id]=1-s[id];group=id;if(id==='link')guess=null;}
  else if(id==='none'||id==='every'){s.channels=id==='none'?0:7;group='channels';}
  else if(id==='vivid'){s.s=85;s.l=52;group='s';}
  else if(id==='step'){s.tint=Number(n);group='tint';}
  else if(id==='reveal'){s.joined=1-s.joined;group='joined';}
  else if(id==='half'||id==='linear'){s.level=id==='half'?128:188;group='level';}
  else if(id==='portion'){s.amount=Number(n);group='amount';}
  else if(id==='pin'){s.pinned=s.story;s.pinSwap=s.swap;group='pinned';}
  else if(id==='sleeve')s.palette=currentSleeve();
  else if(id==='timed'){reviewDesign(true);return;}
  else if(id==='starter')s.palette=[...sets[s.brief]];
  else if(id==='exchange')[s.palette[0],s.palette[1]]=[s.palette[1],s.palette[0]];
  else if(id==='carry')s.palette=family();
  else if(id==='keep'){s.alt=[...s.palette];notify('Saved the current colors as A. Edit B to compare.');}
  else if(id==='recover'&&s.alt)[s.alt,s.palette]=[s.palette,s.alt];
  else if(id==='fix')s.palette[1]=readable(s.palette[0]);
  
  else if(id==='download'||id==='notes'){download(id==='notes');return;}
  if($('#ct-invalid')&&['palette','brief','gray'].includes(group))$('#ct-invalid').textContent='';
  paint(group);save();
  if(id==='guess')$('[data-ct="link"]')?.focus();
  else if(!b.isConnected)$('[data-ct="'+b.dataset.ct+'"]')?.focus({preventScroll:true});
 }
 function mount(){
  const root=$('.ct');
  $('#ct-dialog').addEventListener('close',()=>clearTimeout(reviewTimer));
  root.addEventListener('input',handleInput);
  root.addEventListener('click',handleClick);
  paint();save();
 }
 return {workbench,example,mount,ratio,hsl,neutral,flower};
})();
