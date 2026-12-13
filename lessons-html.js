'use strict';
addLesson('html',1,'html-words',{
 title:'Put one sentence on a page',short:'Your first paragraph',introduces:['p'],
 intro:'HTML gives content a role. Start with one sentence inside a paragraph. There is no CSS or JavaScript in this example.',
 explain:'An element has an opening tag, content, and a closing tag. Here <p> starts a paragraph. </p> ends it. The slash belongs in the closing tag. The browser displays the words, not the tags.',
 html:'<p>Hello, world.</p>',
 guide:[['<p>','Start a paragraph.'],['Hello, world.','The text someone will read.'],['</p>','End that paragraph.']],
 task:'Replace Hello, world. with one sentence about yourself. Keep <p> and </p> in place.',
 hint:'Change only the words between the two tags. For example: <p>I like drawing.</p>',
 predict:'Which part will appear in the result: the tags or the words?',expected:'One plain paragraph. Your browser supplies its default font and spacing.',
 notice:'Did changing the words change anything about their appearance?',change:{label:'Try another sentence',file:'html',from:'Hello, world.',to:'I made my first change.'}
});
addLesson('html',1,'html-two-paragraphs',{
 title:'Make two separate paragraphs',short:'Opening and closing tags',requires:['p'],introduces:[],
 intro:'A new line in the editor is not automatically a new paragraph on the page. Use another paragraph element for another paragraph.',
 explain:'Each <p> needs its own </p>. Putting the elements on separate editor lines makes the code easier to read. The paragraph elements, rather than the editor line breaks, create the separate paragraphs.',
 html:'<p>I like making things.</p>\n<p>I am learning HTML.</p>',guide:[['<p>...</p>','One complete paragraph.'],['A second <p>...</p>','Another paragraph with its own opening and closing tags.']],
 task:'Write a different sentence in each paragraph. Then add a third complete paragraph.',
 hint:'Copy one whole <p>...</p> line. Change the words in the copy.',predict:'Will three editor lines without tags produce three paragraphs?',expected:'Two separated paragraphs before you edit; three after you add one.',
 notice:'What separates content in the code, and what separates it in the result?',change:{label:'Add a third paragraph',file:'html',from:'<p>I am learning HTML.</p>',to:'<p>I am learning HTML.</p>\n<p>This is another paragraph.</p>'}
});
addLesson('html',1,'html-heading',{
 title:'Give the page a heading',short:'The main heading',requires:['p'],introduces:['h1'],
 intro:'A heading introduces the page. HTML describes that job with <h1>. It is not just a way to make text larger.',
 explain:'Use one main <h1> for this small page. A paragraph explains the heading. Browsers usually draw an h1 larger and bolder, but its purpose is to identify the main topic.',
 html:'<h1>My drawing club</h1>\n<p>A place to draw together.</p>',guide:[['<h1>...</h1>','The main heading. The 1 is part of the tag name.'],['<p>...</p>','A paragraph about that heading.']],
 task:'Rename the club in the heading. Change the paragraph so it explains what the club does.',hint:'Keep the opening <h1> and closing </h1> matched. The paragraph still uses p.',predict:'Which line will your browser make more prominent?',expected:'One main heading followed by a paragraph.',
 notice:'Does the heading tell someone what the page is about?',change:{label:'Rename the club',file:'html',from:'My drawing club',to:'The unfinished club'}
});
addLesson('html',1,'html-subheadings',{
 title:'Give a section its own heading',short:'Heading levels',requires:['h1','p'],introduces:['h2'],
 intro:'A page can have a main topic and smaller topics beneath it. Use h2 for a section beneath the h1.',
 explain:'The numbers describe heading levels. h1 introduces the page; h2 introduces a section of it. Choose the level for the content’s place in the structure, not for a preferred font size.',
 html:'<h1>My drawing club</h1>\n<p>We draw together.</p>\n<h2>What to bring</h2>\n<p>Bring a pencil and some paper.</p>',guide:[['<h2>...</h2>','A section heading beneath the main heading.']],
 task:'Add another h2 section called When we meet, followed by a paragraph with a day and time.',hint:'Use the same h2-and-p pattern as the What to bring section.',predict:'Should the second section have another h1 or an h2?',expected:'A main heading, then a smaller section heading. Your new section should use the same level.',
 notice:'Can you understand the page by reading only its headings?',change:{label:'Add a meeting section',file:'html',from:'<p>Bring a pencil and some paper.</p>',to:'<p>Bring a pencil and some paper.</p>\n<h2>When we meet</h2>\n<p>Friday at seven.</p>'}
});
addLesson('html',2,'html-strong',{
 title:'Mark something as important',short:'Strong importance',requires:['p'],introduces:['strong','nesting'],
 intro:'One element can sit inside another. Use strong inside a paragraph to mark important words.',
 explain:'The inner element closes before the outer element: close strong first, then p. This is nesting. Browsers usually show strong text in bold. Its meaning is importance.',
 html:'<p>Please bring <strong>your own pencil</strong>.</p>',guide:[['<strong>...</strong>','Mark these words as important.'],['</strong> before </p>','Finish the inner element before finishing its paragraph.']],
 task:'Move the strong tags so only the word pencil is marked as important.',hint:'Keep all the sentence’s words inside p. Put strong immediately around pencil.',predict:'Which words will appear bolder before you edit?',expected:'One paragraph with just part of the sentence emphasized as important.',
 notice:'Does the important part match what someone needs to remember?',change:{label:'Focus the importance',file:'html',from:'<strong>your own pencil</strong>',to:'your own <strong>pencil</strong>'}
});
addLesson('html',2,'html-emphasis',{
 title:'Change the emphasis of a sentence',short:'Stress emphasis',requires:['p','nesting'],introduces:['em'],
 intro:'Emphasis can change the way a sentence sounds. The em element marks a word you would stress when speaking.',
 explain:'Browsers usually draw em text in italics. Use it for stress, rather than simply to decorate a word. It nests inside a paragraph the same way strong does.',
 html:'<p>I said we should draw <em>today</em>.</p>',guide:[['<em>...</em>','Stress these words when reading the sentence aloud.']],
 task:'Move em from today to draw. Read both versions aloud.',hint:'Remove the first pair of em tags, keeping the word today. Put a matching pair around draw.',predict:'How does stressing today differ from stressing draw?',expected:'One italicized word inside a plain paragraph.',
 notice:'What changes in the meaning when the stressed word changes?',change:{label:'Stress a different word',file:'html',from:'draw <em>today</em>',to:'<em>draw</em> today'}
});
addLesson('html',2,'html-list',{
 title:'Make a list of things',short:'Unordered lists',requires:['nesting'],introduces:['ul','li'],
 intro:'A shopping list has items, not separate little essays. Use a list element to describe that relationship.',
 explain:'ul holds an unordered list. Each li is one list item inside it. Close each li before starting the next. The indentation is for your reading; the tags tell the browser what belongs where.',
 html:'<ul>\n  <li>A pencil</li>\n  <li>Some paper</li>\n</ul>',guide:[['<ul>...</ul>','The whole unordered list.'],['<li>...</li>','One item in that list.'],['Two spaces before li','Indentation helps people see the nesting.']],
 task:'Add a third item. Then put your favorite item first.',hint:'Add a complete <li>...</li> before </ul>, so it stays inside the list.',predict:'Will changing the item order change the bullet style?',expected:'A list with a bullet beside each item.',
 notice:'Why is a list useful here instead of one long paragraph?',change:{label:'Add one more item',file:'html',from:'</ul>',to:'  <li>A curious question</li>\n</ul>'}
});
addLesson('html',2,'html-numbered-list',{
 title:'Put steps in order',short:'Ordered lists',requires:['ul','li'],introduces:['ol'],
 intro:'Some lists need an order. An ordered list numbers its items for you.',
 explain:'ol is the container for an ordered list. Its items still use li. The browser supplies the numbers, so you do not type 1, 2, and 3 into the text.',
 html:'<ol>\n  <li>Open your sketchbook.</li>\n  <li>Draw one object.</li>\n  <li>Share your drawing.</li>\n</ol>',guide:[['<ol>...</ol>','A list whose order matters.'],['li','The same list-item element you already know.']],
 task:'Add a new step between the first and second items. Watch the numbers update.',hint:'Insert a complete li line. Let the browser handle the numbering.',predict:'What will happen to the numbers after the inserted step?',expected:'A numbered list in the same order as the li elements.',
 notice:'Would reversing these steps still make sense?',change:{label:'Insert a new step',file:'html',from:'  <li>Draw one object.</li>',to:'  <li>Choose a pencil.</li>\n  <li>Draw one object.</li>'}
});
addLesson('html',3,'html-attributes',{
 title:'Give an element extra information',short:'Your first attribute',requires:['p'],introduces:['attribute','title-attribute'],
 intro:'An attribute gives an element extra information. It lives inside the opening tag, after the tag name.',
 explain:'title="An extra note" is an attribute. title is the name; the quoted text is its value. A mouse hover may show this note as a tooltip. It is not a replacement for visible instructions or an accessible label.',
 html:'<p title="An extra note">Move your pointer over this sentence.</p>',guide:[['title','The attribute’s name.'],['=','Connect the name to its value.'],['"An extra note"','The value, inside quotation marks.'],['<p title="...">','Put the attribute in the opening tag. The closing tag remains </p>.']],
 task:'Change the title value. If you have a mouse, hover over the paragraph to read it. Keep the visible sentence useful on its own.',hint:'Edit the text between the quotation marks, not the word title. On a phone, the tooltip may not appear.',predict:'Will the title value become another visible paragraph?',expected:'The same visible sentence. On many desktop browsers, hovering reveals the extra note.',
 notice:'Which information should stay visible rather than depend on hovering?',change:{label:'Change the extra note',file:'html',from:'An extra note',to:'This is an attribute value'}
});
addLesson('html',3,'html-link',{
 title:'Make an ordinary link',short:'Links and destinations',requires:['attribute'],introduces:['a','href','url'],
 intro:'A link has a clickable label and a destination. Those are two different things.',
 explain:'The a element makes a link. Its href attribute holds the destination URL, or web address. The text between <a> and </a> is the label someone clicks. Changing the label does not change the destination.',
 html:'<a href="https://example.com">Visit Example</a>',guide:[['<a>...</a>','A link element.'],['href="https://example.com"','The web address the link points to.'],['Visit Example','The clickable label. This is not the address.']],
 task:'Change only the label to Read the example website. Leave the destination unchanged. Then identify which part you would edit to point somewhere else.',hint:'href stays inside the opening tag. The label stays between the tags. External navigation is disabled in this preview; clicking reports the destination. The downloaded page uses ordinary links.',predict:'Does changing Visit Example change where the link goes?',expected:'One underlined link. Its label changes when you edit the words between the tags.',
 notice:'Does your label tell someone where the link leads?',change:{label:'Change just the label',file:'html',from:'Visit Example',to:'Read the example website'}
});
addLesson('html',3,'html-id',{
 title:'Give one element a name tag',short:'An ID is a name',requires:['attribute','h2'],introduces:['id'],
 intro:'An id gives one element a unique name within the page. Giving it a name does not make it into a link.',
 explain:'id="meeting" names this heading meeting. Use that ID only once on this page. No # is needed in the id value. In the next exercise, a link will use that name as its destination.',
 html:'<h2 id="meeting">When we meet</h2>\n<p>Friday at seven.</p>',guide:[['id="meeting"','Give this heading the unique name meeting.'],['When we meet','The heading’s visible text. It can differ from the ID.']],
 task:'Change the ID from meeting to schedule. Leave the visible heading unchanged.',hint:'Edit the quoted value after id=. The preview should look the same: an ID is not a styling instruction.',predict:'Will a different ID change the visible heading?',expected:'A heading and paragraph. Renaming the ID should not change how they look.',
 notice:'Can you point to the visible text and the separate name tag in the code?',change:{label:'Rename the element',file:'html',from:'id="meeting"',to:'id="schedule"'}
});
addLesson('html',3,'html-anchor',{
 title:'Link to a place on this page',short:'Connect href and id',requires:['id','a','href','h1','h2','p'],introduces:['fragment'],minutes:7,
 intro:'Now connect two things you already know: a link and an element’s ID. The # means the destination is a named place on this page.',
 explain:'href="#meeting" points to id="meeting". The destination name must match exactly. The # goes in href, not in id. There is no hidden website or separate file called meeting.',
 html:'<h1>Our drawing day</h1>\n<a href="#meeting">Jump to the meeting time</a>\n<p>First, we will choose something to draw.</p>\n<p>We can draw things from the kitchen.</p>\n<p>A cup is a good place to start.</p>\n<p>Try looking at its shape.</p>\n<p>Notice how the handle joins the body.</p>\n<p>Use more than one page if you like.</p>\n<p>Take a break when you need one.</p>\n<p>Then show someone what you noticed.</p>\n<p>Start with a cup you use every day.</p>\n<p>Look at its outline before you draw.</p>\n<p>Notice the space inside the handle.</p>\n<p>Try drawing that space on its own.</p>\n<p>You can use a light line first.</p>\n<p>You can change your mind as you go.</p>\n<p>An imperfect line is still a useful observation.</p>\n<p>Try looking more than drawing.</p>\n<p>Turn the cup and look again.</p>\n<p>The same object can show a different shape.</p>\n<p>A shadow is another shape to notice.</p>\n<p>Try drawing it without naming it.</p>\n<p>You can use another sheet of paper.</p>\n<p>You do not have to finish every drawing.</p>\n<p>Write down one thing you noticed.</p>\n<p>Share that observation with a friend.</p>\n<p>Ask what your friend noticed too.</p>\n<p>You may have looked at different details.</p>\n<p>There is room for both observations.</p>\n<p>Keep the drawing if you like.</p>\n<p>Put the pencil down for a moment.</p>\n<p>The meeting time is just below these notes.</p>\n<h2 id="meeting">Meeting time</h2>\n<p>Friday at seven.</p>',
 guide:[['href="#meeting"','Directions to the element named meeting on this page.'],['id="meeting"','The destination’s name tag.'],['#','A marker for a place within the page, also called a fragment.']],
 task:'Click the link. Then rename both meeting values to time and click again. Keep the # only in href.',hint:'Change href="#meeting" to href="#time", and id="meeting" to id="time". The repeated paragraphs only create scrolling space; the link and ID are the parts to edit. If the whole page already fits, no scrolling is needed.',predict:'What would happen if you renamed only one of the two values?',expected:'Clicking the link scrolls the preview toward the Meeting time heading.',
 notice:'Which part is the instruction to go somewhere, and which part names that place?',change:{label:'Rename both matching values',file:'html',from:'href="#meeting"',to:'href="#time"',replacements:[['href="#meeting"','href="#time"'],['id="meeting"','id="time"']]}
});
addLesson('html',4,'html-image',{
 title:'Show a picture and describe it',short:'Images, src, and alt',requires:['attribute'],introduces:['img','src','alt'],minutes:7,
 intro:'An image element points to a picture file. It also needs useful text for someone who cannot see that picture.',
 explain:'img is a void element: it has no content between tags and no </img>. src gives the picture’s location. alt describes the meaningful content of the picture. This workspace supplies two simple image files to practice with.',
 html:'<img src="/assets/cup.svg" alt="A coral cup with a handle">',guide:[['<img>','Place an image. No closing img tag is needed.'],['src="/assets/cup.svg"','Use the picture file called cup.svg inside the assets folder.'],['alt="A coral cup with a handle"','Describe what the picture conveys. It is not a visible caption.']],
 task:'Change cup.svg to leaf.svg. Rewrite the alt text to describe the new image.',hint:'Keep /assets/ at the start of the path. The other picture is a green leaf.',predict:'Which attribute changes the picture, and which changes its text alternative?',expected:'A small coral cup. Changing the file to leaf.svg shows a leaf instead.',
 notice:'Would the alt description still be accurate if the picture did not load?',change:{label:'Try the other picture',file:'html',from:'src="/assets/cup.svg" alt="A coral cup with a handle"',to:'src="/assets/leaf.svg" alt="A green leaf with a dark stem"'}
});
addLesson('html',4,'html-button',{
 title:'Add a button',short:'A control is not a link',requires:['p'],introduces:['button'],
 intro:'A button is a control someone can activate. It does not automatically know what action to perform.',
 explain:'Use button for an action, and a for a destination. This button is outside a form and has no JavaScript attached, so clicking it will not change the page. That is expected. We will attach an action in the JavaScript book.',
 html:'<p>A small invitation</p>\n<button>Open the invitation</button>',guide:[['<button>...</button>','A native button control. Its content is its label.']],
 task:'Give the button a clearer action label of your own. Use Tab to focus it, then Enter or Space to activate it.',hint:'Change the words between the button tags. No href is needed: this is not a link.',predict:'Will changing the label create an action by itself?',expected:'A paragraph and a button. The button can receive focus but has no attached action yet.',
 notice:'What would someone expect after reading your button label?',change:{label:'Try a different action label',file:'html',from:'Open the invitation',to:'Show the meeting details'}
});
addLesson('html',4,'html-input',{
 title:'Label a place to type',short:'A text input',requires:['id','attribute'],introduces:['label','for','input','type'],minutes:7,
 intro:'A text input gives someone a place to type. A visible label tells them what belongs there.',
 explain:'input is another void element, so it has no closing tag. type="text" requests a text field. The label’s for value matches the input’s id. This connection lets clicking the label focus the field.',
 html:'<label for="name">Your name</label>\n<input id="name" type="text">',guide:[['<label>...</label>','Visible words describing the field.'],['for="name"','Connect this label to the element with id="name".'],['<input id="name" type="text">','A text field with the unique name name.']],
 task:'Click the label, then type your name. Change both name attribute values to visitor and check that clicking the label still focuses the field.',hint:'for and id must match, just as href and id had to match for a page link. There is no # in for.',predict:'What does clicking the label do when the two names match?',expected:'A labeled field that accepts text. It does not submit or save that text anywhere.',
 notice:'How does the label help someone who cannot guess what the field is for?',change:{label:'Change the visible label',file:'html',from:'Your name',to:'What should we call you?'}
});
addLesson('html',4,'html-details',{
 title:'Hide and reveal extra information',short:'Details and summary',requires:['p','nesting'],introduces:['details','summary'],
 intro:'HTML has a built-in disclosure control. You can open and close it without writing any JavaScript.',
 explain:'details holds the whole disclosure. Its first summary is the clickable label. Content after the summary is shown when the disclosure is open. The element name details is unrelated to an ID named details.',
 html:'<details>\n  <summary>What should I bring?</summary>\n  <p>A pencil and some paper.</p>\n</details>',guide:[['<details>...</details>','The whole expandable disclosure.'],['<summary>...</summary>','Its always-visible label.'],['The paragraph after summary','The information that is revealed when opened.']],
 task:'Open and close the disclosure. Rewrite the question and its answer.',hint:'The summary and paragraph stay inside details. You do not need href or an ID to make this work.',predict:'Which words will be visible while the disclosure is closed?',expected:'A question that expands to reveal a paragraph.',
 notice:'Can someone guess what information they will find from the summary alone?',change:{label:'Try another question',file:'html',from:'What should I bring?',to:'Do I need drawing experience?'}
});
addLesson('html',5,'html-group',{
 title:'Put related elements in a group',short:'A neutral container',requires:['p','h2','nesting'],introduces:['div'],
 intro:'Sometimes several elements need a shared container. A div groups them without adding a special meaning of its own.',
 explain:'div is a generic group. It can contain a heading and paragraphs. It does not automatically add a border, color, or layout. The indentation helps you see what belongs inside it.',
 html:'<div>\n  <h2>Our first meeting</h2>\n  <p>Friday at seven.</p>\n</div>',guide:[['<div>...</div>','A neutral group of elements.'],['The indented elements','The children inside this group.']],
 task:'Add a second paragraph inside the div. Then add another paragraph after </div>, outside the group.',hint:'Look for the closing </div>. It separates the inside of the group from the outside.',predict:'Will a div draw a visible box around its contents by default?',expected:'A heading and paragraph. The group itself has no visible border.',
 notice:'Can you identify which elements belong to the group by reading the tags?',change:{label:'Add a child paragraph',file:'html',from:'</div>',to:'  <p>Bring one unfinished idea.</p>\n</div>'}
});
addLesson('html',5,'html-regions',{
 title:'Name the main part and its sections',short:'Meaningful page regions',requires:['h1','h2','p','nesting'],introduces:['main','section'],
 intro:'Some containers tell us what their content means. main identifies the page’s main content. section groups a distinct topic, usually with a heading.',
 explain:'Use one main for this page. Put related sections inside it. A section is not a generic styling box: give it a real topic. Its heading makes that topic clear.',
 html:'<main>\n  <h1>The drawing club</h1>\n  <section>\n    <h2>When we meet</h2>\n    <p>Friday at seven.</p>\n  </section>\n</main>',guide:[['<main>...</main>','The main content of the page.'],['<section>...</section>','A distinct topic within that content.'],['The h2 inside section','A heading that names the topic.']],
 task:'Add a second section inside main, with an h2 and a paragraph about what to bring.',hint:'Close the first section before opening another. Both sections belong before </main>.',predict:'Will the second section need another main?',expected:'A main heading with one smaller topic. Your edit adds another topic at the same level.',
 notice:'How is a meaningful section different from a neutral div?',change:{label:'Add a second topic',file:'html',from:'</main>',to:'  <section>\n    <h2>What to bring</h2>\n    <p>A pencil and some paper.</p>\n  </section>\n</main>'}
});
addLesson('html',5,'html-document',{
 title:'See the whole HTML document',short:'The document around your content',requires:['h1','p','attribute','nesting'],introduces:['doctype','html','lang','head','title','body'],document:true,minutes:8,
 intro:'Until now, the workspace supplied a blank document around your content. This exercise shows that outer structure for the first time.',
 explain:'A complete document starts with a doctype. html contains the document. head holds information about it, such as its title. body holds the content people see. The language attribute describes the language of that content.',
 html:'<!doctype html>\n<html lang="en">\n  <head>\n    <title>My drawing club</title>\n  </head>\n  <body>\n    <h1>My drawing club</h1>\n    <p>A place to draw together.</p>\n  </body>\n</html>',guide:[['<!doctype html>','Tell the browser to use modern HTML. This declaration has no closing tag.'],['<html lang="en">','The document’s outer element. en means its content is in English.'],['<head>...</head>','Information about the document, rather than its visible page content.'],['<title>...</title>','The document name, normally shown in a browser tab.'],['<body>...</body>','The visible page content you have been writing in earlier exercises.']],
 task:'Change only the title, then only the h1. Compare their jobs. Download the HTML and open it in a browser to see the title on its own tab.',hint:'The embedded preview has no separate browser tab, so its title is not drawn inside the page. That is expected.',predict:'Will a title inside head appear as another heading on the page?',expected:'The h1 and paragraph appear in the page. The title names the document, outside the visible page content.',
 notice:'Which part describes the document, and which part contains its visible content?',change:{label:'Change the document title',file:'html',from:'<title>My drawing club</title>',to:'<title>A first page by me</title>'}
});
addLesson('html',5,'html-project',{
 title:'Make a plain page of your own',short:'HTML practice project',requires:['main','section','h1','h2','p','ul','li','a','href'],introduces:[],minutes:15,
 intro:'Bring the HTML ideas together. Make a clear page for a club, a gathering, or something you would like to share. Leave styling for the CSS book.',
 explain:'Choose elements for the jobs they do: one main heading, sections for topics, a list for related items, and a link with an honest label. Every element in this starter has appeared earlier.',
 html:'<main>\n  <h1>The drawing club</h1>\n  <p>Make something small, together.</p>\n  <section>\n    <h2>What to bring</h2>\n    <ul>\n      <li>A pencil</li>\n      <li>Some paper</li>\n    </ul>\n  </section>\n  <section>\n    <h2>Find out more</h2>\n    <p>We meet on Friday at seven.</p>\n    <a href="https://example.com">Visit our example website</a>\n  </section>\n</main>',
 guide:[['No new tags','Use what you have already learned.'],['The starter structure','Replace the topic and words. Keep only the sections your page needs.']],
 task:'Change the topic, heading, paragraphs, list, and link label. Ask someone to read it. Check whether they can find the main point and the next action.',hint:'You can add a picture, input, or disclosure if it helps, but use the earlier exercise to check its tags and attributes.',predict:'Can this page be useful before adding any CSS?',expected:'A simple, readable page using the browser’s default styles.',
 notice:'Does the structure make the content easier to understand?',change:{label:'Try a different gathering',file:'html',from:'The drawing club',to:'The Sunday book swap'}
});
