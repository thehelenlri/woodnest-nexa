import fs from 'node:fs';

const path = 'src/ExtraPages.tsx';
let code = fs.readFileSync(path, 'utf8');

if (!code.includes("import ModernFAQ from './ModernFAQ';")) {

  const start = code.indexOf('function FAQ(');
  const end = code.indexOf('function Landing(', start);

  if (start < 0 || end < 0) {
    throw new Error('FAQ component not found.');
  }

  if (!fs.existsSync(path + '.before-faq')) {
    fs.copyFileSync(path, path + '.before-faq');
  }

  code =
    code.slice(0, start) +
    `function FAQ({fa}:{fa:boolean}){
      return <ModernFAQ fa={fa}/>;
    }\n\n` +
    code.slice(end);

  code =
    "import ModernFAQ from './ModernFAQ';\n" +
    code;

  fs.writeFileSync(path, code, 'utf8');
}

console.log('Modern FAQ installed successfully.');
