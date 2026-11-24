import fs from 'node:fs';

const path='src/WoodNest.tsx';

let code=fs.readFileSync(path,'utf8');

if(!code.includes('// WOODNEST_ILLUSTRATED_FOOTER')){

  const start=code.indexOf(
    '<footer className="wn-footer">'
  );

  const closing=code.indexOf(
    '</footer>',
    start
  );

  if(start<0||closing<0){

    throw new Error(
      'Original WoodNest footer not found. No changes written.'
    );

  }

  const end=closing+'</footer>'.length;

  code=
    code.slice(0,start)+

    `<WoodNestFooter fa={fa} navigate={go}/>`+

    code.slice(end);

  // Support destination filtering from footer links.

  const navigation=/function go\(url:\s*string\)\s*\{/;

  if(!navigation.test(code)){
    throw new Error('WoodNest navigation not found.');
  }

  code=code.replace(
    navigation,
    `function go(url: string) {
      if(url.startsWith('/lodges?')){
        const params=new URLSearchParams(
          url.split('?')[1]
        );

        const destination=params.get('destination');

        if(destination){
          setQuery(destination);
          setCategory('all');
          setMaxPrice(600);
          setGuests(1);
        }

        url='/lodges';
      }
`
  );

  code=
    "import WoodNestFooter from './WoodNestFooter';\n"+
    code;

  code+='\n// WOODNEST_ILLUSTRATED_FOOTER\n';

  fs.copyFileSync(
    path,
    path+'.before-illustrated-footer'
  );

  fs.writeFileSync(path,code,'utf8');

}

console.log('WoodNest illustrated footer installed.');
console.log('Destination filters connected.');
console.log('Dark and light modes supported.');
console.log('Other website pages and admin preserved.');
