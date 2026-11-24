import fs from 'node:fs';
const p='src/main.tsx';
let c=fs.readFileSync(p,'utf8');
if(!c.includes("import './extra-pages.css';")){
  c=c.replace("import './style.css';","import './style.css';\nimport './extra-pages.css';");
  fs.writeFileSync(p,c,'utf8');
}
