import fs from 'node:fs';
import {spawnSync} from 'node:child_process';

const file='src/WoodNest.tsx';
const original=fs.readFileSync(file,'utf8');

let code=original;

try{

  const start=code.indexOf('function Photo(');

  if(start<0){
    throw new Error('Photo function not found.');
  }

  const nextFunction=/\n(?:export\s+default\s+)?function\s+\w+\s*\(/g;

  nextFunction.lastIndex=start+15;

  const next=nextFunction.exec(code);

  if(!next){
    throw new Error('Photo function boundary not found.');
  }

  const photo=`function Photo({
    lodge,
    className = ''
  }: {
    lodge: Lodge;
    className?: string;
  }) {
    return (
      <img
        key={lodge.image}
        src={lodge.image}
        alt={lodge.name}
        className={className}
        loading="lazy"
        decoding="async"
        style={{
          objectPosition:lodge.position,
          visibility:'visible',
          opacity:1
        }}
        onError={e=>{
          const img=e.currentTarget;
          const fallback='/images/woodnest/fallback.jpg';

          img.style.visibility='visible';
          img.style.opacity='1';

          if(!img.src.endsWith(fallback)){
            img.src=fallback;
          }
        }}
      />
    );
  }

`;

  code=code.slice(0,start)+photo+code.slice(next.index);

  const names=[
    'spruce',
    'maple',
    'evergreen',
    'alpine',
    'meadow',
    'lake'
  ];

  const listStart=code.indexOf('const lodges: Lodge[]');
  const listEnd=code.indexOf('];',listStart);

  if(listStart<0||listEnd<0){
    throw new Error('Lodge list not found.');
  }

  let list=code.slice(listStart,listEnd);
  let index=0;

  list=list.replace(
    /image:\s*(?:['"][^'"]+['"]|forest|woodnestImages\.\w+)/g,
    match=>{
      if(index>=names.length)return match;

      return "image: '/images/woodnest/"+names[index++]+".jpg'";
    }
  );

  if(index!==6){
    throw new Error('Expected six lodge images.');
  }

  code=code.slice(0,listStart)+list+code.slice(listEnd);

  fs.copyFileSync(file,file+'.safe-backup');
  fs.writeFileSync(file,code,'utf8');

  console.log('Photo function repaired.');
  console.log('Local image paths connected.');

  const build=spawnSync(
    'npm run build',
    {shell:true,stdio:'inherit'}
  );

  if(build.status!==0){
    throw new Error('Build failed.');
  }

  console.log('BUILD SUCCESSFUL');

}catch(error){

  fs.writeFileSync(file,original,'utf8');

  console.error(String(error));
  console.error('Original source restored.');

  process.exitCode=1;

}
