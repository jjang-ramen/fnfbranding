'use strict';
books.push({
 id:'p5',name:'p5.js',number:'04',file:'js',color:'pink',
 tagline:'Draw with code. Invent a brush.',
 description:'Start with a blank canvas. Place a dot, give it color, then turn your marks into a drawing tool that follows your hand.',
 prerequisite:'Review functions, variables and if statements in JavaScript. This book introduces drawing from scratch.',
 outcome:'A drawing tool with a brush you can redesign.',ref:'https://p5js.org/reference/',
 chapters:[
  {id:'paper',title:'Paper and coordinates',description:'Set up a canvas and find your way around it.'},
  {id:'ink',title:'Ink and layers',description:'Control outlines, fill colors and what covers what.'},
  {id:'motion',title:'One frame at a time',description:'Redraw a scene, move a dot and bring it back.'},
  {id:'brush',title:'Invent a brush',description:'Follow a pointer, leave a trail and make a two-color stamp.'}
 ]
},{
 id:'three',name:'Three.js',number:'05',file:'js',color:'blue',
 tagline:'Build a moving sculpture in 3D.',
 description:'Start with one block. Turn it, take it apart and rebuild it. Then arrange a second shape and choreograph their movement.',
 prerequisite:'Get comfortable with JavaScript objects, properties and functions. You can start here without p5.js.',
 outcome:'A small moving sculpture that responds to a click.',ref:'https://threejs.org/manual/en/creating-a-scene.html',
 chapters:[
  {id:'space',title:'Find your way in 3D',description:'Slide, lift, bring forward and turn a block.'},
  {id:'build',title:'Build a mesh',description:'Choose the shape and surface, join them and add the object to a scene.'},
  {id:'compose',title:'Compose a scene',description:'Frame the view, make a second shape and arrange the pair.'},
  {id:'animate',title:'Set it in motion',description:'Draw a frame, repeat it and give the viewer control.'}
 ]
});

// The same drawing instructions go into the preview and the downloaded page.
const libraryPaths={p5:'/vendor/p5-1.11.10.min.js',three:'/vendor/three-r160.min.js'};
const libraryCode={},pendingLibraries={};
function loadLibrary(id){
 if(!pendingLibraries[id]){
  pendingLibraries[id]=fetch(libraryPaths[id]).then(response=>{
   if(!response.ok)throw Error('Library unavailable');
   return response.text();
  }).then(code=>{libraryCode[id]=code;}).finally(()=>{delete pendingLibraries[id];});
 }
 return pendingLibraries[id];
}
function creativePage(l,js){
 const id=l.book;
 const vendor=libraryCode[id].replace(/<\/script/gi,'<\\/script');
 const style=id==='p5'?'canvas{max-width:100%;height:auto!important;display:block;outline:1px dashed #adb3bd}':'canvas{width:100%;height:auto;display:block}';
 return `<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f3f2ed}main{max-width:100%;min-width:0} ${style}</style>
<script>\n${vendor}\n<\/script>
<script>\n${id==='three'?threeProgram(l,js):js}\n<\/script>`;
}
function study(book,chapter,slug,title,short,js,explain,guide,predict,task,hint,expected,notice,edit,reference,stage){
 const id=book+'-'+slug;
 const previous=lessons.filter(l=>l.book===book).at(-1);
 addLesson(book,chapter,id,{
  title,short,intro:short,js,explain,guide,predict,task,hint,expected,notice,stage,
  minutes:chapter===4?8:5,requires:previous?[previous.id]:[],introduces:[id],
  ref:book==='p5'?'https://p5js.org/reference/p5/'+reference+'/':'https://threejs.org/'+reference,
  change:{label:edit[0],file:'js',from:edit[1],to:edit[2]}
 });
}
