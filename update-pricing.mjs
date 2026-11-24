import fs from 'node:fs';

const p = 'src/ExtraPages.tsx';
let c = fs.readFileSync(p,'utf8');

if (!c.includes("import PremiumPricing from './PremiumPricing';")) {

  const start = c.indexOf('function Pricing(');
  const end = c.indexOf('function FAQ(',start);

  if(start < 0 || end < 0){
    throw new Error('Pricing component not found.');
  }

  if(!fs.existsSync(p+'.before-premium')){
    fs.copyFileSync(p,p+'.before-premium');
  }

  c = c.slice(0,start) +
    `function Pricing({fa}:{fa:boolean}){
      return <PremiumPricing fa={fa}/>;
    }\n\n` +
    c.slice(end);

  c = "import PremiumPricing from './PremiumPricing';\n" + c;

  fs.writeFileSync(p,c,'utf8');
}

console.log('Premium pricing installed.');
