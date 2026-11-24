import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const file='src/WoodNest.tsx';

if(!fs.existsSync(file)){
  throw new Error('WoodNest.tsx not found.');
}

const original=fs.readFileSync(file,'utf8');

let code=original;

try{

  if(!code.includes('// WOODNEST_FOREST_CONTACT')){

    const marker=/\{\s*path\s*===\s*['"]\/contact['"]\s*&&\s*<main\b/;

    const match=marker.exec(code);

    if(!match){
      throw new Error('Original Contact page was not found.');
    }

    const start=match.index;

    const endMatch=/<\/main>\s*\}/.exec(
      code.slice(start)
    );

    if(!endMatch){
      throw new Error('Contact page boundary was not found.');
    }

    const end=start+endMatch.index+endMatch[0].length;

    code=
      code.slice(0,start)+

      `{path==='/contact'&&
        <WoodNestContact fa={fa} navigate={go}/>
      }`+

      code.slice(end);

    code=
      "import WoodNestContact from './WoodNestContact';\n"+
      code;

    code+='\n// WOODNEST_FOREST_CONTACT\n';

    fs.mkdirSync('.woodnest-backups',{
      recursive:true
    });

    fs.copyFileSync(
      file,
      '.woodnest-backups/WoodNest.before-contact.tsx'
    );

    fs.writeFileSync(file,code,'utf8');

  }

  const result=spawnSync(
    'npm run build',
    {
      shell:true,
      stdio:'inherit'
    }
  );

  if(result.status!==0){
    throw new Error('Build failed.');
  }

  console.log('WOODNEST CONTACT PAGE READY');
  console.log('Navbar and footer preserved.');
  console.log('Admin panel unchanged.');

}catch(error){

  fs.writeFileSync(file,original,'utf8');

  console.error(String(error));

  console.error(
    'Original WoodNest.tsx restored.'
  );

  process.exitCode=1;

}
