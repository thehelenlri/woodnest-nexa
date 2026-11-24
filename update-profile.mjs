import fs from 'node:fs';

const path = 'src/ExtraPages.tsx';
let code = fs.readFileSync(path,'utf8');

if(!code.includes("import ModernProfile from './ModernProfile';")){

  const marker =
    "case 'User Profile':content=<Profile {...props}/>;break;";

  if(!code.includes(marker)){
    throw new Error('User Profile route not found.');
  }

  if(!fs.existsSync(path+'.before-modern-profile')){
    fs.copyFileSync(path,path+'.before-modern-profile');
  }

  code=code.replace(
    "case 'User Settings':",
    "case 'User Settings':content=<Profile {...props}/>;break;"
  );

  code=code.replace(
    marker,
    "case 'User Profile':content=<ModernProfile fa={fa}/>;break;"
  );

  code=
    "import ModernProfile from './ModernProfile';\n"+
    code;

  fs.writeFileSync(path,code,'utf8');
}

console.log('Modern User Profile installed.');
console.log('Other pages preserved.');
