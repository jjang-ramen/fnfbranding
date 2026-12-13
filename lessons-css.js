'use strict';
addLesson('css',1,'css-first-rule',{
 title:'Change one color with one rule',short:'Your first CSS rule',introduces:['rule','selector','color'],
 intro:'CSS changes the appearance of HTML. Start with one paragraph and one rule. The HTML tab holds the paragraph; the CSS tab holds its styling.',
 explain:'Read p { color: blue; } as: find paragraph elements, then make their text blue. The selector is p. Inside the braces, color is the property and blue is its value. A colon separates the property and value; a semicolon ends the declaration.',
 html:'<p>Hello, CSS.</p>',css:'p {\n  color: blue;\n}',
 guide:[['p','Select paragraph elements.'],['{ and }','Contain this rule’s declarations.'],['color','The property that controls text color.'],[': blue;','Give it the value blue, then end the declaration.']],
 task:'Replace blue with red. Keep the punctuation. Look at the HTML tab to see which paragraph the rule selects.',hint:'Red is a named CSS color, so write red without quotation marks.',predict:'Will this change the words or their color?',expected:'A blue paragraph. Changing the value to red makes its text red.',notice:'Which word chooses the element, and which word chooses the color?',change:{label:'Try red text',file:'css',from:'blue',to:'red'}
});
addLesson('css',1,'css-selectors',{
 title:'Choose which element to style',short:'Element selectors',requires:['rule','selector','color'],introduces:[],
 intro:'A selector tells CSS which elements should receive a rule. Different elements can have different rules.',
 explain:'h1 selects main headings. p selects paragraphs. These are the HTML element names you already learned. Each rule has its own braces and declarations.',
 html:'<h1>Our little club</h1>\n<p>Everyone is welcome.</p>',css:'h1 {\n  color: blue;\n}\n\np {\n  color: green;\n}',guide:[['h1','Select the h1 element, not its words.'],['p','Select the paragraph separately.']],
 task:'Make only the heading red. Leave the paragraph green. Then swap the two color values.',hint:'Edit the declaration inside the h1 rule to affect the heading.',predict:'Would changing p to h1 make that rule affect the paragraph?',expected:'A blue heading and a green paragraph before you edit.',notice:'Can you predict which part of the page will change before running an edit?',change:{label:'Make only the heading red',file:'css',from:'color: blue;',to:'color: red;'}
});
addLesson('css',1,'css-background',{
 title:'Give the page a background',short:'The page surface',requires:['selector','color'],introduces:['background-color'],
 intro:'Text color and background color do different jobs. A readable page needs a useful relationship between them.',
 explain:'body is the HTML element around the visible content. Its background-color paints the page surface. color sets the text color. These are two declarations inside the same body rule.',
 html:'<h1>Come draw with us</h1>\n<p>Bring a pencil.</p>',css:'body {\n  background-color: navy;\n  color: white;\n}',guide:[['body','Select the visible page’s outer element.'],['background-color: navy;','Paint its background navy.'],['color: white;','Set its text to white.']],
 task:'Try black instead of navy. Then try a white background and black text.',hint:'Change both properties when switching to a light background. White text on white disappears.',predict:'Which declaration changes the surface behind the text?',expected:'Light text on a navy page.',notice:'Can you comfortably read both the heading and the paragraph?',change:{label:'Try a black background',file:'css',from:'background-color: navy;',to:'background-color: black;'}
});
addLesson('css',1,'css-color-practice',{
 title:'Practice matching a selector to a color',short:'Color practice',requires:['color','background-color','selector'],introduces:[],
 intro:'Use the first three exercises together. Choose one page background and separate colors for two kinds of text.',
 explain:'The body background sits behind the content. The h1 rule targets the heading, while the p rule targets paragraphs. This example adds no new CSS syntax.',
 html:'<h1>A small invitation</h1>\n<p>Friday at seven.</p>\n<p>Bring one idea.</p>',css:'body {\n  background-color: white;\n}\n\nh1 {\n  color: navy;\n}\n\np {\n  color: black;\n}',guide:[['Three familiar selectors','body, h1, and p each have a separate job.'],['Both paragraphs','The p rule affects every p on this page.']],
 task:'Choose a new heading color. Keep both paragraphs easy to read. Add a third paragraph in the HTML tab and see whether it gets the same rule.',hint:'Use named colors such as black, navy, green, red, and white. No hex codes are needed.',predict:'Will a new paragraph use the existing p rule?',expected:'A navy heading and two black paragraphs on white.',notice:'Does the heading stand out without making the information harder to read?',change:{label:'Try a green heading',file:'css',from:'color: navy;',to:'color: green;'}
});
addLesson('css',2,'css-font-family',{
 title:'Choose a typeface family',short:'Font family',requires:['rule'],introduces:['font-family'],
 intro:'A typeface changes the forms of the letters. Start with two built-in categories, so there are no font files to install.',
 explain:'font-family chooses the typeface. serif asks the browser for a serif font; sans-serif asks for a font without serifs. These are generic family names. The exact fonts depend on the device.',
 html:'<h1>The drawing club</h1>\n<p>A place to try something.</p>',css:'body {\n  font-family: serif;\n}',guide:[['font-family','The typeface property.'],['serif','A generic family with small finishing strokes on many letters.'],['sans-serif','A generic family without those serifs.']],
 task:'Change serif to sans-serif. Compare the shapes of the letters in the same words.',hint:'The hyphen in sans-serif is part of the value. No quotation marks are needed for these generic names.',predict:'Will a new font family change the words?',expected:'The browser’s serif typeface, then its sans-serif typeface after your edit.',notice:'Which visible differences can you describe without calling one better?',change:{label:'Try sans-serif',file:'css',from:'font-family: serif;',to:'font-family: sans-serif;'}
});
addLesson('css',2,'css-font-size',{
 title:'Set a text size',short:'Numbers and pixels',requires:['rule'],introduces:['font-size','px'],
 intro:'Many CSS values combine a number and a unit. px is the pixel unit. Keep the number and the unit together.',
 explain:'font-size: 24px sets the paragraph’s text size to 24 CSS pixels. Changing this value does not change the HTML paragraph into a heading.',
 html:'<p>Small changes are worth noticing.</p>',css:'p {\n  font-size: 24px;\n}',guide:[['font-size','The size of the text.'],['24px','A number followed immediately by its unit.']],
 task:'Try 16px, then 32px. Compare how many words fit on one line.',hint:'Write 32px, not 32 px. Keep the semicolon after the value.',predict:'What might happen to line breaks when the text gets larger?',expected:'A paragraph set at 24 pixels.',notice:'At what size does this sentence become comfortable to read?',change:{label:'Try larger type',file:'css',from:'24px',to:'32px'}
});
addLesson('css',2,'css-font-weight',{
 title:'Change the weight of the letters',short:'Font weight',requires:['rule'],introduces:['font-weight'],
 intro:'Weight changes how heavy the letterforms appear. It is separate from the size of the text.',
 explain:'font-weight can use the values normal and bold. This is a visual choice. HTML strong still describes importance, even when CSS changes its appearance.',
 html:'<p>There is room for your idea.</p>',css:'p {\n  font-weight: normal;\n}',guide:[['font-weight','Control the heaviness of the letterforms.'],['normal and bold','Two keyword values for this exercise.']],
 task:'Change normal to bold. Keep the HTML and text size unchanged.',hint:'This rule selects p, so its weight changes even though you did not use a strong element.',predict:'Will bold necessarily make the text taller?',expected:'A normal-weight paragraph before your edit.',notice:'How does a heavier weight affect where your eye goes?',change:{label:'Try bold text',file:'css',from:'normal',to:'bold'}
});
addLesson('css',2,'css-line-height',{
 title:'Make several lines easier to read',short:'Line height',requires:['font-size','px'],introduces:['line-height'],
 intro:'When text wraps, the distance between lines matters. Line height controls the height of each line’s space.',
 explain:'A unitless line-height is a multiplier of the text’s font size. With 20px text, line-height: 1.5 gives each line a 30px-high line box. The letter size stays 20px.',
 html:'<p>We meet to draw, look closely, and share unfinished ideas. You do not need to be good at drawing to begin.</p>',css:'p {\n  font-size: 20px;\n  line-height: 1;\n}',guide:[['line-height: 1;','Use one times the font size for each line’s space.'],['line-height: 1.5;','Use one and a half times the font size. No unit is needed for this multiplier.']],
 task:'Change 1 to 1.5. If the paragraph fits on one line, narrow the preview using Phone.',hint:'Change only the line-height value. A larger font-size would change a different thing.',predict:'Will line-height make the letters themselves larger?',expected:'A paragraph with tight line spacing. Larger line-height separates its lines.',notice:'Which setting makes it easier to find the beginning of the next line?',change:{label:'Add space between lines',file:'css',from:'line-height: 1;',to:'line-height: 1.5;'}
});
addLesson('css',3,'css-margin',{
 title:'Put space outside an element',short:'Margin',requires:['px','background-color'],introduces:['margin'],
 intro:'Margin is space outside an element’s box. A colored background makes that space easier to notice.',
 explain:'margin: 40px puts 40 pixels outside all four sides of each paragraph. The margin is not painted with the paragraph’s background. Zero removes the margin for this rule.',
 html:'<p>One idea.</p>\n<p>Another idea.</p>',css:'p {\n  background-color: lightyellow;\n  margin: 0;\n}',guide:[['margin','Space outside the paragraph’s box.'],['0','No margin. Zero does not need a unit.'],['40px','The same amount on all four sides in this shorthand.']],
 task:'Change the margin from 0 to 40px. Look at the space outside the yellow areas.',hint:'The background belongs to the paragraph. The unpainted space around it is outside the box.',predict:'Will increasing margin make the yellow area around the letters bigger?',expected:'Two yellow paragraphs with their margins removed. Your edit adds space outside them.',notice:'Which colored edges help you tell inside space from outside space?',change:{label:'Add outside space',file:'css',from:'margin: 0;',to:'margin: 40px;'}
});
addLesson('css',3,'css-padding',{
 title:'Put space inside an element',short:'Padding',requires:['px','background-color','margin'],introduces:['padding'],
 intro:'Padding is space inside the box, between the content and its edge. Compare it with the margin you just tried.',
 explain:'padding: 30px adds 30 pixels inside all four sides. The background extends through the padding. The margin in this example stays unchanged.',
 html:'<p>An idea needs a little room.</p>',css:'p {\n  background-color: lightblue;\n  margin: 20px;\n  padding: 0;\n}',guide:[['padding','Space inside the element’s box.'],['margin: 20px;','Keep this outside space unchanged while testing padding.']],
 task:'Change padding from 0 to 30px. Then compare changing margin instead.',hint:'A one-value padding declaration applies to all four sides, just like a one-value margin declaration.',predict:'Which change will add more blue space around the text?',expected:'A blue paragraph with outside space but no added inside space.',notice:'Can you explain margin and padding without using the same definition?',change:{label:'Add inside space',file:'css',from:'padding: 0;',to:'padding: 30px;'}
});
addLesson('css',3,'css-border',{
 title:'Draw the edge of the box',short:'Borders',requires:['px','padding','color'],introduces:['border'],
 intro:'A border makes the edge of an element visible. The padding sits inside it; the margin sits outside it.',
 explain:'border is a shorthand with three values here: width, style, and color. 2px solid black means a two-pixel-wide, continuous, black border.',
 html:'<p>A small framed idea.</p>',css:'p {\n  padding: 20px;\n  border: 2px solid black;\n}',guide:[['2px','The border’s thickness.'],['solid','A continuous line rather than dots or dashes.'],['black','The border’s color.']],
 task:'Change 2px to 6px. Then try red instead of black.',hint:'Keep solid between the width and color. Change one value at a time.',predict:'Will a thicker border change the words?',expected:'A paragraph with a thin border and padding inside it.',notice:'Where is the padding relative to the border?',change:{label:'Try a thicker border',file:'css',from:'2px solid black',to:'6px solid black'}
});
addLesson('css',3,'css-width',{
 title:'Choose a box’s content width',short:'Width',requires:['px','border'],introduces:['width'],
 intro:'Width controls how far a box’s content area stretches. Start with a fixed pixel value and watch text wrap.',
 explain:'The browser’s default content-box sizing makes width refer to the content area. Borders and padding, if present, add to that width. We will change that sizing model in a later exercise.',
 html:'<p>A small space can hold a surprisingly long thought.</p>',css:'p {\n  width: 160px;\n  border: 2px solid black;\n}',guide:[['width: 160px;','Give the content area a width of 160 pixels.'],['The border','Sits around that area, rather than being included in its 160 pixels by default.']],
 task:'Try 240px, then 100px. Watch the paragraph’s line breaks.',hint:'A smaller width gives each line less room. The text size is unchanged.',predict:'Which width will produce more lines?',expected:'A narrow bordered paragraph.',notice:'What changes when the width changes, and what stays the same?',change:{label:'Try a wider content area',file:'css',from:'160px',to:'240px'}
});
addLesson('css',4,'css-class',{
 title:'Select one group of elements',short:'Classes and the dot',requires:['selector','color'],introduces:['class','class-selector'],minutes:7,
 intro:'An element selector affects all matching tags. A class lets you name a group and style only the elements in that group.',
 explain:'In HTML, class="note" adds the class name note. In CSS, .note selects that class. The dot belongs in the CSS selector, not in the HTML attribute value. Several elements can share a class.',
 html:'<p class="note">Bring your own pencil.</p>\n<p>We have some spare paper.</p>',css:'.note {\n  color: red;\n}',guide:[['class="note"','Add the class name note to this HTML element.'],['.note','Select HTML elements with that class.'],['The dot','Means a class selector here. It is not part of the class name.']],
 task:'Add class="note" to the second paragraph. Then change the class color.',hint:'The attribute goes in the second paragraph’s opening tag: <p class="note">.',predict:'Will the unclassified paragraph become red before your edit?',expected:'Only the paragraph with class="note" is red.',notice:'How is a shared class different from a unique HTML ID?',change:{label:'Change the note color',file:'css',from:'color: red;',to:'color: blue;'}
});
addLesson('css',4,'css-cascade',{
 title:'See which matching rule wins',short:'The cascade',requires:['rule','selector','color'],introduces:['source-order'],
 intro:'A page can have more than one rule for the same element. When otherwise equally ranked declarations conflict, later ones win.',
 explain:'Both rules here use exactly the same selector and property, so the later color declaration wins. This is a simple case of the cascade. It does not mean the last rule always wins against every other kind of selector.',
 html:'<p>Which color will I be?</p>',css:'p {\n  color: blue;\n}\n\np {\n  color: red;\n}',guide:[['Two p rules','Both select the same paragraph.'],['The later color declaration','Wins in this equal-selector example.']],
 task:'Predict the color. Then swap the positions of the two rules without changing their values.',hint:'Move a whole rule, including its selector and braces. Do not leave a declaration outside the braces.',predict:'Which color will appear before you swap the rules?',expected:'A red paragraph, because the red declaration comes later.',notice:'Why was it useful to compare rules with exactly the same selector first?',change:{label:'Change the winning value',file:'css',from:'color: red;',to:'color: green;'}
});
addLesson('css',4,'css-inheritance',{
 title:'Let text inherit a value',short:'Parents and children',requires:['color','selector'],introduces:['inheritance'],
 intro:'Some properties pass from a parent element to its children. Text color is one of them.',
 explain:'body contains the visible content. Its color is inherited by the h1 and p here. A more direct p color declaration gives the paragraph its own value instead. Not every CSS property inherits; borders, for example, do not.',
 html:'<h1>Our little club</h1>\n<p>We draw together.</p>',css:'body {\n  color: green;\n}\n\np {\n  color: blue;\n}',guide:[['body color','A text color that children can inherit.'],['p color','A value set directly on the paragraph.']],
 task:'Change the body color. Check which text follows it and which text keeps its own color.',hint:'The heading has no separate color rule. The paragraph does.',predict:'Will changing the body color change both lines?',expected:'A green heading and a blue paragraph.',notice:'Which value came from a parent, and which was set on the element itself?',change:{label:'Change the inherited color',file:'css',from:'color: green;',to:'color: red;'}
});
addLesson('css',4,'css-box-sizing',{
 title:'Decide what width includes',short:'Border-box sizing',requires:['width','padding','border'],introduces:['box-sizing'],minutes:7,
 intro:'You already know content, padding, and border. Now decide whether an assigned width includes all three.',
 explain:'content-box is the browser’s default: padding and border add to the specified width. border-box includes them inside the specified width instead. This changes sizing, not the border’s appearance.',
 html:'<p>A box with padding and a border.</p>',css:'p {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid black;\n  box-sizing: content-box;\n}',guide:[['content-box','200px content + 40px padding + 10px border = 250px across.'],['border-box','200px across in total, including padding and border.']],
 task:'Change content-box to border-box. Compare the outside width of the box.',hint:'There is 20px padding on each side and a 5px border on each side. Count both sides.',predict:'Which sizing model makes the outside width 200px?',expected:'A box that starts 250px wide in total, then becomes 200px wide with border-box.',notice:'Why can sizing be surprising when padding is added to a fixed width?',change:{label:'Include padding and border',file:'css',from:'content-box',to:'border-box'}
});
addLesson('css',5,'css-flex',{
 title:'Put a group’s children in a row',short:'A first flex layout',requires:['class','class-selector'],introduces:['display-flex'],
 intro:'Layout rules belong on a container. Flex can arrange that container’s direct children along a row.',
 explain:'display: flex turns .row into a flex container. Its two paragraph children become flex items. You do not need to add display: flex to each paragraph.',
 html:'<div class="row">\n  <p>Tea</p>\n  <p>Toast</p>\n</div>',css:'.row {\n  display: flex;\n}',guide:[['.row','The div container with class="row".'],['display: flex;','Arrange its direct children in a flex layout. The initial direction is a row.']],
 task:'Add a third paragraph inside the div. Then remove the display declaration and compare the arrangement.',hint:'The new paragraph belongs before </div>. Keep all items inside the same parent.',predict:'Where will a third paragraph appear in the flex layout?',expected:'Tea and Toast sit alongside each other rather than on separate rows.',notice:'Which element receives the layout rule: the parent or the individual items?',change:{label:'Try a normal block layout',file:'css',from:'display: flex;',to:'display: block;'},extraGuide:[['display: block;','Return this div to its usual block layout for this comparison.']],introduces:['display-flex','display-block']
});
addLesson('css',5,'css-gap',{
 title:'Separate the items in a layout',short:'Gaps between children',requires:['display-flex','padding','background-color'],introduces:['gap'],
 intro:'Gap adds space between items in a flex or grid layout. It does not add a frame of space around the whole container.',
 explain:'The gap declaration goes on the same parent as display: flex. The paragraph backgrounds and padding are familiar styling, included so the item edges are easy to see.',
 html:'<div class="row">\n  <p>Tea</p>\n  <p>Toast</p>\n  <p>Soup</p>\n</div>',css:'.row {\n  display: flex;\n  gap: 8px;\n}\n\np {\n  background-color: lightblue;\n  padding: 10px;\n}',guide:[['gap: 8px;','Eight pixels between neighboring flex items.'],['The p rule','Familiar background and padding to reveal each item’s edges.']],
 task:'Increase the gap to 24px. Leave the padding at 10px.',hint:'Gap is outside the blue items; padding is inside each blue item.',predict:'Will increasing gap make each blue item itself larger?',expected:'Three blue items separated by a small gap.',notice:'Can you tell which space comes from gap and which comes from padding?',change:{label:'Try a wider gap',file:'css',from:'gap: 8px;',to:'gap: 24px;'}
});
addLesson('css',5,'css-grid-fractions',{
 title:'Divide space between columns',short:'Grid and fr',requires:['class-selector','gap','padding','background-color'],introduces:['display-grid','grid-template-columns','fr'],minutes:8,
 intro:'Grid can arrange items into columns and rows. Start by telling it how to divide the available column space.',
 explain:'1fr means one share of the available space, after gaps. 1fr 1fr creates two equal flexible columns in this example. 2fr 1fr gives the first column two shares and the second one share. Content can also impose minimum sizes, so start with short words.',
 html:'<div class="grid">\n  <p>One</p>\n  <p>Two</p>\n  <p>Three</p>\n</div>',css:'.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n\np {\n  background-color: lightyellow;\n  padding: 10px;\n}',guide:[['display: grid;','Use grid layout for this container.'],['grid-template-columns','Describe the widths of its columns.'],['1fr 1fr','Two columns with one share each.'],['2fr 1fr','Two shares for the first; one for the second.']],
 task:'Change only the first 1fr to 2fr. Then change both columns to 2fr 2fr and compare.',hint:'Fractions are relative shares. Increasing both equally keeps the proportions equal. It does not create more page width.',predict:'Will 2fr 2fr look different from 1fr 1fr for these short items?',expected:'Two equal columns, with the third item on a new row.',notice:'Explain fr as shares of space, rather than a fixed number of pixels.',change:{label:'Give the first column two shares',file:'css',from:'1fr 1fr',to:'2fr 1fr'}
});
addLesson('css',5,'css-repeat',{
 title:'Write repeated columns more briefly',short:'Repeat without a surprise',requires:['grid-template-columns','fr','display-grid'],introduces:['repeat'],minutes:7,
 intro:'repeat is shorthand for repeating a column description. Its first number counts columns; the second part describes each one.',
 explain:'repeat(2, 1fr) means 1fr 1fr. repeat(3, 1fr) means 1fr 1fr 1fr. Changing the count changes the number of columns. Changing every equal share from 1fr to 2fr does not change their equal proportions.',
 html:'<div class="grid">\n  <p>One</p>\n  <p>Two</p>\n  <p>Three</p>\n</div>',css:'.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n\np {\n  background-color: lightblue;\n  padding: 10px;\n}',guide:[['repeat(2, 1fr)','Repeat a one-share column twice.'],['2','The number of columns in this repeated pattern.'],['1fr','The size description of each repeated column.']],
 task:'Change repeat(2, 1fr) to repeat(3, 1fr). Then test repeat(3, 2fr). Predict which edit changes the arrangement.',hint:'The comma separates the repeat count from the repeated column description.',predict:'Which number counts the columns?',expected:'Two columns initially, then three equal columns after the first edit.',notice:'Why does increasing every fr value equally leave the proportions unchanged?',change:{label:'Try three equal columns',file:'css',from:'repeat(2, 1fr)',to:'repeat(3, 1fr)'}
});
addLesson('css',6,'css-percent',{
 title:'Use a width that follows its container',short:'Percentage widths',requires:['width','background-color'],introduces:['percent'],
 intro:'A pixel width stays fixed. A percentage width responds to the width of the containing block.',
 explain:'For this ordinary paragraph, width: 50% means half of its containing block’s width. The available width changes when you switch the preview between Wide and Phone.',
 html:'<p>This paragraph takes half the available width.</p>',css:'p {\n  width: 50%;\n  background-color: lightyellow;\n}',guide:[['50%','Half of the containing block’s width in this example.'],['100%','All of that width.']],
 task:'Change 50% to 100%. Then return to 50% and switch between Wide and Phone.',hint:'The percentage is not half the entire computer screen. It follows the paragraph’s containing block inside the preview.',predict:'Will 50% always mean the same number of pixels?',expected:'A yellow paragraph occupying about half the preview’s content width.',notice:'How does relative sizing differ from a fixed 160px width?',change:{label:'Use the full available width',file:'css',from:'50%',to:'100%'}
});
addLesson('css',6,'css-media',{
 title:'Change the layout when space gets narrow',short:'Your first media query',requires:['display-grid','grid-template-columns','fr','gap','background-color','padding'],introduces:['media-query'],minutes:8,
 intro:'A media query applies rules only when a condition matches. Use one to change a two-column layout into a one-column layout.',
 explain:'@media (max-width: 420px) means: when this preview is 420 pixels wide or less, use the rules inside these braces too. The later matching .grid rule changes the columns to 1fr.',
 html:'<div class="grid">\n  <p>Make</p>\n  <p>Share</p>\n</div>',css:'.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n\np {\n  background-color: lightblue;\n  padding: 10px;\n}\n\n@media (max-width: 420px) {\n  .grid {\n    grid-template-columns: 1fr;\n  }\n}',guide:[['@media (...)','Start a conditional group of CSS rules.'],['max-width: 420px','Match preview widths up to and including 420 pixels.'],['The inner .grid rule','Use one column when that condition matches.'],['Two closing braces','One closes the .grid rule; the other closes the media group.']],
 task:'Compare Wide and Phone. Then change 420px to 600px. Use Focus preview if you need a wider area.',hint:'The query measures the preview, not the whole browser. A narrow browser can make both preview options match the condition.',predict:'At 375 pixels wide, should this example have one column or two?',expected:'Two columns above 420 pixels and one column at or below 420 pixels.',notice:'Why is changing a layout more useful than shrinking a desktop screenshot?',change:{label:'Move the breakpoint',file:'css',from:'420px',to:'600px'}
});
addLesson('css',6,'css-hover',{
 title:'Show a pointer state',short:'Hover',requires:['background-color','color','padding'],introduces:['hover'],
 intro:'A state selector can apply when someone interacts with an element. Hover responds to a pointing device over the element.',
 explain:'button:hover selects a button while a pointer is over it. The colon connects the element selector to its hover state. The ordinary button rule still provides its other styles.',
 html:'<button>Come draw with us</button>',css:'button {\n  background-color: navy;\n  color: white;\n  padding: 12px;\n}\n\nbutton:hover {\n  background-color: blue;\n}',guide:[['button:hover','Select the button in its hover state.'],['The second background-color','Override the usual background while hovered.']],
 task:'Move your pointer over the button. Change the hover color to green.',hint:'Touchscreens do not have a reliable hover interaction. The normal label must remain understandable without hovering. No click action is attached yet.',predict:'Which color appears when the pointer leaves the button?',expected:'A navy button that becomes blue while hovered on a pointer device.',notice:'Can someone understand the button without discovering its hover state?',change:{label:'Try a green hover state',file:'css',from:'background-color: blue;',to:'background-color: green;'}
});
addLesson('css',6,'css-focus',{
 title:'Make keyboard focus easy to see',short:'Focus-visible and outline',requires:['padding','border'],introduces:['focus-visible','outline'],
 intro:'People can move through controls with a keyboard. A visible focus indicator shows which control is ready to activate.',
 explain:'button:focus-visible targets a button when the browser decides focus should be visibly indicated, commonly after keyboard navigation. outline draws an indicator around it without taking up layout space.',
 html:'<button>First choice</button>\n<button>Second choice</button>',css:'button {\n  padding: 12px;\n}\n\nbutton:focus-visible {\n  outline: 3px solid red;\n}',guide:[['button:focus-visible','Style a button when keyboard focus needs an indicator.'],['outline: 3px solid red;','A red, three-pixel continuous outline. The value pattern is like border.']],
 task:'Click inside the preview, then use Tab to move between the buttons. Change the outline color or thickness.',hint:'Tab moves focus; Enter or Space activates a focused button. These example buttons have no JavaScript action. Keep a visible indicator rather than removing it.',predict:'Which button should have an indicator at a time?',expected:'A visible red outline when a button receives keyboard-visible focus.',notice:'Could you identify the focused control without using the pointer?',change:{label:'Try a thicker focus outline',file:'css',from:'3px solid red',to:'5px solid red'}
});
addLesson('css',6,'css-project',{
 title:'Style a small page with familiar rules',short:'CSS practice project',requires:['class-selector','font-family','font-size','line-height','margin','padding','display-grid','grid-template-columns','fr','gap','media-query','hover','focus-visible','outline'],introduces:[],minutes:18,
 intro:'Make a clear page for one small gathering. Use only the rules you have already tried. Choose what matters, then make it easy to read.',
 explain:'This starter combines type, spacing, classes, grid, a media query, and link states. There are no imported fonts, CSS resets, animations, or new layout functions hidden in it.',
 html:'<main>\n  <h1>The drawing club</h1>\n  <p>Make something small, together.</p>\n  <div class="topics">\n    <p class="topic">Bring a pencil.</p>\n    <p class="topic">Come on Friday.</p>\n  </div>\n  <a href="https://example.com">Read the example website</a>\n</main>',
 css:'body {\n  font-family: sans-serif;\n  background-color: white;\n  color: black;\n  padding: 20px;\n}\n\nh1 {\n  font-size: 36px;\n  color: navy;\n}\n\np {\n  line-height: 1.5;\n}\n\n.topics {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n}\n\n.topic {\n  background-color: lightyellow;\n  padding: 16px;\n}\n\na:hover {\n  color: green;\n}\n\na:focus-visible {\n  outline: 3px solid red;\n}\n\n@media (max-width: 420px) {\n  .topics {\n    grid-template-columns: 1fr;\n  }\n}',
 guide:[['A combination of familiar rules','Change one at a time and say what it affects.'],['.topics and .topic','Two class names: topics is on the container; topic is on each highlighted paragraph. Each uses the class selector you already learned.']],
 task:'Choose readable colors and type sizes. Adjust the spacing and column shares. Check Phone, and tab to the link. Explain one choice to someone else.',hint:'Use the earlier exercises as a reference. Keep your first version small. The CSS tab changes the form; the HTML tab changes the words.',predict:'Which rule would you change to give the first column more space?',expected:'A styled invitation with two highlighted topics that stack on a narrow preview.',notice:'Can you connect each style choice to something a visitor needs?',change:{label:'Change the heading color',file:'css',from:'color: navy;',to:'color: green;'}
});
