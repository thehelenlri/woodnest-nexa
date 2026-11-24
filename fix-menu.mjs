import fs from 'node:fs';

const path = 'src/main.tsx';
let code = fs.readFileSync(path, 'utf8');

code = code.replaceAll(
  '{item.hasArrow &&',
  "{'hasArrow' in item && item.hasArrow &&"
);

code = code.replaceAll(
  '{item.external &&',
  "{'external' in item && item.external &&"
);

fs.writeFileSync(path, code, 'utf8');

console.log('TypeScript errors fixed successfully.');
