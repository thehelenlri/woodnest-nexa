import fs from 'node:fs';

const path='src/ExtraPages.tsx';

let code=fs.readFileSync(path,'utf8');

if(!code.includes("import ModernSettings from './ModernSettings';")){

  const marker="case 'User Settings':content=<Profile {...props}/>;break;";

  if(!code.includes(marker)){
    throw new Error('User Settings route not found.');
  }

  if(!fs.existsSync(path+'.before-modern-settings')){
    fs.copyFileSync(path,path+'.before-modern-settings');
  }

  code=code.replace(
    marker,
    "case 'User Settings':content=<ModernSettings {...props}/>;break;"
  );

  code="import ModernSettings from './ModernSettings';\n"+code;

  fs.writeFileSync(path,code,'utf8');
}

const mainPath='src/main.tsx';
let main=fs.readFileSync(mainPath,'utf8');

if(!main.includes('NEXA_ACCENT_SETTINGS')){

  main+=`\n// NEXA_ACCENT_SETTINGS
try {
  const settings=JSON.parse(
    localStorage.getItem('nexa-modern-settings')||'{}'
  );

  if(typeof settings.accent==='string' &&
     /^#[0-9a-fA-F]{6}$/.test(settings.accent)){
    document.documentElement.style.setProperty(
      '--nexa-user-accent',
      settings.accent
    );
  }
}catch{}\n`;

  fs.writeFileSync(mainPath,main,'utf8');
}

console.log('Modern User Settings installed.');
console.log('User Profile preserved.');
