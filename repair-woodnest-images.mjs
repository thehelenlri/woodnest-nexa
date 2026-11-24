import fs from 'node:fs';
import {spawnSync} from 'node:child_process';

const dir='public/images/woodnest';
const base='/images/woodnest/';
const original='public/images/nexa-landing-forest.jpg';

fs.mkdirSync(dir,{recursive:true});

function validJpg(file){

  if(!fs.existsSync(file))return false;

  const b=fs.readFileSync(file);

  return b.length>1000 &&
    b[0]===255 &&
    b[1]===216 &&
    b[b.length-2]===255 &&
    b[b.length-1]===217;

}

if(!validJpg(original)){
  throw new Error(
    'The original working forest image was not found.'
  );
}

fs.copyFileSync(original,dir+'/fallback.jpg');
fs.copyFileSync(original,dir+'/hero.jpg');
fs.copyFileSync(original,dir+'/spruce.jpg');

const names=[
  'hero','spruce','maple','evergreen',
  'alpine','meadow','lake','forest',
  'interior','bedroom','hiking',
  'camping','winter','autumn'
];

const assets={};

for(const name of names){

  const target=dir+'/'+name+'.jpg';

  if(!validJpg(target)){

    fs.copyFileSync(
      dir+'/fallback.jpg',
      target
    );

    console.log('Fallback:',name);

  }else{

    console.log('Image ready:',name);

  }

  assets[name]=base+name+'.jpg';

}

fs.writeFileSync(
  'src/woodnest-assets.ts',
  'export const woodnestImages = '+
  JSON.stringify(assets,null,2)+
  ' as const;\n'
);

fs.writeFileSync(
  dir+'/assets.json',
  JSON.stringify(assets,null,2)
);

const ids={
  '1510798831971-661eb04b3739':'maple',
  '1449158743715-0a90ebb6d2d8':'evergreen',
  '1449844908441-8829872d2607':'evergreen',
  '1448375240586-882707db888b':'forest',
  '1464822759023-fed622ff2c3b':'alpine',
  '1470770841072-f978cf4d019e':'meadow',
  '1473448912268-2022ce9509d8':'lake',
  '1600210492486-724fe5c67fb0':'interior',
  '1616594039964-ae9021a400a0':'bedroom',
  '1551632811-561732d1e306':'hiking',
  '1500530855697-b586d89ba3ee':'camping',
  '1418985991508-e47386d96a71':'winter',
  '1476820865390-c52aeebb9891':'autumn'
};

const files=fs.readdirSync('src').filter(
  f=>/^woodnest.*\.(tsx|ts|css)$/i.test(f)
);

const backups=new Map();

try{

  for(const name of files){

    const file='src/'+name;

    let code=fs.readFileSync(file,'utf8');
    const old=code;

    code=code.replace(
      /https:\/\/images\.unsplash\.com\/photo-([a-z0-9-]+)(?:\?[^'"\s)<>`]*)?/g,
      (_,id)=>assets[ids[id]]||assets.hero
    );

    code=code.replaceAll(
      '/images/nexa-landing-forest.jpg',
      assets.hero
    );

    code=code.replaceAll(
      '/images/woodnest/fallback.svg',
      '/images/woodnest/fallback.jpg'
    );

    if(name==='WoodNest.tsx'){

      const start=code.indexOf('function Photo(');

      if(start>=0){

        const end=code.indexOf(
          'export default function WoodNest',
          start
        );

        if(end<0){
          throw new Error('Photo component boundary not found.');
        }

        const closing=code.indexOf('\n}',start);

        if(closing<0||closing>=end){
          throw new Error('Photo component ending not found.');
        }

        const photo=`function Photo({
  lodge,
  className=''
}:{
  lodge:Lodge;
  className?:string;
}){

  return <img
    key={lodge.image}
    src={lodge.image}
    alt={lodge.name}
    className={className}
    loading="lazy"
    decoding="async"
    style={{
      objectPosition:lodge.position,
      visibility:'visible'
    }}
    onError={e=>{
      const img=e.currentTarget;
      const fallback='/images/woodnest/fallback.jpg';

      img.style.visibility='visible';

      if(!img.src.endsWith(fallback)){
        img.src=fallback;
      }
    }}
  />;

}`;

        code=code.slice(0,start)+photo+
          code.slice(closing+2);

      }

      const lodgeNames=[
        'spruce','maple','evergreen',
        'alpine','meadow','lake'
      ];

      const listStart=code.indexOf(
        'const lodges: Lodge[]'
      );

      if(listStart>=0){

        const listEnd=code.indexOf('];',listStart);

        if(listEnd>=0){

          let list=code.slice(listStart,listEnd);

          let index=0;

          list=list.replace(
            /image:\s*(?:['"][^'"]+['"]|forest|woodnestImages\.\w+)/g,
            match=>{
              if(index>=lodgeNames.length)return match;

              return "image: '"+
                assets[lodgeNames[index++]]+"'";
            }
          );

          code=code.slice(0,listStart)+
            list+code.slice(listEnd);

        }

      }

    }

    if(code!==old){

      backups.set(file,old);

      fs.writeFileSync(
        file+'.before-image-repair',
        old
      );

      fs.writeFileSync(file,code,'utf8');

      console.log('Updated:',file);

    }

  }

  const build=spawnSync(
    'npm run build',
    {shell:true,stdio:'inherit'}
  );

  if(build.status!==0){
    throw new Error('Build failed.');
  }

  console.log('WOODNEST IMAGES READY');

}catch(error){

  for(const [file,content] of backups){
    fs.writeFileSync(file,content,'utf8');
  }

  console.error(String(error));
  console.error('Modified source files restored.');

  process.exitCode=1;

}
