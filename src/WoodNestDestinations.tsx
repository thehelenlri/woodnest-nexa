import { useState } from 'react';
import {
  Compass, Search, MapPin, Mountain,
  Trees, Waves, ArrowUpRight,
  ArrowRight, ArrowLeft, Heart,
  Star, X, Camera, Footprints,
  SlidersHorizontal, ChevronDown,
  Users, Wifi, Globe, Sun
} from 'lucide-react';

import {woodnestImages as images} from './woodnest-assets';
import './woodnest-destinations.css';

type Props = {
  fa: boolean;
  navigate: (path: string) => void;
};

const destinations = [
  {
    id: 1,
    name: 'Finland',
    fa: 'فنلاند',
    city: 'Vaasa & Lapland',
    cityFa: 'واسا و لاپلند',
    category: 'forest',
    image: images.spruce,
    price: 290,
    rating: 4.9,
    title: 'Into the peaceful wilderness.',
    titleFa: 'در دل طبیعت آرام.',
    description: 'Discover quiet forests, peaceful mornings and warm wooden cabins surrounded by Nordic nature.',
    descriptionFa: 'جنگل‌های آرام، صبح‌های دلنشین و کلبه‌های چوبی در دل طبیعت شمال اروپا را کشف کنید.',
    activities: ['Forest walks','Photography','Cabin retreats'],
    activitiesFa: ['جنگل‌گردی','عکاسی','اقامت در کلبه'],
    gallery: [images.spruce,images.maple]
  },
  {
    id: 2,
    name: 'Norway',
    fa: 'نروژ',
    city: 'Bergen',
    cityFa: 'برگن',
    category: 'forest',
    image: images.evergreen,
    price: 359,
    rating: 4.7,
    title: 'Where nature feels endless.',
    titleFa: 'جایی که طبیعت بی‌پایان است.',
    description: 'Explore dramatic landscapes, beautiful woodland scenery and the quiet charm of Scandinavian retreats.',
    descriptionFa: 'مناظر باشکوه، طبیعت جنگلی و آرامش اقامتگاه‌های اسکاندیناوی را تجربه کنید.',
    activities: ['Nature trails','Scenic drives','Photography'],
    activitiesFa: ['طبیعت‌گردی','مسیرهای دیدنی','عکاسی'],
    gallery: [images.evergreen]
  },
  {
    id: 3,
    name: 'Switzerland',
    fa: 'سوئیس',
    city: 'Zermatt',
    cityFa: 'زرمات',
    category: 'mountain',
    image: images.alpine,
    price: 520,
    rating: 4.9,
    title: 'A little closer to the sky.',
    titleFa: 'کمی نزدیک‌تر به آسمان.',
    description: 'Escape to spectacular alpine landscapes, mountain villages and peaceful retreats above the ordinary.',
    descriptionFa: 'به مناظر باشکوه آلپ، روستاهای کوهستانی و اقامتگاه‌های آرام سفر کنید.',
    activities: ['Mountain hiking','Alpine walks','Scenic photography'],
    activitiesFa: ['کوهنوردی','پیاده‌روی در آلپ','عکاسی طبیعت'],
    gallery: [images.alpine]
  },
  {
    id: 4,
    name: 'Austria',
    fa: 'اتریش',
    city: 'Tyrol',
    cityFa: 'تیرول',
    category: 'mountain',
    image: images.meadow,
    price: 380,
    rating: 4.8,
    title: 'Slow days in golden meadows.',
    titleFa: 'روزهای آرام در دشت‌های طلایی.',
    description: 'Experience beautiful mountain meadows, fresh air and thoughtfully selected countryside escapes.',
    descriptionFa: 'دشت‌های کوهستانی زیبا، هوای تازه و آرامش طبیعت را تجربه کنید.',
    activities: ['Meadow walks','Mountain trails','Countryside escapes'],
    activitiesFa: ['پیاده‌روی در دشت','مسیرهای کوهستانی','طبیعت‌گردی'],
    gallery: [images.meadow]
  },
  {
    id: 5,
    name: 'Italy',
    fa: 'ایتالیا',
    city: 'Lake Como',
    cityFa: 'دریاچه کومو',
    category: 'lake',
    image: images.lake,
    price: 420,
    rating: 4.9,
    title: 'Let the water slow you down.',
    titleFa: 'آرامش در کنار آب.',
    description: 'Find peaceful lakeside moments, scenic views and a beautiful escape surrounded by water and mountains.',
    descriptionFa: 'لحظه‌هایی آرام کنار دریاچه و اقامت در میان کوهستان و آب را تجربه کنید.',
    activities: ['Lakeside walks','Photography','Scenic boat trips'],
    activitiesFa: ['پیاده‌روی کنار دریاچه','عکاسی','قایق‌سواری'],
    gallery: [images.lake]
  }
];

type Destination = typeof destinations[number];

function DestinationPhoto({
  src,alt
}:{
  src:string;
  alt:string;
}) {
  return <img
    key={src}
    src={src}
    alt={alt}
    loading="lazy"
    decoding="async"
    onError={e=>{
      const fallback='/images/nexa-landing-forest.jpg';

      if(!e.currentTarget.src.endsWith(fallback)){
        e.currentTarget.src=fallback;
      }
    }}
  />;
}

export default function WoodNestDestinations({
  fa,navigate
}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('all');
  const [sort,setSort]=useState('recommended');
  const [hero,setHero]=useState(2);
  const [selected,setSelected]=useState<Destination|null>(null);
  const [tab,setTab]=useState('details');
  const [gallery,setGallery]=useState(0);

  const [saved,setSaved]=useState<number[]>(()=>{
    try{
      const data=JSON.parse(
        localStorage.getItem('woodnest-saved-destinations')||'[]'
      );
      return Array.isArray(data)?data:[];
    }catch{
      return [];
    }
  });

  const current=destinations[hero];

  const categories=[
    ['all','All destinations','همه مقصدها',Compass],
    ['forest','Forests','جنگل',Trees],
    ['mountain','Mountains','کوهستان',Mountain],
    ['lake','Lakes','دریاچه',Waves],
    ['saved','Saved','ذخیره‌شده‌ها',Heart]
  ] as const;

  const filtered=destinations.filter(d=>
    (
      d.name+' '+d.fa+' '+d.city+' '+d.cityFa
    ).toLowerCase().includes(query.trim().toLowerCase())
    &&
    (
      category==='all' ||
      d.category===category ||
      (category==='saved'&&saved.includes(d.id))
    )
  ).sort((a,b)=>{
    if(sort==='price')return a.price-b.price;
    if(sort==='rating')return b.rating-a.rating;
    return a.id-b.id;
  });

  function toggleSaved(id:number){

    const next=saved.includes(id)
      ?saved.filter(v=>v!==id)
      :[...saved,id];

    setSaved(next);

    localStorage.setItem(
      'woodnest-saved-destinations',
      JSON.stringify(next)
    );
  }

  function openDestination(d:Destination){

    setSelected(d);
    setTab('details');
    setGallery(0);

    window.scrollTo({
      top:0,
      behavior:'auto'
    });

  }

  function closeDestination(){

    setSelected(null);
    setGallery(0);

  }

  function explore(){

    document.getElementById('wd-collection')
      ?.scrollIntoView({
        behavior:window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches?'auto':'smooth'
      });

  }

  function book(d:Destination){

    navigate(
      '/lodges?destination='+encodeURIComponent(d.name)
    );

  }

  if(selected){

    return <main className="wd-page"
      dir={fa?'rtl':'ltr'}>

      <section className="wd-detail-hero">

        <DestinationPhoto
          src={selected.image}
          alt={selected.name}/>

        <div className="wd-image-shade"/>

        <div className="wd-detail-top">

          <button className="wd-glass-button"
            onClick={closeDestination}>

            {fa?<ArrowRight/>:<ArrowLeft/>}

            {tr('All destinations','همه مقصدها')}

          </button>

          <button className="wd-round-button"
            aria-label={tr('Save destination','ذخیره مقصد')}
            aria-pressed={saved.includes(selected.id)}
            onClick={()=>toggleSaved(selected.id)}>

            <Heart
              size={22}
              fill={saved.includes(selected.id)
                ?'currentColor':'none'}/>

          </button>

        </div>

        <div className="wd-detail-title">

          <span>
            <MapPin size={18}/>
            {fa?selected.cityFa:selected.city}
          </span>

          <h1>{fa?selected.fa:selected.name}</h1>

          <p>{fa?selected.titleFa:selected.title}</p>

        </div>

      </section>

      <div className="wn-container wd-detail-container">

        <section className="wd-detail-stats">

          <div>
            <Compass/>
            <span>{tr('Experience','نوع تجربه')}</span>
            <strong>
              {selected.category==='forest'
                ?tr('Forest','جنگلی')
                :selected.category==='mountain'
                  ?tr('Mountain','کوهستانی')
                  :tr('Lakeside','کنار دریاچه')}
            </strong>
          </div>

          <div>
            <Star/>
            <span>{tr('Sample rating','امتیاز نمونه')}</span>
            <strong>{selected.rating} / 5</strong>
          </div>

          <div>
            <Users/>
            <span>{tr('Perfect for','مناسب برای')}</span>
            <strong>{tr('Nature lovers','عاشقان طبیعت')}</strong>
          </div>

          <div>
            <Globe/>
            <span>{tr('Starting from','شروع قیمت از')}</span>
            <strong>${selected.price}</strong>
          </div>

        </section>

        <div className="wd-detail-layout">

          <section className="wd-detail-content">

            <div className="wd-tabs">

              {[
                ['details','Details','جزئیات'],
                ['activities','Activities','فعالیت‌ها'],
                ['gallery','Gallery','گالری']
              ].map(([id,en,per])=>
                <button
                  key={id}
                  className={tab===id?'active':''}
                  aria-pressed={tab===id}
                  onClick={()=>setTab(id)}>

                  {tr(en,per)}

                </button>
              )}

            </div>

            {tab==='details'&&
              <div className="wd-tab-content">

                <span className="wd-eyebrow">
                  THE DESTINATION
                </span>

                <h2>
                  {tr('About','درباره')}
                  {' '}
                  {fa?selected.fa:selected.name}
                </h2>

                <p>
                  {fa
                    ?selected.descriptionFa
                    :selected.description}
                </p>

                <div className="wd-detail-features">

                  <span>
                    <Trees/>
                    {tr('Nature escapes','طبیعت‌گردی')}
                  </span>

                  <span>
                    <Camera/>
                    {tr('Beautiful scenery','مناظر زیبا')}
                  </span>

                  <span>
                    <Mountain/>
                    {tr('Outdoor experiences','تجربه طبیعت')}
                  </span>

                </div>

              </div>
            }

            {tab==='activities'&&
              <div className="wd-tab-content">

                <h2>
                  {tr('Things to do','فعالیت‌های گردشگری')}
                </h2>

                <div className="wd-activities">

                  {(fa
                    ?selected.activitiesFa
                    :selected.activities
                  ).map((activity,i)=>
                    <article key={i}>
                      <Footprints size={23}/>
                      <div>
                        <small>0{i+1}</small>
                        <h3>{activity}</h3>
                      </div>
                    </article>
                  )}

                </div>

              </div>
            }

            {tab==='gallery'&&
              <div className="wd-tab-content">

                <h2>{tr('Gallery','گالری تصاویر')}</h2>

                <div className="wd-large-gallery">

                  <DestinationPhoto
                    src={selected.gallery[gallery]}
                    alt={selected.name}/>

                </div>

                {selected.gallery.length>1&&
                  <div className="wd-gallery-thumbs">

                    {selected.gallery.map((src,i)=>
                      <button key={i}
                        className={gallery===i?'active':''}
                        onClick={()=>setGallery(i)}>

                        <DestinationPhoto
                          src={src}
                          alt={'Gallery '+(i+1)}/>

                      </button>
                    )}

                  </div>
                }

                <small className="wd-muted">
                  {tr(
                    'Illustrative destination photography.',
                    'تصاویر نمونه مقصد گردشگری.'
                  )}
                </small>

              </div>
            }

          </section>

          <aside className="wd-reservation-card">

            <DestinationPhoto
              src={selected.image}
              alt={selected.name}/>

            <div>

              <span className="wd-eyebrow">
                YOUR NEXT ESCAPE
              </span>

              <h2>
                {tr('Start your journey.','سفر خود را آغاز کنید.')}
              </h2>

              <p>
                {tr(
                  'Discover the available sample lodges in this destination.',
                  'اقامتگاه‌های نمونه این مقصد را مشاهده کنید.'
                )}
              </p>

              <div className="wd-price">

                <strong>${selected.price}</strong>

                <span>{tr('/night from','شروع قیمت هر شب')}</span>

              </div>

              <button className="wd-primary"
                onClick={()=>book(selected)}>

                {tr('Explore lodges','مشاهده اقامتگاه‌ها')}

                <ArrowUpRight size={19}/>

              </button>

            </div>

          </aside>

        </div>

      </div>

    </main>;
  }

  return <main className="wd-page"
    dir={fa?'rtl':'ltr'}>

    <section className="wd-hero">

      <div className="wd-hero-photo" key={hero}>

        <DestinationPhoto
          src={current.image}
          alt={current.name}/>

      </div>

      <div className="wd-image-shade"/>

      <div className="wd-hero-frame"/>

      <div className="wd-hero-content">

        <span className="wd-hero-label">
          <Compass size={17}/>
          {tr(
            'THE WORLD IS YOUR HIDEAWAY',
            'جهان، خلوتگاه شماست'
          )}
        </span>

        <h1>
          {tr('Discover the','کشف کنید')}
          <span>{tr('marvels of','زیبایی‌های')}</span>
          {tr('nature.','طبیعت را.')}
        </h1>

        <p>
          {tr(
            'Extraordinary places. Peaceful moments. Take the first step into an unforgettable journey.',
            'مکان‌های خارق‌العاده، لحظه‌های آرام و اولین قدم برای سفری فراموش‌نشدنی.'
          )}
        </p>

        <button className="wd-hero-button"
          onClick={explore}>

          <span><Compass size={21}/></span>

          {tr('Explore now','همین حالا کشف کنید')}

          <ArrowRight size={20}/>

        </button>

      </div>

      <div className="wd-hero-location">

        <span><MapPin size={15}/>
          {fa?current.cityFa:current.city}
        </span>

        <h3>{fa?current.fa:current.name}</h3>

        <button onClick={()=>openDestination(current)}>
          {tr('Discover destination','مشاهده مقصد')}
          <ArrowUpRight size={16}/>
        </button>

      </div>

      <div className="wd-hero-controls">

        <span>0{hero+1} / 05</span>

        {destinations.map((d,i)=>
          <button key={d.id}
            className={hero===i?'active':''}
            aria-label={d.name}
            aria-pressed={hero===i}
            onClick={()=>setHero(i)}/>
        )}

      </div>

    </section>

    <section id="wd-collection"
      className="wn-container wd-collection">

      <div className="wd-section-heading">

        <div>

          <span className="wd-eyebrow">
            01 / EXPLORE THE WORLD
          </span>

          <h2>
            {tr(
              'Find your favorite place.',
              'مقصد مورد علاقه‌ات را پیدا کن.'
            )}
          </h2>

        </div>

        <p>
          {tr(
            'A collection of peaceful places worth discovering.',
            'مجموعه‌ای از مقصدهای آرام و ارزشمند برای کشف کردن.'
          )}
        </p>

      </div>

      <div className="wd-search-panel">

        <div className="wd-search">

          <Search size={22}/>

          <input
            value={query}
            aria-label={tr('Search destinations','جستجوی مقصد')}
            placeholder={tr(
              'Search country or city...',
              'جستجوی کشور یا شهر...'
            )}
            onChange={e=>setQuery(e.target.value)}/>

          {query&&
            <button
              aria-label={tr('Clear search','پاک کردن جستجو')}
              onClick={()=>setQuery('')}>
              <X size={17}/>
            </button>
          }

        </div>

        <label className="wd-sort">

          <SlidersHorizontal size={18}/>

          <select value={sort}
            aria-label={tr('Sort destinations','مرتب‌سازی مقصدها')}
            onChange={e=>setSort(e.target.value)}>

            <option value="recommended">
              {tr('Recommended','پیشنهادی')}
            </option>

            <option value="price">
              {tr('Lowest price','کمترین قیمت')}
            </option>

            <option value="rating">
              {tr('Top rated','بیشترین امتیاز')}
            </option>

          </select>

          <ChevronDown size={15}/>

        </label>

      </div>

      <div className="wd-categories">

        {categories.map(([id,en,per,Icon])=>
          <button
            key={id}
            className={category===id?'active':''}
            aria-pressed={category===id}
            onClick={()=>setCategory(id)}>

            <Icon size={17}/>

            {tr(en,per)}

            {id==='saved'&&<span>{saved.length}</span>}

          </button>
        )}

      </div>

      <div className="wd-results">

        <span>
          {filtered.length}
          {' '}
          {tr('destinations found','مقصد یافت شد')}
        </span>

        <span>WOODNEST COLLECTION</span>

      </div>

      <div className="wd-destination-grid">

        {filtered.map(d=>

          <article className="wd-card" key={d.id}>

            <div className="wd-card-image">

              <button className="wd-photo-button"
                aria-label={tr('Explore','مشاهده')+' '+d.name}
                onClick={()=>openDestination(d)}>

                <DestinationPhoto
                  src={d.image}
                  alt={d.name}/>

              </button>

              <div className="wd-card-shade"/>

              <span className="wd-rating">
                <Star size={15} fill="currentColor"/>
                {d.rating}
              </span>

              <button
                className={
                  'wd-card-heart '+
                  (saved.includes(d.id)?'active':'')
                }
                aria-label={tr('Save destination','ذخیره مقصد')}
                aria-pressed={saved.includes(d.id)}
                onClick={()=>toggleSaved(d.id)}>

                <Heart size={20}
                  fill={saved.includes(d.id)
                    ?'currentColor':'none'}/>

              </button>

              <div className="wd-card-name">

                <span><MapPin size={14}/>
                  {fa?d.cityFa:d.city}
                </span>

                <h3>{fa?d.fa:d.name}</h3>

              </div>

            </div>

            <div className="wd-card-body">

              <div>

                <small>{tr('Starting from','شروع قیمت از')}</small>

                <strong>
                  ${d.price}
                  <span>{tr('/night','/شب')}</span>
                </strong>

              </div>

              <button
                className="wd-card-arrow"
                aria-label={tr('View destination','مشاهده مقصد')}
                onClick={()=>openDestination(d)}>

                <ArrowUpRight size={23}/>

              </button>

            </div>

          </article>

        )}

      </div>

      {!filtered.length&&

        <div className="wd-empty">

          <Compass size={42}/>

          <h3>
            {tr('No destinations found.','مقصدی یافت نشد.')}
          </h3>

          <button className="wn-outline"
            onClick={()=>{
              setQuery('');
              setCategory('all');
            }}>

            {tr('Reset filters','پاک کردن فیلترها')}

          </button>

        </div>

      }

    </section>

    <section className="wn-container wd-inspiration">

      <span className="wd-eyebrow">
        02 / A LITTLE CLOSER TO NATURE
      </span>

      <h2>
        {tr(
          'Spend a little time in nature.',
          'کمی از زمان خود را در طبیعت بگذرانید.'
        )}
      </h2>

      <div className="wd-inspiration-grid">

        {[
          {
            image:images.maple,
            en:'Peaceful forest mornings',
            fa:'صبح‌های آرام جنگلی',
            destination:destinations[0],
            icon:Trees
          },
          {
            image:images.alpine,
            en:'Above the ordinary',
            fa:'فراتر از روزمرگی',
            destination:destinations[2],
            icon:Mountain
          },
          {
            image:images.lake,
            en:'Moments by the water',
            fa:'لحظه‌هایی کنار آب',
            destination:destinations[4],
            icon:Waves
          }
        ].map(item=>{

          const Icon=item.icon;

          return <button
            key={item.en}
            className="wd-inspiration-card"
            onClick={()=>openDestination(item.destination)}>

            <DestinationPhoto
              src={item.image}
              alt={item.en}/>

            <div className="wd-image-shade"/>

            <div>

              <Icon size={26}/>

              <h3>{fa?item.fa:item.en}</h3>

              <ArrowUpRight size={20}/>

            </div>

          </button>;

        })}

      </div>

    </section>

    <section className="wd-final-cta">

      <DestinationPhoto
        src={images.evergreen}
        alt="Woodland retreat"/>

      <div className="wd-image-shade"/>

      <div className="wd-final-content">

        <Sun size={35}/>

        <span>YOUR NEXT CHAPTER</span>

        <h2>
          {tr(
            'The best journeys begin here.',
            'بهترین سفرها از اینجا آغاز می‌شوند.'
          )}
        </h2>

        <button className="wd-primary"
          onClick={()=>navigate('/lodges')}>

          {tr('Find your retreat','اقامتگاه خود را پیدا کنید')}

          <ArrowUpRight size={19}/>

        </button>

      </div>

    </section>

  </main>;
}
