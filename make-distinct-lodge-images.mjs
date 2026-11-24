import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const woodNestFile = 'src/WoodNest.tsx';
const assetsFile = 'src/woodnest-assets.ts';
const imgDir = 'public/images/woodnest';

fs.mkdirSync(imgDir, { recursive: true });

function sceneSvg({
  title,
  skyTop,
  skyBottom,
  mountain1,
  mountain2,
  hill,
  water,
  trees,
  cabinWall,
  cabinRoof,
  window,
  accent,
  lake = false,
  snow = false,
  autumn = false,
  meadow = false
}) {
  const treeSet = Array.from({ length: 15 }, (_, i) => {
    const x = 60 + i * 85;
    const y = 260 + (i % 4) * 18;
    const s = 0.75 + (i % 3) * 0.16;
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="${trees}">
      <path d="M0 0L-24 54H-12L-38 96H-7V115H7V96H38L12 54H24Z"/>
    </g>`;
  }).join('');

  const snowCaps = snow ? `
    <path d="M130 258L220 158L315 258L252 223L220 258L187 223Z" fill="#eef5f7"/>
    <path d="M430 250L580 110L715 250L628 204L580 250L530 204Z" fill="#eef5f7"/>
    <path d="M850 260L1020 135L1170 260L1086 214L1020 260L962 214Z" fill="#eef5f7"/>
  ` : '';

  const autumnTrees = autumn ? `
    <circle cx="275" cy="395" r="44" fill="#d67b46"/>
    <circle cx="315" cy="408" r="34" fill="#c95c35"/>
    <circle cx="990" cy="415" r="46" fill="#d18a33"/>
    <circle cx="1040" cy="426" r="34" fill="#b84b29"/>
  ` : '';

  const meadowDetails = meadow ? `
    <path d="M0 500Q180 455 350 515T760 520T1280 490V800H0Z" fill="#6b8a5c" opacity=".35"/>
    <circle cx="250" cy="465" r="5" fill="#f6de88"/>
    <circle cx="275" cy="478" r="5" fill="#ffd57d"/>
    <circle cx="300" cy="462" r="5" fill="#f3c268"/>
    <circle cx="950" cy="470" r="5" fill="#f6de88"/>
    <circle cx="980" cy="484" r="5" fill="#ffd57d"/>
    <circle cx="1010" cy="468" r="5" fill="#f3c268"/>
  ` : '';

  const waterBlock = lake ? `
    <path d="M0 518Q180 498 355 530T710 550T1090 522T1400 535V800H0Z" fill="${water}"/>
    <path d="M75 560Q130 548 188 560M310 590Q366 580 434 590M790 575Q864 562 932 575M1080 598Q1150 586 1228 598"
      stroke="#d7edf3" stroke-width="5" stroke-linecap="round" opacity=".35"/>
  ` : '';

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 900">
  <defs>
    <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0%" stop-color="${skyTop}"/>
      <stop offset="100%" stop-color="${skyBottom}"/>
    </linearGradient>
    <linearGradient id="mist" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity=".12"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect width="1400" height="900" fill="url(#sky)"/>
  <circle cx="1160" cy="146" r="58" fill="${accent}" opacity=".75"/>

  <path d="M0 350L165 170L315 338L560 135L790 360L1055 145L1260 315L1400 250V900H0Z" fill="${mountain1}"/>
  <path d="M0 420L140 300L290 448L475 250L715 458L960 255L1165 438L1400 310V900H0Z" fill="${mountain2}"/>
  ${snowCaps}

  <path d="M0 525Q180 455 348 512T700 536T1084 505T1400 520V900H0Z" fill="${hill}"/>
  ${waterBlock}
  ${meadowDetails}

  ${treeSet}
  ${autumnTrees}

  <g transform="translate(470 455)">
    <rect x="0" y="110" width="450" height="220" rx="6" fill="${cabinWall}"/>
    <path d="M-35 120L125 -5H336L490 120Z" fill="${cabinRoof}"/>
    <rect x="42" y="150" width="96" height="82" rx="5" fill="${window}"/>
    <rect x="172" y="140" width="118" height="98" rx="5" fill="${window}"/>
    <rect x="320" y="150" width="88" height="82" rx="5" fill="${window}"/>
    <rect x="180" y="210" width="94" height="120" rx="4" fill="#4a342b"/>
    <path d="M42 150V232M90 150V232M172 140V238M231 140V238M320 150V232M364 150V232"
      stroke="#2a383b" stroke-width="5" opacity=".55"/>
    <path d="M0 180H450M0 215H450M0 250H450" stroke="#22343a" stroke-width="5" opacity=".15"/>
    <rect x="340" y="-18" width="22" height="74" fill="${cabinRoof}"/>
    <rect x="-20" y="330" width="490" height="18" fill="#23393e" opacity=".6"/>
  </g>

  <ellipse cx="700" cy="835" rx="520" ry="46" fill="#09171b" opacity=".18"/>
  <rect width="1400" height="900" fill="url(#mist)"/>

  <text x="60" y="90" fill="#f8f2de" font-size="34" font-family="Arial, sans-serif" font-weight="700" opacity=".9">${title}</text>
</svg>`;
}

const scenes = {
  'spruce.svg': sceneSvg({
    title: 'Spruce Hill Lodge',
    skyTop: '#6f97a8',
    skyBottom: '#163844',
    mountain1: '#4f7180',
    mountain2: '#395565',
    hill: '#284a45',
    water: '#4a727b',
    trees: '#1b3a3d',
    cabinWall: '#5f6b69',
    cabinRoof: '#26484f',
    window: '#efb664',
    accent: '#dde7d1',
    lake: false
  }),
  'maple.svg': sceneSvg({
    title: 'Maple Cottage',
    skyTop: '#d9ab74',
    skyBottom: '#704635',
    mountain1: '#9a694d',
    mountain2: '#7f543f',
    hill: '#556144',
    water: '#60737b',
    trees: '#67412f',
    cabinWall: '#7a5a46',
    cabinRoof: '#50352b',
    window: '#ffd08d',
    accent: '#f7d48e',
    autumn: true
  }),
  'evergreen.svg': sceneSvg({
    title: 'Evergreen Pine Lodge',
    skyTop: '#89a7b0',
    skyBottom: '#284149',
    mountain1: '#617d83',
    mountain2: '#455d66',
    hill: '#264740',
    water: '#567078',
    trees: '#16383a',
    cabinWall: '#5c6665',
    cabinRoof: '#233942',
    window: '#f5bf72',
    accent: '#f2f0cf'
  }),
  'alpine.svg': sceneSvg({
    title: 'Alpine Hideaway',
    skyTop: '#a8c6d9',
    skyBottom: '#44667a',
    mountain1: '#7896aa',
    mountain2: '#567388',
    hill: '#415b63',
    water: '#5e8795',
    trees: '#335056',
    cabinWall: '#73808a',
    cabinRoof: '#374b5d',
    window: '#ffd59a',
    accent: '#f4f7fb',
    snow: true,
    lake: true
  }),
  'meadow.svg': sceneSvg({
    title: 'Golden Meadow Cabin',
    skyTop: '#b7d5ca',
    skyBottom: '#5e7f68',
    mountain1: '#8aab95',
    mountain2: '#70896f',
    hill: '#7a9158',
    water: '#729a9d',
    trees: '#476449',
    cabinWall: '#7a654f',
    cabinRoof: '#465846',
    window: '#f8ca76',
    accent: '#f0e2a0',
    meadow: true
  }),
  'lake.svg': sceneSvg({
    title: 'Silent Lake Retreat',
    skyTop: '#98b8c8',
    skyBottom: '#3f6174',
    mountain1: '#7290a3',
    mountain2: '#587285',
    hill: '#355863',
    water: '#6fa7ba',
    trees: '#24444a',
    cabinWall: '#6e746d',
    cabinRoof: '#284851',
    window: '#ffd28e',
    accent: '#eef4f1',
    lake: true
  }),
  'fallback.svg': sceneSvg({
    title: 'WoodNest',
    skyTop: '#7da0ac',
    skyBottom: '#234553',
    mountain1: '#5e7b88',
    mountain2: '#46606b',
    hill: '#2f4f4b',
    water: '#64858d',
    trees: '#1d3d40',
    cabinWall: '#676d68',
    cabinRoof: '#2b454d',
    window: '#f0be72',
    accent: '#eef1db'
  })
};

for (const [name, content] of Object.entries(scenes)) {
  fs.writeFileSync(`${imgDir}/${name}`, content, 'utf8');
}

const assets = {
  hero: '/images/woodnest/spruce.svg',
  spruce: '/images/woodnest/spruce.svg',
  maple: '/images/woodnest/maple.svg',
  evergreen: '/images/woodnest/evergreen.svg',
  alpine: '/images/woodnest/alpine.svg',
  meadow: '/images/woodnest/meadow.svg',
  lake: '/images/woodnest/lake.svg',
  forest: '/images/woodnest/spruce.svg',
  interior: '/images/woodnest/maple.svg',
  bedroom: '/images/woodnest/evergreen.svg',
  hiking: '/images/woodnest/alpine.svg',
  camping: '/images/woodnest/meadow.svg',
  winter: '/images/woodnest/alpine.svg',
  autumn: '/images/woodnest/maple.svg'
};

fs.writeFileSync(
  assetsFile,
  'export const woodnestImages = ' + JSON.stringify(assets, null, 2) + ' as const;\n',
  'utf8'
);

if (!fs.existsSync(woodNestFile)) {
  throw new Error('src/WoodNest.tsx not found');
}

const original = fs.readFileSync(woodNestFile, 'utf8');
fs.copyFileSync(woodNestFile, woodNestFile + '.distinct-images-backup');

try {
  const listStart = original.indexOf('const lodges: Lodge[]');
  if (listStart < 0) throw new Error('lodges array not found');

  const arrStart = original.indexOf('[', listStart);
  const arrEnd = original.indexOf('];', arrStart);
  if (arrStart < 0 || arrEnd < 0) throw new Error('lodges array boundary not found');

  let segment = original.slice(listStart, arrEnd);

  const images = [
    '/images/woodnest/spruce.svg',
    '/images/woodnest/maple.svg',
    '/images/woodnest/evergreen.svg',
    '/images/woodnest/alpine.svg',
    '/images/woodnest/meadow.svg',
    '/images/woodnest/lake.svg'
  ];

  let idx = 0;
  segment = segment.replace(
    /image:\s*(?:'[^']*'|"[^"]*"|woodnestImages\.\w+|forest)/g,
    () => {
      if (idx >= images.length) return `image: '${images[images.length - 1]}'`;
      const value = `image: '${images[idx]}'`;
      idx += 1;
      return value;
    }
  );

  if (idx < 6) {
    throw new Error('Not all lodge image fields were updated');
  }

  const updated = original.slice(0, listStart) + segment + original.slice(arrEnd);

  fs.writeFileSync(woodNestFile, updated, 'utf8');

  console.log('Distinct local images created and connected.');

  const build = spawnSync('npm run build', {
    shell: true,
    stdio: 'inherit'
  });

  if (build.status !== 0) {
    fs.writeFileSync(woodNestFile, original, 'utf8');
    throw new Error('Build failed. Original WoodNest.tsx restored.');
  }

  console.log('BUILD SUCCESSFUL');

} catch (error) {
  fs.writeFileSync(woodNestFile, original, 'utf8');
  console.error(String(error));
  process.exitCode = 1;
}
