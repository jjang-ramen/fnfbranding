'use strict';
addLesson('javascript',1,'js-print',{
 title:'Print one message',short:'Your first instruction',introduces:['console.log','string','statement'],
 intro:'JavaScript follows instructions. Start with one instruction that prints a message in the Output panel. There is no HTML or CSS to read yet.',
 explain:'console.log is a built-in browser command for showing a value. The dot connects console to its log command. Parentheses hold what to print. Quotation marks mean the value is text, also called a string. A semicolon ends this instruction.',
 js:'console.log("Hello, world.");',guide:[['console.log','The browser’s print-to-console command. Our Output panel displays its messages.'],['("Hello, world.")','Put the value to print inside parentheses.'],['" and "','Mark the beginning and end of the text.'],[';','End this instruction.']],
 task:'Change Hello, world. to a short message of your own. Keep the quotation marks and punctuation.',hint:'Write your words between the quotation marks. Do not put another unescaped quotation mark inside that message yet.',predict:'Will the quotation marks themselves be printed?',expected:'Output shows Hello, world. The page preview is not needed for this exercise.',notice:'Can you identify the instruction and the value it prints?',change:{label:'Print another message',file:'js',from:'Hello, world.',to:'I made my first instruction.'}
});
addLesson('javascript',1,'js-numbers',{
 title:'Print a number instead of text',short:'Numbers and strings',requires:['console.log','string'],introduces:['number'],
 intro:'JavaScript distinguishes numbers from text. A number has no quotation marks around it.',
 explain:'7 is a number. "7" is a string containing the character 7. They can look alike when printed, but JavaScript can treat them differently in calculations. Each console.log call prints another line here.',
 js:'console.log(7);\nconsole.log("7");',guide:[['7','A numeric value.'],['"7"','A text value containing a digit.'],['Two console.log instructions','Print two values, in order.']],
 task:'Change the first value to 12 and the second to "twelve". Keep the first unquoted and the second quoted.',hint:'Words need quotation marks when they are string values. Numbers do not.',predict:'Can two different types of value look similar in plain output?',expected:'Two lines that both initially show 7.',notice:'Which difference is easier to see in the code than in the output?',change:{label:'Print a different number',file:'js',from:'console.log(7);',to:'console.log(12);'}
});
addLesson('javascript',1,'js-arithmetic',{
 title:'Ask JavaScript to calculate',short:'Arithmetic',requires:['console.log','number'],introduces:['arithmetic'],
 intro:'An expression can calculate a value before it is printed. Start with addition.',
 explain:'JavaScript evaluates 3 + 4, then gives the result to console.log. The math signs are operators: + adds, - subtracts, * multiplies, and / divides. This exercise uses only numbers.',
 js:'console.log(3 + 4);',guide:[['3 + 4','An expression that calculates a value.'],['+ - * /','Addition, subtraction, multiplication, and division.']],
 task:'Predict the result, then change + to *. Try 12 / 3 next.',hint:'Keep the calculation inside the console.log parentheses. Do not quote it, or it becomes text.',predict:'Will 3 * 4 produce the same result as 3 + 4?',expected:'One line showing 7 before you edit.',notice:'What is printed: the written expression or its calculated value?',change:{label:'Try multiplication',file:'js',from:'3 + 4',to:'3 * 4'}
});
addLesson('javascript',1,'js-join-text',{
 title:'Join two pieces of text',short:'The other job of plus',requires:['console.log','string','arithmetic'],introduces:['concatenation'],
 intro:'The + sign can join strings as well as add numbers. The kind of value matters.',
 explain:'"Hello, " + "Jun" joins two strings. Spaces inside quotation marks belong to the text. With 3 + 4, both values are numbers, so + adds. With "3" + "4", it joins text into "34". If one side is a string and the other is a number, + converts the number to text and joins them.',
 js:'console.log("Hello, " + "Jun");\nconsole.log(3 + 4);\nconsole.log("3" + "4");\nconsole.log("Count: " + 3);',guide:[['"Hello, " + "Jun"','Join two text values. Notice the space after the comma.'],['3 + 4','Add two numbers.'],['"3" + "4"','Join two strings that happen to contain digits.'],['"Count: " + 3','Join a string and a number. The number becomes text, producing Count: 3.']],
 task:'Replace Jun with your name. Predict all four lines before running. Try removing the space after the comma.',hint:'Spaces outside strings help format the code. A space you want to print belongs inside a string.',predict:'Which line prints 7, and which prints 34?',expected:'A greeting, then 7, then 34, then Count: 3.',notice:'Why is it useful to distinguish a numeric value from a string?',change:{label:'Greet everyone',file:'js',from:'"Jun"',to:'"everyone"'}
});
addLesson('javascript',2,'js-const',{
 title:'Give a value a name',short:'A first variable',requires:['console.log','string'],introduces:['const','variable'],
 intro:'A variable lets you refer to a value by a name. Start with a name that will not be reassigned.',
 explain:'const name = "Jun" creates a binding called name with the value "Jun". The equals sign assigns that value; it is not asking a question. Writing name later looks up its value. Do not put quotation marks around the variable name when you want that lookup.',
 js:'const name = "Jun";\nconsole.log(name);',guide:[['const','Declare a name that cannot be reassigned.'],['name','The variable’s name, chosen by us.'],['= "Jun"','Assign the string value to that name.'],['console.log(name)','Print the value referred to by name, not the literal word name.']],
 task:'Change the assigned name value to your own name. Then compare console.log(name) with console.log("name").',hint:'Change the quoted value after =. Keep the variable name the same in both lines.',predict:'Does console.log(name) print Jun or the word name?',expected:'One line showing Jun.',notice:'Which part is the name, and which part is the value?',change:{label:'Assign another name',file:'js',from:'"Jun"',to:'"Alex"'}
});
addLesson('javascript',2,'js-let',{
 title:'Change the value a name refers to',short:'Reassignment with let',requires:['variable','console.log','number'],introduces:['let','reassignment'],
 intro:'Some values change while a program runs. Use let when you want to reassign a variable.',
 explain:'let count = 1 creates the variable. Later, count = 2 gives that existing variable a new value. Do not write let again to reassign it. The instructions run from top to bottom.',
 js:'let count = 1;\nconsole.log(count);\ncount = 2;\nconsole.log(count);',guide:[['let count = 1;','Create a variable that can be reassigned.'],['count = 2;','Give the existing variable a new value.'],['The two log calls','Observe its value before and after reassignment.']],
 task:'Change the reassigned value from 2 to 5. Keep the first value at 1.',hint:'Edit the count = 2 line, not the let declaration.',predict:'Will the first printed line change when you edit only the later assignment?',expected:'1, then 2 on a second line.',notice:'When in the program does the value change?',change:{label:'Reassign to five',file:'js',from:'count = 2;',to:'count = 5;'}
});
addLesson('javascript',2,'js-update',{
 title:'Use an old value to make a new one',short:'An update step',requires:['let','reassignment','arithmetic'],introduces:[],
 intro:'A changing variable can take part in its own update. Read the right side of the assignment first.',
 explain:'In count = count + 1, JavaScript reads the current count, adds one, then stores the result back in count. Assignment is a step performed over time, not a statement that two mathematical expressions are always equal.',
 js:'let count = 1;\ncount = count + 1;\nconsole.log(count);',guide:[['count + 1','Calculate using the current value.'],['count = ...','Store that calculated result as the new value.']],
 task:'Add a second count = count + 1 line before console.log. Predict the final value.',hint:'There should be one let declaration, followed by two update instructions, then the log.',predict:'After two updates starting at 1, what value will be printed?',expected:'2 before you add another update.',notice:'How many times does the update run in this code?',change:{label:'Add one more update',file:'js',from:'console.log(count);',to:'count = count + 1;\nconsole.log(count);'}
});
addLesson('javascript',2,'js-compare',{
 title:'Ask a question about two values',short:'Comparisons and booleans',requires:['console.log','number'],introduces:['comparison','boolean'],
 intro:'A comparison produces a yes-or-no value: true or false. These values are called booleans.',
 explain:'5 > 3 asks whether five is greater than three. < means less than. === asks whether two values are strictly equal, including their type. These are comparisons, unlike the single = used for assignment.',
 js:'console.log(5 > 3);\nconsole.log(5 < 3);\nconsole.log(5 === 5);',guide:[['> and <','Compare whether a value is greater or less.'],['===','Compare strict equality. It is not the assignment sign =.'],['true and false','Boolean values, without quotation marks.']],
 task:'Change the numbers so the first comparison becomes false. Then compare 5 === "5".',hint:'The number 5 and the string "5" have different types, so strict equality treats them as different.',predict:'Which of the three starter comparisons is false?',expected:'true, false, then true.',notice:'How does asking a comparison differ from assigning a value?',change:{label:'Make the first comparison false',file:'js',from:'5 > 3',to:'2 > 3'}
});
addLesson('javascript',3,'js-if',{
 title:'Run a step only when a condition is true',short:'A first if statement',requires:['comparison','console.log','string'],introduces:['if','block'],
 intro:'An if statement makes a choice. It runs a group of instructions only when its condition is true.',
 explain:'The comparison inside parentheses is the condition. The braces hold the block of instructions to run. If the condition is false, JavaScript skips that block and continues afterward.',
 js:'if (5 > 3) {\n  console.log("The condition is true.");\n}',guide:[['if (...)','Check a condition.'],['5 > 3','The familiar comparison used as the condition.'],['{ ... }','A block containing the instruction to run if it is true.']],
 task:'Change the condition to 2 > 3. Run it again. Then make it true with a different comparison.',hint:'An empty Output panel is expected when this condition is false. No instruction outside the block prints anything.',predict:'Will the message print if the comparison becomes false?',expected:'A message when the condition is true; no printed line when it is false.',notice:'Which part makes the decision, and which part is the optional action?',change:{label:'Try a false condition',file:'js',from:'5 > 3',to:'2 > 3'}
});
addLesson('javascript',3,'js-else',{
 title:'Choose between two paths',short:'If and else',requires:['if','block','const','comparison'],introduces:['else'],
 intro:'Else gives an if statement another path to take when the condition is false.',
 explain:'Only one of these two blocks runs. The first runs when seats > 0 is true; the else block runs when it is false. The variable makes the situation easy to change.',
 js:'const seats = 2;\n\nif (seats > 0) {\n  console.log("There is room.");\n} else {\n  console.log("We are full.");\n}',guide:[['else','The alternative path when the if condition is false.'],['seats > 0','A comparison using the stored number.']],
 task:'Change seats to 0, then to 4. Predict which message appears each time.',hint:'The const variable is assigned once when the program starts. Editing the starter and running again creates a new run.',predict:'Will both messages print during one run?',expected:'There is room. with the initial value of 2.',notice:'How does this make the two outcomes explicit?',change:{label:'Try no remaining seats',file:'js',from:'seats = 2',to:'seats = 0'}
});
addLesson('javascript',3,'js-array',{
 title:'Keep several values in one list',short:'Arrays',requires:['const','string','console.log'],introduces:['array'],
 intro:'An array is an ordered collection of values. One variable can refer to the whole collection.',
 explain:'Square brackets hold the array. Commas separate its items. Here each item is a string, so each one has its own quotation marks. The Output panel displays the list in a compact text form.',
 js:'const snacks = ["Toast", "Soup"];\nconsole.log(snacks);',guide:[['[ ... ]','An array containing items in order.'],[',','Separate one item from the next.'],['snacks','The name referring to the whole array.']],
 task:'Add "Tea" as a third item. Keep each item quoted and separated by a comma.',hint:'Place the new item before the closing ]. Do not put all three names inside one pair of quotes.',predict:'Will the new value become one more item or one longer string?',expected:'A printed list containing Toast and Soup.',notice:'Why might a list be more useful than separate variables for each snack?',change:{label:'Add a third snack',file:'js',from:'["Toast", "Soup"]',to:'["Toast", "Soup", "Tea"]'}
});
addLesson('javascript',3,'js-index',{
 title:'Read one item from an array',short:'Indexes start at zero',requires:['array','console.log','const'],introduces:['index'],
 intro:'An index identifies an item’s position in an array. JavaScript starts counting array positions at zero.',
 explain:'snacks[0] reads the first item; snacks[1] reads the second. Square brackets after the array’s name perform this lookup. They do a different job from the brackets that create the array.',
 js:'const snacks = ["Toast", "Soup", "Tea"];\nconsole.log(snacks[0]);',guide:[['[0] after snacks','Read the item at position zero: the first item.'],['[1] and [2]','The second and third items.']],
 task:'Print the second item, then the third. Try index 3 and compare the result.',hint:'This three-item array has indexes 0, 1, and 2. Index 3 does not exist, so the result is undefined: no value at that position.',predict:'Which item will snacks[1] read?',expected:'Toast, the item at index 0.',notice:'How does an item’s position differ from the number of items?',change:{label:'Read the second item',file:'js',from:'snacks[0]',to:'snacks[1]'}
});
addLesson('javascript',3,'js-length',{
 title:'Count the items in a list',short:'The length property',requires:['array','const','console.log'],introduces:['length','property-access'],
 intro:'A list can tell you how many items it contains. That count is stored in its length property.',
 explain:'snacks.length reads a property of the array. The dot means look up this named property on that value. No parentheses follow length because you are reading a value, not calling a command.',
 js:'const snacks = ["Toast", "Soup", "Tea"];\nconsole.log(snacks.length);',guide:[['.length','Read the array’s item count.'],['No () after length','This is a property value rather than a function call.']],
 task:'Add another item in the array. Run again and compare length with the last valid index.',hint:'A four-item array has length 4 and indexes 0 through 3. Length is a count, not the final index.',predict:'Will length be 2 or 3 for the starter array?',expected:'3.',notice:'Why is the last index one less than the length?',change:{label:'Add one item to count',file:'js',from:'"Tea"]',to:'"Tea", "Fruit"]'}
});
addLesson('javascript',4,'js-function',{
 title:'Give a reusable group of steps a name',short:'Your first function',requires:['block','console.log','string'],introduces:['function','function-call'],minutes:7,
 intro:'A function groups instructions so you can run them by name. Defining the function and calling it are separate steps.',
 explain:'function greet() defines a function named greet. Its braces hold the instructions. The definition does not print anything on its own. greet() calls the function and runs those instructions.',
 js:'function greet() {\n  console.log("Hello, everyone.");\n}\n\ngreet();',guide:[['function greet()','Define a function with the name greet.'],['{ ... }','The steps it will run.'],['greet();','Call that function now. Empty parentheses mean no input values are passed here.']],
 task:'Add a second greet() call. Then remove both calls and compare the output.',hint:'Keep the function definition. Each separate call runs its block again.',predict:'How many lines will two greet() calls print?',expected:'One greeting from the one call below the definition.',notice:'Which part stores the steps, and which part actually runs them?',change:{label:'Call the function twice',file:'js',from:'\ngreet();',to:'\ngreet();\ngreet();'}
});
addLesson('javascript',4,'js-parameter',{
 title:'Give a function an input',short:'Parameters and arguments',requires:['function','function-call','concatenation'],introduces:['parameter'],minutes:7,
 intro:'A reusable function becomes more useful when it can work with a different input each time.',
 explain:'name in the definition is a parameter: a local name for the input. "Jun" in the call is the argument: the actual value supplied for this call. Inside the function, name refers to that value.',
 js:'function greet(name) {\n  console.log("Hello, " + name);\n}\n\ngreet("Jun");\ngreet("Alex");',guide:[['name in greet(name)','The parameter, a name available inside the function.'],['"Jun" in greet("Jun")','The argument value passed in this call.'],['"Hello, " + name','The string joining you already know, using the input value.']],
 task:'Change both argument values to names of your own. Keep the function definition the same.',hint:'The function’s parameter name is unquoted. The specific names in the calls are strings and need quotes.',predict:'Will both calls print the same greeting name?',expected:'Hello, Jun and Hello, Alex on separate lines.',notice:'What stayed reusable while the inputs changed?',change:{label:'Try a different input',file:'js',from:'greet("Jun")',to:'greet("Sam")'}
});
addLesson('javascript',4,'js-return',{
 title:'Get a value back from a function',short:'Return',requires:['function','parameter','arithmetic','const'],introduces:['return'],minutes:7,
 intro:'A function can give its result back to the code that called it. That is different from printing inside the function.',
 explain:'return sends a value back from the function and finishes that call. Here addOne(4) returns 5. The result variable receives it, and a separate console.log prints it.',
 js:'function addOne(number) {\n  return number + 1;\n}\n\nconst result = addOne(4);\nconsole.log(result);',guide:[['return number + 1;','Give the calculated value back to the caller.'],['const result = addOne(4);','Call the function and store what it returns.'],['console.log(result);','Print that stored result separately.']],
 task:'Pass in 9 instead of 4. Then change the function so it adds 2 instead of 1.',hint:'The function name is a name we chose; its behavior comes from the instructions in its body.',predict:'What value will result hold before your edit?',expected:'5.',notice:'How is returning a value different from directly printing it?',change:{label:'Pass in another number',file:'js',from:'addOne(4)',to:'addOne(9)'}
});
addLesson('javascript',4,'js-loop',{
 title:'Repeat a step for each item',short:'A for…of loop',requires:['array','const','block','console.log'],introduces:['for-of'],minutes:7,
 intro:'A loop repeats a group of steps. A for…of loop works through the values of an array one at a time.',
 explain:'During each pass, snack refers to the next value in snacks. The block prints that value. The loop stops after the final item. This avoids introducing counters and index arithmetic at the same time as your first loop.',
 js:'const snacks = ["Toast", "Soup", "Tea"];\n\nfor (const snack of snacks) {\n  console.log(snack);\n}',guide:[['for (... of ...)','Run the block once for each value in the collection.'],['const snack','A name for the current item during this pass.'],['snacks','The array to work through.']],
 task:'Add a fourth snack to the array. Predict how many lines will print before running.',hint:'snack is the current item; snacks is the whole list. Their names are similar but their jobs differ.',predict:'Does the loop print the whole array at once or one item per pass?',expected:'Three lines: Toast, Soup, and Tea.',notice:'What determines when this loop stops?',change:{label:'Repeat for one more item',file:'js',from:'"Tea"]',to:'"Tea", "Fruit"]'}
});
addLesson('javascript',5,'js-object',{
 title:'Read a named property from an object',short:'Objects and properties',requires:['const','property-access','string'],introduces:['object'],minutes:7,
 intro:'An object groups information under property names. You already read an array’s length property; now make a small object yourself.',
 explain:'The braces after = create an object here, rather than a function or if block. name: "Jun" defines a property and its value. person.name reads that named property. A property name is not an array index.',
 js:'const person = {\n  name: "Jun"\n};\n\nconsole.log(person.name);',guide:[['{ name: "Jun" }','An object with one named property.'],['name:','The property name, followed by a colon.'],['person.name','Read that property from the object referred to by person.']],
 task:'Change the name property’s value. Then compare person.name with the literal string "person.name" in console.log.',hint:'The property’s value needs quotation marks because it is text. The variable and property access do not.',predict:'Will person.name print Jun or the words person.name?',expected:'Jun.',notice:'How is a named property different from an array’s numbered position?',change:{label:'Change the property value',file:'js',from:'"Jun"',to:'"Alex"'}
});
addLesson('javascript',5,'js-find-element',{
 title:'Find something in an HTML page',short:'The document and selectors',requires:['const','property-access','object'],introduces:['document','querySelector','textContent'],mode:'page-console',files:['html','js'],minutes:8,
 intro:'Now meet the webpage. Use the HTML book first: this example assumes you know a paragraph element. CSS element selectors help too.',
 explain:'document is the browser’s object for the current page. Its querySelector command finds the first element matching a selector. "p" selects a paragraph, like the CSS selector p. The found element has a textContent property holding its text.',
 html:'<p>Hello from the page.</p>',js:'const paragraph = document.querySelector("p");\nconsole.log(paragraph.textContent);',guide:[['document','The browser-provided object representing this page.'],['querySelector("p")','Find the first paragraph element. The selector is a string.'],['paragraph','Our variable referring to that found element.'],['.textContent','Read the element’s text content.']],
 task:'Change the words in the HTML paragraph. Run again and check the printed result.',hint:'Switch to the HTML tab to change the words. The JavaScript is reading them, not supplying them.',predict:'Will the output include the <p> tags?',expected:'The paragraph appears in the page, and its text is printed in Output.',notice:'Which code defines the content, and which code reads it?',change:{label:'Read the whole element in Output',file:'js',from:'console.log(paragraph.textContent);',to:'console.log(paragraph);'},extraGuide:[['console.log(paragraph)','Our Output panel displays this found element as its HTML, so you can compare element and text.']]
});
addLesson('javascript',5,'js-change-text',{
 title:'Change text that is already on a page',short:'Assign to textContent',requires:['document','querySelector','textContent','reassignment'],introduces:[],mode:'page-console',files:['html','js'],
 intro:'The same textContent property can be read or assigned a new value. The page changes when JavaScript performs that assignment.',
 explain:'The paragraph variable still refers to the same element. Assigning a string to paragraph.textContent replaces the text inside that element. This is not reassigning the paragraph variable itself, so using const is still appropriate.',
 html:'<p>Before JavaScript runs.</p>',js:'const paragraph = document.querySelector("p");\nparagraph.textContent = "After JavaScript runs.";',guide:[['paragraph.textContent = ...','Assign a new value to a property on the found element.'],['const paragraph','The variable keeps referring to the same element.']],
 task:'Change the assigned message. Run again. Compare the HTML starter with the visible page.',hint:'JavaScript runs after the HTML has been added. It replaces the starter text immediately, before you click anything.',predict:'Which sentence will be visible after the program runs?',expected:'The visible paragraph reads After JavaScript runs.',notice:'Why can a const variable refer to an element whose content changes?',change:{label:'Try another message',file:'js',from:'After JavaScript runs.',to:'A small change, made with JavaScript.'}
});
addLesson('javascript',5,'js-select-id',{
 title:'Choose one particular element',short:'Find an element by ID',requires:['querySelector','textContent'],introduces:['id-selector'],mode:'page-console',files:['html','js'],minutes:7,
 intro:'A page can have several paragraphs. Use the unique ID from the HTML book to choose just one of them.',
 explain:'The selector "#message" means the element with id="message". The # belongs in the selector string, not in the HTML ID value. querySelector("p") would choose the first paragraph instead.',
 html:'<p>This paragraph stays the same.</p>\n<p id="message">This one can change.</p>',js:'const message = document.querySelector("#message");\nmessage.textContent = "This is the chosen paragraph.";',guide:[['id="message"','The unique name tag in the HTML.'],['"#message"','The JavaScript selector string pointing to that name tag.']],
 task:'Rename the ID to greeting in the HTML and update the selector to match. Leave the first paragraph alone.',hint:'Change id="message" to id="greeting" and "#message" to "#greeting". Variable names can stay the same; the matching selector and ID are what matter.',predict:'What will happen if the selector points to an ID that is not present?',expected:'Only the second paragraph changes. A missing match causes an error when this code tries to use its textContent.',notice:'How is this name matching similar to the page links you made in HTML?',change:{label:'Change the chosen paragraph’s text',file:'js',from:'This is the chosen paragraph.',to:'Only this paragraph changed.'}
});
addLesson('javascript',6,'js-click',{
 title:'Run a named function after a click',short:'Your first event listener',requires:['function','querySelector','textContent'],introduces:['addEventListener','event-handler'],mode:'page-console',files:['html','js'],minutes:9,
 intro:'Instead of changing the page immediately, wait until someone uses a button. You already know every part except the event listener.',
 explain:'addEventListener connects an event to a function. "click" names the event. greet is the function to call later. Write greet without parentheses here: greet() would run immediately rather than pass the function for later.',
 html:'<button>Say hello</button>\n<p id="message">Waiting for a hello.</p>',js:'const button = document.querySelector("button");\nconst message = document.querySelector("#message");\n\nfunction greet() {\n  message.textContent = "Hello, everyone.";\n}\n\nbutton.addEventListener("click", greet);',guide:[['function greet() { ... }','The named function you already know how to define.'],['button.addEventListener','Attach a listener to the found button.'],['"click"','The event to listen for. Keyboard activation of this native button can also produce a click.'],['greet, without ()','Give the browser a function to run when the event happens.'],['The comma','Separate the event name from its handler function.']],
 task:'Click the button. Change the message inside greet and try again. Then activate the button with Tab and Enter.',hint:'The function is defined first and passed to the listener afterward. No arrow function or anonymous callback is needed.',predict:'Should the paragraph change before the button is activated?',expected:'The initial paragraph remains until you activate the button, then changes to the greeting.',notice:'What is the difference between giving a function to the listener and calling it now?',change:{label:'Try another greeting',file:'js',from:'Hello, everyone.',to:'Welcome to the drawing club.'}
});
addLesson('javascript',6,'js-input',{
 title:'Read what someone typed',short:'Input values and input events',requires:['addEventListener','function','querySelector','concatenation','textContent'],introduces:['value','input-event'],mode:'page-console',files:['html','js'],minutes:9,
 intro:'A text field has a value property containing its current text. An input event tells us that value has changed.',
 explain:'Read input.value to get the text that is in the field now. The named showName function reads it each time the input event happens. The label and its matching input ID are familiar HTML.',
 html:'<label for="name">Your name</label>\n<input id="name" type="text">\n<p id="message">Your greeting will appear here.</p>',js:'const input = document.querySelector("#name");\nconst message = document.querySelector("#message");\n\nfunction showName() {\n  message.textContent = "Hello, " + input.value;\n}\n\ninput.addEventListener("input", showName);',guide:[['input.value','Read the field’s current text.'],['"input"','The event name for a user change to this field’s value.'],['showName','Our familiar named function, passed without parentheses.']],
 task:'Type a name into the field. Change the greeting prefix in the JavaScript. Run again, then type another name.',hint:'Running the preview recreates the page, so the field starts empty again. Your saved code is separate from someone’s temporary typing in the preview.',predict:'Will the greeting update once, or each time the field value changes?',expected:'Typing updates the paragraph with a greeting.',notice:'How is an input’s value different from a paragraph’s textContent?',change:{label:'Change the greeting prefix',file:'js',from:'"Hello, "',to:'"Glad you are here, "'}
});
addLesson('javascript',6,'js-project',{
 title:'Build a tiny working counter',short:'JavaScript practice project',requires:['let','const','querySelector','function','arithmetic','reassignment','concatenation','textContent','addEventListener'],introduces:[],mode:'page-console',files:['html','js'],minutes:15,
 intro:'Combine changing values, named functions, and a click listener. Every idea in this counter has appeared in an earlier exercise.',
 explain:'count stores the changing number. The button and message variables refer to HTML elements. Each click calls addOne, which updates count and shows the result. Joining a string and a number with + turns the number into text for this message.',
 html:'<button>Add one</button>\n<p id="message">You clicked 0 times.</p>',js:'let count = 0;\nconst button = document.querySelector("button");\nconst message = document.querySelector("#message");\n\nfunction addOne() {\n  count = count + 1;\n  message.textContent = "You clicked " + count + " times.";\n}\n\nbutton.addEventListener("click", addOne);',guide:[['count = count + 1','The update step you practiced before adding any events.'],['The named addOne function','Groups the familiar update and text assignment steps.'],['The click listener','Runs those steps after each activation, not while the page is being set up.']],
 task:'Click three times and explain the new value after each click. Change the increment to 2. Then change the wording to describe something you would like to count.',hint:'Keep one let declaration. Edit the update inside the function. Running the preview again resets the temporary count to its initial value.',predict:'Does defining the function add one before the first click?',expected:'The count starts at zero and increases by one per activation.',notice:'Can you follow one click from the event, through the function, to the updated value and visible message?',change:{label:'Count two at a time',file:'js',from:'count = count + 1;',to:'count = count + 2;'}
});
