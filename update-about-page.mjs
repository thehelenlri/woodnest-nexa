import fs from 'node:fs';

const file = './src/WoodNest.tsx';
const backup = './src/WoodNest.tsx.about-backup';

if (!fs.existsSync(file)) {
  throw new Error('src/WoodNest.tsx not found');
}

let code = fs.readFileSync(file, 'utf8');

if (!fs.existsSync(backup)) {
  fs.copyFileSync(file, backup);
}

if (!code.includes("import WoodNestAbout from './WoodNestAbout';")) {
  code = "import WoodNestAbout from './WoodNestAbout';\n" + code;
}

if (!code.includes('// WOODNEST_ABOUT_CUSTOM_PAGE')) {
  const lastReturn = code.lastIndexOf('return (');

  if (lastReturn === -1) {
    throw new Error('Main return block not found');
  }

  const injection = `
  if (path === '/about') {
    return <WoodNestAbout fa={fa} navigate={go} />;
  }

`;

  code = code.slice(0, lastReturn) + injection + code.slice(lastReturn);
  code += '\n// WOODNEST_ABOUT_CUSTOM_PAGE\n';
}

fs.writeFileSync(file, code, 'utf8');
console.log('About page installed.');
