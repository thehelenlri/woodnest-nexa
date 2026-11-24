import fs from 'node:fs';

const file = 'src/WoodNest.tsx';

let code = fs.readFileSync(file, 'utf8');

fs.copyFileSync(file, file + '.before-error-fix');

// Fix About Us inside useEffect

code = code.replace(
  /if\s*\(\s*path\s*===\s*['"]\/about['"]\s*\)\s*\{\s*return\s*<WoodNestAbout[\s\S]*?\/>;\s*\}/g,
  ''
);

const aboutPattern = /\{\s*path\s*===\s*['"]\/about['"]\s*&&\s*<main\b[\s\S]*?<\/main>\s*\}/;

if (aboutPattern.test(code)) {

  code = code.replace(
    aboutPattern,
    "{path==='/about' && <WoodNestAbout fa={fa} navigate={go}/>}"
  );

} else if (!code.includes('<WoodNestAbout')) {

  const marker = /\{\s*path\s*===\s*['"]\/contact['"]\s*&&/;

  if (!marker.test(code)) {
    throw new Error('Page insertion point not found.');
  }

  code = code.replace(marker, match =>
    "{path==='/about' && <WoodNestAbout fa={fa} navigate={go}/>}\n\n    " + match
  );

}

if (!code.includes("import WoodNestAbout from './WoodNestAbout'")) {
  code = "import WoodNestAbout from './WoodNestAbout';\n" + code;
}

fs.writeFileSync(file, code, 'utf8');

console.log('About Us fixed.');

// Fix missing image assets

const dir = 'public/images/woodnest';

fs.mkdirSync(dir, {recursive:true});

const fallback = '/images/woodnest/fallback.svg';

if (!fs.existsSync('public' + fallback)) {

  fs.writeFileSync('public' + fallback, `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 800">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#94b7ba"/>
        <stop offset="1" stop-color="#183e48"/>
      </linearGradient>
    </defs>
    <rect width="1400" height="800" fill="url(#sky)"/>
    <path d="M0 400L280 100L490 330L760 80L1100 360L1400 130V800H0Z" fill="#416d76"/>
    <path d="M0 540Q350 360 700 540T1400 480V800H0Z" fill="#244c43"/>
    ${Array.from({length:30},(_,i)=>
      `<path transform="translate(${i*50} ${300+(i*19)%150})" d="M0 0L-35 80H-15L-60 150H-8V175H8V150H60L15 80H35Z" fill="#173b39"/>`
    ).join('')}
    <rect x="450" y="480" width="430" height="230" fill="#73654f"/>
    <path d="M410 490L530 350H800L920 490Z" fill="#122f37"/>
    <rect x="490" y="520" width="100" height="100" fill="#efbd75"/>
    <rect x="650" y="510" width="170" height="200" fill="#dca05c"/>
    <path d="M540 520V620M735 510V710" stroke="#34433c" stroke-width="8"/>
  </svg>`);

}

const names = [
  'hero','spruce','maple','evergreen',
  'alpine','meadow','lake','interior',
  'bedroom','forest','hiking','camping',
  'winter','autumn'
];

const assets = {};

for (const name of names) {

  const extensions = ['jpg','jpeg','webp','png','svg'];

  const found = extensions
    .map(ext => `/images/woodnest/${name}.${ext}`)
    .find(p => fs.existsSync('public' + p) &&
      fs.statSync('public' + p).size > 100);

  const original = '/images/nexa-landing-forest.jpg';

  assets[name] = found ||
    (fs.existsSync('public' + original)
      ? original
      : fallback);

}

fs.writeFileSync(
  'src/woodnest-assets.ts',
  'export const woodnestImages = ' +
  JSON.stringify(assets,null,2) +
  ' as const;\n'
);

fs.writeFileSync(
  dir + '/assets.json',
  JSON.stringify(assets,null,2)
);

console.log('Image assets fixed.');
console.log('Both reported errors addressed.');
