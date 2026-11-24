import fs from 'node:fs';

const file = 'src/WoodNestFooter.tsx';

let code = fs.readFileSync(file, 'utf8');

fs.copyFileSync(file, file + '.landscape-backup');

code = code.replace(
  /viewBox="0 0 1440 550"(?!\s+preserveAspectRatio)/,
  'viewBox="0 0 1440 550" preserveAspectRatio="xMidYMid slice"'
);

fs.writeFileSync(file, code, 'utf8');

console.log('Immersive landscape footer updated.');
