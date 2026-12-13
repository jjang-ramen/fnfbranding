import {readFileSync,writeFileSync} from 'node:fs';
const css=readFileSync('styles.css','utf8').replace(/@import[^;]+;/g,'');
const scripts=['curriculum.js','lessons-html.js','lessons-css.js','lessons-js.js','app.js'].map(p=>readFileSync(p,'utf8').replace(/<\/script/gi,'<\\/script')).join('\n');
let html=readFileSync('index.html','utf8').replace(/<link rel="stylesheet"[^>]+>/,'<style>'+css+'</style>').replace(/<script src=[^>]+><\/script>\s*/g,'');
html=html.replace('</body>','<script>'+scripts+'</script></body>');
writeFileSync('session-offline.html',html);
console.log('Built self-contained chapter website: session-offline.html.');
