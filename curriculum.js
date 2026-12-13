'use strict';
const books = [
 {id:'html',name:'HTML',number:'01',file:'html',color:'lime',tagline:'Give your words a structure.',description:'Begin with a single paragraph. Learn elements, links, images, and a complete HTML page, one small step at a time.',prerequisite:'No coding knowledge needed. Start here.',outcome:'A clear, unstyled page about something you care about.',ref:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content',chapters:[
  {id:'first-elements',title:'Your first elements',description:'Text, tags, headings, and what the browser does with them.'},
  {id:'meaning-and-lists',title:'Meaning and lists',description:'Emphasis, nesting, and grouping related items.'},
  {id:'links-and-names',title:'Links and names',description:'An ordinary link first. A name tag next. Then connect them.'},
  {id:'pictures-and-controls',title:'Pictures and simple controls',description:'Add an image, a button, an input, and a disclosure.'},
  {id:'a-page-of-your-own',title:'A page of your own',description:'Groups, page regions, a document, and a small final project.'}
 ]},
 {id:'css',name:'CSS',number:'02',file:'css',color:'mint',tagline:'Change how a page looks.',description:'Start with one color rule. Build up to readable type, spacing, simple layouts, and a page that fits a phone.',prerequisite:'Use the HTML book first, especially tags, attributes, and groups. The HTML beside each example uses those ideas.',outcome:'A small styled page with a layout you can explain.',ref:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics',chapters:[
  {id:'first-rules',title:'Your first rules',description:'Selectors, properties, values, and named colors.'},
  {id:'readable-type',title:'Readable type',description:'Typeface, size, weight, and the distance between lines.'},
  {id:'space-and-boxes',title:'Space and boxes',description:'Margin, padding, borders, and width, separately.'},
  {id:'choosing-and-combining',title:'Choosing and combining rules',description:'Classes, the cascade, inheritance, and sizing boxes.'},
  {id:'first-layouts',title:'Your first layouts',description:'Flex, gaps, grid, and what a fraction of space really means.'},
  {id:'different-screens',title:'Different screens and states',description:'Relative width, responsive layouts, hover, keyboard focus, and your project.'}
 ]},
 {id:'javascript',name:'JavaScript',number:'03',file:'js',color:'coral',tagline:'Give a page a response.',description:'Start by printing a message. Learn values and names before functions, and functions before clicks.',prerequisite:'Exercises 1–18 start without HTML or CSS. Before chapter 5, finish the HTML book and learn CSS selectors.',outcome:'A small working click counter, with every line introduced earlier.',ref:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting',chapters:[
  {id:'see-a-result',title:'See a result',description:'Print text and numbers. Calculate and combine.'},
  {id:'names-and-values',title:'Names and values',description:'Store a value, change it, and compare it.'},
  {id:'choices-and-lists',title:'Choices and lists',description:'Make a decision. Keep a list. Find an item.'},
  {id:'reusable-steps',title:'Reusable steps',description:'Functions, inputs, returned values, and a first loop.'},
  {id:'meet-the-page',title:'Meet the webpage',description:'Properties first, then finding and changing an HTML element.'},
  {id:'respond-to-a-person',title:'Respond to a person',description:'A named click handler, an input, and a tiny final project.'}
 ]}
];
const lessons = [];
function addLesson(bookId,chapter,id,record){
 const book=books.find(b=>b.id===bookId);
 const order=lessons.filter(l=>l.book===bookId).length;
 lessons.push({id,book:bookId,chapter:book.chapters[chapter-1].id,chapterNumber:chapter,order,file:book.file,files:bookId==='html'?['html']:bookId==='css'?['html','css']:['js'],html:'',css:'',js:'',minutes:5,mode:bookId==='javascript'?'console':'page',ref:book.ref,requires:[],introduces:[],...record});
}
const imageAssets={
 '/assets/cup.svg':'<svg xmlns="http://www.w3.org/2000/svg" width="240" height="180" viewBox="0 0 240 180"><rect width="240" height="180" fill="white"/><path d="M65 55h100v65q0 25-25 25H90q-25 0-25-25Z" fill="coral"/><path d="M165 65h15q35 25 0 50h-15" fill="none" stroke="black" stroke-width="9"/><path d="M50 150h130" stroke="black" stroke-width="6"/></svg>',
 '/assets/leaf.svg':'<svg xmlns="http://www.w3.org/2000/svg" width="240" height="180" viewBox="0 0 240 180"><rect width="240" height="180" fill="white"/><path d="M55 140Q30 30 190 25q10 130-135 115Z" fill="seagreen"/><path d="m55 145 105-90" stroke="black" stroke-width="6"/></svg>'
};
