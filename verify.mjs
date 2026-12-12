import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
function harness(seed={},blocked=false,initialNow=1800000000000){
  let now=initialNow;const nodes=new Map(),listeners={},store=new Map(Object.entries(seed)),downloads=[];
  function node(){return{innerHTML:'',textContent:'',value:'',dataset:{},classList:{add(){},remove(){}},focus(){},scrollIntoView(){},setAttribute(){},removeAttribute(){},click(){downloads.push({name:this.download,url:this.href});}};}
  const get=selector=>{if(!nodes.has(selector))nodes.set(selector,node());return nodes.get(selector);};
  class ClockDate extends Date{static now(){return now;}}
  const context=vm.createContext({console,Date:ClockDate,Blob,URL,setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,localStorage:{getItem:k=>{if(blocked)throw Error('Blocked');return store.get(k)||null;},setItem:(k,v)=>{if(blocked)throw Error('Blocked');store.set(k,v);}},location:{hash:''},window:{scrollTo(){},addEventListener:(e,fn)=>listeners[e]=fn},document:{title:'',querySelector:get,querySelectorAll:()=>[],createElement:node,addEventListener:(e,fn)=>listeners[e]=fn}});
  vm.runInContext(readFileSync('curriculum.js','utf8'),context);
  vm.runInContext(readFileSync('app.js','utf8'),context);
  const run=code=>vm.runInContext(code,context);
  const route=hash=>{context.location.hash=hash;listeners.hashchange();};
  const click=dataset=>{const b={dataset};listeners.click({target:{closest:selector=>selector==='button[data-action]'?b:null}});};
  const input=(dataset,value)=>listeners.input({target:{dataset,value}});
  return{run,route,click,input,get,context,store,downloads,advance:ms=>now+=ms,now:()=>now};
}
const h=harness();
assert.equal(h.run('workshop.stages.length'),9);
assert.equal(h.run('workshop.stages.reduce((n,s)=>n+s.minutes,0)'),120);
assert.equal(h.run('workshop.stages.filter(s=>s.id!=="break").length'),8);
assert.equal(h.run('new Set(workshop.stages.map(s=>s.id)).size'),9);
assert.equal(h.run('workshop.customers.length'),3);
assert.match(h.get('#main').innerHTML,/Make a brand/);
assert.ok(!h.get('#main').innerHTML.includes('The books'));
const stages=h.run('workshop.stages.map(s=>s.id)');
for(const id of stages){h.route('#session/'+id);const html=h.get('#main').innerHTML;assert.match(html,/<h1>/,id);assert.ok(!html.includes('undefined'),id);assert.match(html,/clock-display/,id);}
for(const route of ['#home','#kit','#takeaways','#sources','#missing','#session/missing']){h.route(route);assert.match(h.get('#main').innerHTML,/<h1>/,route);}
h.route('#session/remember');h.click({action:'timer',id:'remember'});assert.equal(h.run('state.active'),'remember');
h.advance(60000);assert.equal(h.run('remaining(clockFor("remember"))'),420);
h.route('#session/encounters');assert.equal(h.run('state.active'),null);assert.equal(h.run('clockFor("remember").remaining'),420);
h.route('#session/remember');h.click({action:'timer',id:'remember'});h.advance(30000);h.run('persist()');
const restored=harness(Object.fromEntries(h.store),false,h.now()+30000);assert.equal(restored.run('remaining(clockFor("remember"))'),360,'running deadline survives reload');
h.click({action:'minute',id:'remember'});assert.equal(h.run('remaining(clockFor("remember"))'),450);
h.click({action:'reset-timer',id:'remember'});assert.equal(h.run('clockFor("remember").remaining'),480);assert.equal(h.run('state.active'),null);
h.click({action:'timer',id:'remember'});h.advance(481000);h.run('paintClock()');assert.equal(h.run('remaining(clockFor("remember"))'),0);assert.equal(h.run('state.active'),null);assert.match(h.get('#toast').textContent,/Time is up/);
h.click({action:'minute',id:'remember'});assert.equal(h.run('remaining(clockFor("remember"))'),60);
h.click({action:'finish',id:'remember'});h.click({action:'finish',id:'remember'});assert.equal(h.run('state.done.length'),1);assert.equal(h.context.location.hash,'#session/encounters');
h.route('#session/encounters');h.click({action:'visit',value:'1'});assert.match(h.get('#activity-demo').innerHTML,/extra charge/);h.click({action:'visit',value:'0'});assert.match(h.get('#activity-demo').innerHTML,/ordinary language/);
h.route('#session/misread');assert.ok(!h.run('specimenDemo()').includes('The fictional maker meant'));h.click({action:'reveal',key:'specimen-0'});assert.match(h.get('#activity-demo').innerHTML,/two buttons/);
h.click({action:'specimen',value:'1'});assert.ok(!h.get('#activity-demo').innerHTML.includes('local walking club'));h.click({action:'reveal',key:'specimen-1'});assert.match(h.get('#activity-demo').innerHTML,/local walking club/);
h.click({action:'specimen',value:'2'});h.click({action:'size'});assert.match(h.get('#activity-demo').innerHTML,/200px detail view/);
h.route('#session/voice');assert.ok(!h.run('activityDemo("voice")').includes('We got your order wrong'));h.click({action:'reveal',key:'voice-example'});assert.match(h.get('#activity-demo').innerHTML,/We got your order wrong/);
h.route('#session/make');h.input({design:'name'},'<script>bad()</script>');h.input({design:'line'},'" onfocus="bad()');assert.ok(!h.run('sandboxPreview()').includes('<script>'));assert.match(h.run('sandboxPreview()'),/&lt;script&gt;/);
h.click({action:'font',value:'serif'});h.click({action:'palette',value:'2'});h.input({design:'size'},'80');assert.equal(h.run('state.sandbox.font'),'serif');assert.equal(h.run('state.sandbox.palette'),2);assert.equal(h.run('state.sandbox.size'),80);
assert.equal(h.run('contrast("#000000","#ffffff")'),21);assert.ok(h.run('sandboxPalettes.every(p=>contrast(p.fg,p.bg)>=4.5)'));
h.input({name:'0'},'<img src=x>');h.route('#session/test');assert.match(h.get('#main').innerHTML,/&lt;img src=x&gt;/);h.click({action:'stress'});assert.match(h.get('#activity-demo').innerHTML,/queue is growing/);
h.route('#takeaways');h.input({person:'0',sheet:'intention'},'Warm <script>alert(1)</script>');h.input({person:'0',sheet:'heard'},'A clear quick stop');h.input({person:'0',sheet:'changed'},'Larger waiting time, because it was missed.');h.run('render()');assert.ok(!h.get('#main').innerHTML.includes('<script>'));assert.match(h.get('#main').innerHTML,/&lt;script&gt;/);
h.click({action:'export'});assert.equal(h.downloads[0].name,'fnf-session-takeaways.md');assert.match(h.run('notesText()'),/Larger waiting time/);
const reload=harness(Object.fromEntries(h.store));assert.equal(reload.run('state.sheets[0].heard'),'A clear quick stop');assert.equal(reload.run('state.sandbox.font'),'serif');
const broken=harness({'fnf-session-v1':'{bad'});broken.route('#session/make');assert.match(broken.get('#main').innerHTML,/Make your first version/);
const malicious=harness({'fnf-session-v1':JSON.stringify({names:null,sheets:[{heard:'</textarea><script>x</script>'}],done:['missing','remember','remember'],sandbox:{font:'</style>',palette:90,size:99999},clocks:{remember:{remaining:-999,deadline:99999999999999999}},active:'missing'})});malicious.route('#takeaways');assert.ok(!malicious.get('#main').innerHTML.includes('<script>'));assert.equal(malicious.run('state.done.length'),1);assert.equal(malicious.run('state.sandbox.font'),'sans');assert.equal(malicious.run('state.sandbox.size'),80);assert.equal(malicious.run('state.active'),null);
const blocked=harness({},true);blocked.route('#takeaways');blocked.input({person:'1',sheet:'heard'},'Still in this session');assert.match(blocked.run('notesText()'),/Still in this session/);assert.equal(blocked.run('storageAvailable'),false);
const pack=readFileSync('print-pack.html','utf8');assert.equal((pack.match(/class="print-page/g)||[]).length,5);assert.equal((pack.match(/class="print-page worksheet/g)||[]).length,3);assert.ok(pack.includes('120 minutes'));assert.ok(!pack.includes('<script src='));
const css=readFileSync('styles.css','utf8');assert.equal([...css].filter(c=>c==='{').length,[...css].filter(c=>c==='}').length);assert.match(css,/prefers-reduced-motion/);
console.log('Passed: 120-minute schedule; 15 routes; 3 customer situations; timer pause, resume, expiry, add-time, reset and reload recovery; idempotent completion; encounter switching; independent specimen and voice reveals; size toggle; type/color sketch; palette contrast; feedback rotation and complications; three-person notes; export; reload persistence; safe rendering; corrupt/blocked storage; five-page offline print pack; balanced styles and reduced motion.');

const offline=readFileSync('session-offline.html','utf8');assert.ok(!offline.includes('@import'));assert.ok(!/<script src=/.test(offline));const inline=offline.match(/<script>([\s\S]*)<\/script>/);assert.ok(inline);assert.doesNotThrow(()=>new vm.Script(inline[1]));
