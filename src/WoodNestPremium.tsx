import {useState,useEffect} from 'react';
import {
  ArrowUpRight,ArrowLeft,ArrowRight,
  Trees,Mountain,Waves,Compass,
  ChevronDown,Plus,Minus,CalendarDays,
  Heart,Sparkles,Check,Sun,Snowflake,
  Leaf,Camera,Footprints,Flame,X,
  Pause,Play
} from 'lucide-react';

import {woodnestImages as images} from './woodnest-assets';
import './woodnest-premium.css';

type Props={
  fa:boolean;
  navigate:(path:string)=>void;
};

type ImageKey=keyof typeof images;

export function SafePhoto({
  src,alt,className=''
}:{
  src:string;
  alt:string;
  className?:string;
}){
  return <img
    src={src}
    alt={alt}
    className={className}
    loading="lazy"
    decoding="async"
    onError={e=>{
      const fallback='/images/woodnest/fallback.svg';
      if(!e.currentTarget.src.endsWith(fallback)){
        e.currentTarget.src=fallback;
      }
    }}
  />;
}

export function PremiumHero({fa}:{fa:boolean}){

  const scenes=[
    images.hero,
    images.alpine,
    images.meadow,
    images.lake
  ];

  const [index,setIndex]=useState(0);
  const [playing,setPlaying]=useState(
    ()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(()=>{
    if(!playing)return;

    const timer=window.setInterval(()=>{
      setIndex(old=>(old+1)%scenes.length);
    },8500);

    return ()=>window.clearInterval(timer);

  },[playing,scenes.length]);

  return <>
    <div className="wp-hero-scenes">
      {scenes.map((src,i)=>
        <div key={i}
          className={'wp-hero-scene '+(i===index?'active':'')}
          style={{backgroundImage:`url("${src}"),url("/images/woodnest/fallback.svg")`}}
        />
      )}
      <div className="wp-mist"/>
    </div>

    <div className="wp-hero-controls">

      <span>0{index+1} / 04</span>

      {scenes.map((_,i)=>
        <button
          key={i}
          aria-label={`Slide ${i+1}`}
          aria-pressed={i===index}
          className={'wp-slide-dot '+(i===index?'active':'')}
          onClick={()=>setIndex(i)}
        />
      )}

      <button className="wp-circle"
        aria-label={playing?'Pause slideshow':'Play slideshow'}
        onClick={()=>setPlaying(v=>!v)}>
        {playing?<Pause size={15}/>:<Play size={15}/>}
      </button>

    </div>

    <button className="wp-scroll-explore"
      onClick={()=>document.querySelector('.wn-search-wrap')
        ?.scrollIntoView({behavior:'smooth',block:'center'})}>
      {fa?'کشف کنید':'Scroll to explore'}
      <ChevronDown size={16}/>
    </button>
  </>;
}

export function PremiumExperiences({fa,navigate}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  const items=[
    {
      key:'forest',
      icon:Trees,
      image:images.forest,
      en:'Forest escapes',
      fa:'اقامت در جنگل',
      desc:'Reconnect with nature.',
      descFa:'دوباره با طبیعت ارتباط برقرار کنید.'
    },
    {
      key:'mountain',
      icon:Mountain,
      image:images.alpine,
      en:'Mountain retreats',
      fa:'اقامت در کوهستان',
      desc:'A little closer to the sky.',
      descFa:'کمی نزدیک‌تر به آسمان.'
    },
    {
      key:'lake',
      icon:Waves,
      image:images.lake,
      en:'Lakeside living',
      fa:'اقامت کنار دریاچه',
      desc:'Find your own pace.',
      descFa:'آرامش را دوباره تجربه کنید.'
    }
  ];

  return <section className="wp-section wn-container">

    <div className="wp-heading">
      <div>
        <span className="wp-eyebrow">EXPLORE BY EXPERIENCE</span>
        <h2>{tr('Every escape is different.','هر سفر، تجربه‌ای متفاوت.')}</h2>
      </div>
      <p>{tr(
        'Find the kind of getaway that feels right for you.',
        'اقامتگاهی متناسب با تجربه دلخواهتان پیدا کنید.'
      )}</p>
    </div>

    <div className="wp-experience-grid">

      {items.map(item=>{
        const Icon=item.icon;

        return <button key={item.key}
          className="wp-experience-card"
          onClick={()=>navigate('/lodges?category='+item.key)}>

          <SafePhoto src={item.image} alt={item.en}/>

          <div className="wp-image-shade"/>

          <span className="wp-glass-icon"><Icon size={25}/></span>

          <div className="wp-image-content">
            <h3>{fa?item.fa:item.en}</h3>
            <p>{fa?item.descFa:item.desc}</p>
            <span>{tr('Explore collection','مشاهده مجموعه')} <ArrowUpRight size={16}/></span>
          </div>

        </button>;
      })}

    </div>
  </section>;
}

export function PremiumInteriors({fa}:Props){

  const [selected,setSelected]=useState<number|null>(null);

  const items=[
    {image:images.interior,en:'Living spaces',fa:'فضای نشیمن'},
    {image:images.bedroom,en:'Restful bedrooms',fa:'اتاق خواب آرام'},
    {image:images.spruce,en:'Cabin architecture',fa:'معماری کلبه'}
  ];

  useEffect(()=>{
    function close(e:KeyboardEvent){
      if(e.key==='Escape')setSelected(null);

      if(e.key==='ArrowRight'){
        setSelected(v=>v===null?null:(v+1)%items.length);
      }

      if(e.key==='ArrowLeft'){
        setSelected(v=>v===null?null:(v+items.length-1)%items.length);
      }
    }

    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[]);

  return <section className="wp-section wn-container">

    <div className="wp-heading">
      <div>
        <span className="wp-eyebrow">INSIDE OUR CABINS</span>
        <h2>{fa?'آرامش در تمام جزئیات.':'Comfort in every detail.'}</h2>
      </div>
      <p>{fa?'گالری تصاویر نمونه اقامتگاه‌ها':'Illustrative cabin and interior gallery.'}</p>
    </div>

    <div className="wp-interior-grid">
      {items.map((item,i)=>
        <button key={i} className="wp-gallery-tile"
          onClick={()=>setSelected(i)}>
          <SafePhoto src={item.image} alt={fa?item.fa:item.en}/>
          <div className="wp-image-shade"/>
          <span>{fa?item.fa:item.en}</span>
          <Camera size={23}/>
        </button>
      )}
    </div>

    {selected!==null&&
      <div className="wp-lightbox" role="dialog" aria-modal="true"
        aria-label={fa?'گالری تصاویر':'Photo gallery'}
        onClick={()=>setSelected(null)}>

        <div className="wp-lightbox-content" onClick={e=>e.stopPropagation()}>

          <button className="wp-lightbox-close" autoFocus
            aria-label="Close" onClick={()=>setSelected(null)}>
            <X/>
          </button>

          <SafePhoto src={items[selected].image} alt={items[selected].en}/>

          <div className="wp-lightbox-bottom">
            <button aria-label="Previous" onClick={()=>setSelected(
              (selected+items.length-1)%items.length
            )}><ArrowLeft/></button>

            <strong>{fa?items[selected].fa:items[selected].en}</strong>

            <button aria-label="Next" onClick={()=>setSelected(
              (selected+1)%items.length
            )}><ArrowRight/></button>
          </div>

        </div>
      </div>
    }

  </section>;
}

export function PremiumSeasons({fa,navigate}:Props){

  const [season,setSeason]=useState(0);

  const seasons=[
    {en:'Spring',fa:'بهار',icon:Leaf,image:images.forest,
      title:'A fresh beginning.',titleFa:'آغازی تازه.'},
    {en:'Summer',fa:'تابستان',icon:Sun,image:images.meadow,
      title:'Longer days. Slower moments.',titleFa:'روزهای بلند و لحظه‌های آرام.'},
    {en:'Autumn',fa:'پاییز',icon:Trees,image:images.autumn,
      title:'The golden season.',titleFa:'فصل طلایی.'},
    {en:'Winter',fa:'زمستان',icon:Snowflake,image:images.winter,
      title:'A world of quiet.',titleFa:'دنیایی سرشار از سکوت.'}
  ];

  const current=seasons[season];

  return <section className="wp-section wn-container">

    <div className="wp-heading">
      <div>
        <span className="wp-eyebrow">FOUR SEASONS</span>
        <h2>{fa?'طبیعت، در هر فصل.':'Nature, in every season.'}</h2>
      </div>
    </div>

    <div className="wp-season-tabs">
      {seasons.map((item,i)=>{
        const Icon=item.icon;

        return <button key={i}
          aria-pressed={season===i}
          className={season===i?'active':''}
          onClick={()=>setSeason(i)}>
          <Icon size={18}/>{fa?item.fa:item.en}
        </button>;
      })}
    </div>

    <div className="wp-season-scene" key={season}>

      <SafePhoto src={current.image} alt={current.en}/>

      <div className="wp-image-shade"/>

      <div className="wp-season-copy">

        <span>WOODNEST / {current.en.toUpperCase()}</span>

        <h3>{fa?current.titleFa:current.title}</h3>

        <button className="wn-primary" onClick={()=>navigate('/lodges')}>
          {fa?'کشف اقامتگاه‌ها':'Explore lodges'}<ArrowUpRight size={17}/>
        </button>

      </div>
    </div>

  </section>;
}

export function PremiumActivities({fa,navigate}:Props){

  const items=[
    {
      icon:Footprints,
      image:images.hiking,
      en:'Hiking & trails',
      fa:'کوهنوردی و پیاده‌روی'
    },
    {
      icon:Waves,
      image:images.lake,
      en:'Lakeside moments',
      fa:'لحظه‌های آرام کنار دریاچه'
    },
    {
      icon:Flame,
      image:images.camping,
      en:'Slow evenings',
      fa:'شب‌های آرام در طبیعت'
    }
  ];

  return <section className="wp-section wn-container">

    <div className="wp-heading">
      <div>
        <span className="wp-eyebrow">THINGS TO DO</span>
        <h2>{fa?'لحظه‌هایی فراتر از اقامت.':'Make more of your stay.'}</h2>
      </div>
      <p>{fa?'ایده‌هایی برای تجربه سفر':'Ideas for your next nature escape.'}</p>
    </div>

    <div className="wp-activity-grid">

      {items.map(item=>{
        const Icon=item.icon;

        return <article key={item.en}>
          <SafePhoto src={item.image} alt={item.en}/>
          <div>
            <Icon size={23}/>
            <h3>{fa?item.fa:item.en}</h3>
            <button className="wp-text-link" onClick={()=>navigate('/destinations')}>
              {fa?'مشاهده مقصدها':'Explore destinations'}<ArrowUpRight size={16}/>
            </button>
          </div>
        </article>;
      })}

    </div>

  </section>;
}

export function PremiumOffer({fa,navigate}:Props){

  return <section className="wn-container wp-section">

    <div className="wp-offer">

      <SafePhoto src={images.hero} alt="Nature retreat"/>

      <div className="wp-image-shade"/>

      <div className="wp-offer-content">

        <span className="wp-eyebrow">
          <Sparkles size={16}/> SEASONAL ESCAPES
        </span>

        <h2>{fa?'یک آخر هفته متفاوت.':'A weekend away.'}</h2>

        <p>{fa
          ?'از شلوغی فاصله بگیرید و اقامتگاه بعدی خود را کشف کنید.'
          :'Leave the busy world behind and discover your next peaceful escape.'
        }</p>

        <button className="wn-primary" onClick={()=>navigate('/lodges')}>
          {fa?'مشاهده پیشنهادها':'Explore our collection'}<ArrowUpRight size={17}/>
        </button>

      </div>
    </div>

  </section>;
}

export function PremiumFAQ({fa,navigate}:Props){

  const [active,setActive]=useState<number|null>(0);

  const items=[
    [
      'How do I reserve a cabin?',
      'چگونه یک کلبه رزرو کنم؟',
      'Choose your lodge, select dates and guests, and complete the reservation form. Reservations are currently saved locally as a demonstration.',
      'اقامتگاه، تاریخ و تعداد مسافران را انتخاب کنید و فرم رزرو را تکمیل کنید. رزروها فعلاً به‌صورت آزمایشی در مرورگر ذخیره می‌شوند.'
    ],
    [
      'Can I bring my pet?',
      'آیا می‌توانم حیوان خانگی همراه داشته باشم؟',
      'Pet policies depend on the accommodation. Confirm the policy before making a real booking.',
      'قوانین حیوانات خانگی به اقامتگاه بستگی دارد و باید پیش از رزرو واقعی بررسی شود.'
    ],
    [
      'How are prices calculated?',
      'هزینه اقامت چگونه محاسبه می‌شود؟',
      'The demo calculates the nightly rate multiplied by the number of nights.',
      'نسخه آزمایشی قیمت هر شب را در تعداد شب‌های اقامت ضرب می‌کند.'
    ],
    [
      'Is online payment available?',
      'آیا پرداخت آنلاین امکان‌پذیر است؟',
      'Real payment processing is not connected yet. No money is collected by this demo.',
      'درگاه پرداخت واقعی هنوز متصل نشده و هیچ مبلغی دریافت نمی‌شود.'
    ],
    [
      'Where can I see my reservations?',
      'رزروهای خود را کجا ببینم؟',
      'Open your demo account and select My bookings to see locally saved reservations.',
      'از حساب آزمایشی وارد بخش رزروهای من شوید.'
    ],
    [
      'Can I contact WoodNest?',
      'چگونه با وودنست ارتباط برقرار کنم؟',
      'Use the Contact page. Messages are currently stored in your browser.',
      'از صفحه تماس با ما استفاده کنید. پیام‌ها فعلاً در مرورگر ذخیره می‌شوند.'
    ]
  ];

  return <section className="wp-section wn-container wp-faq">

    <div className="wp-faq-intro">

      <span className="wp-eyebrow">GOOD TO KNOW</span>

      <h2>{fa?'پاسخ سوالات شما.':'Your questions, answered.'}</h2>

      <p>{fa?'هر آنچه قبل از سفر باید بدانید.':'Everything to know before your next escape.'}</p>

      <button className="wn-outline" onClick={()=>navigate('/contact')}>
        {fa?'تماس با ما':'Contact us'}<ArrowUpRight size={17}/>
      </button>

    </div>

    <div className="wp-faq-list">

      {items.map(([en,per,answer,answerFa],i)=>
        <article className={active===i?'active':''} key={i}>

          <button
            aria-expanded={active===i}
            aria-controls={'wp-faq-'+i}
            onClick={()=>setActive(active===i?null:i)}>

            <span className="wp-faq-index">0{i+1}</span>

            <strong>{fa?per:en}</strong>

            {active===i?<Minus size={20}/>:<Plus size={20}/>}

          </button>

          <div id={'wp-faq-'+i} hidden={active!==i}>
            <p>{fa?answerFa:answer}</p>
          </div>

        </article>
      )}

    </div>

  </section>;
}

export function PremiumCTA({fa,navigate}:Props){

  return <section className="wp-cta">

    <SafePhoto src={images.hero} alt="Peaceful cabin retreat"/>

    <div className="wp-image-shade"/>

    <div className="wp-cta-copy">

      <Trees size={40}/>

      <span>YOUR NEXT CHAPTER</span>

      <h2>{fa?'طبیعت منتظر شماست.':'Somewhere, nature is waiting.'}</h2>

      <p>{fa?'خلوتگاه بعدی خود را پیدا کنید.':'Your perfect hideaway is closer than you think.'}</p>

      <button className="wn-primary" onClick={()=>navigate('/lodges')}>
        {fa?'رزرو اقامتگاه':'Find your retreat'}<ArrowUpRight size={19}/>
      </button>

    </div>

  </section>;
}

export function PremiumNavbarEnhancements({fa,navigate}:Props){

  const [open,setOpen]=useState(false);
  const [dest,setDest]=useState(false);

  useEffect(()=>{
    function close(e:KeyboardEvent){
      if(e.key==='Escape'){
        setOpen(false);
        setDest(false);
      }
    }

    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[]);

  function go(path:string){
    setOpen(false);
    setDest(false);
    navigate(path);
  }

  return <div className="wp-nav-extra">

    <div className="wp-dropdown-wrap">

      <button className="wp-nav-dropdown-button"
        aria-expanded={dest}
        onClick={()=>{setDest(v=>!v);setOpen(false)}}>
        <Compass size={17}/><ChevronDown size={12}/>
      </button>

      {dest&&<div className="wp-dropdown">
        <small>{fa?'مقصدهای محبوب':'POPULAR DESTINATIONS'}</small>
        {[
          ['Finland','فنلاند'],
          ['Norway','نروژ'],
          ['Switzerland','سوئیس'],
          ['Austria','اتریش'],
          ['Italy','ایتالیا']
        ].map(([en,per])=>
          <button key={en} onClick={()=>go('/lodges?destination='+en)}>
            {fa?per:en}<ArrowUpRight size={14}/>
          </button>
        )}
      </div>}

    </div>

    <div className="wp-dropdown-wrap">

      <button className="wp-account-avatar"
        aria-label={fa?'حساب کاربری':'Account menu'}
        aria-expanded={open}
        onClick={()=>{setOpen(v=>!v);setDest(false)}}>
        W
      </button>

      {open&&<div className="wp-dropdown">
        <small>{fa?'حساب کاربری':'YOUR ACCOUNT'}</small>
        <button onClick={()=>go('/login')}>{fa?'حساب من':'My account'}</button>
        <button onClick={()=>go('/register')}>{fa?'ثبت نام':'Register'}</button>
        <button onClick={()=>go('/favorites')}>{fa?'علاقه‌مندی‌ها':'Favorites'}<Heart size={14}/></button>
        <button onClick={()=>go('/my-bookings')}>{fa?'رزروهای من':'My bookings'}<CalendarDays size={14}/></button>
        <button onClick={()=>go('/admin')}>{fa?'پنل ادمین':'Admin Panel'}<ArrowUpRight size={14}/></button>
      </div>}

    </div>

  </div>;
}
