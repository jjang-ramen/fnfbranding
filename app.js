'use strict';
const $=selector=>document.querySelector(selector);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const allFiles=['html','css','js'];
const storageKey='fnf-books-v1';
const playground={id:'playground',title:'Free play',short:'Your own experiment',file:'html',files:allFiles,mode:'page-console',html:'<p>A page of my own.</p>',css:'',js:''};
const byId=id=>lessons.find(l=>l.id===id);
const bookFor=id=>books.find(b=>b.id===id);
const bookLessons=id=>lessons.filter(l=>l.book===id);
const firstLesson=id=>bookLessons(id)[0];
const visibleFiles=()=>active?.files||allFiles;
let state={drafts:{},done:[],notes:{},last:{}},legacyDrafts={},storageOK=true,active=null,tab='html',paused=false,phone=false,focused=false,timer,undoReset=null,runSerial=0,currentRun='';
function sourceFor(l){return{html:l.html,css:l.css,js:l.js};}
function loadState(){
 try{
  const saved=JSON.parse(localStorage.getItem(storageKey)||'null');
  if(saved&&typeof saved==='object'){
   state.done=Array.isArray(saved.done)?[...new Set(saved.done.filter(id=>byId(id)))]:[];
   for(const l of [...lessons,playground]){
    const d=saved.drafts?.[l.id];
    if(d&&l.files.every(f=>typeof d[f]==='string'&&d[f].length<=120000))state.drafts[l.id]={...sourceFor(l),...Object.fromEntries(l.files.map(f=>[f,d[f]]))};
    if(typeof saved.notes?.[l.id]==='string')state.notes[l.id]=saved.notes[l.id].slice(0,4000);
   }
   for(const b of books){const l=byId(saved.last?.[b.id]);if(l?.book===b.id)state.last[b.id]=l.id;}
  }
  const old=JSON.parse(localStorage.getItem('fnf-chapters-v1')||'null');
  if(old?.drafts&&typeof old.drafts==='object')for(const [id,d]of Object.entries(old.drafts).slice(0,30))if(allFiles.every(f=>typeof d?.[f]==='string'&&d[f].length<=120000))legacyDrafts[id]=Object.fromEntries(allFiles.map(f=>[f,d[f]]));
 }catch{storageOK=false;}
}
loadState();
function paintSave(){const n=$('#save-state');if(n)n.textContent=storageOK?'Draft saved in this browser':'In memory only: download to keep your work';}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(state));storageOK=true;}catch{storageOK=false;}paintSave();}
function draft(){if(!state.drafts[active.id])state.drafts[active.id]=sourceFor(active);return state.drafts[active.id];}
function notify(message){const n=$('#toast');n.textContent=message;n.classList.add('visible');clearTimeout(notify.timer);notify.timer=setTimeout(()=>n.classList.remove('visible'),4000);}
const two=n=>String(n).padStart(2,'0');
function bookProgress(b){return bookLessons(b.id).filter(l=>state.done.includes(l.id)).length;}
const designDesk=l=>l?.mode==='naming'?NamingBook:l?.mode==='strategy'?StrategyBook:l?.mode==='color'?ColorChapter:l?.mode==='typography'?TypographyBook:null;
const designBook=b=>b?.id==='naming'||b?.id==='strategy'||b?.id==='color'||b?.id==='typography';
function brandingShelf(){return `<div class="books-shelf branding-shelf">${books.filter(designBook).map(bookCard).join('')}</div>`;}
function brandingPage(){
 return `<section class="chapter-page ty-index"><div class="library-path"><a href="${siteLink('books')}">All books</a><span>/ Branding</span></div>
 <div class="chapter-intro"><div><p class="opening">Four books / One record shop</p><h1>Branding</h1>
 <p class="lead">What would make you walk into a record shop? Decide who Side B serves and what they can count on. Choose a name, write the signs and try the identity in color and type.</p></div>
 <aside class="chapter-note"><div class="note-heading">Where to start</div><p><a href="${bookLink('strategy')}">Start with Brand Strategy</a> to write a brief. Try a new name in <a href="${bookLink('naming')}">Naming &amp; Voice</a>, then bring it into Color Theory and Typography. You can open any book on its own.</p></aside></div>
 ${brandingShelf()}</section>`;
}
function bookCard(b){const count=bookLessons(b.id).length;return `<a class="book book-${b.id}" href="${bookLink(b.id)}"><div class="book-spine">BOOK ${b.number}</div><div class="book-cover"><div class="book-top"><span>${b.chapters.length} chapters</span><span>${count} exercises</span></div><h3>${b.id==='naming'?'NAMING<br>&amp; VOICE':b.id==='strategy'?'BRAND<br>STRATEGY':b.id==='color'?'COLOR<br>THEORY':b.id==='typography'?'TYPO<br>GRAPHY':b.id==='javascript'?'JAVA<br>SCRIPT':libraryPaths[b.id]?b.name:b.name.toUpperCase()}</h3>${b.id==='naming'?NamingBook.cover():b.id==='strategy'?StrategyBook.cover():b.id==='color'?ColorChapter.flower():b.id==='typography'?TypographyBook.cover():''}<p>${esc(b.tagline)}</p><div class="book-bottom"><span>${bookProgress(b)} of ${count} tried</span><b>Open book</b></div></div></a>`;}
function home(){return `<div class="home portal"><section class="portal-heading"><div><p class="opening">FNF / Design from the beginning</p><h1>Make it.<br>Learn it.<br><span>Make it yours.</span></h1></div><div class="portal-intro"><p class="lead">Build a brand for a neighborhood record shop, or learn to make websites with five hands-on coding books.</p><p>Start with a customer, a color or a line of HTML. Change one thing and see what happens.</p><div class="ct-home-links"><a class="button primary" href="${bookLink('strategy')}">Start with strategy</a><a href="${siteLink('branding')}">All branding books</a><a href="${lessonLink('html-words')}">Start with HTML</a></div></div></section><section id="books" class="books-library"><div class="section-heading"><h2>Web fundamentals</h2><span>HTML first. CSS next. JavaScript when you are ready.</span></div><div class="books-shelf">${books.slice(0,3).map(bookCard).join('')}</div><div class="ct-shelves"><section><div class="section-heading creative-heading"><h2>Creative coding</h2><span>After JavaScript</span></div><div class="books-shelf creative-shelf">${books.slice(3,5).map(bookCard).join('')}</div></section><section><div class="section-heading creative-heading"><h2>Branding</h2><span>Start with strategy. No coding needed.</span></div>${brandingShelf()}</section></div></section><section class="portal-bottom"><h2>One idea at a time.</h2><p>Make a prediction, try one change, then compare the result.</p><a href="${siteLink('playground')}">Already have an idea? Open free play.</a></section></div>`;}
function bookPage(b,chapterId){const selected=b.chapters.find(c=>c.id===chapterId);const list=bookLessons(b.id);const last=byId(state.last[b.id])||list[0];return `<div class="chapter-page book-page book-${b.id}"><div class="library-path"><a href="${siteLink('books')}">All books</a><span>/ Book ${b.number}</span></div><section class="chapter-intro"><div><p class="opening">${b.chapters.length} chapters / ${list.length} exercises</p><h1>${esc(b.name)}</h1><p class="lead">${esc(b.description)}</p><div class="actions"><a class="button primary" href="${lessonLink(last.id)}">${state.drafts[last.id]?'Continue this book':'Start from the beginning'}</a>${designBook(b)?'<a class="text-link" href="'+bookLink(b.id,'brief')+'">Branding project</a>':'<a class="text-link" href="'+siteLink('playground')+'">Free play</a>'}</div></div><aside class="chapter-note"><div class="note-heading">Before this book</div><p class="book-prerequisite">${esc(b.prerequisite)}</p>${libraryPaths[b.id]?'<a class="prerequisite-link" href="'+bookLink('javascript')+'">Open the JavaScript book</a>':b.id!=='html'&&!designBook(b)?'<a class="prerequisite-link" href="'+bookLink('html')+'">Open the HTML book</a>':''}<span>${bookProgress(b)} of ${list.length} exercises marked as tried</span><p class="draft-note">${esc(b.outcome)}</p></aside></section><nav class="chapter-tabs" aria-label="Chapters in this book"><a href="${bookLink(b.id)}" ${!selected?'aria-current="page"':''}>All chapters</a>${b.chapters.map((c,i)=>`<a href="${bookLink(b.id,c.id)}" ${selected===c?'aria-current="page"':''}>${i+1}. ${esc(c.title)}</a>`).join('')}</nav>${b.chapters.filter(c=>!selected||selected===c).map((c)=>{const items=list.filter(l=>l.chapter===c.id);return `<section class="book-chapter"><div class="book-chapter-heading"><p>Chapter ${b.chapters.indexOf(c)+1}</p><h2>${esc(c.title)}</h2><p>${esc(c.description)}</p></div><div class="experiment-list" aria-label="${esc(c.title)} exercises">${items.map(l=>`<a href="${lessonLink(l.id)}"><span class="list-index">${state.done.includes(l.id)?'✓':two(l.order+1)}</span><div><h3>${esc(l.title)}</h3><p>${esc(l.short)}</p></div><span class="list-time">${l.minutes} min</span><span class="list-open">${state.drafts[l.id]?'Continue':'Open exercise'}</span></a>`).join('')}</div></section>`;}).join('')}<p class="chapter-bottom">All exercises are open. The sequence builds on itself; earlier steps remain available while you learn.</p></div>`;}
function lessonMenu(b){return b.chapters.map((c,i)=>`<div class="menu-chapter"><h3>${i+1}. ${esc(c.title)}</h3>${bookLessons(b.id).filter(l=>l.chapter===c.id).map(l=>`<a href="${lessonLink(l.id)}" ${active?.id===l.id?'aria-current="page"':''}><span class="lesson-index">${state.done.includes(l.id)?'✓':two(l.order+1)}</span><span>${esc(l.short)}</span><span class="lesson-time">${l.minutes}m</span></a>`).join('')}</div>`).join('');}
function guideMarkup(l){return [...(l.guide||[]),...(l.extraGuide||[])].map(([code,meaning])=>`<div><dt><code>${esc(code)}</code></dt><dd>${esc(meaning)}</dd></div>`).join('');}
function previewMarkup(l){const consoleOnly=l.mode==='console',withConsole=consoleOnly||l.mode==='page-console';return `<section class="preview-pane ${consoleOnly?'console-only':''} ${withConsole?'has-console':''}" aria-label="${consoleOnly?'Program output':'Live preview'}"><div class="preview-toolbar"><strong>${consoleOnly?'Output':'Preview'}</strong>${consoleOnly?'<span>console.log</span><button class="clear-output" data-action="clear-output">Clear output</button>':'<span id="preview-width"></span><div class="view-buttons" aria-label="Preview size"><button data-action="view" data-view="wide" aria-pressed="true">Wide</button><button data-action="view" data-view="phone" aria-pressed="false">Phone</button></div><button data-action="focus" aria-pressed="false" id="focus-preview">Focus preview</button>'}</div><div class="preview-stage" ${consoleOnly?'hidden':''}><iframe id="preview" title="Your exercise preview" sandbox="allow-scripts" referrerpolicy="no-referrer" ${consoleOnly?'hidden':''}></iframe></div>${withConsole?`<section class="console-panel" aria-label="Console output">${!consoleOnly?'<div class="console-heading"><span>Output</span><button data-action="clear-output">Clear</button></div>':''}<div id="console-lines" role="log" aria-live="polite"><p class="output-placeholder">${consoleOnly?'Your printed messages appear here.':'Messages from console.log appear here.'}</p></div></section>`:''}</section>`;}
function codeBench(l){return `<section class="workbench" aria-label="Code and result"><div class="bench-toolbar"><div class="bench-title">${l.mode==='console'?'Code + output':'Code + result'}</div><div class="bench-actions"><button data-action="run" class="button small">Run ${l.mode==='console'?'code':'preview'}</button><label class="auto-label"><input type="checkbox" id="auto-preview" checked> Auto update</label><button data-action="download" class="button small dark">Download ${l.mode==='console'?'JS':'HTML'}</button></div></div><div class="panes"><section class="code-pane" aria-label="Code editor"><div class="file-tabs" role="tablist" aria-label="Files">${l.files.map(f=>`<button id="tab-${f}" role="tab" aria-controls="editor-panel" aria-selected="${tab===f}" tabindex="${tab===f?'0':'-1'}" data-action="file" data-file="${f}">${f==='html'?'index.html':f==='css'?'style.css':'script.js'}</button>`).join('')}<button class="reset-button" data-action="reset">Reset</button></div><div class="code-surface" id="editor-panel" role="tabpanel" aria-labelledby="tab-${tab}"><div class="line-numbers" id="line-numbers" aria-hidden="true"></div><pre class="code-highlight" id="code-highlight" aria-hidden="true"></pre><textarea id="code-editor" aria-label="${tab.toUpperCase()} code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea></div><div class="editor-foot"><span id="file-description">${fileDescription()}</span><span>Ctrl / Cmd + Enter</span></div></section>${previewMarkup(l)}</div><div class="bench-status"><span id="save-state"></span><span id="run-state" role="status">Ready to run</span><button data-action="undo-reset" id="undo-reset" hidden>Undo reset</button></div><div id="error-panel" class="error-panel" role="status" hidden></div></section>`;}
function studio(l){const design=designDesk(l),free=l.id==='playground',b=bookFor(l.book),list=b?bookLessons(b.id):[],i=l.order,c=b?.chapters.find(c=>c.id===l.chapter);const next=!free?list[i+1]:null,prev=!free?list[i-1]:null;return `<div class="studio ${free?'free-studio':''} ${b?'book-'+b.id:''}"><div class="desk-bar"><button class="chapter-switch" data-action="chapters" aria-haspopup="dialog">${b?esc(b.name):'Free play'}<span>${free?'All files':`${two(i+1)} / ${list.length}`}</span></button><span class="desk-title">${c?`Chapter ${l.chapterNumber}: ${esc(c.title)}`:'Your own experiment'}</span><nav class="desk-pagination" aria-label="Exercise navigation">${prev?`<a href="${lessonLink(prev.id)}">Previous</a>`:''}${next?`<a href="${lessonLink(next.id)}">Next exercise</a>`:`<a href="${b?bookLink(b.id):siteLink('books')}">${b?'Book overview':'All books'}</a>`}</nav></div><div class="studio-grid"><section class="lesson-intro" aria-label="Instructions"><div class="pane-heading info-heading"><span>Read & try</span><span>${free?'Your pace':l.minutes+' min'}</span><button class="mobile-edit" data-action="show-code">${design?'Try it':'Edit code'}</button></div><div class="info-scroll"><p class="lesson-breadcrumb">${free?'Free play':`${b.name} / Exercise ${two(i+1)}`}</p><h1>${esc(l.title)}</h1><p class="lead">${free?'Start with a plain paragraph. Add only the HTML, CSS, or JavaScript you want to explore.':esc(l.intro)}</p>${!free?`<section class="explanation lesson-explanation"><h2>How it works</h2><p>${esc(l.explain)}</p></section>${design?`<details class="code-guide"><summary>Go deeper</summary><p>${esc(l.more)}</p></details>`:`<details class="code-guide" open><summary>Read the new code</summary><dl>${guideMarkup(l)}</dl></details>`}<details class="prediction"><summary>Before you change anything</summary><p>${esc(l.predict)}</p></details><div class="try-prompt"><h2>Your turn</h2><p>${esc(l.task)}</p></div><details class="hint"><summary>A little hint</summary><p>${esc(l.hint)}</p></details><details class="expected-result"><summary>What to expect</summary><p>${esc(l.expected)}</p></details>${design?'':`<button class="suggestion-button" data-action="suggestion">${esc(l.change.label)}</button><p class="suggestion-caption">Applies one explained edit. Keep experimenting from there.</p>`}<section class="after-experiment"><h2>What do you notice?</h2><p>${esc(l.notice)}</p><details class="reflection-disclosure"><summary>Keep a note to yourself</summary><label class="sr-only" for="reflection">A note to yourself</label><textarea id="reflection" maxlength="4000" placeholder="What changed? What would you try next?">${esc(state.notes[l.id]||'')}</textarea></details><button class="button ${state.done.includes(l.id)?'':'primary'}" data-action="tried">${state.done.includes(l.id)?'Marked as tried ✓':'Mark as tried'}</button></section><a class="mdn-link" href="${l.ref}" target="_blank" rel="noopener">${design?esc(l.refName):libraryPaths[l.book]?b.name+' reference':'Book reference on MDN'}</a>`:'<div class="try-prompt"><h2>Your space to try things</h2><p>HTML is the content. CSS styles it. JavaScript can respond. All three files are available here.</p></div>'}<p class="workspace-note">${free?'Drafts stay in this browser.':design?(l.book==='naming'?'Your shortlist and writing stay in this browser. Save your sign and guide in exercise 12.':l.book==='strategy'?'Your two Side B drafts stay in this browser. Download your brief in exercise 12.':l.book==='typography'?'Your type choices and notes stay in this browser.':'Your colors carry over to related exercises. Changes save in this browser.'):l.book==='p5'?'The desk loads p5.js. Run starts a new drawing. Download HTML saves the sketch code and library, so you can reopen your tool offline.':l.book==='three'?'The desk supplies Three.js, the scene, a camera and a renderer. Download HTML includes this setup and your code.':l.mode==='console'?'The Output panel shows console.log messages. No HTML or CSS is needed yet.':l.document?'This exercise shows the complete HTML document.':b.id==='html'?'This editor contains page content. The preview supplies a blank HTML document around it.':b.id==='css'?'The HTML tab uses the HTML book’s elements. There is no JavaScript in these starters.':'The HTML tab provides the page. Your JavaScript runs after its elements exist.'}</p></div></section>${design?design.workbench(l):codeBench(l)}</div><dialog id="chapter-dialog" class="chapter-dialog" aria-labelledby="chapter-menu-title"><div class="dialog-heading"><h2 id="chapter-menu-title">${b?esc(b.name):'Choose a book'}</h2><button class="button small" data-action="close-chapters">Close</button></div><nav class="book-switches" aria-label="Books">${books.map(book=>`<a href="${bookLink(book.id)}" ${b===book?'aria-current="page"':''}>${esc(book.name)}</a>`).join('')}</nav>${b?`<nav class="chapter-menu" aria-label="Chapters and exercises">${lessonMenu(b)}</nav><a class="button" href="${bookLink(b.id)}">Book overview</a>`:'<p>Choose a book for guided exercises, or close this menu to keep experimenting.</p>'}</dialog></div>`;}
function about(){return `<div class="about-page"><p class="opening">FNF Branding / Learning by making</p><h1>Small steps.<br><span>Clear reasons.</span></h1><p class="lead"><a href="${bookLink('strategy')}">Brand Strategy</a>, <a href="${bookLink('color')}">Color Theory</a>, <a href="${bookLink('typography')}">Typography</a> and <a href="${bookLink('naming')}">Naming &amp; Voice</a> explore branding without code. Write a brief, test a name, make a palette and design a poster for Side B, a neighborhood record shop. The shop and its visitors are fictional. Five self-guided books introduce web design from the beginning. Each starter uses ideas introduced earlier, plus the new idea explained in that exercise.</p><section><h2>A path you can follow</h2><p>HTML has 20 exercises across five chapters. CSS has 25 across six. JavaScript has 24 across six. Then choose p5.js for drawing or Three.js for sculpture. Each has 16 exercises in four chapters. Go in order for the first pass; every exercise remains open for revisiting.</p><p>The early HTML examples have no added styling or scripts. CSS examples use familiar HTML. JavaScript starts with console output and reaches webpage interaction only after values, variables, conditions, arrays, functions, and properties.</p></section><section><h2>Your work</h2><p>Code, notes, and progress are saved in this browser. They do not sync. Storage may be cleared by browser settings, so download work you want to keep. Early JavaScript exercises download a .js source file; page exercises download HTML. The coding preview runs in an isolated frame and blocks external services.</p>${Object.keys(legacyDrafts).length?'<p><a href="'+siteLink('earlier-work')+'">Open drafts from the previous course</a>. They remain separate from the new exercises.</p>':''}</section><section><h2>Sources and inspiration</h2><div class="credit"><a href="${bookLink('strategy')}">Brand Strategy / Further reading</a><p>Each exercise links to a reading on audience research, positioning, voice or testing. The shop stories and activities are original to FNF.</p></div><div class="credit"><a href="${bookLink('naming')}">Naming &amp; Voice / Further reading</a><p>Explore name development, writing for different situations and style guides. The examples are for practice. These exercises don’t check whether a name is available.</p></div><div class="credit"><a href="https://demoland.gdwithgd.com" target="_blank" rel="noopener">Demoland / GD with GD</a><p>Inspired the editable-code and immediate-feedback approach. Our course sequence, exercise text, starters, and interface are independently made for FNF.</p></div><div class="credit"><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development" target="_blank" rel="noopener">MDN Web Docs</a><p>The technical reference for the HTML, CSS, and JavaScript fundamentals in these books.</p></div><div class="credit"><a href="https://github.com/processing/p5.js/tree/v1.11.10" target="_blank" rel="noopener">p5.js 1.11.10</a><p>Drawing library by the p5.js contributors. Distributed under the GNU LGPL 2.1. <a href="https://fnfbranding.com/vendor/p5-LICENSE.txt">License</a></p></div><div class="credit"><a href="https://github.com/mrdoob/three.js/tree/r160" target="_blank" rel="noopener">Three.js r160</a><p>3D library by the Three.js authors. <a href="https://fnfbranding.com/vendor/three-LICENSE.txt">MIT license</a></p></div></section><a class="button primary" href="${siteLink('books')}">Explore all nine books</a></div>`;}
function earlierWork(){return `<div class="about-page"><h1>Earlier drafts</h1><p class="lead">Copies of your saved work from the previous ten-exercise course. Opening a copy in Free play leaves the original untouched.</p><div class="legacy-list">${Object.keys(legacyDrafts).map((id,i)=>`<div><p>${esc(id)}</p><button class="button" data-action="open-legacy" data-index="${i}">Open a copy in Free play</button></div>`).join('')||'<p>No earlier drafts were found in this browser.</p>'}</div><a href="${siteLink('books')}">Back to the books</a></div>`;}
function fileDescription(){if(libraryPaths[active?.book])return bookFor(active.book).name+' / sketch';return tab==='html'?'HTML / content':tab==='css'?'CSS / style':'JavaScript / instructions';}
function paintEditor(){const e=$('#code-editor');if(!e||!active)return;e.value=draft()[tab];e.setAttribute('aria-label',tab.toUpperCase()+' code');$('#file-description').textContent=fileDescription();$('#editor-panel').setAttribute('aria-labelledby','tab-'+tab);document.querySelectorAll('[data-action="file"]').forEach(b=>{const selected=b.dataset.file===tab;b.setAttribute('aria-selected',selected);b.tabIndex=selected?0:-1;});paintLines();}
function highlightCode(code){const tokens=/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|<\/?[\w-]+|#[a-fA-F0-9]{3,8}\b|\b(?:const|let|var|function|return|if|else|for|of|true|false|null|document|console)\b|\b\d+(?:\.\d+)?(?:px|rem|em|ms|vh|vw|fr)?\b|[\w-]+(?=\s*:)/g;let result='',end=0;for(const m of code.matchAll(tokens)){const v=m[0];let kind='property';if(/^(?:<!--|\/\*|\/\/)/.test(v))kind='comment';else if(/^["']/.test(v))kind='string';else if(v.startsWith('<'))kind='tag';else if(/^(?:#|\d)/.test(v))kind='number';else if(/^(?:const|let|var|function|return|if|else|for|of|true|false|null|document|console)$/.test(v))kind='keyword';result+=esc(code.slice(end,m.index))+`<span class="syntax-${kind}">${esc(v)}</span>`;end=m.index+v.length;}return result+esc(code.slice(end))+'\n';}
function paintLines(){const e=$('#code-editor');if(!e)return;$('#line-numbers').textContent=Array.from({length:e.value.split('\n').length},(_,i)=>i+1).join('\n');$('#line-numbers').style.transform=`translateY(${-e.scrollTop}px)`;const code=$('#code-highlight');code.innerHTML=highlightCode(e.value);code.style.transform=`translate(${-e.scrollLeft}px,${-e.scrollTop}px)`;}
function inlineImages(html){return html.replace(/\bsrc\s*=\s*(["'])(\/assets\/(?:cup|leaf)\.svg)\1/g,(whole,quote,path)=>`src=${quote}data:image/svg+xml,${encodeURIComponent(imageAssets[path])}${quote}`);}
function assembled(d,bridge=false){
 const css=d.css.replace(/<\/style/gi,'<\\/style'),js=d.js.replace(/<\/script/gi,'<\\/script');
 const policy=bridge?`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'none'; font-src 'none'; base-uri 'none'; form-action 'none'">`:'';
 const reporter=bridge?`<script>(function(){var run=${JSON.stringify(currentRun)};function send(type,data){parent.postMessage({type:type,data:data,run:run},'*');}function format(v){if(v&&v.nodeType===1)return v.outerHTML;if(typeof v==='string')return v;try{var s=JSON.stringify(v);return s===undefined?String(v):s;}catch(e){return String(v);}}var original=console.log;console.log=function(){var values=Array.prototype.slice.call(arguments);send('fnf-log',values.map(format).join(' '));original.apply(console,values);};document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var href=a.getAttribute('href');if(href&&href.charAt(0)!=='#'&&href.indexOf('about:srcdoc#')!==0){e.preventDefault();send('fnf-link',href);}},true);window.addEventListener('error',function(e){send('fnf-error',e.message);});window.addEventListener('unhandledrejection',function(e){send('fnf-error',String(e.reason));});})();<\/script>`:'';
 const style=css?`<style>${css}</style>`:'',script=libraryPaths[active?.book]?creativePage(active,js):js?`<script>\n${js}\n<\/script>`:'';
 const imageHTML=inlineImages(d.html);
 const html=bridge?imageHTML.replace(/\bhref\s*=\s*(["'])#([^"']*)\1/g,(whole,quote,target)=>`href=${quote}about:srcdoc#${target}${quote}`):imageHTML;
 if(active?.document||/^\s*(?:<!doctype|<html\b)/i.test(html)){let full=html.replace(/<head(?:\s[^>]*)?>/i,match=>match+policy+style+reporter);if(!/<head(?:\s|>)/i.test(html))full=policy+style+reporter+full;return /<\/body>/i.test(full)?full.replace(/<\/body>/i,script+'</body>'):full+script;}
 return `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${policy}<title>My FNF exercise</title>${style}${reporter}</head><body>\n${html}\n${script}\n</body></html>`;
}
function clearOutput(){const n=$('#console-lines');if(n)n.replaceChildren();}
function awaitLibrary(){
 const id=active.book;
 if(!libraryPaths[id]||libraryCode[id])return false;
 const run=currentRun, lesson=active;
 $('#run-state').textContent='Loading '+bookFor(id).name+'…';
 loadLibrary(id).then(()=>{
  if(active===lesson&&run===currentRun)runPreview();
 }).catch(()=>{
  if(active!==lesson||run!==currentRun)return;
  $('#run-state').textContent='Library unavailable';
  $('#error-panel').hidden=false;
  $('#error-panel').textContent='Could not load '+bookFor(id).name+'. Check your connection and press Run, or use the offline edition.';
 });
 return true;
}
function runPreview(){clearTimeout(timer);if(!active||!$('#preview'))return;currentRun='run-'+(++runSerial);clearOutput();$('#error-panel').hidden=true;$('#error-panel').textContent='';if(awaitLibrary())return;$('#preview').srcdoc=assembled(draft(),true);$('#run-state').textContent=paused?'Updated / auto update paused':'Updated';paintWidth();}
function paintWidth(){const f=$('#preview'),n=$('#preview-width');if(f&&n)n.textContent=Math.round(f.getBoundingClientRect().width)+' px';}
function download(){if(libraryPaths[active.book]&&!libraryCode[active.book]){notify('Wait for the library to load, then download again.');return;}const jsOnly=active.mode==='console';const blob=new Blob([jsOnly?draft().js:assembled(draft())],{type:jsOnly?'text/javascript;charset=utf-8':'text/html;charset=utf-8'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='fnf-'+active.id+(jsOnly?'.js':'.html');a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notify(jsOnly?'JavaScript source downloaded. Open it in a text editor to keep working.':'HTML downloaded. Open the file in a browser to see your page.');}
const hashNavigation=location.protocol==='file:'||document.documentElement?.hasAttribute('data-offline');
const siteLink=key=>hashNavigation?'#'+key:siteRoutes.byKey.get(key).path;
const bookLink=(id,chapter)=>siteLink('book/'+id+(chapter?'/'+chapter:''));
const lessonLink=id=>siteLink('lesson/'+id);

// Files opened directly and the self-contained edition stay in one document.
if(hashNavigation){
 for(const a of document.querySelectorAll('header a[href^="/"], footer a[href^="/"]')){
  const page=siteRoutes.byPath.get(a.getAttribute('href'));
  if(page)a.href=siteLink(page.key);
 }
}
function currentPage(){
 const legacy=siteRoutes.fromHash(location.hash);
 if(hashNavigation)return legacy||siteRoutes.byKey.get('home');
 const url=new URL(location.href);
 const path=url.pathname.replace(/index\.html$/,'').replace(/\/?$/,'/');
 const page=legacy||siteRoutes.byPath.get(path);
 if(!page)return siteRoutes.byKey.get('home');
 // Migrate a shared bookmark in place, without adding a second history entry.
 if(legacy)url.hash='';
 if(url.searchParams.has('revision'))url.searchParams.delete('revision');
 url.pathname=page.path;
 if(url.href!==location.href)history.replaceState(history.state,'',url.href);
 return page;
}
let renderedPage;
function navigate(key){
 if(hashNavigation){location.hash=key;return;}
 const path=siteLink(key);
 if(location.pathname!==path||location.hash||location.search)history.pushState(null,'',path);
 render();
 $('#main').focus({preventScroll:true});
}
function followLink(e){
 if(hashNavigation||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const a=e.target.closest('a[href]');
 if(!a||a.target||a.hasAttribute('download'))return;
 const page=siteRoutes.byPath.get(a.getAttribute('href'));
 if(!page)return;
 e.preventDefault();
 navigate(page.key);
}
function restorePage(){
 const page=currentPage();
 if(renderedPage===page)return;
 render(page);
 $('#main').focus({preventScroll:true});
}
function render(page=currentPage()){
 renderedPage=page;
 clearTimeout(timer);for(const selector of ['#reset-dialog','#chapter-dialog','#ty-dialog','#ct-dialog','#bs-dialog','#nv-dialog'])if($(selector)?.open)$(selector).close();active=null;undoReset=null;paused=false;phone=false;focused=false;document.body.classList.remove('focus-preview');const parts=page.key.split('/');let markup;
 if(parts[0]==='lesson'){active=byId(parts[1]);tab=active.file;state.last[active.book]=active.id;markup=studio(active);}
 else if(page.key==='branding')markup=brandingPage();
 else if(parts[0]==='playground'){active=playground;tab='html';markup=studio(active);}
 else if(parts[0]==='book')markup=bookPage(bookFor(parts[1]),parts[2]);
 else if(page.key==='about')markup=about();else if(page.key==='earlier-work')markup=earlierWork();else markup=home();
 $('#main').innerHTML=markup;document.body.classList.toggle('lesson-mode',Boolean(active));document.title=page.title;
 if(!hashNavigation){
  $('link[rel="canonical"]').href='https://fnfbranding.com'+page.path;
  $('meta[name="description"]').content=page.description;
 }
 document.querySelectorAll('[data-nav]').forEach(a=>{const branding=parts[0]==='branding'||designBook(bookFor(parts[1]))||!!designDesk(active);const current=a.dataset.nav==='branding'&&branding||a.dataset.nav==='books'&&!branding&&(['lesson','book','books','chapter'].includes(parts[0]))||a.dataset.nav==='playground'&&parts[0]==='playground'||a.dataset.nav==='about'&&parts[0]==='about';if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 const startLink=$('.header-start');
 if(parts[0]==='branding'||designBook(bookFor(parts[1]))||designDesk(active)){
  startLink.href=bookLink('strategy');startLink.textContent='Brand strategy';
 }else{startLink.href=lessonLink('html-words');startLink.textContent='Start with HTML';}
 if(designDesk(active)){state.drafts[active.id]={};designDesk(active).mount();persist();}
 else if(active){paintEditor();runPreview();persist();$('#code-editor').addEventListener('scroll',paintLines);}
 if(page.key==='books')$('#books').scrollIntoView({behavior:'instant'});else window.scrollTo(0,0);
}
document.addEventListener('input',e=>{if(e.target.id==='code-editor'&&active){draft()[tab]=e.target.value;paintLines();persist();clearTimeout(timer);if(!paused)timer=setTimeout(runPreview,350);else $('#run-state').textContent='Changes waiting / run to see them';}if(e.target.id==='reflection'&&active){state.notes[active.id]=e.target.value;persist();}});
document.addEventListener('change',e=>{if(e.target.id==='auto-preview'){paused=!e.target.checked;clearTimeout(timer);if(!paused)runPreview();else $('#run-state').textContent='Auto update paused';}});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b)return followLink(e);const action=b.dataset.action;
 if(action==='open-legacy'){const id=Object.keys(legacyDrafts)[Number(b.dataset.index)];if(id){state.drafts.playground={...legacyDrafts[id]};persist();navigate('playground');}return;}
 if(action==='cancel-reset'){$('#reset-dialog').close();return;}if(!active)return;
 if(action==='show-code'){const editor=designDesk(active)?$('.ct-tools'):$('#code-editor');editor.focus({preventScroll:true});editor.scrollIntoView({block:'start',behavior:'auto'});}
 if(action==='chapters')$('#chapter-dialog').showModal();if(action==='close-chapters')$('#chapter-dialog').close();
 if(action==='file'&&visibleFiles().includes(b.dataset.file)){tab=b.dataset.file;paintEditor();$('#tab-'+tab).focus();}
 if(action==='run')runPreview();if(action==='clear-output')clearOutput();if(action==='download')download();if(action==='reset')$('#reset-dialog').showModal();
 if(action==='confirm-reset'){undoReset={...draft()};state.drafts[active.id]=sourceFor(active);$('#reset-dialog').close();$('#undo-reset').hidden=false;paintEditor();persist();runPreview();notify('Starter restored. Undo reset is available beneath the editor.');}
 if(action==='undo-reset'&&undoReset){state.drafts[active.id]=undoReset;undoReset=null;b.hidden=true;paintEditor();persist();runPreview();notify('Your changes are back.');}
 if(action==='view'){phone=b.dataset.view==='phone';$('.preview-stage').classList.toggle('phone',phone);document.querySelectorAll('[data-action="view"]').forEach(x=>x.setAttribute('aria-pressed',x===b));paintWidth();}
 if(action==='focus'){focused=!focused;document.body.classList.toggle('focus-preview',focused);b.textContent=focused?(designDesk(active)?'Return to controls':'Return to editor'):'Focus preview';b.setAttribute('aria-pressed',focused);paintWidth();}
 if(action==='tried'&&!state.done.includes(active.id)){state.done.push(active.id);b.textContent='Marked as tried ✓';b.classList.remove('primary');persist();notify('Marked as tried. You can revisit this exercise anytime.');const link=$('#chapter-dialog .chapter-menu [aria-current="page"] .lesson-index');if(link)link.textContent='✓';}
 if(action==='suggestion'){const s=active.change;if(!s)return;const edits=s.replacements||[[s.from,s.to]],d=draft();if(!edits.every(([from])=>d[s.file].includes(from))){notify('That starter text has changed. Use the hint to try this edit by hand.');return;}for(const[from,to]of edits)d[s.file]=d[s.file].replace(from,to);tab=s.file;paintEditor();persist();if(!paused)runPreview();else $('#run-state').textContent='Edit applied / run to see it';notify('Suggested edit applied. Find the change in your code.');}
});
document.addEventListener('keydown',e=>{if(designDesk(active))return;if(active&&(e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();runPreview();}if(active&&e.target.getAttribute?.('role')==='tab'&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const options=visibleFiles();let i=options.indexOf(tab);i=e.key==='Home'?0:e.key==='End'?options.length-1:(i+(e.key==='ArrowRight'?1:options.length-1))%options.length;tab=options[i];paintEditor();$('#tab-'+tab).focus();}});
window.addEventListener('message',e=>{const f=$('#preview');if(!f||e.source!==f.contentWindow||e.data?.run!==currentRun)return;
 if(e.data.type==='fnf-log'){const n=$('#console-lines');if(!n)return;const line=document.createElement('pre');line.className='output-line';line.textContent=String(e.data.data).slice(0,10000);n.append(line);while(n.children.length>100)n.firstElementChild.remove();}
 if(e.data.type==='fnf-link')notify('This link points to '+String(e.data.data).slice(0,160)+'. External navigation is disabled in the preview; downloaded pages use ordinary links.');
 if(e.data.type==='fnf-error'){const n=$('#error-panel');n.hidden=false;n.textContent='JavaScript could not finish: '+String(e.data.data).slice(0,500)+'. Check the new-code guide and your quotes, names, and brackets, then run again.';$('#run-state').textContent='Check the JavaScript error';}
});
window.addEventListener('resize',paintWidth);
window.addEventListener('hashchange',restorePage);
if(!hashNavigation)window.addEventListener('popstate',restorePage);
render();
