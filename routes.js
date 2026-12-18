'use strict';
// One list for the browser, the offline edition and the static GitHub Pages entries.
// Keys keep older bookmarks working and stay separate from the public URL.
const siteRoutes=(()=>{
 const byKey=new Map(),byPath=new Map();
 function add(key,path,label,description){
  if(!/^\/(?:[a-z0-9-]+\/)*$/.test(path)||byPath.has(path)||byKey.has(key))throw Error('Invalid or duplicate route: '+path);
  const page={key,path,title:label?label+' / FNF':'FNF — A little room to experiment',description};
  byKey.set(key,page);
  byPath.set(path,page);
 }
 add('home','/','',"Explore Brand Strategy, Color Theory, Typography, Naming & Voice and five coding books. Learn HTML, CSS, JavaScript, p5.js and Three.js from the very beginning with explained code, live previews, and printed output.");
 add('books','/books/','All books','Explore the coding and branding books, from your first line of HTML to a record shop identity.');
 add('branding','/branding/','Branding','Build a record shop identity with Brand Strategy, Color Theory, Typography and Naming & Voice.');
 add('playground','/playground/','Free play','Experiment with HTML, CSS and JavaScript in a live preview.');
 add('about','/about/','About','How FNF works, where your drafts are saved, sources and credits.');
 add('earlier-work','/earlier-work/','Earlier drafts','Open previous course drafts in Free play.');
 for(const b of books){
  const path='/'+b.id+'/';
  add('book/'+b.id,path,b.name,b.description);
  for(const c of b.chapters)add('book/'+b.id+'/'+c.id,path+'chapter/'+c.id+'/',c.title+' / '+b.name,c.description);
 }
 for(const l of lessons){
  const slug=l.id.slice(l.id.indexOf('-')+1);
  add('lesson/'+l.id,'/'+l.book+'/'+slug+'/',l.title,l.intro);
 }
 const oldLessons={hello:'html-words',structure:'html-link',color:'css-first-rule',type:'css-font-family',space:'css-padding',layout:'css-grid-fractions',responsive:'css-media',interaction:'js-click',motion:'css-hover',make:'js-project'};
 function fromHash(hash){
  const key=hash.slice(1).replace(/\/+$/,'');
  if(byKey.has(key))return byKey.get(key);
  const [kind,id,chapter]=key.split('/');
  if(kind==='lesson')return byKey.get('lesson/'+oldLessons[id])||byKey.get('home');
  if(kind==='chapter')return byKey.get('books');
  if(kind==='book'||kind==='branding'){
   const book='book/'+id;
   if(kind==='branding'&&!['strategy','color','typography','naming'].includes(id))return byKey.get('branding');
   return byKey.get(book+'/'+chapter)||byKey.get(book)||byKey.get('home');
  }
  // Leave ordinary in-page fragments such as #main alone.
  return null;
 }
 return {byKey,byPath,fromHash};
})();
