import WoodNestAbout from './WoodNestAbout';
import WoodNestFooter from './WoodNestFooter';
import { WoodNestBenefits, WoodNestStories } from './WoodNestStories';
﻿import React, { useState, useEffect } from 'react';
import {
  Trees, Menu, X, Sun, Moon, Globe, Heart,
  MapPin, CalendarDays, Users, ArrowUpRight,
  ArrowRight, Search, Star, Wifi, PawPrint,
  KeyRound, Mountain, ShieldCheck, Mail,
  Phone, Instagram, LayoutDashboard, Check,
  ChevronLeft, ChevronRight, LogIn, SlidersHorizontal
} from 'lucide-react';
import './woodnest.css';

type Lodge = {
  id: number;
  name: string;
  fa: string;
  location: string;
  locationFa: string;
  price: number;
  guests: number;
  rating: number;
  image: string;
  position: string;
  altitude: number;
  distance: number;
  category: string;
};

const forest = '/images/nexa-landing-forest.jpg';

const lodges: Lodge[] = [
  {
    id: 1,
    name: 'Spruce Hill Lodge',
    fa: 'کلبه اسپیروس هیل',
    location: 'Vaasa, Finland',
    locationFa: 'واسا، فنلاند',
    price: 450,
    guests: 4,
    rating: 4.9,
    image: forest,
    position: 'center',
    altitude: 420,
    distance: 12.5,
    category: 'forest'
  },
  {
    id: 2,
    name: 'Maple Cottage',
    fa: 'کلبه افرا',
    location: 'Lapland, Finland',
    locationFa: 'لاپلند، فنلاند',
    price: 290,
    guests: 2,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1000&q=85',
    position: 'center',
    altitude: 680,
    distance: 8.2,
    category: 'forest'
  },
  {
    id: 3,
    name: 'Evergreen Pine Lodge',
    fa: 'کلبه خانوادگی همیشه‌سبز',
    location: 'Bergen, Norway',
    locationFa: 'برگن، نروژ',
    price: 359,
    guests: 6,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1000&q=85',
    position: 'center',
    altitude: 850,
    distance: 14,
    category: 'forest'
  },
  {
    id: 4,
    name: 'Alpine Hideaway',
    fa: 'اقامتگاه آلپاین',
    location: 'Zermatt, Switzerland',
    locationFa: 'زرمات، سوئیس',
    price: 520,
    guests: 4,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&q=85',
    position: 'center',
    altitude: 1620,
    distance: 15.4,
    category: 'mountain'
  },
  {
    id: 5,
    name: 'Golden Meadow Cabin',
    fa: 'کلبه دشت طلایی',
    location: 'Tyrol, Austria',
    locationFa: 'تیرول، اتریش',
    price: 380,
    guests: 3,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000&q=85',
    position: 'center',
    altitude: 1250,
    distance: 9.8,
    category: 'mountain'
  },
  {
    id: 6,
    name: 'Silent Lake Retreat',
    fa: 'اقامتگاه دریاچه آرام',
    location: 'Como, Italy',
    locationFa: 'کومو، ایتالیا',
    price: 420,
    guests: 5,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1000&q=85',
    position: 'center',
    altitude: 320,
    distance: 6.5,
    category: 'lake'
  }
];

type Booking = {
  id: string;
  lodge: string;
  lodgeId: number;
  name: string;
  email: string;
  start: string;
  end: string;
  guests: number;
  total: number;
  status: string;
};

function stored<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) as T : fallback;
  } catch {
    return fallback;
  }
}

function localDate(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0')
  ].join('-');
}

function Photo({
  lodge,
  className = ''
}: {
  lodge: Lodge;
  className?: string;
}) {
  return <img
    className={className}
    src={lodge.image}
    alt={lodge.name}
    loading="lazy"
    style={{objectPosition: lodge.position}}
    onError={e => {
      if (!e.currentTarget.src.endsWith(forest)) {
        e.currentTarget.src = forest;
      } else {
        e.currentTarget.style.visibility = 'hidden';
      }
    }}
  />;
}

export default function WoodNest() {
  const [path, setPath] = useState(window.location.pathname);
  const [fa, setFa] = useState(
    localStorage.getItem('nexa-v4-lang') === 'fa'
  );
  const [dark, setDark] = useState(
    localStorage.getItem('admincn-theme') !== 'light'
  );
  const [menu, setMenu] = useState(false);
  const [favorites, setFavorites] = useState<number[]>(
    () => stored('woodnest-favorites', [])
  );
  const [bookings, setBookings] = useState<Booking[]>(
    () => stored('woodnest-bookings', [])
  );
  const [account, setAccount] = useState(
    () => stored('woodnest-account', {name:'', email:''})
  );
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(600);
  const [guests, setGuests] = useState(2);
  const [start, setStart] = useState(localDate());
  const [end, setEnd] = useState(localDate(2));
  const [notice, setNotice] = useState('');
  const [progress, setProgress] = useState(0);
  const [region, setRegion] = useState(0);
  const [gallery, setGallery] = useState(0);
  const [confirmed, setConfirmed] = useState<Booking|null>(null);

  const tr = (en: string, per: string) => fa ? per : en;

  useEffect(() => {
    document.documentElement.lang = fa ? 'fa' : 'en';
    document.documentElement.dir = fa ? 'rtl' : 'ltr';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('nexa-v4-lang', fa ? 'fa' : 'en');
    localStorage.setItem('admincn-theme', dark ? 'dark' : 'light');
  }, [fa, dark]);

  useEffect(() => {
    const listener = () => {
      setPath(window.location.pathname);
      setMenu(false);
      setGallery(0);
    };
    window.addEventListener('popstate', listener);
    return () => window.removeEventListener('popstate', listener);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(100);
      return;
    }
    const timer = window.setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          window.clearInterval(timer);
          return 100;
        }
        return Math.min(100, p + 5);
      });
    }, 45);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    const elements = document.querySelectorAll('.wn-reveal');
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('wn-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:.08});
    elements.forEach(el => observer.observe(el));
    
  

return () => observer.disconnect();
  }, [path]);

  function go(url: string) {
      if(url.startsWith('/lodges?')){
        const params=new URLSearchParams(
          url.split('?')[1]
        );

        const destination=params.get('destination');

        if(destination){
          setQuery(destination);
          setCategory('all');
          setMaxPrice(600);
          setGuests(1);
        }

        url='/lodges';
      }

    if (url === '/admin') {
      window.location.assign('/admin');
      return;
    }
    window.history.pushState({}, '', url);
    setPath(url);
    setMenu(false);
    setGallery(0);
    setConfirmed(null);
    window.scrollTo({top:0, behavior:'instant'});
  }

  function favorite(id: number) {
    const next = favorites.includes(id)
      ? favorites.filter(x => x !== id)
      : [...favorites, id];
    localStorage.setItem('woodnest-favorites', JSON.stringify(next));
    setFavorites(next);
  }

  const selected = lodges.find(
    l => l.id === Number(path.split('/').pop())
  );

  const nights = Math.max(
    0,
    Math.round(
      (Date.parse(end) - Date.parse(start)) / 86400000
    ) || 0
  );

  const filtered = lodges.filter(l =>
    (l.name + ' ' + l.fa + ' ' + l.location + ' ' + l.locationFa)
      .toLowerCase().includes(query.toLowerCase()) &&
    (category === 'all' || l.category === category) &&
    l.price <= maxPrice &&
    l.guests >= guests
  );

  const regions = [
    {en:'Finland',fa:'فنلاند',x:52,y:22,category:'forest'},
    {en:'Norway',fa:'نروژ',x:38,y:31,category:'forest'},
    {en:'Switzerland',fa:'سوئیس',x:46,y:73,category:'mountain'}
  ];

  function title(en: string, per: string, desc: string, descFa: string) {
    return <header className="wn-page-title">
      <span>WOODNEST COLLECTION</span>
      <h1>{tr(en, per)}</h1>
      <p>{tr(desc, descFa)}</p>
    </header>;
  }

  function card(lodge: Lodge) {
    return <article className="wn-lodge-card" key={lodge.id}>
      <div className="wn-lodge-image">
        <Photo lodge={lodge}/>
        <button
          className={'wn-heart ' + (favorites.includes(lodge.id) ? 'liked' : '')}
          aria-label={tr('Toggle favorite','علاقه‌مندی')}
          onClick={() => favorite(lodge.id)}>
          <Heart size={19} fill={favorites.includes(lodge.id) ? 'currentColor' : 'none'}/>
        </button>
        <span className="wn-image-label">
          {lodge.category === 'forest'
            ? tr('Forest retreat','اقامتگاه جنگلی')
            : lodge.category === 'mountain'
              ? tr('Mountain escape','اقامتگاه کوهستانی')
              : tr('Lakeside','کنار دریاچه')}
        </span>
      </div>
      <div className="wn-lodge-body">
        <div className="wn-between">
          <span className="wn-location">
            <MapPin size={14}/>
            {fa ? lodge.locationFa : lodge.location}
          </span>
          <span className="wn-rating">
            <Star size={14} fill="currentColor"/> {lodge.rating}
          </span>
        </div>
        <h3>{fa ? lodge.fa : lodge.name}</h3>
        <div className="wn-amenities">
          <span><Users size={15}/> {lodge.guests} {tr('guests','مسافر')}</span>
          <span><Wifi size={15}/> Wi-Fi</span>
          <span><KeyRound size={15}/> {tr('Self check-in','ورود مستقل')}</span>
        </div>
        <div className="wn-card-footer">
          <div><strong>${lodge.price}</strong><small> {tr('/night','/شب')}</small></div>
          <button className="wn-primary" onClick={() => go('/lodges/' + lodge.id)}>
            {tr('Reserve','رزرو')} <ArrowUpRight size={15}/>
          </button>
        </div>
      </div>
    </article>;
  }

  function searchBox() {
    return <form className="wn-searchbar" onSubmit={e => {
      e.preventDefault();
      go('/lodges');
    }}>
      <label>
        <span><MapPin size={16}/> {tr('Location','مقصد')}</span>
        <input value={query} onChange={e=>setQuery(e.target.value)}
          placeholder={tr('Where to?','کجا می‌خواهید بروید؟')}/>
      </label>
      <label>
        <span><CalendarDays size={16}/> {tr('Check-in','تاریخ ورود')}</span>
        <input type="date" required min={localDate()} value={start}
          onChange={e=>setStart(e.target.value)}/>
      </label>
      <label>
        <span><CalendarDays size={16}/> {tr('Check-out','تاریخ خروج')}</span>
        <input type="date" required min={start} value={end}
          onChange={e=>setEnd(e.target.value)}/>
      </label>
      <label>
        <span><Users size={16}/> {tr('Guests','مسافران')}</span>
        <select value={guests} onChange={e=>setGuests(Number(e.target.value))}>
          {[1,2,3,4,5,6].map(n=><option key={n} value={n}>{n} {tr('Guests','نفر')}</option>)}
        </select>
      </label>
      <button className="wn-primary"><Search size={18}/>{tr('Find a lodge','جستجو')}</button>
    </form>;
  }

  function bookingForm(lodge: Lodge) {
    return <form className="wn-booking-card" onSubmit={e => {
      e.preventDefault();
      if (!nights || start < localDate() || guests > lodge.guests) {
        setNotice(tr('Check your dates and guest count.','تاریخ و تعداد مسافران را بررسی کنید.'));
        return;
      }
      const data = new FormData(e.currentTarget);
      const booking: Booking = {
        id: 'WN-' + Date.now(),
        lodge: lodge.name,
        lodgeId: lodge.id,
        name: String(data.get('name')),
        email: String(data.get('email')),
        start, end, guests,
        total: nights * lodge.price,
        status: 'Demo pending'
      };
      const next = [...bookings, booking];
      localStorage.setItem('woodnest-bookings', JSON.stringify(next));
      setBookings(next);
      setConfirmed(booking);
    }}>
      <div className="wn-between">
        <div><strong className="wn-big-price">${lodge.price}</strong> {tr('/night','/شب')}</div>
        <span className="wn-rating">★ {lodge.rating}</span>
      </div>
      <h3>{tr('Reserve your retreat','اقامت خود را رزرو کنید')}</h3>
      <div className="wn-form-grid">
        <label>{tr('Check-in','ورود')}
          <input type="date" required min={localDate()} value={start}
            onChange={e=>setStart(e.target.value)}/>
        </label>
        <label>{tr('Check-out','خروج')}
          <input type="date" required min={start} value={end}
            onChange={e=>setEnd(e.target.value)}/>
        </label>
      </div>
      <label>{tr('Guests','تعداد مسافران')}
        <select value={guests} onChange={e=>setGuests(Number(e.target.value))}>
          {Array.from({length:lodge.guests},(_,i)=>
            <option key={i} value={i+1}>{i+1} {tr('Guests','نفر')}</option>
          )}
        </select>
      </label>
      <label>{tr('Full name','نام کامل')}
        <input name="name" required defaultValue={account.name}/>
      </label>
      <label>{tr('Email','ایمیل')}
        <input name="email" required type="email" defaultValue={account.email}/>
      </label>
      <div className="wn-between wn-price-line">
        <span>${lodge.price} × {nights} {tr('nights','شب')}</span>
        <strong>${(lodge.price*nights).toLocaleString()}</strong>
      </div>
      <div className="wn-between wn-total">
        <strong>{tr('Total','مجموع')}</strong>
        <strong>${(lodge.price*nights).toLocaleString()}</strong>
      </div>
      <button className="wn-primary wn-full" disabled={!nights || guests>lodge.guests}>
        {tr('Reserve now','ثبت رزرو')} <ArrowRight size={17}/>
      </button>
      <small className="wn-muted">
        {tr('Demo reservation. No payment is collected.','رزرو آزمایشی؛ هیچ مبلغی دریافت نمی‌شود.')}
      </small>
    </form>;
  }

  const home = path === '/' || path === '/landing';

  return <div className={'wn-site '+(dark?'wn-dark':'wn-light')} dir={fa?'rtl':'ltr'}>

    <header className="wn-navbar">
      <button className="wn-brand" onClick={()=>go('/')}>
        <Trees size={29}/> WoodNest<span>.</span>
      </button>
      <nav className={'wn-navlinks '+(menu?'wn-open':'')}>
        {[
          ['/','Home','خانه'],
          ['/lodges','Lodges','اقامتگاه‌ها'],
          ['/destinations','Destinations','مقصدها'],
          ['/about','About us','درباره ما'],
          ['/contact','Contact','تماس با ما']
        ].map(([url,en,per])=>
          <button key={url} className={path===url?'active':''} onClick={()=>go(url)}>
            {tr(en,per)}
          </button>
        )}
      </nav>
      <div className="wn-nav-actions">
        <button title={tr('Language','زبان')} onClick={()=>setFa(v=>!v)}>
          <Globe size={18}/><small>{fa?'EN':'FA'}</small>
        </button>
        <button aria-label={tr('Toggle theme','تغییر پوسته')} onClick={()=>setDark(v=>!v)}>
          {dark?<Sun size={19}/>:<Moon size={19}/>}
        </button>
        <button aria-label={tr('Favorites','علاقه‌مندی‌ها')} onClick={()=>go('/favorites')}>
          <Heart size={19}/><small>{favorites.length}</small>
        </button>
        <button aria-label={tr('Account','حساب کاربری')} onClick={()=>go('/login')}>
          <LogIn size={19}/>
        </button>
        <button className="wn-admin-btn" onClick={()=>go('/admin')}>
          <LayoutDashboard size={16}/>{tr('Admin Panel','پنل ادمین')}
        </button>
        <button className="wn-menu-toggle" onClick={()=>setMenu(v=>!v)}
          aria-label="Menu" aria-expanded={menu}>
          {menu?<X/>:<Menu/>}
        </button>
      </div>
    </header>

    {home && <>

      <section className="wn-hero">
        <div className="wn-hero-image"/>
        <div className="wn-hero-shade"/>
        <div className="wn-hero-frame"/>
        <div className={'wn-hero-content '+(progress===100?'ready':'')}>
          <span className="wn-kicker">
            <span/> {tr('ESCAPE THE ORDINARY','دور از روزمرگی')}
          </span>
          <h1>
            {tr("Nature's",'طبیعت،')}
            <span>{tr('Perfect','آرامش و')}</span>
            {tr('Hideaways.','اقامتی بی‌نظیر.')}
          </h1>
          <p>{tr(
            'Discover handpicked luxury cabins in breathtaking locations. Unplug, unwind and reconnect with what matters most.',
            'کلبه‌های لوکس در دل طبیعت را کشف کنید؛ از شلوغی فاصله بگیرید و آرامش را دوباره تجربه کنید.'
          )}</p>
          <button className="wn-primary" onClick={()=>go('/lodges')}>
            {tr('Explore our lodges','کشف اقامتگاه‌ها')} <ArrowUpRight size={18}/>
          </button>
        </div>

        <div className="wn-hero-feature">
          <Photo lodge={lodges[0]}/>
          <div>
            <small>{tr('FEATURED RETREAT','اقامتگاه منتخب')}</small>
            <h3>Spruce Hill Lodge</h3>
            <span>★ 4.9 · $450 / night</span>
            <button className="wn-primary wn-full" onClick={()=>go('/lodges/1')}>
              {tr('Book now','رزرو کنید')}
            </button>
          </div>
        </div>

        {progress<100&&<div className="wn-loader">
          <strong>{progress}%</strong>
          <small>WOODNEST</small>
        </div>}
      </section>

      <div className="wn-container wn-search-wrap">{searchBox()}</div>

      <section className="wn-container wn-section wn-reveal">
        <div className="wn-section-heading">
          <div>
            <span className="wn-eyebrow">01 / CURATED ESCAPES</span>
            <h2>{tr('Featured Lodges','اقامتگاه‌های منتخب')}</h2>
            <p>{tr("This week's most loved retreats.",'محبوب‌ترین اقامتگاه‌های این هفته.')}</p>
          </div>
          <button className="wn-outline" onClick={()=>go('/lodges')}>
            {tr('View all lodges','مشاهده همه')} <ArrowUpRight size={17}/>
          </button>
        </div>
        <div className="wn-lodge-grid">{lodges.slice(0,3).map(card)}</div>
      </section>

      <section className="wn-container wn-section wn-reveal">
        <span className="wn-eyebrow">02 / EXPLORE THE WORLD</span>
        <h2>{tr('Find Your Perfect Space','مکان ایده‌آل خود را پیدا کنید')}</h2>
        <div className="wn-bento">
          <article className="wn-map-panel">
            <div className="wn-map-heading">
              <MapPin size={24}/>
              <div>
                <small>{tr('Choose location','انتخاب موقعیت')}</small>
                <h3>{fa?regions[region].fa:regions[region].en}</h3>
              </div>
            </div>
            <svg viewBox="0 0 400 290" className="wn-map-shape" aria-hidden="true">
              <path d="M165 22L205 8L235 40L220 78L258 61L279 97L258 131L302 157L276 195L228 188L245 237L215 278L185 244L175 203L120 216L92 180L105 143L72 115L112 87L123 45Z"
                fill="currentColor" stroke="#ffffff25" strokeWidth="2"/>
              <path d="M112 87L228 188M165 22L175 203M105 143L258 131"
                fill="none" stroke="#ffffff25" strokeWidth="1"/>
            </svg>
            {regions.map((r,i)=><button key={r.en}
              className={'wn-map-pin '+(region===i?'active':'')}
              style={{left:r.x+'%',top:r.y+'%'}}
              onClick={()=>setRegion(i)} aria-label={r.en}>
              <MapPin size={22}/>
            </button>)}
            <small className="wn-map-note">{tr('Illustrative map','نقشه شماتیک')}</small>
            <button className="wn-outline" onClick={()=>{
              setQuery(regions[region].en);
              setCategory('all');
              go('/lodges');
            }}>{tr('Explore destination','مشاهده مقصد')} <ArrowRight size={16}/></button>
          </article>

          <article className="wn-destination-feature">
            <div className="wn-destination-shade"/>
            <div>
              <span>THE ALPINE COLLECTION</span>
              <h2>{tr('Above the ordinary.','فراتر از روزمرگی.')}</h2>
              <p>{tr('Mountains, fresh air and a slower way of life.','کوهستان، هوای تازه و زندگی آرام‌تر.')}</p>
              <button className="wn-primary" onClick={()=>{
                setQuery('');
                setCategory('mountain');
                go('/lodges');
              }}>{tr('Explore mountains','کشف کوهستان')} <ArrowUpRight size={16}/></button>
            </div>
          </article>

          <article className="wn-altitude-panel">
            <Mountain size={26}/>
            <small>{tr('Altitude','ارتفاع از سطح دریا')}</small>
            <strong>1,620 m</strong>
            <div className="wn-radar">
              <div/><div/><div/><span/>
            </div>
            <small>{tr('Distance to the city','فاصله تا شهر')}</small>
            <strong>15.4 km</strong>
            <small>{tr('Illustrative destination data','اطلاعات نمونه مقصد')}</small>
          </article>
        </div>
      </section>

      <section className="wn-experience wn-reveal">
        <div className="wn-container wn-experience-inner">
          <div>
            <span className="wn-eyebrow">03 / EXPERIENCE NATURE</span>
            <h2>{tr('Comfort meets nature.','آرامش در کنار طبیعت.')}</h2>
            <p>{tr(
              'Experience the perfect blend of modern comfort and untouched landscapes.',
              'ترکیبی از امکانات مدرن و طبیعت بکر را تجربه کنید.'
            )}</p>
            <div className="wn-floating-tags">
              <span><Wifi size={20}/> Wi-Fi 100 Mbps</span>
              <span><PawPrint size={20}/> {tr('Pet friendly','مناسب حیوانات خانگی')}</span>
              <span><KeyRound size={20}/> {tr('Self check-in','ورود مستقل')}</span>
            </div>
          </div>
          {bookingForm(lodges[3])}
        </div>
      </section>

      <WoodNestBenefits fa={fa} navigate={go}/>

      <WoodNestStories fa={fa} navigate={go}/>

    </>}

    {path==='/lodges'&&<main className="wn-container wn-section">
      {title('Find your retreat','اقامتگاه خود را پیدا کنید','Discover our collection of nature escapes.','مجموعه اقامتگاه‌های طبیعی را کشف کنید.')}
      {searchBox()}
      <div className="wn-filters">
        <SlidersHorizontal size={20}/>
        {[
          ['all','All lodges','همه'],
          ['forest','Forest','جنگلی'],
          ['mountain','Mountain','کوهستانی'],
          ['lake','Lakeside','دریاچه']
        ].map(([id,en,per])=><button key={id}
          className={category===id?'active':''}
          onClick={()=>setCategory(id)}>{tr(en,per)}</button>)}
        <label className="wn-range">
          {tr('Max price','حداکثر قیمت')}: ${maxPrice}
          <input type="range" min="250" max="600" step="10" value={maxPrice}
            onChange={e=>setMaxPrice(Number(e.target.value))}/>
        </label>
        <button onClick={()=>{setCategory('all');setQuery('');setGuests(1);setMaxPrice(600)}}>
          {tr('Reset filters','حذف فیلترها')}
        </button>
      </div>
      <p className="wn-muted">{filtered.length} {tr('lodges found','اقامتگاه یافت شد')}</p>
      <div className="wn-lodge-grid">{filtered.map(card)}</div>
      {!filtered.length&&<div className="wn-empty">{tr('No matching lodges.','اقامتگاهی یافت نشد.')}</div>}
    </main>}

    {path.startsWith('/lodges/') && selected && <main className="wn-container wn-section">
      <button className="wn-outline" onClick={()=>go('/lodges')}>
        <ChevronLeft size={17}/>{tr('All lodges','همه اقامتگاه‌ها')}
      </button>
      <div className="wn-section-heading">
        <div>
          <h1>{fa?selected.fa:selected.name}</h1>
          <span className="wn-location"><MapPin size={16}/>{fa?selected.locationFa:selected.location}</span>
        </div>
        <button className="wn-outline" onClick={()=>favorite(selected.id)}>
          <Heart size={18} fill={favorites.includes(selected.id)?'currentColor':'none'}/>
          {tr('Save','ذخیره')}
        </button>
      </div>
      <div className="wn-gallery">
        <Photo lodge={selected} className={'wn-gallery-photo zoom-'+gallery}/>
        <button className="wn-gallery-prev" aria-label="Previous view" onClick={()=>setGallery(v=>(v+2)%3)}><ChevronLeft/></button>
        <button className="wn-gallery-next" aria-label="Next view" onClick={()=>setGallery(v=>(v+1)%3)}><ChevronRight/></button>
        <div className="wn-gallery-dots">
          {[0,1,2].map(i=><button key={i} aria-label={'View '+(i+1)} className={gallery===i?'active':''} onClick={()=>setGallery(i)}/>)}
        </div>
      </div>
      <div className="wn-detail-layout">
        <section>
          <h2>{tr('Your private escape','خلوتگاه اختصاصی شما')}</h2>
          <p>{tr(
            'Wake up to beautiful scenery and enjoy a cozy retreat with modern amenities, peaceful surroundings and space to reconnect.',
            'با منظره‌ای زیبا از خواب بیدار شوید و از اقامتی آرام در کنار امکانات مدرن لذت ببرید.'
          )}</p>
          <div className="wn-benefit-grid wn-detail-benefits">
            <article><Wifi/><h3>Wi-Fi</h3></article>
            <article><Users/><h3>{selected.guests} {tr('Guests','مسافر')}</h3></article>
            <article><KeyRound/><h3>{tr('Self check-in','ورود مستقل')}</h3></article>
          </div>
          <div className="wn-location-details">
            <h2>{tr('Location details','اطلاعات موقعیت')}</h2>
            <div className="wn-between"><span>{tr('Altitude','ارتفاع')}</span><strong>{selected.altitude} m</strong></div>
            <div className="wn-between"><span>{tr('Distance to city','فاصله تا شهر')}</span><strong>{selected.distance} km</strong></div>
            <div className="wn-between"><span>{tr('Rating','امتیاز')}</span><strong>★ {selected.rating}</strong></div>
          </div>
          <small className="wn-muted">{tr('Sample property information and illustrative imagery.','اطلاعات و تصاویر اقامتگاه نمونه و نمایشی هستند.')}</small>
        </section>
        {bookingForm(selected)}
      </div>
    </main>}

    {path==='/favorites'&&<main className="wn-container wn-section">
      {title('Your favorites','علاقه‌مندی‌ها','Save your dream destinations.','مقصدهای مورد علاقه خود را ذخیره کنید.')}
      <div className="wn-lodge-grid">{lodges.filter(l=>favorites.includes(l.id)).map(card)}</div>
      {!favorites.length&&<div className="wn-empty">
        <Heart size={40}/>
        <p>{tr('No saved lodges yet.','هنوز اقامتگاهی ذخیره نشده است.')}</p>
        <button className="wn-primary" onClick={()=>go('/lodges')}>{tr('Explore lodges','مشاهده اقامتگاه‌ها')}</button>
      </div>}
    </main>}

    {path==='/destinations'&&<main className="wn-container wn-section">
      {title('Explore destinations','کشف مقصدها','Find a new place to reconnect.','مکان جدیدی برای تجربه آرامش پیدا کنید.')}
      <div className="wn-lodge-grid">{lodges.map(card)}</div>
    </main>}

    {path==='/about' && <WoodNestAbout fa={fa} navigate={go}/>}

    {path==='/contact'&&<main className="wn-container wn-section">
      {title('Get in touch','تماس با ما','We would love to hear from you.','از شنیدن نظرات شما خوشحال می‌شویم.')}
      <div className="wn-detail-layout">
        <section className="wn-copy">
          <Mail size={35}/>
          <h2>{tr('Contact WoodNest','ارتباط با وودنست')}</h2>
          <p>{tr('Leave a message using the form.','پیام خود را از طریق فرم ثبت کنید.')}</p>
          <p>hello@woodnest.example</p>
          <small className="wn-muted">{tr('Demo contact information','اطلاعات تماس آزمایشی')}</small>
        </section>
        <form className="wn-booking-card" onSubmit={e=>{
          e.preventDefault();
          const data=Object.fromEntries(new FormData(e.currentTarget));
          localStorage.setItem('woodnest-messages',JSON.stringify([
            ...stored<object[]>('woodnest-messages',[]),data
          ]));
          e.currentTarget.reset();
          setNotice(tr('Demo message saved locally.','پیام آزمایشی ذخیره شد.'));
        }}>
          <label>{tr('Name','نام')}<input name="name" required/></label>
          <label>{tr('Email','ایمیل')}<input name="email" type="email" required/></label>
          <label>{tr('Subject','موضوع')}<input name="subject" required/></label>
          <label>{tr('Message','پیام')}<textarea name="message" required rows={5}/></label>
          <button className="wn-primary">{tr('Save message','ثبت پیام')}</button>
        </form>
      </div>
    </main>}

    {(path==='/login'||path==='/register')&&<main className="wn-auth-page">
      <div className="wn-auth-image"/>
      <section className="wn-booking-card">
        <Trees size={38}/>
        <h1>{account.email
          ?tr('Your account','حساب کاربری')
          :path==='/login'?tr('Welcome back','خوش آمدید'):tr('Create account','ساخت حساب')}</h1>
        {account.email?<div>
          <h3>{account.name}</h3>
          <p>{account.email}</p>
          <button className="wn-primary wn-full" onClick={()=>go('/my-bookings')}>{tr('My bookings','رزروهای من')}</button>
          <button className="wn-outline wn-full" onClick={()=>{
            localStorage.removeItem('woodnest-account');
            setAccount({name:'',email:''});
          }}>{tr('Sign out','خروج')}</button>
        </div>:<form className="wn-auth-form" onSubmit={e=>{
          e.preventDefault();
          const data=new FormData(e.currentTarget);
          const next={name:String(data.get('name')||'Guest'),email:String(data.get('email'))};
          localStorage.setItem('woodnest-account',JSON.stringify(next));
          setAccount(next);
          setNotice(tr('Local demo account opened.','حساب آزمایشی محلی فعال شد.'));
          go('/');
        }}>
          <label>{tr('Name','نام')}<input name="name" required/></label>
          <label>{tr('Email','ایمیل')}<input name="email" type="email" required/></label>
          <button className="wn-primary wn-full">{tr('Continue in demo','ورود آزمایشی')}</button>
          <button type="button" onClick={()=>go(path==='/login'?'/register':'/login')}>
            {path==='/login'?tr('Create account','ساخت حساب'):tr('Sign in','ورود')}
          </button>
          <small className="wn-muted">{tr('Local demonstration only. No authentication service is connected.','نسخه آزمایشی محلی؛ سرویس احراز هویت متصل نیست.')}</small>
        </form>}
      </section>
    </main>}

    {path==='/my-bookings'&&<main className="wn-container wn-section">
      {title('My bookings','رزروهای من','Review reservations saved in this browser.','رزروهای ذخیره‌شده در این مرورگر را مشاهده کنید.')}
      {bookings.filter(b=>b.email===account.email).map(b=>
        <article className="wn-booking-card wn-saved-booking" key={b.id}>
          <div className="wn-between"><h3>{b.lodge}</h3><span>{b.status}</span></div>
          <p>{b.start} — {b.end}</p>
          <strong>${b.total}</strong>
          <small>{b.id}</small>
        </article>
      )}
      {!bookings.some(b=>b.email===account.email)&&<div className="wn-empty">{tr('No bookings found.','رزروی یافت نشد.')}</div>}
    </main>}

    {!home&&!['/lodges','/favorites','/destinations','/about','/contact','/login','/register','/my-bookings'].includes(path)&&
      !(path.startsWith('/lodges/')&&selected)&&<div className="wn-empty">
        <h1>404</h1><p>{tr('Page not found','صفحه یافت نشد')}</p>
        <button className="wn-primary" onClick={()=>go('/')}>{tr('Back home','بازگشت به خانه')}</button>
      </div>}

    <WoodNestFooter fa={fa} navigate={go}/>

    {notice&&<div className="wn-toast" role="status">{notice}<button onClick={()=>setNotice('')} aria-label="Close"><X size={16}/></button></div>}

    {confirmed&&<div className="wn-overlay">
      <section className="wn-modal" role="dialog" aria-modal="true" aria-label="Booking summary">
        <div className="wn-confirm-icon"><Check size={34}/></div>
        <h2>{tr('Reservation recorded','رزرو ثبت شد')}</h2>
        <p>{tr('Your demo reservation has been saved locally.','رزرو آزمایشی شما به‌صورت محلی ذخیره شد.')}</p>
        <strong>{confirmed.id}</strong>
        <p>{confirmed.lodge}</p>
        <p>{confirmed.start} — {confirmed.end}</p>
        <h2>${confirmed.total}</h2>
        <small>{tr('No payment has been made.','هیچ پرداختی انجام نشده است.')}</small>
        <button className="wn-primary wn-full" onClick={()=>setConfirmed(null)}>{tr('Done','تمام')}</button>
      </section>
    </div>}

  </div>;
}

// WOODNEST_PREMIUM_STORIES

// WOODNEST_ILLUSTRATED_FOOTER

// WOODNEST_ABOUT_CUSTOM_PAGE
