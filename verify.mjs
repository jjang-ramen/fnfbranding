import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
function harness(seed={},blocked=false){
 const nodes=new Map(),events={},storage=new Map(Object.entries(seed));
 const node=()=>({innerHTML:'',textContent:'',value:'',style:{},dataset:{},hidden:false,scrollTop:0,classList:{add(){},remove(){},toggle(){}},setAttribute(){},getAttribute(){return null;},removeAttribute(){},addEventListener(){},focus(){},getBoundingClientRect(){return{width:800};},click(){},showModal(){},close(){},contentWindow:{}});
 const get=s=>{if(!nodes.has(s))nodes.set(s,node());return nodes.get(s);};
 const c=vm.createContext({console,Blob,URL,setTimeout:()=>1,clearTimeout(){},location:{hash:'#chapter/web-design'},localStorage:{getItem:k=>{if(blocked)throw Error();return storage.get(k)||null;},setItem:(k,v)=>{if(blocked)throw Error();storage.set(k,v);}},window:{scrollTo(){},addEventListener:(n,f)=>events[n]=f},document:{title:'',body:node(),querySelector:get,querySelectorAll:()=>[],addEventListener:(n,f)=>events[n]=f,createElement:node}});
 vm.runInContext(readFileSync('curriculum.js','utf8'),c);vm.runInContext(readFileSync('app.js','utf8'),c);
 return{run:s=>vm.runInContext(s,c),get,c,events,storage};
}
const h=harness();
assert.equal(h.run('lessons.length'),10);
assert.equal(h.run('new Set(lessons.map(l=>l.id)).size'),10);
assert.equal(h.run('lessons.reduce((n,l)=>n+l.minutes,0)'),100);
assert.match(h.get('#main').innerHTML,/Ten experiments/);
for(let i=0;i<10;i++){
 h.run(`active=lessons[${i}];tab=active.file`);
 const l=h.run('active');
 for(const k of ['title','intro','explain','task','hint','notice','ref'])assert.ok(l[k]?.length>15,`${l.id}: ${k}`);
 assert.ok(l[l.change.file].includes(l.change.from),`${l.id}: suggested edit locatable`);
 assert.doesNotThrow(()=>new vm.Script(l.js),`${l.id}: valid starter JS`);
 const html=h.run('studio(active)');assert.match(html,/<textarea id="code-editor"/);assert.ok(!html.includes('undefined'));assert.ok(html.includes('sandbox="allow-scripts"'));assert.ok(!html.includes('allow-same-origin'));
 const assembled=h.run('assembled(sourceFor(active),true)');assert.match(assembled,/default-src 'none'/);assert.match(assembled,/connect-src 'none'/);assert.match(assembled,/fnf-preview-error/);
}
const doc=h.run(`assembled({html:'<h1>Hello</h1>',css:'h1{color:red}',js:'console.log("</script><script>test</script>")'})`);
assert.equal(h.run(`highlightCode('<img src=x onerror=alert(1)>').replace(/<span class="[^\"]+">|<\\/span>/g,'')`),h.run(`esc('<img src=x onerror=alert(1)>')+'\\n'`),'syntax coloring escapes edited code');
assert.match(h.run(`highlightCode('const value = 12;')`),/syntax-keyword/);
assert.equal((doc.match(/<\/script>/g)||[]).length,1,'JS closing tags cannot terminate its script');
assert.ok(!doc.includes('Content-Security-Policy'),'downloads run as standalone HTML');
h.run(`state.notes.hello='</textarea><img src=x onerror=bad()>';active=lessons[0];`);
assert.ok(!h.run('studio(active)').includes('<img src=x'));
h.run(`tab='css';draft().css='body { color: red }';persist();`);
const reload=harness(Object.fromEntries(h.storage));assert.equal(reload.run('state.drafts.hello.css'),'body { color: red }');
function click(action,extra={}){const b={dataset:{action,...extra},textContent:'',hidden:false,classList:{remove(){}},setAttribute(){}};h.events.click({target:{closest:()=>b}});}
h.run('active=lessons[0];tab="html";draft().html="My changed page"');
click('confirm-reset');assert.equal(h.run('draft().html'),h.run('active.html'));click('undo-reset');assert.equal(h.run('draft().html'),'My changed page');
h.run('active=lessons[0];state.drafts.hello=sourceFor(active)');click('suggestion');assert.match(h.run('draft().html'),/A very small/);
click('tried');click('tried');assert.equal(h.run('state.done.filter(id=>id==="hello").length'),1);
h.events.change({target:{id:'auto-preview',checked:false}});assert.equal(h.run('paused'),true);h.events.change({target:{id:'auto-preview',checked:true}});assert.equal(h.run('paused'),false);
const hostile=harness({'fnf-chapters-v1':JSON.stringify({drafts:{hello:{html:3,css:null,js:{}}},done:['bad','hello'],last:'bad',notes:{hello:'test'}})});assert.equal(hostile.run('state.last'),'hello');assert.equal(hostile.run('state.done.length'),1);assert.equal(hostile.run('state.drafts.hello'),undefined);
const blocked=harness({},true);blocked.run('active=lessons[0];draft().html="Still here";persist()');assert.equal(blocked.run('storageOK'),false);assert.equal(blocked.run('draft().html'),'Still here');
h.run('location.hash="#lesson/missing";render()');assert.match(h.get('#main').innerHTML,/Ten experiments/);
const css=readFileSync('styles.css','utf8');assert.equal((css.match(/{/g)||[]).length,(css.match(/}/g)||[]).length);assert.match(css,/prefers-reduced-motion/);
const offline=readFileSync('session-offline.html','utf8');assert.ok(!/<script src=/.test(offline));assert.ok(!/stylesheet/.test(offline));const inline=offline.match(/<script>([\s\S]*)<\/script>/);assert.ok(inline);assert.doesNotThrow(()=>new vm.Script(inline[1]));
console.log('Passed: 10 original experiments; 100-minute chapter; starter JavaScript; suggested changes; sandbox and network restrictions; standalone export; safe note rendering; draft recovery; malformed and blocked storage; missing routes; reduced motion; offline bundle syntax.');
