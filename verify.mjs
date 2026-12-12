import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

function harness(seed={},blocked=false){
  const nodes=new Map(),listeners={},storage=new Map(Object.entries(seed)),downloads=[];
  function node(){return {innerHTML:'',textContent:'',value:'',dataset:{},classList:{add(){},remove(){}},style:{setProperty(){}},focus(){},scrollIntoView(){},setAttribute(){},removeAttribute(){},append(){},click(){downloads.push({name:this.download,url:this.href});}};}
  const get=s=>{if(!nodes.has(s))nodes.set(s,node());return nodes.get(s);};
  const context=vm.createContext({console,setTimeout:()=>0,clearTimeout(){},localStorage:{getItem:k=>{if(blocked)throw Error('Storage denied');return storage.get(k)||null;},setItem:(k,v)=>{if(blocked)throw Error('Storage denied');storage.set(k,v);}},location:{hash:''},window:{scrollTo(){},addEventListener:(event,fn)=>listeners[event]=fn,matchMedia:()=>({matches:true})},document:{title:'',querySelector:get,querySelectorAll:()=>[],addEventListener:(event,fn)=>listeners[event]=fn,createElement:node,body:node()},Blob,URL});
  vm.runInContext(readFileSync('curriculum.js','utf8'),context);
  vm.runInContext(readFileSync('app.js','utf8'),context);
  const run=code=>vm.runInContext(code,context);
  function click(data){const b={dataset:data,focus(){},setAttribute(){}};listeners.click({target:{closest:s=>s==='button'?b:null}});}
  function input(dataset,value){listeners.input({target:{dataset,value}});}
  function change(dataset,value,checked){listeners.change({target:{dataset,value,checked}});}
  const route=hash=>{context.location.hash=hash;run('render()');};
  return {run,get,click,input,change,route,storage,context,downloads};
}
const h=harness();
assert.match(h.context.document.title,/A little theory/,'empty hash is the home page');
assert.equal(h.run('labs.length'),8);assert.equal(h.run('lessons.length'),12);
assert.equal(h.run('new Set(books.flatMap(b=>b.read)).size'),12);
assert.ok(h.run('labs.every(l=>books.some(b=>b.id===l.book)&&lessons.some(x=>x.id===l.reading))'));
const routes=['','#home','#learn','#play','#briefs','#notebook','#about','#studio','#missing',...h.run('books.map(b=>"#book/"+b.id)'),...h.run('labs.map(l=>"#lab/"+l.id)'),...h.run('lessons.map(l=>"#lesson/"+l.id)')];
for(const path of routes){h.route(path);assert.match(h.get('#main').innerHTML,/<h1(?:\s|>)/,path+' heading');assert.ok(!h.get('#main').innerHTML.includes('undefined'),path+' has no missing content');}
h.route('#home');
assert.match(h.get('#main').innerHTML,/First experiment · 4 minutes · two café visits/);
assert.match(h.get('#main').innerHTML,/Start here if you’re new/);
assert.match(h.run('heroReceipt()'),/Your usual\?/,'teaser shows an encounter to interpret');
h.click({action:'hero-flip'});
assert.equal(h.get('#hero-morning').textContent,'Morning 2 of 2');
assert.match(h.get('#hero-encounters').innerHTML,/Nobody looks up/);
assert.match(h.get('#hero-announcement').textContent,/Morning 2 of 2.*Nobody looks up/);
assert.match(h.get('#hero-reflection').textContent,/What changed for you/);
h.click({action:'hero-flip'});assert.equal(h.get('#hero-morning').textContent,'Morning 1 of 2');
assert.ok(h.run('labView("gut").indexOf(\'id="experiment"\')<labView("gut").indexOf(\'class="reflection"\')'),'experiment comes before reflection in reading order');
h.route('#lab/gut');
for(const mood of ['welcoming','calm','thoughtful','distant'])h.click({mood});
assert.equal(h.run('state.gut.words[0].length'),3,'impressions limited to three');
h.click({choice:'visit',value:'1'});h.click({mood:'rushed'});
assert.equal(h.run('state.gut.words[1][0]'),'rushed');
assert.match(h.run('gutExperiment()'),/welcoming, calm, thoughtful/);
h.click({action:'save-experiment',id:'gut'});h.click({action:'save-experiment',id:'gut'});
assert.equal(h.run('state.doneLabs.length'),1,'completion is idempotent');
h.route('#lab/promise');h.change({touch:'receipt'},'',true);h.change({touch:'service'},'',true);h.click({action:'check-promise'});
assert.match(h.get('#promise-feedback').innerHTML,/spotted the clearest/);
h.change({touch:'welcome'},'',true);assert.equal(h.run('state.promise.checked'),false,'changing answer clears stale check');
h.route('#lab/audience');h.click({choice:'person',value:'collector'});assert.match(h.run('audienceExperiment()'),/leaves this person/);
h.change({field:'offer'},'collector');assert.match(h.run('audienceExperiment()'),/clear connection/);
h.route('#lab/type');h.click({action:'pin'});h.click({choice:'font',value:'serif'});assert.equal(h.run('state.reference.font'),'sans');assert.equal(h.run('state.design.font'),'serif');
h.input({note:'type'},'Reason <script>alert(1)</script> & evidence');h.click({action:'save-experiment',id:'type'});
assert.ok(h.run('notebook()').includes('&lt;script&gt;'));assert.ok(!h.run('notebook()').includes('<script>'));
h.click({action:'reset-design'});assert.equal(h.run('state.experiments.type.design.font'),'serif','saved version survives reset');
h.click({action:'restore-design',id:'type'});assert.equal(h.run('state.design.font'),'serif');
assert.equal(h.run('contrastRatio("#000000","#ffffff")'),21);assert.equal(h.run('contrastRatio("#ffffff","#ffffff")'),1);
h.route('#lab/color');h.input({design:'fg'},'#ffffff');h.input({design:'bg'},'#ffffff');assert.match(h.get('#contrast-note').innerHTML,/Below AA/);
h.click({palette:'1'});assert.ok(h.run('contrastRatio(state.design.fg,state.design.bg)>=4.5'));
h.route('#lab/voice');h.click({choice:'context',value:'apology'});h.input({field:'rewrite'},'My honest apology <img src=x>');h.click({action:'save-experiment',id:'voice'});
assert.equal(h.get('#message-body').textContent,'My honest apology <img src=x>');assert.ok(h.run('voiceExperiment()').includes('&lt;img'));
h.click({choice:'context',value:'welcome'});h.click({choice:'context',value:'apology'});assert.match(h.run('voiceMessage().body'),/My honest apology/,'rewrites persist per context and tone');
h.route('#briefs');const first=h.run('state.brief.name');h.click({action:'new-brief'});assert.notEqual(h.run('state.brief.name'),first);
h.click({action:'use-brief'});assert.equal(h.run('state.design.name'),h.run('state.brief.name'));assert.equal(h.context.location.hash,'#lab/system');
assert.ok(!h.run('designCanvas("system")').includes('Check the soil'),'brief context reaches all touchpoints');
h.input({design:'name'},'New name');assert.ok(!h.run('designCanvas("system")').includes('Check the soil'),'renaming preserves the brief context');h.input({design:'tagline'},'A clearer promise');assert.match(h.run('designCanvas("system")'),/A clearer promise/);
h.click({action:'export-design'});h.click({action:'export-notebook'});h.click({action:'export-brief'});assert.equal(h.downloads.length,3);
h.input({design:'name'},'"><script>alert(1)</script>');assert.ok(!h.run('posterSVG(state.design)').includes('<script>'));assert.ok(h.run('posterSVG(state.design)').includes('&lt;script&gt;'));
h.route('#lesson/brand-not-logo');h.input({readingNote:'brand-not-logo'},'My old reading note');h.click({quiz:'brand-not-logo',value:'0'});assert.match(h.get('#quiz-feedback').textContent,/Try another/);h.click({quiz:'brand-not-logo',value:'1'});assert.match(h.get('#quiz-feedback').textContent,/experience/);
h.click({action:'complete-reading',id:'brand-not-logo'});h.click({action:'complete-reading',id:'brand-not-logo'});assert.equal(h.run('state.complete.length'),1);
const reload=harness(Object.fromEntries(h.storage));assert.equal(reload.run('state.experiments.type.design.font'),'serif');assert.match(reload.run('notebookText()'),/My honest apology/);
const legacy=harness({'brand-playground-v1':JSON.stringify({notes:{audience:'Earlier note'},complete:['audience'],studio:{name:'old brand',font:'mono',palette:1},savedStudio:{name:'saved old brand',tagline:'Still here',font:'serif'}})});
assert.match(legacy.run('notebook()'),/Earlier note/);assert.match(legacy.run('notebook()'),/saved old brand/);assert.equal(legacy.run('state.complete[0]'),'audience');assert.equal(legacy.run('state.design.name'),'old brand');
const broken=harness({'fnf-branding-v2':'{bad json'});broken.route('#lab/system');assert.match(broken.get('#main').innerHTML,/Cousins/);
const malicious=harness({'fnf-branding-v2':JSON.stringify({design:{font:'<style>',bg:'red;display:none',name:'<img>'},doneLabs:['fake','gut','gut'],gut:{words:null},notes:null})});malicious.route('#lab/system');assert.equal(malicious.run('state.design.font'),'sans');assert.equal(malicious.run('state.doneLabs.length'),1);assert.ok(!malicious.get('#main').innerHTML.includes('<img>'));
const blocked=harness({},true);blocked.route('#lab/gut');blocked.input({note:'gut'},'Session note');blocked.click({action:'save-experiment',id:'gut'});assert.match(blocked.run('notebookText()'),/Session note/);assert.equal(blocked.run('storageAvailable'),false);
console.log('Passed: 35 route renders; 8 experiments; impression limits; promise reasoning; audience matching; pinned comparisons; saved versions; WCAG contrast math; context-specific rewrites; brief-to-three-touchpoint flow; three downloads; safe HTML/SVG; reading quizzes; legacy migration; reload persistence; malformed data and blocked storage.');
