import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const sources=['curriculum.js','lessons-html.js','lessons-css.js','lessons-js.js','creative.js','lessons-p5.js','lessons-three.js','strategy.js','strategy-lessons.js','color.js','typography.js','type-lessons.js','naming.js','naming-lessons.js','routes.js'];
const data=vm.createContext({});for(const f of sources)vm.runInContext(readFileSync(f,'utf8'),data);
const lessons=JSON.parse(vm.runInContext('JSON.stringify(lessons)',data));
const books=JSON.parse(vm.runInContext('JSON.stringify(books)',data));
assert.deepEqual(books.map(b=>b.id),['html','css','javascript','p5','three','strategy','color','typography','naming']);
assert.deepEqual(books.map(b=>lessons.filter(l=>l.book===b.id).length),[20,25,24,16,16,12,12,12,12]);
assert.equal(books.reduce((count,b)=>count+b.chapters.length,0),41);
assert.equal(new Set(lessons.map(l=>l.id)).size,149);
const typeLessons=lessons.filter(l=>l.book==='typography');
assert.deepEqual(typeLessons.map(l=>l.id),['families','anatomy','styles','kerning','tracking','leading','measure','hierarchy','pairing','wordmark','poster','proof'].map(id=>'type-'+id));
assert.ok(typeLessons.every(l=>l.mode==='typography'));
for(const b of books){const seen=new Set();for(const l of lessons.filter(l=>l.book===b.id)){
 for(const concept of l.requires)assert.ok(seen.has(concept),`${l.id}: missing earlier concept ${concept}`);
 l.introduces.forEach(c=>seen.add(c));
 for(const key of ['title','intro','explain','task','hint','predict','expected','notice'])assert.ok(typeof l[key]==='string'&&l[key].trim().length>0,`${l.id}: ${key}`);
 assert.ok(b.chapters.some(c=>c.id===l.chapter),l.id);
 if(['strategy','color','typography','naming'].includes(l.mode)){assert.ok(l.more&&l.panel&&l.label,l.id);assert.deepEqual(l.files,[]);continue;}
 assert.ok(l.guide.length>0);
 for(const[from]of l.change.replacements||[[l.change.from,l.change.to]])assert.ok(l[l.change.file].includes(from),`${l.id}: suggested edit not found`);
 assert.doesNotThrow(()=>new vm.Script(l.js),l.id);
 if(l.book==='html'){assert.equal(l.css,'');assert.equal(l.js,'');assert.deepEqual(l.files,['html']);}
 if(l.book==='css')assert.equal(l.js,'');
 if(l.book==='javascript'&&l.order<18){assert.equal(l.html,'');assert.equal(l.css,'');assert.equal(l.mode,'console');assert.deepEqual(l.files,['js']);}
 if(l.book==='javascript')assert.ok(!/=>|\+\+|\+=|Math\./.test(l.js),`${l.id}: unexplained shortcut`);
 }for(const c of b.chapters)assert.ok(lessons.filter(l=>l.book===b.id&&l.chapter===c.id).length>=3);}
const htmlConcepts=new Set(),tags=new Set(['p','h1','h2','strong','em','ul','li','ol','a','img','button','label','input','details','summary','div','main','section','html','head','title','body']);
const attributeConcept={title:'title-attribute',href:'href',id:'id',src:'src',alt:'alt',for:'for',type:'type',lang:'lang',class:'class'};
for(const l of lessons.filter(l=>l.book==='html')){
 l.introduces.forEach(c=>htmlConcepts.add(c));
 for(const m of l.html.matchAll(/<\/?([a-z][\w-]*)\b/gi))assert.ok(tags.has(m[1])&&htmlConcepts.has(m[1]),`${l.id}: tag ${m[1]} before explanation`);
 for(const m of l.html.matchAll(/\b(title|href|id|src|alt|for|type|lang|class)=/g))assert.ok(htmlConcepts.has(attributeConcept[m[1]]),`${l.id}: attribute ${m[1]} before explanation`);
}
const cssSeen=new Set(),cssProperties=['color','background-color','font-family','font-size','font-weight','line-height','margin','padding','border','width','box-sizing','gap','grid-template-columns','outline'];
for(const l of lessons.filter(l=>l.book==='css')){
 l.introduces.forEach(c=>cssSeen.add(c));
 for(const m of l.css.matchAll(/^\s*([a-z-]+)\s*:\s*[^{};]+;/gm)){
  if(m[1]==='max-width'){assert.ok(cssSeen.has('media-query'),l.id);continue;}
  if(m[1]==='display')continue;
  assert.ok(cssProperties.includes(m[1])&&cssSeen.has(m[1]),`${l.id}: CSS property ${m[1]} before explanation`);
 }
 if(l.css.includes('repeat('))assert.ok(cssSeen.has('repeat'),l.id);
 if(l.css.includes('1fr'))assert.ok(cssSeen.has('fr'),l.id);
 if(/class=/.test(l.html))assert.ok(cssSeen.has('class'),`${l.id}: HTML class before explanation`);
 assert.ok(!/box-sizing:\s*border-box/.test(l.css)||cssSeen.has('box-sizing'));
}
for(const l of lessons.filter(l=>l.book==='javascript')){
 if(l.order<4)assert.ok(!/\b(?:const|let)\b/.test(l.js),l.id);
 if(l.order<13)assert.ok(!/\bfunction\b/.test(l.js),l.id);
 if(l.order<18)assert.ok(!/querySelector|textContent|addEventListener/.test(l.js),l.id);
}
function pageFor(html){const elements=[];for(const match of html.matchAll(/<(p|button|input)\b([^>]*)(?:>([^<]*)<\/\1>|>)/g)){const el={tag:match[1],id:match[2].match(/id="([^"]+)"/)?.[1],textContent:match[3]||'',value:'',handlers:{},addEventListener(type,fn){this.handlers[type]=fn;}};elements.push(el);}return{elements,querySelector(s){return s.startsWith('#')?elements.find(e=>e.id===s.slice(1))||null:elements.find(e=>e.tag===s)||null;}};}
const runs={};for(const l of lessons.filter(l=>l.book==='javascript')){const output=[],document=pageFor(l.html);const c=vm.createContext({console:{log:(...v)=>output.push(v)},document});assert.doesNotThrow(()=>vm.runInContext(l.js,c,{timeout:1000}),l.id);runs[l.id]={output:JSON.parse(JSON.stringify(output)),document};}
assert.deepEqual(runs['js-print'].output,[['Hello, world.']]);assert.deepEqual(runs['js-arithmetic'].output,[[7]]);assert.deepEqual(runs['js-update'].output,[[2]]);assert.deepEqual(runs['js-length'].output,[[3]]);assert.deepEqual(runs['js-loop'].output,[['Toast'],['Soup'],['Tea']]);
assert.equal(runs['js-change-text'].document.querySelector('p').textContent,'After JavaScript runs.');
const clickRun=runs['js-click'];assert.equal(clickRun.document.querySelector('#message').textContent,'Waiting for a hello.');clickRun.document.querySelector('button').handlers.click();assert.equal(clickRun.document.querySelector('#message').textContent,'Hello, everyone.');
const inputRun=runs['js-input'];inputRun.document.querySelector('#name').value='Jun';inputRun.document.querySelector('#name').handlers.input();assert.equal(inputRun.document.querySelector('#message').textContent,'Hello, Jun');
const counter=runs['js-project'];for(let i=0;i<3;i++)counter.document.querySelector('button').handlers.click();assert.equal(counter.document.querySelector('#message').textContent,'You clicked 3 times.');
function harness(seed={},blocked=false,url='/#books',offline=false){
 const location=new URL(url,'https://fnfbranding.com');
 function changeUrl(state,title,next){location.href=new URL(next,location.href).href;}
 const history={pushState:changeUrl,replaceState:changeUrl};
 const nodes=new Map(),events={},storage=new Map(Object.entries(seed));
 const node=()=>({innerHTML:'',textContent:'',value:'',style:{},dataset:{},hidden:false,open:false,children:[],scrollTop:0,scrollLeft:0,classList:{add(){},remove(){},toggle(){}},setAttribute(){},getAttribute(){return null;},removeAttribute(){},addEventListener(){},focus(){},scrollIntoView(){},getBoundingClientRect(){return{width:800};},click(){},showModal(){this.open=true;},close(){this.open=false;},replaceChildren(){this.children=[];},append(n){this.children.push(n);},contentWindow:{}});
 const get=s=>{if(!nodes.has(s))nodes.set(s,node());return nodes.get(s);};
 const c=vm.createContext({console,structuredClone,Blob,URL,setTimeout:()=>1,clearTimeout(){},location,history,localStorage:{getItem:k=>{if(blocked)throw Error();return storage.get(k)||null;},setItem:(k,v)=>{if(blocked)throw Error();storage.set(k,v);}},window:{scrollTo(){},addEventListener:(n,f)=>events[n]=f},document:{title:'',documentElement:{hasAttribute:name=>offline&&name==='data-offline'},body:node(),querySelector:get,querySelectorAll:()=>[],addEventListener:(n,f)=>events[n]=f,createElement:node}});
 for(const f of sources)vm.runInContext(readFileSync(f,'utf8'),c);vm.runInContext(readFileSync('app.js','utf8'),c);
 return{run:s=>vm.runInContext(s,c),get,c,events,storage};
}
const h=harness();
h.c.vendor={p5:readFileSync('vendor/p5-1.11.10.min.js','utf8'),three:readFileSync('vendor/three-r160.min.js','utf8')};
h.run('Object.assign(libraryCode,vendor)');assert.match(h.get('#main').innerHTML,/Start with strategy/);
assert.ok(h.get('#main').innerHTML.includes('href="/typography/"'));
// Every old route must land on a real static page with working lesson links.
const pages=h.run('[...siteRoutes.byPath.values()]');
assert.equal(pages.length,6+books.length+41+lessons.length);
const web=harness({},false,'/?revision=3a089a4b#book/naming');
assert.equal(web.c.location.href,'https://fnfbranding.com/naming/');
web.c.vendor=h.c.vendor;
web.run('Object.assign(libraryCode,vendor)');
for(const {key,path} of pages){
 const entry=readFileSync('.'+path+'index.html','utf8');
 assert.ok(entry.includes('rel="canonical" href="https://fnfbranding.com'+path+'"'),path);
 if(path!=='/')assert.doesNotMatch(entry,/(?:src|href)="[\w-]+\.(?:css|js)\?/);
 web.c.location.href='https://fnfbranding.com/?revision=old#'+key;
 web.run('render()');
 assert.equal(web.c.location.href,'https://fnfbranding.com'+path,key);
 assert.equal(web.run('currentPage().key'),key);
 assert.equal(web.get('link[rel="canonical"]').href,web.c.location.href);
 const markup=web.get('#main').innerHTML;
 for(const [,dest] of markup.matchAll(/<a [^>]*?href="([^"]+)"/g)){
  if(/^https?:/.test(dest))continue;
  assert.ok(pages.some(p=>p.path===dest),key+' links to '+dest);
 }
}
assert.equal(harness({},false,'/?revision=123&from=class#lesson/hello').c.location.href,'https://fnfbranding.com/html/words/?from=class');
assert.equal(harness({},false,'/strategy/brief/index.html').run('active.id'),'strategy-brief');
assert.equal(harness({},false,'/strategy/chapter/brief/').run('active'),null);
assert.equal(harness({},false,'/naming/recall/#main').run('active.id'),'naming-recall');
const historyTest=harness({},false,'/naming/');
function follow(path,extra={}){
 let prevented=false;
 const anchor={getAttribute:()=>path,hasAttribute:()=>false};
 historyTest.events.click({target:{closest:q=>q==='a[href]'?anchor:null},button:0,preventDefault(){prevented=true;},...extra});
 return prevented;
}
for(const extra of [{ctrlKey:true},{metaKey:true},{shiftKey:true},{altKey:true},{button:1},{defaultPrevented:true}])assert.equal(follow('/naming/recall/',extra),false);
for(const href of ['#main','https://example.com/','/vendor/p5-LICENSE.txt','blob:download'])assert.equal(follow(href),false);
assert.ok(follow('/naming/recall/'));
assert.equal(historyTest.c.location.pathname,'/naming/recall/');
assert.equal(historyTest.run('active.id'),'naming-recall');
historyTest.c.location.pathname='/naming/';
historyTest.events.popstate();
assert.equal(historyTest.run('active'),null);
assert.equal(historyTest.c.document.title,'Naming & Voice / FNF');
for(const url of ['file:///session-offline.html#book/naming','/session-offline.html#book/naming']){
 const single=harness({},false,url,true);
 assert.ok(single.get('#main').innerHTML.includes('href="#lesson/naming-recall"'));
 single.c.location.hash='#lesson/naming-recall';
 single.events.hashchange();
 assert.equal(single.run('active.id'),'naming-recall');
 assert.equal(single.c.location.pathname,'/session-offline.html');
}
console.log('Verified '+pages.length+' direct paths, bookmark migration, history, and offline navigation.');
const branding=harness();
branding.run("location.hash='#branding';render()");
for(const id of ['strategy','color','typography','naming'])assert.ok(branding.get('#main').innerHTML.includes('href="/'+id+'/"'),id);
branding.run("location.hash='#branding/typography/brief';render()");
assert.ok(branding.get('#main').innerHTML.includes('href="/typography/poster/"'));
assert.ok(!branding.get('#main').innerHTML.includes('href="/typography/kerning/"'));
assert.equal(h.run("ColorChapter.ratio('#000000','#ffffff')"),21);
assert.equal(h.run("ColorChapter.ratio('#ff0000','#ff0000')"),1);
assert.ok(h.run("ColorChapter.ratio('#777777','#ffffff')")<4.5);
assert.ok(h.run("ColorChapter.ratio('#767676','#ffffff')")>4.5);
assert.equal(h.run("ColorChapter.hsl(120,100,50)"),'#00FF00');
assert.equal(h.run("ColorChapter.hsl(240,0,50)"),'#808080');
assert.equal(h.run("ColorChapter.neutral('#00ff00')"),'#DCDCDC');
const testColor=harness({'fnf-color-v1':JSON.stringify({palette:['bad','bad','bad'],reason:'</textarea><script>bad</script>',h:900,brief:55})});
testColor.run("location.hash='#branding/color/brief';render()");
assert.ok(testColor.get('#main').innerHTML.includes('Give each color a job'));
assert.ok(!testColor.get('#main').innerHTML.includes('One color, three dials'));
testColor.run("location.hash='#lesson/color-palette';render()");
assert.ok(!testColor.get('#main').innerHTML.includes('<script>bad'));
assert.ok(testColor.get('#ct-identity').innerHTML.includes('#f9e6bd'));
assert.ok(!testColor.get('#ct-identity').innerHTML.includes('undefined'));
testColor.run("ColorChapter.example()");
assert.ok(testColor.get('#ct-identity').innerHTML.includes('#d4e0cb'));
testColor.run("location.hash='#lesson/color-contrast';render()");
assert.ok(testColor.get('#ct-proof').innerHTML.includes('#d4e0cb'));
testColor.run("location.hash='#lesson/color-critique';render()");
assert.ok(!testColor.get('#main').innerHTML.includes('<script>bad'));
// Exercise the actual event handlers as a learner moves through the four color chapters.
const lab=harness(), labEvents={};
lab.get('.ct').addEventListener=(name,fn)=>{labEvents[name]=fn;};
const visitColor=id=>lab.run("location.hash='#lesson/color-"+id+"';render()");
const pressColor=id=>labEvents.click({target:{closest:()=>({dataset:{ct:id},isConnected:true})}});
const rangeColor=(k,value)=>labEvents.input({target:{dataset:{ctRange:k},value}});
const rendered=id=>lab.get('#ct-'+id).innerHTML;
const savedColor=()=>JSON.parse(lab.storage.get('fnf-color-v1'));
visitColor('dials');
pressColor('example');assert.equal(savedColor().s,0);
rangeColor('h',270);rangeColor('s',80);rangeColor('l',50);assert.match(rendered('sample'),/seam is gone/);
visitColor('value');pressColor('step-160');assert.match(rendered('mix'),/Tint/);
pressColor('step-40');assert.match(rendered('mix'),/Shade/);
visitColor('wheel');pressColor('relation-3');assert.match(rendered('wheel'),/120°/);
visitColor('mix');pressColor('none');pressColor('channel-0');pressColor('channel-1');
assert.match(rendered('lights'),/Red \+ Green gives Yellow/);
assert.match(rendered('lights'),/Cyan \+ Magenta gives Blue/);
assert.match(rendered('lights'),/fill="#0000FF"/);
pressColor('every');assert.match(rendered('lights'),/fill="#000000"/);
visitColor('vision');pressColor('reveal');assert.equal(rendered('spectrum').match(/<i /g).length,3);
pressColor('fabric-1');pressColor('day-1');assert.match(rendered('spectrum'),/match breaks/);
visitColor('light');pressColor('linear');assert.match(rendered('graycode'),/50.3%/);
pressColor('desat');assert.match(rendered('lightness'),/#F7F7F7/);
visitColor('context');
pressColor('guess-1');assert.match(rendered('bridge'),/Your call · B/);
for(const field of [0,1,2]){
 pressColor('field-'+field);
 const original=rendered('context').match(/<g fill="(#[0-9a-f]{6})">/)[1];
 assert.match(rendered('context'),/Hide surroundings/);
 pressColor('link');assert.ok(rendered('context').includes(original.toUpperCase()));
 assert.match(rendered('context'),/Show surroundings/);
}
visitColor('area');pressColor('portion-80');assert.match(rendered('area'),/80%/);
pressColor('bare');assert.doesNotMatch(rendered('area'),/Side B/);
visitColor('mood');pressColor('story-1');pressColor('pin');assert.match(rendered('posters'),/sleeves match/);
pressColor('swap');visitColor('palette');pressColor('sleeve');pressColor('keep');
assert.equal(savedColor().alt[0],'#eeff73');pressColor('exchange');assert.match(rendered('compare'),/Changed in B · Paper \/ Ink/);
const personal=savedColor().palette;
visitColor('contrast');pressColor('practice-1');assert.match(rendered('checks'),/2 of 3/);
pressColor('inkDate');assert.match(rendered('checks'),/3 of 3/);
pressColor('reset');assert.deepEqual(savedColor().palette,personal);
visitColor('critique');pressColor('timed');assert.ok(lab.get('#ct-dialog').open);
labEvents.input({target:{dataset:{ctNote:'words'},value:'Bright, busy, bold'}});
assert.equal(savedColor().words,'Bright, busy, bold');
testColor.run("location.hash='#books';render()");
assert.ok(testColor.get('#main').innerHTML.includes('Creative coding'));
// Exercise the type desk through the same delegated events used by the controls.
// Exercise the two audience drafts, anonymous test card, export and both optional handoffs.
const bs=harness({'fnf-strategy-v1':'{"selected":9,"drafts":[{"feature":8},null]}'});
const eventsFor=(selector)=>{
 const e={};bs.get(selector).addEventListener=(name,fn)=>{e[name]=fn;};return e;
};
const strategyEvents=eventsFor('.bs'),paletteEvents=eventsFor('.ct'),markEvents=eventsFor('.ty');
const visitDesk=id=>bs.run("location.hash='#lesson/"+id+"';render()");
const visitStrategy=id=>visitDesk('strategy-'+id);
const push=(events,dataset)=>events.click({target:{closest:()=>({dataset,isConnected:true})}});
const choose=value=>push(strategyEvents,{bs:value});
const writeBrief=(field,value)=>strategyEvents.input({target:{dataset:{bsField:field},value}});
const getBrief=()=>bs.run('StrategyBook.getBrief()');
const previewBrief=()=>bs.get('#bs-result').innerHTML;
const savedDesk=key=>JSON.parse(bs.storage.get(key));
assert.equal(getBrief(),null);
visitStrategy('reputation');choose('example');assert.match(previewBrief(),/pass a test/);
choose('reply-1');assert.doesNotMatch(previewBrief(),/pass a test/);choose('example');assert.match(previewBrief(),/go back together/);
visitStrategy('listening');choose('note-1');assert.match(previewBrief(),/camera could/);choose('example');assert.match(previewBrief(),/phone/);
visitStrategy('audience');choose('selected-0');
visitStrategy('promise');writeBrief('custom','Play your first side.');assert.equal(getBrief().promise,'Play your first side.');
visitStrategy('audience');choose('selected-1');assert.equal(getBrief().brief,1);
visitStrategy('alternatives');choose('alt-1');assert.equal(getBrief().alternative,'Ask another DJ');
visitStrategy('difference');choose('feature-1');choose('example');assert.match(previewBrief(),/fits tonight/);
writeBrief('reason','Audition a track before the set.');
visitStrategy('promise');writeBrief('custom','Play two tracks <here> & go');assert.match(previewBrief(),/&lt;here&gt; &amp; go/);
choose('reset');assert.doesNotMatch(previewBrief(),/Play two tracks/);choose('undo');assert.match(previewBrief(),/Play two tracks/);
visitStrategy('personality');choose('trait-2');assert.equal(getBrief().trait,'Playful');
visitStrategy('voice');writeBrief('message','Last one left the building.');assert.match(previewBrief(),/Last one/);
visitStrategy('journey');choose('stop-1');choose('fix-1');
assert.match(previewBrief(),/Before .*Counter/);assert.match(previewBrief(),/headphones is broken/);
assert.equal(previewBrief().split('second pair of headphones').length,2);choose('stop-2');choose('fix-0');assert.match(previewBrief(),/lost time/);choose('fix-1');assert.match(previewBrief(),/in time/);
visitStrategy('test');choose('example');assert.ok(bs.get('#bs-dialog').open);
assert.doesNotMatch(bs.get('#bs-card').innerHTML,/Side B|Midnight|DJs looking/);
assert.match(bs.get('#bs-card').innerHTML,/Play two tracks/);writeBrief('recall','They expected a live set.');
visitStrategy('revision');writeBrief('revision','Hear both sides on headphones.');choose('keep-1');
assert.equal(getBrief().promise,'Hear both sides on headphones.');
visitStrategy('brief');writeBrief('cue','<b>Show the headphones</b>');
assert.match(previewBrief(),/Audition a track/);assert.match(previewBrief(),/&lt;b&gt;Show the headphones/);
choose('selected-0');assert.equal(getBrief().promise,'Play your first side.');
choose('selected-1');assert.equal(getBrief().promise,'Hear both sides on headphones.');
let briefFile;bs.c.URL=class extends URL{static createObjectURL(f){briefFile=f;return 'blob:test';}static revokeObjectURL(){}};
choose('example');const downloaded=await briefFile.text();
assert.match(downloaded,/Midnight/);assert.match(downloaded,/They expected a live set/);
assert.match(downloaded,/Hear both sides on headphones/);assert.doesNotMatch(downloaded,/Play your first side/);
const afterReload=harness(Object.fromEntries(bs.storage));
assert.equal(afterReload.run('StrategyBook.getBrief().cue'),'<b>Show the headphones</b>');
const blockedBrief=harness({},true);blockedBrief.run("location.hash='#lesson/strategy-brief';render()");
assert.match(blockedBrief.get('#bs-save').textContent,/In memory/);
visitDesk('color-palette');assert.match(bs.get('#main').innerHTML,/&lt;b&gt;Show the headphones/);
const priorPalette=savedDesk('fnf-color-v1');assert.equal(priorPalette.brief,0);
push(paletteEvents,{ct:'strategy'});
assert.deepEqual(savedDesk('fnf-color-v1'),{...priorPalette,brief:1});
visitDesk('type-wordmark');push(markEvents,{ty:'caps'});
const priorType=savedDesk('fnf-type-v1');assert.equal(priorType.brief,0);push(markEvents,{ty:'strategy'});
assert.deepEqual(savedDesk('fnf-type-v1'),{...priorType,brief:1});
assert.equal(getBrief().promise,'Hear both sides on headphones.');
// Test both independent name drafts, the concealed reader view, and cross-book opt-in.
const nvEvents=eventsFor('.nv');
const visitNaming=id=>visitDesk('naming-'+id);
const nvClick=nv=>push(nvEvents,{nv});
const nvWrite=(nvField,value)=>nvEvents.input({target:{dataset:{nvField},value,setAttribute(){}}});
const nvPreview=()=>bs.get('#nv-result').innerHTML;
const chosenShop=()=>bs.run('NamingBook.getName()');
assert.equal(chosenShop(),'');
visitNaming('clues');nvClick('clue-2');nvClick('example');
assert.match(nvPreview(),/Veylo/);assert.match(nvPreview(),/Independent record shop/);
visitNaming('mixer');nvWrite('mix','Sunrise Spin');nvClick('brief');
assert.equal(savedDesk('fnf-naming-v1').audience,1);
assert.match(nvPreview(),/Hear both sides on headphones/);
nvWrite('mix','달 & <Spin>');visitNaming('shortlist');nvClick('slot-1');nvClick('example');
assert.match(nvPreview(),/달 &amp; &lt;Spin&gt;/);nvClick('undo');assert.doesNotMatch(nvPreview(),/달/);nvClick('example');
visitNaming('sound');nvWrite('heard1','Dahl & Spin');assert.match(nvPreview(),/Dahl/);
visitNaming('recall');nvClick('example');const readCard=()=>bs.get('#nv-card').innerHTML;
assert.ok(bs.get('#nv-dialog').open);assert.doesNotMatch(readCard(),/달/);
nvClick('manual');assert.match(readCard(),/달/);nvClick('hide');assert.doesNotMatch(readCard(),/달/);
nvWrite('answer','Spin');nvClick('compare');assert.match(readCard(),/From memory/);
visitNaming('choice');nvClick('example');assert.equal(chosenShop(),'달 & <Spin>');assert.match(nvPreview(),/Dahl/);
visitNaming('shortlist');nvWrite('b','W'.repeat(35));
assert.equal(chosenShop(),'달 & <Spin>');assert.equal(savedDesk('fnf-naming-v1').drafts[1].b.length,24);
visitNaming('choice');assert.doesNotMatch(nvPreview(),/Dahl/);
visitNaming('voice');nvClick('voice-2');assert.match(nvPreview(),/Needles down/);
visitNaming('words');nvWrite('rule','Speak to one DJ.');
visitNaming('tone');nvWrite('energy','2');nvClick('scenario-1');nvWrite('energy','0');nvClick('scenario-0');
assert.match(nvPreview(),/Excited/);
visitNaming('messages');nvWrite('invite','Play a record Saturday.');nvClick('message-1');nvWrite('delay','Back at 11:30 PM.');
visitNaming('reader');nvClick('example');assert.match(readCard(),/Back at 11:30/);assert.doesNotMatch(readCard(),/달|Side B/);
nvWrite('match','One clear request');
visitNaming('guide');nvClick('example');const guideFile=await briefFile.text();
assert.match(guideFile,/달 & <Spin>/);assert.match(guideFile,/Speak to one DJ/);assert.match(guideFile,/One clear request/);
nvClick('sign');const signFile=await briefFile.text();
assert.match(signFile,/^<svg/);assert.match(signFile,/달 &amp; &lt;Spin&gt;/);assert.doesNotMatch(signFile,/<Spin>/);
visitNaming('mixer');nvClick('audience-0');assert.match(nvPreview(),/Sunrise Spin/);assert.equal(chosenShop(),'');
nvClick('audience-1');assert.equal(chosenShop(),'달 & <Spin>');
assert.equal(harness(Object.fromEntries(bs.storage)).run('NamingBook.getName()'),chosenShop());
const blockedNaming=harness({},true);blockedNaming.run("location.hash='#lesson/naming-guide';render()");
assert.match(blockedNaming.get('#nv-save').textContent,/In memory/);
const badNaming=harness({'fnf-naming-v1':'{"audience":3,"drafts":[{"name":17,"slot":28,"energy":99}]}'});
badNaming.run("location.hash='#lesson/naming-tone';render()");assert.equal(badNaming.run('NamingBook.getName()'),'');
visitDesk('color-palette');const oldPalette=savedDesk('fnf-color-v1');assert.equal(oldPalette.shopName,'');
push(paletteEvents,{ct:'name'});assert.deepEqual(savedDesk('fnf-color-v1'),{...oldPalette,shopName:chosenShop()});
assert.match(bs.get('#ct-identity').innerHTML,/달 &amp; &lt;Spin&gt;/);
push(paletteEvents,{ct:'sideb'});assert.deepEqual(savedDesk('fnf-color-v1'),oldPalette);
visitDesk('type-wordmark');const oldMark=savedDesk('fnf-type-v1');assert.equal(oldMark.shopName,'');
push(markEvents,{ty:'name'});assert.deepEqual(savedDesk('fnf-type-v1'),{...oldMark,shopName:chosenShop()});
visitDesk('type-poster');push(markEvents,{ty:'ticket'});assert.match(await briefFile.text(),/달 &amp; &lt;SPIN&gt;/);
visitDesk('type-wordmark');push(markEvents,{ty:'sideb'});assert.deepEqual(savedDesk('fnf-type-v1'),oldMark);
const typeLab=harness({'fnf-type-v1':'{malformed'}),typeEvents={};
typeLab.get('.ty').addEventListener=(name,fn)=>{typeEvents[name]=fn;};
const visitType=id=>typeLab.run("location.hash='#lesson/type-"+id+"';render()");
const pressType=id=>typeEvents.click({target:{closest:()=>({dataset:{ty:id},isConnected:true})}});
const inputType=(key,value)=>typeEvents.input({target:{dataset:{tyInput:key},value:String(value)}});
const typeArt=()=>typeLab.get('#ty-art').innerHTML;
const savedType=()=>JSON.parse(typeLab.storage.get('fnf-type-v1'));
visitType('families');
assert.ok(typeArt().length>0);
inputType('sample','<b>R&g');
assert.match(typeArt(),/&lt;b&gt;R&amp;g/);
assert.doesNotMatch(typeArt(),/<b>R&g/);
inputType('sample','iiiWWW');
assert.match(typeArt(),/iiiWWW/);
visitType('kerning');
const initialPair=typeArt();
inputType('gap',-8);
assert.equal(savedType().gap,-8);
const adjustedPair=typeArt();
assert.notEqual(adjustedPair,initialPair);
pressType('reset');assert.equal(typeArt(),initialPair);
pressType('undo');assert.equal(typeArt(),adjustedPair);
assert.equal(savedType().sample,'iiiWWW');
const typeReload=harness(Object.fromEntries(typeLab.storage));
typeReload.run("location.hash='#lesson/type-families';render()");
assert.match(typeReload.get('#ty-art').innerHTML,/iiiWWW/);
visitType('poster');
const poster=typeArt();assert.match(poster,/<svg\b/);
pressType('format-1');assert.notEqual(typeArt(),poster);
assert.match(typeArt(),/<svg\b/);
visitType('proof');
assert.doesNotMatch(typeArt(),/First Spin|After Hours|<svg\b/);
pressType('start');assert.ok(typeLab.get('#ty-dialog').open);
assert.match(typeLab.get('#ty-test').innerHTML,/First Spin/);
const noTypeStorage=harness({},true);
noTypeStorage.run("location.hash='#lesson/type-poster';render()");
assert.match(noTypeStorage.get('#ty-art').innerHTML,/<svg\b/);
for(const b of books){h.run(`location.hash='#book/${b.id}';render()`);assert.ok(h.get('#main').innerHTML.includes(b.name.replaceAll('&','&amp;')));for(const chapter of b.chapters){h.run(`location.hash='#book/${b.id}/${chapter.id}';render()`);assert.ok(h.get('#main').innerHTML.includes(chapter.title));}}
for(const l of lessons){h.run(`location.hash='#lesson/${l.id}';render()`);const html=h.get('#main').innerHTML;assert.ok(!/>undefined</.test(html),l.id);if(['strategy','color','typography','naming'].includes(l.mode)){
 const naming=l.mode==='naming',typography=l.mode==='typography',strategy=l.mode==='strategy';
 assert.ok(html.includes(naming?'Naming controls':strategy?'Strategy controls':typography?'Type controls':'Color controls')&&html.includes('Live preview')&&!html.includes('code-editor'),l.id);
 assert.ok(html.includes('Mark as tried')&&html.includes('Your turn'));
 if(typography){
  assert.ok(h.get('#ty-art').innerHTML.length>0,l.id);
  assert.doesNotMatch(h.get('#ty-art').innerHTML,/\b(?:NaN|undefined)\b/,l.id);
 }
 if(strategy){assert.ok(h.get('#bs-result').innerHTML.length>0);assert.doesNotMatch(h.get('#bs-result').innerHTML,/\b(?:NaN|undefined)\b/,l.id);}
 if(naming){assert.ok(h.get('#nv-result').innerHTML.length>0);assert.doesNotMatch(h.get('#nv-result').innerHTML,/\b(?:undefined|NaN)\b/,l.id);}
 if(l.id!=='strategy-brief'&&l.id!=='naming-guide')h.run(naming?'NamingBook.example()':strategy?'StrategyBook.example()':typography?'TypographyBook.example()':'ColorChapter.example()');
 continue;
}assert.ok(html.includes('sandbox="allow-scripts"'));assert.ok(!html.includes('allow-same-origin'));const scripts=h.get('#preview').srcdoc.matchAll(/<script>([\s\S]*?)<\/script>/g);for(const s of scripts)assert.doesNotThrow(()=>new vm.Script(s[1]),l.id+' assembled script');}
h.run(`active=byId('html-image')`);const image=h.run('assembled(sourceFor(active),true)');assert.ok(image.includes('data:image/svg+xml,'));assert.ok(!image.includes('src="/assets/'));
h.run(`active=byId('html-anchor')`);assert.ok(h.run('assembled(sourceFor(active),true)').includes('href="about:srcdoc#meeting"'));assert.ok(h.run('assembled(sourceFor(active))').includes('href="#meeting"'));assert.ok(h.run('sourceFor(active).html').includes('href="#meeting"'));
h.run(`active=byId('html-document')`);const full=h.run('assembled(sourceFor(active))');assert.equal((full.match(/<!doctype/gi)||[]).length,1);assert.equal((full.match(/<html /g)||[]).length,1);
const escaped=h.run(`highlightCode('<img src=x onerror=alert(1)>').replace(/<span class="[^\"]+">|<\\/span>/g,'')`);assert.equal(escaped,h.run(`esc('<img src=x onerror=alert(1)>')+'\\n'`));
function click(action,extra={}){const b={dataset:{action,...extra},textContent:'',hidden:false,classList:{remove(){}},setAttribute(){}};h.events.click({target:{closest:()=>b}});}
h.run(`active=byId('html-anchor');tab='html';state.drafts[active.id]=sourceFor(active)`);click('suggestion');assert.ok(h.run('draft().html').includes('href="#time"'));assert.ok(h.run('draft().html').includes('id="time"'));
h.run(`active=byId('html-words');tab='html';draft().html='My changed page';persist()`);click('confirm-reset');assert.equal(h.run('draft().html'),'<p>Hello, world.</p>');click('undo-reset');assert.equal(h.run('draft().html'),'My changed page');click('tried');click('tried');assert.equal(h.run(`state.done.filter(id=>id==='html-words').length`),1);
const reload=harness(Object.fromEntries(h.storage));assert.equal(reload.run(`state.drafts['html-words'].html`),'My changed page');
const oldKey=JSON.stringify({drafts:{hello:{html:'Old work',css:'p {color:red}',js:''}}});const old=harness({'fnf-chapters-v1':oldKey});assert.equal(old.run('legacyDrafts.hello.html'),'Old work');old.run(`active=byId('html-words');persist()`);assert.equal(old.storage.get('fnf-chapters-v1'),oldKey);
const malicious=harness({'fnf-books-v1':JSON.stringify({drafts:{'html-words':{html:'My text',css:'bad',js:'bad'}},done:['bad','html-words','html-words'],last:{html:'js-print'},notes:{'html-words':'</textarea><script>bad</script>'}})});assert.equal(malicious.run(`state.drafts['html-words'].js`),'');assert.equal(malicious.run('state.done.length'),1);malicious.run(`location.hash='#lesson/html-words';render()`);assert.ok(!malicious.get('#main').innerHTML.includes('<script>bad'));
const blocked=harness({},true);blocked.run(`active=byId('html-words');draft().html='Still here';persist()`);assert.equal(blocked.run('storageOK'),false);assert.equal(blocked.run('draft().html'),'Still here');
h.run(`active=byId('js-print');runPreview()`);const token=h.run('currentRun');h.events.message({source:h.get('#preview').contentWindow,data:{run:'old-run',type:'fnf-log',data:'stale'}});assert.equal(h.get('#console-lines').children.length,0);h.events.message({source:h.get('#preview').contentWindow,data:{run:token,type:'fnf-log',data:'<script>plain text</script>'}});assert.equal(h.get('#console-lines').children[0].textContent,'<script>plain text</script>');
for(const route of ['#lesson/missing','#book/missing','#chapter/web-design','#lesson/hello','#playground','#about','#earlier-work']){h.run(`location.hash=${JSON.stringify(route)};render()`);assert.ok(!/>undefined</.test(h.get('#main').innerHTML),route);}
const css=readFileSync('styles.css','utf8');assert.equal((css.match(/{/g)||[]).length,(css.match(/}/g)||[]).length);assert.match(css,/prefers-reduced-motion/);
const offline=readFileSync('session-offline.html','utf8');assert.ok(!/<script src=|<link rel="stylesheet"/.test(offline));assert.ok(offline.includes('designDesk(active).mount()')&&offline.includes('.ct-sleeve'));const inline=offline.match(/<script>([\s\S]*)<\/script>/);assert.ok(inline);assert.doesNotThrow(()=>new vm.Script(inline[1]));
for(const f of ['routes.js','naming.js','naming-lessons.js','naming.css','strategy.js','strategy-lessons.js','strategy.css','typography.js','type-lessons.js'])assert.ok(offline.includes(readFileSync(f,'utf8').trim()),f+' missing or out of date in the offline build');
// Run both variants of each sketch. Keep real Three geometry and materials, substituting only the GPU.
const threeEnv=vm.createContext({console:{warn(){}}});
vm.runInContext(h.c.vendor.three,threeEnv);
const THREE={...threeEnv.THREE,WebGLRenderer:class{
 setSize(){} render(scene,camera){this.scene=scene;this.camera=camera;}
 setAnimationLoop(fn){this.tick=fn;}
}};
for(const lesson of lessons.filter(l=>['p5','three'].includes(l.book))){
 h.run("active=byId('"+lesson.id+"');tab='js'");
 for(const edited of [false,true]){
  if(edited)click('suggestion');
  const page=h.run('assembled(draft())');
  assert.ok(!page.includes('fnf-log')&&!page.includes('<script src='));
  const code=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
  if(lesson.book==='three'){
   const env=vm.createContext({THREE,document:{body:{appendChild(){}},addEventListener(type,fn){this.click=fn;}},window:{addEventListener(){}}});
   vm.runInContext(code,env);
   const renderer=vm.runInContext('renderer',env);
   renderer.tick?.();
   assert.equal(renderer.scene.children.length,lesson.id==='three-scene'&&edited?0:['three-pair','three-overlap','three-sculpture'].includes(lesson.id)?2:1,lesson.id);
   if(env.document.click){
    env.document.click();renderer.tick();
    assert.equal(renderer.scene.children[0].rotation[lesson.id==='three-sculpture'?'z':'y'],0);
   }
  }else{
   const marks=[];
   function mark(...args){assert.ok(args.every(Number.isFinite));marks.push(args);}
   const env=vm.createContext({createCanvas:mark,circle:mark,square:mark,background(){},noStroke(){},fill(){},stroke(){},strokeWeight(){},mouseX:80,mouseY:60,mouseIsPressed:false,frameCount:1});
   vm.runInContext(code,env);env.setup();env.draw?.();
   if(lesson.id==='p5-stamp'){
    assert.equal(marks.length,1);env.mouseIsPressed=true;env.draw();
    assert.deepEqual(marks.at(-1),[edited?64:96,60,16]);
   }
   if(lesson.id==='p5-return'){for(let i=0;i<171;i++)env.draw();assert.equal(marks.at(-1)[0],edited?160:-20);}
  }
 }
}
assert.ok(offline.includes('p5.js v1.11.10')&&offline.includes('Three.js Authors'));
console.log('Passed: 9 books / 41 chapters / 149 exercises; strategy, naming, color and typography interactions; prerequisite order; HTML tag and attribute introduction order; CSS property introduction order; minimal early starters; all JS syntax and console programs; page reading, text changes, click, input and counter behavior; book/chapter/lesson routes; file visibility; safe syntax coloring and output; stale-output rejection; embedded image fixtures; full-document export; multi-part anchor edit; reset and undo; draft recovery and legacy preservation; malformed/blocked storage; offline bundle syntax.');
