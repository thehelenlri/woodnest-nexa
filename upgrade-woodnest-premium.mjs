import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const backupDir='.woodnest-backups/premium-v2';

fs.mkdirSync(backupDir,{recursive:true});

const originals=new Map();

function update(file,content){

  if(!originals.has(file)){
    originals.set(
      file,
      fs.existsSync(file)?fs.readFileSync(file):null
    );

    if(fs.existsSync(file)){
      const backup=path.join(backupDir,file);
      fs.mkdirSync(path.dirname(backup),{recursive:true});

      if(!fs.existsSync(backup)){
        fs.copyFileSync(file,backup);
      }
    }
  }

  fs.writeFileSync(file,content,'utf8');
}

function rollback(){
  for(const [file,content] of originals){
    if(content===null){
      fs.rmSync(file,{force:true});
    }else{
      fs.writeFileSync(file,content);
    }
  }
}

function required(code,from,to){
  if(!code.includes(from)){
    throw new Error('Expected source not found: '+from.slice(0,100));
  }
  return code.replace(from,to);
}

const assets=JSON.parse(
  fs.readFileSync('public/images/woodnest/assets.json','utf8')
);

try{

  const file='src/WoodNest.tsx';

  let code=fs.readFileSync(file,'utf8');

  if(!code.includes('// WOODNEST_PREMIUM_V2')){

    code=`import {
      PremiumHero,
      PremiumExperiences,
      PremiumInteriors,
      PremiumSeasons,
      PremiumActivities,
      PremiumOffer,
      PremiumFAQ,
      PremiumCTA,
      PremiumNavbarEnhancements
    } from './WoodNestPremium';

    import {woodnestImages} from './woodnest-assets';

`+code;

    // Local images for every lodge.

    code=code.replace(
      /const forest\s*=\s*['"][^'"]+['"];/,
      'const forest = woodnestImages.hero;'
    );

    const lodgeImages=[
      'spruce','maple','evergreen',
      'alpine','meadow','lake'
    ];

    let imageIndex=0;

    code=code.replace(
      /image:\s*(?:forest|['"]https:\/\/images\.unsplash\.com\/[^'"]+['"])/g,
      match=>{
        if(imageIndex>=lodgeImages.length)return match;
        return 'image: woodnestImages.'+lodgeImages[imageIndex++];
      }
    );

    if(imageIndex!==6){
      console.warn('Some lodge image entries differed from the expected version.');
    }

    // Correct date handling.

    const dateHelper=`
function wnNextDate(value:string){
  const date=new Date(value+'T12:00:00');
  if(Number.isNaN(date.getTime()))return localDate(1);
  date.setDate(date.getDate()+1);
  return [
    date.getFullYear(),
    String(date.getMonth()+1).padStart(2,'0'),
    String(date.getDate()).padStart(2,'0')
  ].join('-');
}

`;

    code=required(
      code,
      'export default function WoodNest()',
      dateHelper+'export default function WoodNest()'
    );

    code=code.replaceAll(
      'min={start}',
      'min={wnNextDate(start)}'
    );

    code=code.replaceAll(
      'onChange={e=>setStart(e.target.value)}',
      `onChange={e=>{
        const next=e.target.value;
        setStart(next);
        if(next>=end)setEnd(wnNextDate(next));
      }}`
    );

    // Add new state and page metadata.

    code=required(
      code,
      "const [query, setQuery] = useState('');",
      `const [query, setQuery] = useState('');
      const [sort,setSort]=useState('recommended');
      const [homeLodgeId,setHomeLodgeId]=useState(4);
      const [quickView,setQuickView]=useState<Lodge|null>(null);

      useEffect(()=>{
        function scroll(){
          const site=document.querySelector('.wn-site');
          site?.classList.toggle('wp-scrolled',window.scrollY>30);

          const max=document.documentElement.scrollHeight-window.innerHeight;
          const value=max>0?window.scrollY/max*100:0;

          document.documentElement.style.setProperty(
            '--wp-scroll',Math.min(100,value)+'%'
          );
        }

        window.addEventListener('scroll',scroll,{passive:true});
        scroll();

        return ()=>window.removeEventListener('scroll',scroll);
      },[]);

      useEffect(()=>{
        const names:Record<string,string>={
          '/':'Nature Retreats',
          '/landing':'Nature Retreats',
          '/lodges':'Find a Lodge',
          '/destinations':'Destinations',
          '/favorites':'Favorites',
          '/about':'Our Story',
          '/contact':'Contact',
          '/login':'Your Account',
          '/register':'Create Account',
          '/my-bookings':'My Reservations'
        };

        document.title='WoodNest | '+(
          names[path]||'Lodge Details'
        );
      },[path]);

      useEffect(()=>{
        function close(e:KeyboardEvent){
          if(e.key==='Escape'){
            setQuickView(null);
            setConfirmed(null);
          }
        }

        window.addEventListener('keydown',close);
        return ()=>window.removeEventListener('keydown',close);
      },[]);
`
    );

    // Replace the old image with the cinematic slideshow.

    code=required(
      code,
      '<div className="wn-hero-image"/>',
      '<PremiumHero fa={fa}/>'
    );

    // Navbar enhancement.

    code=required(
      code,
      '<div className="wn-nav-actions">',
      `<div className="wn-nav-actions">
        <PremiumNavbarEnhancements fa={fa} navigate={go}/>`
    );

    // Destination and experience filters.
    // Replace existing go() query handling safely.

    const goStart=code.indexOf('function go(url: string) {');

    const adminMarker=code.indexOf(
      "if (url === '/admin')",
      goStart
    );

    if(goStart<0||adminMarker<0){
      throw new Error('Navigation source not recognized.');
    }

    code=
      code.slice(0,goStart)+
      `function go(url: string) {

        if(url.startsWith('/lodges?')){
          const params=new URLSearchParams(url.split('?')[1]);

          setQuery(params.get('destination')||'');
          setCategory(params.get('category')||'all');
          setMaxPrice(600);
          setGuests(1);

          url='/lodges';
        }

        setQuickView(null);

        if(url==='/lodges' && path==='/lodges'){
          window.scrollTo({top:0,behavior:'auto'});
        }

      `+
      code.slice(adminMarker);

    code=code.replaceAll(
      "behavior:'instant'",
      "behavior:'auto'"
    );

    // Sort filtered accommodation results.

    const filterStart=code.indexOf('const filtered = lodges.filter');

    if(filterStart<0)throw new Error('Lodge filter not found.');

    const filterEnd=code.indexOf(');',filterStart);

    if(filterEnd<0)throw new Error('Filter boundary not found.');

    code=code.slice(0,filterEnd)+
      `).sort((a,b)=>{
        if(sort==='price-low')return a.price-b.price;
        if(sort==='price-high')return b.price-a.price;
        if(sort==='rating')return b.rating-a.rating;
        return a.id-b.id;
      });`+
      code.slice(filterEnd+2);

    code=required(
      code,
      '<div className="wn-filters">',
      `<div className="wn-filters">

        <label className="wp-sort">
          {tr('Sort by','مرتب‌سازی')}
          <select value={sort}
            onChange={e=>setSort(e.target.value)}>
            <option value="recommended">{tr('Recommended','پیشنهادی')}</option>
            <option value="price-low">{tr('Lowest price','کمترین قیمت')}</option>
            <option value="price-high">{tr('Highest price','بیشترین قیمت')}</option>
            <option value="rating">{tr('Top rated','بیشترین امتیاز')}</option>
          </select>
        </label>`
    );

    // Search autocomplete.

    code=code.replace(
      'placeholder={tr(\'Where to?\',\'کجا می‌خواهید بروید؟\')}/>',
      `list="wn-destination-list"
       placeholder={tr('Where to?','کجا می‌خواهید بروید؟')}/>

       <datalist id="wn-destination-list">
         {lodges.map(lodge=>
           <option key={lodge.id} value={fa?lodge.locationFa:lodge.location}/>
         )}
       </datalist>`
    );

    // Quick view button on every lodge card.

    code=required(
      code,
      '<div className="wn-card-footer">',
      `<button className="wp-quick-view"
        onClick={()=>setQuickView(lodge)}>
        {tr('Quick view','مشاهده سریع')}
      </button>

      <div className="wn-card-footer">`
    );

    // Home booking lodge selector.

    code=required(
      code,
      '{bookingForm(lodges[3])}',
      `<div className="wp-booking-selector">

        <div className="wp-booking-preview">

          <Photo lodge={lodges.find(l=>l.id===homeLodgeId)||lodges[3]}/>

          <label>
            {tr('Choose your lodge','انتخاب اقامتگاه')}

            <select value={homeLodgeId} onChange={e=>{
              const id=Number(e.target.value);
              setHomeLodgeId(id);
              const lodge=lodges.find(l=>l.id===id);
              if(lodge)setGuests(v=>Math.min(v,lodge.guests));
            }}>

              {lodges.map(lodge=>
                <option key={lodge.id} value={lodge.id}>
                  {fa?lodge.fa:lodge.name}
                </option>
              )}

            </select>

          </label>

        </div>

        {bookingForm(lodges.find(l=>l.id===homeLodgeId)||lodges[3])}

      </div>`
    );

    // Dynamic altitude and distance.

    code=code.replace(
      '<strong>1,620 m</strong>',
      `<strong>{([lodges[0],lodges[2],lodges[3]][region]).altitude.toLocaleString()} m</strong>`
    );

    code=code.replace(
      '<strong>15.4 km</strong>',
      `<strong>{([lodges[0],lodges[2],lodges[3]][region]).distance} km</strong>`
    );

    // Insert experiences before the destinations section.

    const mapMarker=code.indexOf('02 / EXPLORE THE WORLD');

    if(mapMarker<0)throw new Error('Destination section not found.');

    const mapStart=code.lastIndexOf('<section',mapMarker);

    code=
      code.slice(0,mapStart)+
      `<PremiumExperiences fa={fa} navigate={go}/>\n\n`+
      code.slice(mapStart);

    // Add the interior gallery before the booking experience.

    code=required(
      code,
      '<section className="wn-experience wn-reveal">',
      `<PremiumInteriors fa={fa} navigate={go}/>

      <section className="wn-experience wn-reveal">`
    );

    // Keep existing redesigned Benefits and Stories.

    const benefitsMarker='<WoodNestBenefits fa={fa} navigate={go}/>';

    if(code.includes(benefitsMarker)){

      code=code.replace(
        benefitsMarker,
        `<PremiumActivities fa={fa} navigate={go}/>

        <PremiumSeasons fa={fa} navigate={go}/>

        ${benefitsMarker}

        <PremiumOffer fa={fa} navigate={go}/>`
      );

    }else{

      const marker=code.indexOf('04 / THE WOODNEST WAY');

      if(marker<0)throw new Error('Benefits section not found.');

      const start=code.lastIndexOf('<section',marker);

      code=code.slice(0,start)+
        `<PremiumActivities fa={fa} navigate={go}/>
         <PremiumSeasons fa={fa} navigate={go}/>
         <PremiumOffer fa={fa} navigate={go}/>
        `+code.slice(start);
    }

    const storiesMarker='<WoodNestStories fa={fa} navigate={go}/>';

    if(code.includes(storiesMarker)){

      code=code.replace(
        storiesMarker,
        `${storiesMarker}

        <PremiumFAQ fa={fa} navigate={go}/>

        <PremiumCTA fa={fa} navigate={go}/>`
      );

    }else{

      const marker=code.indexOf('05 / GUEST STORIES');

      if(marker<0)throw new Error('Guest stories not found.');

      const closing=code.indexOf('</section>',marker)+10;

      code=code.slice(0,closing)+
        `<PremiumFAQ fa={fa} navigate={go}/>
         <PremiumCTA fa={fa} navigate={go}/>`+
        code.slice(closing);
    }

    // Photo errors always use a valid local illustration.

    code=code.replace(
      /onError=\{e => \{\s*if \(!e\.currentTarget\.src\.endsWith\(forest\)\) \{[\s\S]*?\}\s*\}\}/,
      `onError={e=>{
        const fallback='/images/woodnest/fallback.svg';
        if(!e.currentTarget.src.endsWith(fallback)){
          e.currentTarget.src=fallback;
        }
      }}`
    );

    // Replace gallery zoom with different sample photographs.

    code=code.replace(
      '<Photo lodge={selected} className={\'wn-gallery-photo zoom-\'+gallery}/>',
      `<Photo lodge={{
        ...selected,
        image:[
          selected.image,
          woodnestImages.interior,
          woodnestImages.bedroom
        ][gallery]||selected.image
      }} className="wn-gallery-photo"/>`
    );

    // Scroll indicator and quick view modal.

    const modal=`
    <div className="wp-scroll-progress" aria-hidden="true"/>

    {quickView&&<div className="wn-overlay"
      onClick={()=>setQuickView(null)}>

      <section className="wn-modal wp-quick-modal"
        role="dialog"
        aria-modal="true"
        aria-label={tr('Lodge preview','پیش نمایش اقامتگاه')}
        onClick={e=>e.stopPropagation()}>

        <button className="wp-close-quick"
          autoFocus
          aria-label={tr('Close','بستن')}
          onClick={()=>setQuickView(null)}>
          <X size={22}/>
        </button>

        <Photo lodge={quickView}/>

        <h2>{fa?quickView.fa:quickView.name}</h2>

        <p>{fa?quickView.locationFa:quickView.location}</p>

        <p>{quickView.guests} {tr('Guests','مسافر')} | Wi-Fi | ★ {quickView.rating}</p>

        <h2>\${quickView.price} <small>{tr('/night','/شب')}</small></h2>

        <button className="wn-primary wn-full"
          onClick={()=>go('/lodges/'+quickView.id)}>
          {tr('View lodge and reserve','مشاهده و رزرو اقامتگاه')}
        </button>

      </section>

    </div>}
`;

    code=required(
      code,
      '{notice&&<div className="wn-toast"',
      modal+'\n    {notice&&<div className="wn-toast"'
    );

    code+='\n// WOODNEST_PREMIUM_V2\n';

    update(file,code);
  }

  // Convert all previous WoodNest external images to local files.

  const known={
    '1449158743715-0a90ebb6d2d8':assets.spruce,
    '1448375240586-882707db888b':assets.forest,
    '1464822759023-fed622ff2c3b':assets.alpine,
    '1470770841072-f978cf4d019e':assets.meadow,
    '1473448912268-2022ce9509d8':assets.lake,
    '1510798831971-661eb04b3739':assets.maple
  };

  const files=[
    'src/WoodNest.tsx',
    'src/WoodNestStories.tsx',
    'src/woodnest.css',
    'src/woodnest-stories.css',
    'src/woodnest-footer.css'
  ];

  files.forEach(file=>{

    if(!fs.existsSync(file))return;

    const original=fs.readFileSync(file,'utf8');

    let result=original.replace(
      /https:\/\/images\.unsplash\.com\/photo-([0-9a-z-]+)(?:\?[^'"\s)<>`]*)?/g,
      (_,id)=>known[id]||assets.hero
    );

    result=result.replaceAll(
      '/images/nexa-landing-forest.jpg',
      assets.hero
    );

    // Real sample interior instead of the old exterior image.

    if(file==='src/WoodNestStories.tsx'){
      result=result.replace(
        /const interior\s*=\s*['"][^'"]+['"];/,
        `const interior = '${assets.interior}';`
      );
    }

    if(original!==result)update(file,result);

  });

  // SEO and favicon for the public website.

  if(fs.existsSync('index.html')){

    let html=fs.readFileSync('index.html','utf8');

    if(!html.includes('WOODNEST_META')){

      html=html.replace(
        /<title>[\s\S]*?<\/title>/,
        '<title>WoodNest | Nature Retreats</title>'
      );

      html=html.replace(
        /<link\b[^>]*rel=["'](?:icon|shortcut icon)["'][^>]*>/gi,
        ''
      );

      html=html.replace(
        '</head>',
        `<!-- WOODNEST_META -->
        <meta name="description" content="Explore peaceful forest cabins, mountain retreats and lakeside accommodation with WoodNest.">
        <meta name="theme-color" content="#0b2029">
        <link rel="icon" type="image/svg+xml" href="/woodnest-icon.svg">
        </head>`
      );

      update('index.html',html);

    }

  }

  update(
    'public/woodnest-icon.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="16" fill="#102c35"/>
      <path d="M32 7L17 27H24L10 46H28V56H36V46H54L40 27H47Z" fill="#e9cf95"/>
    </svg>`
  );

  console.log('Checking TypeScript and production build...');

  const result=spawnSync(
    'npm run build',
    {shell:true,stdio:'inherit'}
  );

  if(result.status!==0){
    throw new Error('Build failed. Rolling back original files.');
  }

  console.log('WoodNest Premium V2 installed successfully.');

}catch(error){

  rollback();

  console.error(String(error));

  console.error('Original modified files restored.');

  process.exitCode=1;

}
