import {readFileSync,writeFileSync} from 'node:fs';
const css=['styles.css','color.css','typography.css','strategy.css','naming.css'].map(p=>readFileSync(p,'utf8')).join('\n').replace(/@import[^;]+;/g,'');
const libs={p5:readFileSync('vendor/p5-1.11.10.min.js','utf8'),three:readFileSync('vendor/three-r160.min.js','utf8')};
const scripts=['curriculum.js','lessons-html.js','lessons-css.js','lessons-js.js','creative.js','lessons-p5.js','lessons-three.js','strategy.js','strategy-lessons.js','color.js','typography.js','type-lessons.js','naming.js','naming-lessons.js','routes.js','app.js'].map(p=>readFileSync(p,'utf8').replace('const libraryCode={},',()=>`const libraryCode=${JSON.stringify(libs)},`).replace(/<\/script/gi,'<\\/script')).join('\n');
let html=readFileSync('index.html','utf8').replace('<html lang="en">','<html lang="en" data-offline>').replace(/<link rel="(?:stylesheet|canonical)"[^>]+>/g,'').replace('</head>',()=>'<style>'+css+'</style></head>').replace(/<script src=[^>]+><\/script>\s*/g,'');
html=html.replace('</body>',()=>'<script>'+scripts+'</script></body>');
writeFileSync('session-offline.html',html);
console.log('Built self-contained chapter website: session-offline.html.');
