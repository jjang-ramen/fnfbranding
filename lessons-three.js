'use strict';
// The starter gradually takes over responsibilities from the desk.
// Parts shown in the editor are never injected a second time.
const cubeShape='const shape = new THREE.BoxGeometry(2, 2, 2);';
const cubeInk='const paint = new THREE.MeshBasicMaterial({ color: "tomato" });';
const cubeJoin='const block = new THREE.Mesh(shape, paint);';
const cubeAdd='scene.add(block);';
const cubeParts=[cubeShape,cubeInk,cubeJoin,cubeAdd];
function threeProgram(l,js){
 const stage=l.stage;
 const initial=stage===0?cubeParts.join('\n')+'\nblock.rotation.x = 0.35;\nblock.rotation.y = 0.5;':'';
 const finish=stage>0&&stage<4?cubeParts.slice(stage).join('\n'):'';
 return `const scene = new THREE.Scene();
scene.background = new THREE.Color("midnightblue");
const camera = new THREE.PerspectiveCamera(45, 4 / 3, 0.1, 100);
camera.position.z = 7;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(480, 360, false);
document.body.appendChild(renderer.domElement);
${initial}
// Your sketch
${js}
// End of sketch
${finish}
${stage<5?'renderer.render(scene, camera);':''}
window.addEventListener("pagehide", function release() {
 renderer.setAnimationLoop(null);
 renderer.dispose();
 renderer.forceContextLoss();
});`;
}
{
 const t=(chapter,stage,...args)=>study('three',chapter,...args,stage);
 const parts=n=>cubeParts.slice(0,n).join('\n');
 const box=parts(4),turn='block.rotation.y = 0.5;';
 const geo='docs/#api/en/geometries/BoxGeometry',object='docs/#api/en/core/Object3D',mesh='docs/#api/en/objects/Mesh',render='docs/#api/en/renderers/WebGLRenderer';
 t(1,0,'slide','Slide one block','Find left and right in a 3D scene.','block.position.x = 1;',
 'Three.js adds 3D tools to JavaScript. A scene holds objects. A camera decides what you see. FNF supplies both, plus a tilted block named block. The middle is zero. One unit is half this block’s width.',
 [['block.position','The location of the block’s center. The dots let you read or change properties.'],['x = 1','Place it one unit right of center. Negative x goes left.']],
 'Where would zero put the block?','Replace 1 with -1, then try 0.','Leave the dots in place. The minus sign goes before the number.','The block crosses to the left and then returns to center.','What stays the same as you slide the block?',['Slide left','= 1','= -1'],object);
 t(1,0,'lift','Lift the block','Discover which way is up.','block.position.y = 1;',
 'Here the camera looks straight ahead. In this view positive y points up. The starting height of zero is halfway up the picture.',
 [['position.y','Height above or below the center of the scene.']],
 'Which way will a negative height move it?','Drop the block to -1. Add a second line to slide it right as well.','Try block.position.x = 1; on a new line.','A negative y places the block below center. Adding positive x puts it on the lower right.','Can you put the block at the upper left?',['Lower it','= 1','= -1'],object);
 t(1,0,'depth','Move toward the lens','Explore the third direction, depth.','block.position.z = 1;',
 'Our camera sits at z = 7 and looks toward zero. A block at z = 1 is six units away. A more distant object looks smaller through this camera.',
 [['position.z','Move forward or back along the depth axis. Positive z points toward this camera.']],
 'How far away would the block be at z = -3?','Move the block back to -3. Compare with 1.','Use a negative number to increase the distance.','At -3 the block is ten units from the camera and looks smaller.','Did the block itself get smaller?',['Send it back','= 1','= -3'],object);
 t(1,0,'turn','Turn in place','Change the angle without moving the center.',turn,
 'Imagine a vertical rod through the block. A turn around y spins the block on that rod. Three.js measures turns in radians. About 1.57 is a quarter turn.',
 [['rotation.y','The angle around the upward axis, measured from the original orientation.'],['0.5','About 29 degrees. Zero removes this turn. The desk keeps a small tilt around x.']],
 'Why might a quarter turn look like no turn on a cube?','Try 0 and then 0.8. Look at the outside corners.','Change the number after the equals sign.','At 0.8 the silhouette is wider than at zero.','How would a long box make a turn easier to read?',['Turn farther','0.5','0.8'],object);

 t(2,1,'shape','Specify the shape','Take over the first step of building the block.',parts(1),
 'Geometry describes a shape. The desk still supplies the surface, joins it to your shape and places it in the scene. The box now faces you straight on.',
 [['THREE','The name of the loaded Three.js library.'],['new THREE.BoxGeometry(2, 2, 2)','new creates a fresh box geometry. The numbers are width, height and depth in scene units.'],['const shape','Give that geometry a name so the desk can use it.']],
 'Which number would make a tall column?','Change the height to 3. Then try changing only the depth.','The second number is height and the third is depth.','The front becomes a tall rectangle. Increasing depth brings the front closer to the camera.','How can a box look flat from the front?',['Make a column','2, 2, 2','2, 3, 2'],geo);
 t(2,2,'material','Choose a surface','Give the box a material of your own.',parts(2),
 'A material determines what the surface looks like. This basic material shows a solid color even without lights. The desk still joins the parts and adds the result.',
 [['new THREE.MeshBasicMaterial','Create a surface that needs no lighting.'],['{ color: "tomato" }','An object with a property called color. The colon pairs the property with its value.']],
 'Will changing the paint alter the shape?','Try gold instead of tomato and choose your own proportions.','Keep the color name in quotes inside the braces.','The front face turns gold against the dark blue.','Which color stands out most against this background?',['Use gold','tomato','gold'],'docs/#api/en/materials/MeshBasicMaterial');
 t(2,3,'mesh','Join shape and surface','Make an object you can turn.',parts(3)+'\n'+turn,
 'Three.js calls the combination of geometry and material a mesh. You now create the same block that the first chapter supplied. The desk adds it to the scene for you.',
 [['new THREE.Mesh(shape, paint)','Use the geometry first and the material second.'],['block','The finished mesh has position and rotation properties.']],
 'Can a cube show all of its edges with one flat color?','Stretch the box to width 3. Compare its silhouette at 0 and 0.8 radians.','Edit the first BoxGeometry number. Then adjust rotation.y.','The wider box changes apparent width as you turn it.','Why is the back edge hidden?',['Widen the box','2, 2, 2','3, 2, 2'],mesh);
 t(2,4,'scene','Put it on stage','Decide what belongs in the picture.',box,
 'Making a mesh and displaying it are separate steps. The scene starts empty. From now on you decide which objects go in it.',
 [['scene.add(block)','Include this mesh in the scene the camera sees.'],['scene.remove(block)','Take that mesh out again. Its shape and paint still exist.']],
 'What color remains when the block disappears?','Replace add with remove. Bring it back by typing add again.','Only change the word after scene. The empty scene is midnight blue.','With remove the picture is empty. Restoring add brings the block back.','Which four steps would you use to build another object?',['Hide the block','scene.add','scene.remove'],'docs/#api/en/scenes/Scene');

 const pair=box+'\nblock.position.x = -1.2;\n\nconst ballShape = new THREE.SphereGeometry(0.8);\nconst gold = new THREE.MeshBasicMaterial({ color: "gold" });\nconst ball = new THREE.Mesh(ballShape, gold);\nscene.add(ball);\nball.position.x = 1.2;';
 t(3,4,'frame','Frame the view','Move the camera while keeping the object still.',box+'\ncamera.position.z = 7;',
 'The desk supplies a perspective camera. It looks toward smaller z values. Move the camera closer to fill the picture with the same box.',
 [['camera.position.z','The camera’s location along the depth axis. It starts at 7.']],
 'Does moving the camera toward the box mean increasing or decreasing z?','Try 4. Then try 10.','Keep the camera in front of the box by using values greater than 1.','At 4 the square almost fills the height. At 10 more background shows.','How does this compare with moving the block forward?',['Move closer','= 7','= 4'],'docs/#api/en/cameras/PerspectiveCamera');
 t(3,4,'wire','Look through a box','Reveal the edges behind the surface.',box.replace('"tomato"','"tomato", wireframe: true')+'\n'+turn+'\nblock.rotation.x = 0.3;',
 'The box is built from triangles. A wireframe draws their edges. A second turn around x tilts the top toward you.',
 [['wireframe: true','Show triangle edges. A comma separates this setting from color.'],['block.rotation.x','Tilt around a horizontal axis.']],
 'How many triangles make up a square face?','Change true to false. Switch it back and look for a diagonal across each face.','Use true and false without quotation marks.','False fills in the surface. True reveals two triangles per face.','Which lines tell you about depth?',['Fill the faces','true','false'],'docs/#api/en/materials/MeshBasicMaterial');
 t(3,4,'pair','Add a second shape','Place a ball next to the box.',pair,
 'Make another mesh with a different geometry and paint. Each object has its own position. A round shape with flat paint looks like a disk from this angle.',
 [['new THREE.SphereGeometry(0.8)','A sphere takes a radius, the distance from center to edge.'],['ballShape, gold','Give the second mesh its own shape and material.'],['scene.add(ball)','Include both objects in the same view.']],
 'What happens to the gap if you grow the radius?','Grow the radius to 1.2. Then move the two centers closer.','Use SphereGeometry for the size and the last line for the ball’s x position.','The gold circle grows while the block stays put.','How can different sizes still feel balanced?',['Grow the ball','Geometry(0.8)','Geometry(1.2)'],'docs/#api/en/geometries/SphereGeometry');
 const overlap=pair.replace('-1.2','-0.6').replace('= 1.2','= 0.6')+'\nball.position.z = 2;';
 t(3,4,'overlap','Arrange front and back','Use overlap to show depth.',overlap,
 'The camera sees the closest surface at each point. The ball starts in front of the box. Moving it behind the box can hide part of its outline.',
 [['ball.position.z = 2','The ball is closer to the camera than the front of the box at z = 1.']],
 'Will the ball stay visible if you send it behind the box?','Change the final 2 to -2. Then vary the ball’s x position to hide more of it.','Leave the box depth alone. Work on the last line first.','The ball shrinks and part of it disappears behind the box.','What tells you which object is closer?',['Swap the depth','ball.position.z = 2','ball.position.z = -2'],object);

 const frame='renderer.render(scene, camera);';
 const spin=(amount)=>'function spin() {\n  block.rotation.y = block.rotation.y + '+amount+';\n  '+frame+'\n}\n\nrenderer.setAnimationLoop(spin);';
 t(4,5,'render','Take a picture','Choose when to draw the scene.',box+'\n'+frame+'\n'+turn,
 'A renderer turns the camera view into pixels. The desk still supplies a renderer, but you now make the call that draws a picture. Later changes wait for another call.',
 [['renderer.render(scene, camera)','Draw the current scene from this camera once.']],
 'Does turning the box after the picture change the picture?','Move the render line below the rotation.','Cut the whole renderer line and paste it at the end.','The first run shows a square. Drawing after the turn shows a wider silhouette.','Why do moving pictures need more than one render?',['Draw after turning',frame+'\n'+turn,turn+'\n'+frame],render);
 t(4,5,'spin','Make a turntable','Repeat a tiny turn and draw the new view.',box+'\n\n'+spin('0.01'),
 'A named function tells the renderer what to do on each frame. Add a little to the angle, then draw. The number of frames per second can vary by screen.',
 [['block.rotation.y + 0.01','Add a small angle to the current turn each frame.'],['renderer.setAnimationLoop(spin)','Give the renderer the function name without parentheses. It calls spin repeatedly.']],
 'How would zero affect the movement?','Try 0, then 0.03. Watch how quickly the silhouette changes.','Edit the amount added inside spin.','At 0 the picture holds still. At 0.03 each turn is three times as large.','Why do the corners seem to move faster than the center?',['Speed up','+ 0.01','+ 0.03'],render);
 const control='let step = 0.01;\n\nfunction reverse() {\n  step = -step;\n}\n\ndocument.addEventListener("click", reverse);\n\n'+spin('step');
 t(4,5,'reverse','Give the viewer control','Reverse the motion with a click.',box.replace('"tomato"','"tomato", wireframe: true')+'\n\n'+control,
 'Keep the step in a variable outside spin. A click changes its sign. On the next frame the same addition turns the block the other way.',
 [['step = -step','Make a positive step negative, or a negative step positive.'],['document.addEventListener("click", reverse)','Click or tap inside the preview to run reverse once.']],
 'What will two clicks do?','Click twice, then start with a negative step and compare the first turn.','Change only the number after let step. Follow one corner of the wireframe.','One click reverses the turn. Two restore its direction.','Why does the block keep its angle when you click?',['Start in reverse','step = 0.01','step = -0.01'],render);
 const sculpture=pair.replace('2, 2, 2','1, 3, 1').replace('"tomato"','"tomato", wireframe: true')+'\n\n'+control.replace('rotation.y = block.rotation.y','rotation.z = block.rotation.z');
 t(4,5,'sculpture','Balance a moving sculpture','Compose a spinning wire shape and a still gold ball.',sculpture,
 'Turn around z, the axis pointing toward the camera. This makes the tall box swing like a clock hand around its center. The ball stays still because spin only updates the block.',
 [['block.rotation.z','Turn in the plane of the picture.'],['1, 3, 1','A narrow box with a long side makes the direction of motion easy to see.']],
 'Can you make the corners just graze the ball?','Slide the ball closer. Adjust its radius and the length of the box until you like the rhythm. Name your sculpture and let a friend reverse it.','Try x = 0.8 for the ball. Watch a whole turn before adjusting the size.','The long box sweeps across the edge of the ball. A click inside the preview reverses it.','How would a slower turn change the mood of your piece?',['Bring the ball closer','ball.position.x = 1.2','ball.position.x = 0.8'],object);
}
