import fs from 'node:fs';

const path='src/ExtraPages.tsx';

let code=fs.readFileSync(path,'utf8');

if(!code.includes(
  "import ModernRoles from './ModernRoles';"
)){

  const marker="case 'Roles & Permissions':content=<Roles fa={fa}/>;break;";

  if(!code.includes(marker)){
    throw new Error(
      'Roles & Permissions route not found.'
    );
  }

  if(!fs.existsSync(path+'.before-modern-roles')){
    fs.copyFileSync(
      path,path+'.before-modern-roles'
    );
  }

  code=code.replace(
    marker,
    "case 'Roles & Permissions':content=<ModernRoles fa={fa}/>;break;"
  );

  code="import ModernRoles from './ModernRoles';\n"+code;

  fs.writeFileSync(path,code,'utf8');
}

console.log('Modern Roles & Permissions installed.');
console.log('All other pages preserved.');
