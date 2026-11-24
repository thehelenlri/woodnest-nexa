import fs from 'node:fs';

const path='src/ExtraPages.tsx';
let code=fs.readFileSync(path,'utf8');

if(!code.includes(
  "import CinematicLanding from './CinematicLanding';"
)){

  const start=code.indexOf('function Landing(');
  const end=code.indexOf(
    'export default function ExtraPages',
    start
  );

  if(start<0||end<0){
    throw new Error('Landing component not found.');
  }

  if(!fs.existsSync(path+'.before-cinematic')){
    fs.copyFileSync(
      path,
      path+'.before-cinematic'
    );
  }

  code=
    code.slice(0,start)+
    `function Landing({fa}:{fa:boolean}){
      return <CinematicLanding fa={fa}/>;
    }\n\n`+
    code.slice(end);

  code=
    "import CinematicLanding from './CinematicLanding';\n"+
    code;

  fs.writeFileSync(path,code,'utf8');
}

console.log('Cinematic Landing Page installed.');
console.log('All other pages preserved.');
