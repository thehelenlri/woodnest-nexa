import fs from 'node:fs';
import {spawnSync} from 'node:child_process';

const file='src/WoodNest.tsx';
const original=fs.readFileSync(file,'utf8');

try{

  let code=original;

  if(!code.includes('// WOODNEST_DESTINATIONS_V1')){

    const marker=/\{\s*path\s*===\s*['"]\/destinations['"]\s*&&\s*<main\b/;

    const match=marker.exec(code);

    if(!match){
      throw new Error(
        'Original destinations page not found.'
      );
    }

    const start=match.index;

    const closing=/<\/main>\s*\}/.exec(
      code.slice(start)
    );

    if(!closing){
      throw new Error(
        'Destinations page boundary not found.'
      );
    }

    const end=start+closing.index+closing[0].length;

    code=
      code.slice(0,start)+
      `{path==='/destinations' &&
        <WoodNestDestinations
          fa={fa}
          navigate={go}/>
      }`+
      code.slice(end);

    code=
      "import WoodNestDestinations from './WoodNestDestinations';\n"+
      code;

    // Connect destination filters if not already supported.

    if(!code.includes("params.get('destination')")){

      const navigation=/function go\(url:\s*string\)\s*\{/;

      if(!navigation.test(code)){
        throw new Error('Navigation function not found.');
      }

      code=code.replace(
        navigation,
        `function go(url: string) {

          if(url.startsWith('/lodges?')){
            const params=new URLSearchParams(
              url.split('?')[1]
            );

            setQuery(
              params.get('destination')||''
            );

            setCategory('all');
            setGuests(1);
            setMaxPrice(600);

            url='/lodges';
          }

        `
      );
    }

    code+='\n// WOODNEST_DESTINATIONS_V1\n';

    fs.mkdirSync(
      '.woodnest-backups',
      {recursive:true}
    );

    fs.copyFileSync(
      file,
      '.woodnest-backups/WoodNest.before-destinations.tsx'
    );

    fs.writeFileSync(file,code,'utf8');

  }

  const build=spawnSync(
    'npm run build',
    {
      shell:true,
      stdio:'inherit'
    }
  );

  if(build.status!==0){
    throw new Error('Build failed.');
  }

  console.log('==============================');
  console.log('NEW DESTINATIONS PAGE READY');
  console.log('Existing local photos preserved');
  console.log('Navbar and footer preserved');
  console.log('Admin panel unchanged');
  console.log('==============================');

}catch(error){

  fs.writeFileSync(file,original,'utf8');

  console.error(String(error));
  console.error('Original WoodNest.tsx restored.');

  process.exitCode=1;

}
