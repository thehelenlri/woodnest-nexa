import fs from 'node:fs';

const mainPath='src/main.tsx';
const landingPath='src/CinematicLanding.tsx';

let main=fs.readFileSync(mainPath,'utf8');
let landing=fs.readFileSync(landingPath,'utf8');

function replaceRequired(code,from,to){
  if(!code.includes(from)){
    throw new Error('Required code not found: '+from);
  }
  return code.replace(from,to);
}

if(!main.includes('// NEXA_STANDALONE_LANDING')){

  main=replaceRequired(
    main,
    "const [page,setPage]=useState('Sales');",
    `const [page,setPage]=useState(()=>{
      const pending=sessionStorage.getItem('nexa-open-page');
      sessionStorage.removeItem('nexa-open-page');
      return pending||'Sales';
    });`
  );

  main=replaceRequired(
    main,
    '<Sidebar page={page} setPage={setPage} fa={fa}/>',
    `<Sidebar page={page} fa={fa} setPage={(next)=>{
      if(next==='Landing Page'){
        window.location.assign('/landing');
      }else{
        setPage(next);
      }
    }}/>`
  );

  main=replaceRequired(
    main,
    '<App />',
    "{window.location.pathname.replace(/\\/$/,'')==='/landing'?<StandaloneLanding/>:<App/>}"
  );

  main="import StandaloneLanding from './StandaloneLanding';\n"+main;

  main+='\n// NEXA_STANDALONE_LANDING\n';

}

if(!landing.includes('// NEXA_LANDING_SHOWCASE')){

  const start=landing.indexOf('  function navigate(page:string)');
  const end=landing.indexOf('  function openSection(',start);

  if(start<0||end<0){
    throw new Error('Landing navigation not found.');
  }

  landing=landing.slice(0,start)+

    `  function navigate(page:string){
      sessionStorage.setItem('nexa-open-page',page);
      window.location.assign('/');
    }

`+landing.slice(end);

  landing=replaceRequired(
    landing,
    '<footer className="cl-footer">',
    `<LandingShowcase fa={fa} navigate={navigate}/>

      <footer className="cl-footer">`
  );

  landing="import LandingShowcase from './LandingShowcase';\n"+landing;

  landing+='\n// NEXA_LANDING_SHOWCASE\n';

}

if(!fs.existsSync(mainPath+'.before-standalone')){
  fs.copyFileSync(
    mainPath,mainPath+'.before-standalone'
  );
}

if(!fs.existsSync(landingPath+'.before-showcase')){
  fs.copyFileSync(
    landingPath,landingPath+'.before-showcase'
  );
}

fs.writeFileSync(mainPath,main,'utf8');
fs.writeFileSync(landingPath,landing,'utf8');

console.log('Standalone landing page installed.');
console.log('New route: /landing');
console.log('Dashboard and other modules preserved.');
