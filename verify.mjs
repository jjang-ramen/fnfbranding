import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const nodes=new Map(),listeners={};
function node(){return {innerHTML:'',textContent:'',value:'',dataset:{},classList:{add(){},remove(){}},style:{setProperty(){}},focus(){},setAttribute(){},removeAttribute(){}}}
const get=s=>{if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)};
const storage=new Map();
const context=vm.createContext({console,setTimeout:()=>0,clearTimeout(){},requestAnimationFrame:f=>f(),localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},location:{hash:'#home'},window:{scrollTo(){},addEventListener(){}},document:{title:'',querySelector:get,querySelectorAll:()=>[],addEventListener:(event,fn)=>{const previous=listeners[event];listeners[event]=previous?(e=>{previous(e);fn(e)}):fn}},Blob,URL});
vm.runInContext(readFileSync('app.js','utf8'),context);
const run=code=>vm.runInContext(code,context);
assert.equal(run('lessons.length'),12);
assert.equal(run('new Set(lessons.map(l=>l.id)).size'),12);
assert.ok(run('lessons.every(l=>modules.some(m=>m.id===l.module)&&l.options.length===3&&l.options[l.answer]&&l.exercise&&l.feedback)'));
for(const route of ['#home','#learn','#studio','#briefs','#notebook','#about',...run('lessons.map(l=>"#lesson/"+l.id)')]){
  context.location.hash=route;run('render()');assert.match(get('#main').innerHTML,/<h1(?:\s|>)/,`${route} must have a page heading`);assert.ok(!get('#main').innerHTML.includes('undefined'),`${route} has an undefined value`);
}
assert.equal(run('lessons.filter(l=>l.module==="strategy").length'),2);
assert.equal((run('learn("Making")').match(/class="lesson-row"/g)||[]).length,6);
listeners.input({target:{dataset:{note:'brand-not-logo'},value:'My note <script>alert(1)</script>'}});
assert.ok(storage.get('brand-playground-v1').includes('My note'));
assert.ok(run('lessonView("brand-not-logo")').includes('&lt;script&gt;'));
assert.ok(!run('notebook()').includes('<script>'));
function click(button){button.classList={add(){},remove(){}};button.setAttribute=()=>{};button.hasAttribute=k=>k in (button.attrs||{});listeners.click({target:{closest:selector=>selector==='button'?button:null}})}
click({dataset:{quiz:'brand-not-logo',choice:'0'}});assert.match(get('#quiz-feedback').textContent,/Try another/);
click({dataset:{quiz:'brand-not-logo',choice:'1'}});assert.match(get('#quiz-feedback').textContent,/^Yes/);
click({dataset:{complete:'brand-not-logo'}});click({dataset:{complete:'brand-not-logo'}});assert.equal(run('state.complete.length'),1);
run('state.studio.name="My new brand"');click({dataset:{},attrs:{'data-save-studio':true}});assert.equal(run('state.savedStudio.name'),'My new brand');
click({dataset:{},attrs:{'data-use-brief':true}});assert.equal(run('state.studio.name'),run('state.brief.name'));
assert.equal(context.location.hash,'#studio');
assert.ok(run('notebook()').includes('My new brand'));
assert.ok(run('lessonView("missing")').includes('A little off the path'));
assert.equal((run('home()').match(/class="book"/g)||[]).length,6);
assert.ok(run('home()').includes('class="pixel-title"'));
assert.ok(run('home()').includes('data-celebrate'));
console.log('Passed: all pages and 12 lessons render; curriculum links, filtering, notes, safe rendering, quiz feedback, completion, sketch saving, and brief-to-studio flow.');
