'use strict';
{
 const paper='createCanvas(320, 240);';
 const draw=(once,frames)=>'function setup() {\n  '+[paper,...once].join('\n  ')+'\n}'+(frames?'\n\nfunction draw() {\n  '+frames.join('\n  ')+'\n}':'');
 const p=(...args)=>study('p5',...args);
 const sky='background("skyblue");',dot='circle(160, 120, 80);';
 p(1,'canvas','Cut a sheet of paper','Make a drawing surface with a width and a height.',draw([]),
 'A library adds tools to JavaScript. FNF loads p5.js for you. It calls the function named setup once when you run the sketch. A dashed edge marks the transparent canvas.',
 [['function setup() { }','Put your first instructions between the braces. p5 looks for this exact name.'],['createCanvas(320, 240)','Make a canvas 320 pixels wide and 240 pixels tall. A comma separates the two numbers.']],
 'Which edge changes if the first number gets smaller?','Turn this landscape sheet into a portrait by changing 320 to 160.','Leave 240 alone. The first number sets the width.','The canvas becomes taller than it is wide.','What two numbers would make a square?',['Make it narrow','320','160'],'createCanvas');
 p(1,'background','Color the paper','Give the empty canvas a solid color.',draw([sky]),
 'After creating the canvas, paint across the entire surface. A color name is text, so it goes inside quotes.',
 [['background("skyblue")','Cover the canvas with sky blue. Use an English CSS color name such as gold or tomato.']],
 'Will a new color change the canvas size?','Make a yellow sheet by replacing skyblue with gold.','Keep the quotes and the parentheses.','The sheet turns gold with the same proportions.','Which color makes the page feel warmer?',['Try gold','skyblue','gold'],'background');
 p(1,'place','Place one dot','Locate the center of a circle using two distances.',draw([sky,dot]),
 'Start at the top left. Count right for x, then down for y. The first two numbers locate the center. The last number measures all the way across the circle.',
 [['circle(160, 120, 80)','Place the center 160 pixels right and 120 down. The diameter is 80 pixels.']],
 'Which way does a larger y move the dot?','Change 120 to 185. Then try moving the dot to the left.','Change only the second number first. Reduce the first number to move left.','The circle sits below center, still the same size.','Where would the center land at 0, 0?',['Move down','120','185'],'circle');
 p(1,'diameter','Crop a circle','Use the edges of the paper as part of the drawing.',draw([sky,'circle(40, 120, 80);']),
 'Half the diameter is the radius. This circle reaches 40 pixels in each direction from its center, so its left edge just touches the edge of the canvas.',
 [['40, 120','Keep the center fixed near the left edge.'],['80','The diameter controls how far the shape extends on both sides.']],
 'How much of the circle fits when its radius is 80?','Double the diameter. Then try a diameter that leaves a gap on the left.','Change the last number to 160. For a gap, try less than 80.','The larger circle extends 40 pixels beyond the left edge.','Can a cropped circle feel bigger than the paper?',['Double the diameter','80);','160);'],'circle');

 const ink='fill("tomato");',plain='noStroke();';
 p(2,'fill','Choose an ink','Paint a shape without repainting the paper.',draw([sky,ink,dot]),
 'p5 remembers the fill color for shapes drawn after the instruction. The background has its own color.',
 [['fill("tomato")','Set the inside color for the next shapes.']],
 'What if the fill instruction came after the circle?','Change tomato to navy. Then move the fill line below the circle.','To test the second step, cut the entire fill line and paste it just before the closing brace.','First the dot turns navy. Moving fill below it leaves the dot white on a fresh run.','Why does instruction order matter?',['Use navy ink','tomato','navy'],'fill');
 p(2,'outline','Draw a rim','Give the inside and outside different colors.',draw([sky,ink,'stroke("navy");','strokeWeight(4);',dot]),
 'A stroke is the line around a shape. Its color and thickness stay in effect until you change them.',
 [['stroke("navy")','Use dark blue for the outline.'],['strokeWeight(4)','Make that line four pixels thick.']],
 'Where will a thicker outline sit?','Make a heavy rim by changing 4 to 20.','Edit the number in strokeWeight.','The navy ring spreads both inside and outside the old edge.','How thick can the rim get before the center disappears?',['Thicken the rim','strokeWeight(4)','strokeWeight(20)'],'strokeWeight');
 p(2,'square','Anchor a square','Compare a corner with a center.',draw([sky,plain,ink,'square(160, 120, 80);']),
 'By default a square starts at its top left corner. Placing that corner in the middle leaves the whole square below and to the right.',
 [['noStroke()','Turn off outlines for the shapes that follow.'],['square(160, 120, 80)','Give the left edge, top edge and side length, in pixels.']],
 'How far must the corner move to center this square?','Center the square by subtracting 40 from each position.','Half of 80 is 40. Use 120 for x and 80 for y.','The shape has equal space on opposite sides.','How would you center a square with a side of 100?',['Center it','160, 120, 80','120, 80, 80'],'square');
 p(2,'layers','Print a small eclipse','Overlap two circles to cut a crescent out of the first.',draw([sky,plain,'fill("gold");','circle(160, 120, 150);','fill("skyblue");','circle(210, 120, 150);']),
 'Paint the second disk in the color of the paper. It hides the part of the gold disk underneath. Both shapes are still there.',
 [['fill("skyblue")','Match the background before drawing the second circle.'],['210','The second center is 50 pixels to the right of the first.']],
 'Will the crescent get thinner or thicker if the centers get closer?','Move the blue disk left to 180. Then try 160.','Edit only the x position in the last circle.','At 180 a narrow crescent remains. At 160 the gold disappears.','How could you put the crescent on the other side?',['Thin the crescent','210','180'],'fill');

 const moving=(step,wrap)=>'let x = 0;\n\n'+draw([plain,ink],[sky,'circle(x, 120, 40);','x = x + '+step+';',...(wrap?['if (x > 340) {','  x = -20;','}']:[])]);
 p(3,'frames','Draw the next frame','Let p5 repeat a small set of instructions.',draw([plain,ink],[sky,'circle(frameCount, 120, 40);']),
 'After setup, p5 calls draw again and again. Each pass makes a frame. Repainting the background clears the previous frame. Press Run again if the dot has left the page.',
 [['function draw() { }','p5 repeats the instructions inside these braces.'],['frameCount','A number p5 increases by one each frame. Use it as the x position.']],
 'Where will the dot be on frame 160?','Make the dot travel down instead of across. Run again to watch the start.','Use 160 for x and frameCount for y.','The dot drops through the center and exits below the canvas.','Why does it eventually leave the picture?',['Drop vertically','frameCount, 120','160, frameCount'],'frameCount');
 p(3,'pace','Set your own pace','Store a position and add a step on every frame.',moving(1,false),
 'Declare x above both functions so it remembers its value between frames. Each pass draws at the current position and prepares the next one.',
 [['let x = 0;','Start at the left edge once per run.'],['x = x + 1;','Move one pixel to the right for the next frame.']],
 'How many frames would three pixels per step save?','Make the dot cross three times as fast, then replay it with Run.','Increase the amount added to x from 1 to 3.','The dot covers the same distance in about a third as many frames.','What would happen if you set x to zero inside draw?',['Triple the step','x + 1','x + 3'],'draw');
 p(3,'return','Bring it back','Wrap a moving dot around the edges of the canvas.',moving(2,true),
 'A radius of 20 means the dot is fully gone when its center passes 340. An if statement moves it just outside the left edge so it can enter again.',
 [['if (x > 340)','Check after each step whether the center passed the far edge plus the radius.'],['x = -20;','A negative x starts left of the canvas.']],
 'What if the new journey starts halfway across?','Change the return position to 160 and watch at least two crossings.','Keep the starting value at the top. Change only the number inside if.','The first pass spans the page. Later passes start at the middle.','Where could you send the dot to make the jump less obvious?',['Return to center','x = -20','x = 160'],'draw');
 p(3,'trail','Keep every frame','Turn motion into a printed pattern.',moving(12,true).replace('  background("skyblue");\n','').replace('  noStroke();','  '+sky+'\n  noStroke();'),
 'The background now lives in setup. Old circles stay visible, so the distance between steps becomes the spacing of a pattern.',
 [['background in setup','Paint once, then leave the marks alone.'],['x = x + 12;','Print the centers closer than the diameter of 40.']],
 'How large must the step be for a gap to appear?','Try 60 pixels per step. Compare with 40 and 20.','Find the addition in draw.','At 60 you see separated dots. At 40 the neighbors touch.','What changes when you put the background back inside draw?',['Separate the dots','x + 12','x + 60'],'background');

 const brush=(commands,condition=true)=>draw([sky,plain],condition?['if (mouseIsPressed) {',...commands.map(c=>'  '+c),'}']:commands);
 const mark='circle(mouseX, mouseY, 32);';
 p(4,'follow','Follow a hand','Use the pointer as a moving center.',draw([plain,ink],[sky,mark]),
 'Move over the canvas. p5 measures the pointer from its top left corner. On a touch screen, drag a finger on the canvas.',
 [['mouseX','The current horizontal distance from the left.'],['mouseY','The current vertical distance from the top.']],
 'What happens if one distance stays fixed?','Lock the dot to a horizontal rail halfway down the canvas.','Replace mouseY with 120 and move diagonally.','The dot follows side to side but stays halfway down.','How would you make a vertical rail?',['Fix the height','mouseY','120'],'mouseX');
 p(4,'trace','Leave a trail','Keep a record of the path your hand takes.',brush([ink,mark],false),
 'Just as in the printed pattern, background now runs only once. A fresh circle lands under the pointer each frame. Run clears the drawing.',
 [['circle(mouseX, mouseY, 32)','Stamp one circle every frame, even when the button is up.']],
 'Will a very fast gesture leave a solid line?','Draw your initial, shrink the brush to 8, then draw again.','Move slowly for the first stroke and quickly for the second.','The smaller brush leaves a finer line. Quick movements can leave spaces.','Which gaps are caused by your speed?',['Use a fine brush','32);','8);'],'mouseY');
 p(4,'press','Lift the brush','Decide when the sketch should print.',brush([ink,mark]),
 'A true or false value tells you whether the pointer is held down. Use it to decide when the drawing instructions can run.',
 [['mouseIsPressed','True while a mouse button is held down.'],['if (mouseIsPressed) { }','Only stamp during frames when the button is down.']],
 'Can you move between two dots without connecting them?','Press and drag twice, lifting between strokes. Change the dot to a square for a chisel tip.','Replace circle with square and keep all three numbers.','Two separate marks appear. A square starts at the pointer instead of surrounding it.','How does a corner change the way you write?',['Try a chisel tip','circle(','square('],'mouseIsPressed');
 p(4,'stamp','Design a double stamp','Make a brush with two tips and sign a tiny poster.',brush(['fill("navy");',mark,'fill("gold");','circle(mouseX + 16, mouseY, 16);']),
 'Both circles use the same pointer. The second adds a fixed distance to x, so it follows alongside the first. Each new pair can cover older marks.',
 [['mouseX + 16','Place the small tip 16 pixels to the right.'],['mouseY','Keep both centers at the same height.']],
 'Which side will the gold tip land on if you subtract instead?','Move the gold tip to the left. Then customize the colors, sizes and spacing. Draw a signature and swap brushes with a friend.','Change + 16 to - 16. Run clears the page. Download HTML saves your tool so you can draw again.','The small gold tip tracks the left edge of the large navy tip while you press.','Can you design a brush that looks different when you reverse direction?',['Flip the gold tip','mouseX + 16','mouseX - 16'],'circle');
}
