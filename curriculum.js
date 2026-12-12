'use strict';
const baseCSS = `* { box-sizing: border-box; }
body {
  margin: 0;
  padding: 32px;
  background: #f1f3ec;
  color: #25382c;
  font-family: Arial, sans-serif;
  line-height: 1.5;
}
h1 { font-size: 48px; line-height: 1.05; }
button, a { font: inherit; }
button { cursor: pointer; }`;
const clubHTML = `<main>
  <p>Friday, after work</p>
  <h1>The tiny<br>website club.</h1>
  <p>A place to make something just because.</p>
</main>`;
const lessons = [
{id:'hello',title:'Put something on the page',short:'Your first HTML',minutes:6,file:'html',
intro:'A webpage can begin with a few words. HTML gives those words a role: a heading, a paragraph, or a link.',
explain:'The <h1> element is the main heading. A <p> holds a paragraph. Opening and closing tags wrap the content; the browser draws what is between them.',
task:'Replace “The tiny website club” with the name of something you would love to start. Then rewrite the sentence underneath.',
hint:'Edit the words between <h1> and </h1>. Keep the tags. The <br> element creates a line break and does not need a closing tag.',
notice:'What would a visitor understand about this place from the words alone?',html:clubHTML,css:baseCSS,js:'// No JavaScript needed yet.\n',
change:{label:'Try a different headline',file:'html',from:'The tiny<br>website club.',to:'A very small<br>big idea.'},ref:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax'},
{id:'structure',title:'Give the content a shape',short:'Elements & structure',minutes:8,file:'html',
intro:'Good structure helps people scan a page. It also gives browsers and assistive technology useful information about the content.',
explain:'Use <main> for the main content, <h1> for its main heading, and <ul> with <li> elements for a list. A link uses an href attribute to name its destination.',
task:'Add one more <li> to the list. Change the link text so it tells someone where the link goes.',
hint:'Copy a complete <li>...</li> line and change its words. The link points to #details: the element with id="details" on this page.',
notice:'Does the page make sense when you read only the heading, list, and link?',
html:`<main>
  <h1>Bring one thing.</h1>
  <p>A small gathering for people who make things.</p>
  <ul>
    <li>An idea you cannot stop thinking about</li>
    <li>A pen that still works</li>
  </ul>
  <a href="#details">Read the gathering details</a>
  <section id="details">
    <h2>Friday. 7 pm. Our kitchen.</h2>
    <p>No perfect ideas required.</p>
  </section>
</main>`,css:baseCSS+'\nsection { margin-top: 64px; }\na { color: inherit; }',js:'',change:{label:'Add a list item',file:'html',from:'  </ul>',to:'    <li>Something you made by accident</li>\n  </ul>'},ref:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Headings_and_paragraphs'},
{id:'color',title:'Change the atmosphere',short:'Color & contrast',minutes:8,file:'css',
intro:'The same words can feel different on a different surface. Start with one background and one readable text color.',
explain:'A CSS rule selects an element, then sets properties inside curly braces. body selects the page. background paints its surface; color sets the text color.',
task:'Change the two color values on body. Try a dark background with light text, then a light background with dark text.',
hint:'A hex color begins with # and has six digits, such as #ffffff for white. Change one value at a time and keep the semicolon.',
notice:'Can you comfortably read the smallest sentence? A strong mood still needs readable contrast.',html:clubHTML,css:baseCSS,js:'',change:{label:'Try an evening palette',file:'css',from:'background: #f1f3ec;\n  color: #25382c;',to:'background: #25382c;\n  color: #f1f3ec;'},ref:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units'},
{id:'type',title:'Let type do the talking',short:'Typography & hierarchy',minutes:10,file:'css',
intro:'Typography tells someone what to read first and how to move through a page. Size is only one part of it.',
explain:'font-family chooses a typeface. font-size controls its size. line-height sets the height of each line. max-width limits how far a line of text can stretch.',
task:'Change the heading to Georgia, serif. Try a smaller heading and a looser line-height. Keep the paragraph easy to read.',
hint:'Change the h1 rule to affect only the heading. Try font-size: 36px and line-height: 1.2. Later rules can override earlier rules for the same element.',
notice:'Which words get your attention first? Does a new typeface change what you expect from this club?',html:clubHTML,css:baseCSS+`\nh1 {
  font-family: Arial, sans-serif;
  font-size: 56px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.05;
}
p { max-width: 34ch; }`,js:'',change:{label:'Try a serif heading',file:'css',from:'font-family: Arial, sans-serif;\n  font-size: 56px;',to:'font-family: Georgia, serif;\n  font-size: 56px;'},ref:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling/Fundamentals'},
{id:'space',title:'Make room for the message',short:'The box model',minutes:8,file:'css',
intro:'Every element occupies a box. The space inside and around that box changes how the page feels.',
explain:'padding sits between the content and its border. margin sits outside the border. Neither changes the words, but both change their relationship to everything nearby.',
task:'Increase main’s padding from 16px to 48px. Then change its margin. Watch which side of the border gains space.',
hint:'One value applies to all sides. margin: 32px 0 gives the top and bottom 32px, and the left and right 0.',notice:'Which elements feel related? Which need a little more distance?',
html:`<main>
  <p>A little invitation</p>
  <h1>Come make<br>a mess.</h1>
  <p>Bring an unfinished idea. We will bring snacks.</p>
</main>`,css:baseCSS+`\nbody { background: #e3e8de; padding: 24px; }
main {
  background: #ffffff;
  border: 2px solid #25382c;
  padding: 16px;
  margin: 16px 0;
}
h1 { margin: 16px 0; }
p { margin: 0; }`,js:'',change:{label:'Give it breathing room',file:'css',from:'padding: 16px;',to:'padding: 48px;'},ref:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model'},
{id:'layout',title:'Arrange a few things',short:'Layout with CSS Grid',minutes:10,file:'css',
intro:'A layout is a set of relationships. A grid can turn a list of items into columns without changing their HTML order.',
explain:'display: grid creates a grid. grid-template-columns describes its columns. repeat(2, 1fr) makes two equal columns; gap adds space between them.',
task:'Change the grid from two columns to one, then three. Try increasing gap to 24px.',
hint:'The number in repeat(2, 1fr) is the column count. Keep the content in an order that makes sense when stacked.',notice:'When do the items become too narrow? A layout needs to suit its content.',
html:`<main>
  <h1>Tonight’s menu.</h1>
  <div class="menu">
    <article><h2>Make</h2><p>One rough idea.</p></article>
    <article><h2>Share</h2><p>One useful question.</p></article>
    <article><h2>Eat</h2><p>Something on toast.</p></article>
  </div>
</main>`,css:baseCSS+`\n.menu {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
article { background: #d8e69b; padding: 20px; }
h2 { margin-top: 0; }`,js:'',change:{label:'Try one column',file:'css',from:'repeat(2, 1fr)',to:'repeat(1, 1fr)'},ref:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids'},
{id:'responsive',title:'Let the page change size',short:'Responsive design',minutes:10,file:'css',
intro:'A good website adapts when the space changes. A phone is not a small screenshot of a desktop page.',
explain:'A media query applies CSS only when a condition is true. Here the layout becomes two columns when the preview is at least 420px wide. Below that, it stays in one column.',
task:'Use the Wide and Phone preview buttons. Change 420px to 600px and compare where the layout changes. Use Focus preview if you need more room.',
hint:'The query measures the preview’s width, not your whole browser. On a narrow screen, Wide fills the available space. Use Focus preview for more room.',notice:'Does the heading fit? Can someone use the page without horizontal scrolling?',
html:`<main class="poster">
  <section><p>Friday’s small gathering</p><h1>Good ideas.<br>Bad drawings.<br>Great company.</h1></section>
  <aside><h2>Everyone starts somewhere.</h2><p>7 pm. Bring a pen. Stay for a snack.</p></aside>
</main>`,css:baseCSS+`\n.poster { display: grid; gap: 24px; }
h1 { font-size: clamp(32px, 6vw, 64px); }
aside { background: #d8e69b; padding: 24px; }
@media (min-width: 420px) {
  .poster { grid-template-columns: 2fr 1fr; }
}`,js:'',change:{label:'Move the breakpoint',file:'css',from:'min-width: 420px',to:'min-width: 600px'},ref:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design'},
{id:'interaction',title:'Make the page respond',short:'A little JavaScript',minutes:12,file:'js',
intro:'HTML makes a button. CSS gives it a form. JavaScript lets it do something when a person uses it.',
explain:'querySelector finds an element. addEventListener listens for a click. The function inside runs when that click happens, updating the paragraph’s textContent.',
task:'Click the button in the preview. Edit the message inside the JavaScript quotation marks and click again.',
hint:'Keep quotation marks around the message and braces around the function. Use Run preview to restart the interaction.',notice:'Does the button label tell you what will happen? Try reaching it with Tab and pressing Enter.',
html:`<main>
  <h1>A tiny invitation.</h1>
  <button type="button" id="invite">Open the invitation</button>
  <p id="message" aria-live="polite">There is something here for you.</p>
</main>`,css:baseCSS+'\nbutton { padding: 14px 20px; border: 0; background: #25382c; color: white; }\nbutton:focus-visible { outline: 3px solid #b83d28; outline-offset: 4px; }',
js:`const button = document.querySelector('#invite');
const message = document.querySelector('#message');

button.addEventListener('click', () => {
  message.textContent = 'You are invited. Bring your unfinished ideas.';
});`,change:{label:'Change the invitation',file:'js',from:'You are invited. Bring your unfinished ideas.',to:'Friday at seven. There will be toast.'},ref:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events'},
{id:'motion',title:'Add a small moment of delight',short:'States & transitions',minutes:8,file:'css',
intro:'A small transition can make a state change easier to follow. It should support the interaction and respect people who prefer less motion.',
explain:'transition connects two values over time. :hover responds to a pointer; :focus-visible supports keyboard focus. The reduced-motion query removes movement when requested by the device.',
task:'Hover over or tab to the button. Change translateY(-6px) to translateY(-12px), then make the transition slower.',
hint:'The minus sign moves the button upward. 200ms is one fifth of a second. Keep the reduced-motion rule at the bottom.',notice:'Does the movement help you notice the button, or get in the way?',
html:'<main><p>A small experiment in movement</p><h1>Ready when<br>you are.</h1><button type="button">Just a little lift</button></main>',
css:baseCSS+`\nbutton {
  background: #25382c;
  color: #ffffff;
  padding: 20px 28px;
  border: 0;
  transition: transform 200ms ease-out, background 200ms ease-out;
}
button:hover, button:focus-visible {
  transform: translateY(-6px);
  background: #b83d28;
}
button:focus-visible { outline: 3px solid #b83d28; outline-offset: 5px; }
@media (prefers-reduced-motion: reduce) {
  button { transition: none; }
  button:hover, button:focus-visible { transform: none; }
}`,js:'',change:{label:'Try a bigger lift',file:'css',from:'translateY(-6px)',to:'translateY(-12px)'},ref:'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion'},
{id:'make',title:'Make a little place of your own',short:'Your first small website',minutes:20,file:'html',
intro:'Bring the pieces together. Make a one-page invitation for a fictional shop, club, exhibition, or gathering. Give it a reason to exist.',
explain:'Start with one visitor and one useful action. Rewrite the HTML, make a few deliberate CSS choices, and give the button a clear response. All three files are yours to edit.',
task:'Choose who it is for. Change the name, headline, colors, and button message. Test at phone width, then download your HTML file.',
hint:'Try a late-night toast shop for tired students, a drawing club for beginners, or a tiny exhibition in your kitchen. Keep the offer specific.',notice:'Ask a friend: What is this place? Who is it for? What would you do next? Listen before explaining your intention.',
html:`<main>
  <header><strong>AFTER HOURS</strong><span>Open late. Come as you are.</span></header>
  <section class="intro">
    <p>A toast shop for the way home.</p>
    <h1>Something warm.<br>Before you<br>call it a night.</h1>
    <p>Three good things on toast. A seat for a minute.</p>
    <button type="button" id="menu-button">What’s on tonight?</button>
    <p id="menu-message" aria-live="polite"></p>
  </section>
  <footer>Tuesday–Sunday · 6 pm–midnight · A fictional place, made by you.</footer>
</main>`,
css:`* { box-sizing: border-box; }
body { margin: 0; background: #25382c; color: #f1f3ec; font: 18px/1.5 Arial, sans-serif; }
main { max-width: 1000px; margin: auto; padding: 28px; }
header { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; border-bottom: 1px solid; padding-bottom: 20px; }
header span { font-size: 14px; }
.intro { padding: 48px 0; }
h1 { font: 400 clamp(44px, 9vw, 88px)/1 Georgia, serif; margin: 24px 0; }
p { max-width: 42ch; }
button { font: inherit; background: #d8e69b; color: #25382c; border: 0; padding: 16px 22px; cursor: pointer; }
button:focus-visible { outline: 3px solid white; outline-offset: 5px; }
footer { border-top: 1px solid; padding-top: 20px; font-size: 14px; }
@media (max-width: 420px) {
  main { padding: 20px; }
  .intro { padding: 24px 0; }
}`,js:`const button = document.querySelector('#menu-button');
const message = document.querySelector('#menu-message');

button.addEventListener('click', () => {
  message.textContent = 'Tonight: mushroom, kimchi cheese, or honey butter toast.';
});`,change:{label:'Make it a drawing club',file:'html',from:'AFTER HOURS',to:'THE UNFINISHED CLUB'},ref:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website'}
];
