import {readFileSync,writeFileSync,existsSync,copyFileSync,mkdirSync} from 'node:fs';
import {extname} from 'node:path';
const root=existsSync('public/index.html')?'public/':'';
const read=path=>readFileSync(path,'utf8');
const previewMode=existsSync('private-preview.flag');
const pages={};
const types={'.js':'text/javascript; charset=utf-8','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.md':'text/plain; charset=utf-8'};
for(const name of ['index.html','game.js','language.js','rules.js','places.js','map.js','app.css','style.css','modes.css','assets/welcome.webp','assets/mark.svg','assets/camera.svg','assets/meal.svg','assets/town.svg','assets/campus.svg',...(previewMode?['tour.js','tour.css','campus3d.js','assets/world.js','assets/routes.js','vendor/three.min.js','vendor/LICENSE-three.txt']:[]),'CREDITS.md','LICENSE']){
  const ext=extname(name);
  let body=readFileSync(root+name,ext==='.webp'?'base64':'utf8');
  if(name==='index.html')body=body.replace('<body ','<body data-hosted="true" '+(previewMode?'data-preview="true" ':''));
  pages['/'+name]=[types[ext]||'text/plain',body];
}
const worker=[read(root+'places.js'),read(root+'rules.js'),read('server/api.mjs'),read('server/benchmarks.mjs'),'const previewMode='+previewMode+';',
  'const pages='+JSON.stringify(pages)+';',read('server/worker.mjs')].join('\n');
mkdirSync('dist/server',{recursive:true});
writeFileSync('dist/server/index.js',worker);
if(existsSync('.openai/hosting.json')){
  mkdirSync('dist/.openai',{recursive:true});
  copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
}
