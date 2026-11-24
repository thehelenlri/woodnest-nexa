import fs from 'node:fs';

const path = 'src/WoodNest.tsx';

let code = fs.readFileSync(path, 'utf8');

if (!code.includes('// WOODNEST_PREMIUM_STORIES')) {

  const firstMarker = code.indexOf(
    '04 / THE WOODNEST WAY'
  );

  const secondMarker = code.indexOf(
    '05 / GUEST STORIES'
  );

  if(firstMarker < 0 || secondMarker < 0) {
    throw new Error(
      'Original WoodNest sections were not found.'
    );
  }

  const start = code.lastIndexOf(
    '<section',
    firstMarker
  );

  const closing = code.indexOf(
    '</section>',
    secondMarker
  );

  if(start < 0 || closing < 0) {
    throw new Error(
      'Section boundaries not found. Original file preserved.'
    );
  }

  const end = closing + '</section>'.length;

  if (!fs.existsSync(path+'.before-premium-stories')) {
    fs.copyFileSync(
      path,
      path+'.before-premium-stories'
    );
  }

  code =
    code.slice(0,start) +

    `<WoodNestBenefits fa={fa} navigate={go}/>

      <WoodNestStories fa={fa} navigate={go}/>` +

    code.slice(end);

  code =
    "import { WoodNestBenefits, WoodNestStories } from './WoodNestStories';\n"
    + code;

  code += '\n// WOODNEST_PREMIUM_STORIES\n';

  fs.writeFileSync(path,code,'utf8');
}

console.log('Premium WoodNest sections installed.');
console.log('Why stay with us: upgraded.');
console.log('Guest stories: upgraded.');
console.log('All other website and admin pages preserved.');
