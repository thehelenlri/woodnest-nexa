import React from 'react';
import {
  ArrowUpRight,
  Leaf,
  Trees,
  Globe2,
  HeartHandshake,
  Mountain,
  Sparkles
} from 'lucide-react';
import './woodnest-about.css';

type Props = {
  fa: boolean;
  navigate: (path: string) => void;
};

type Stat = {
  value: string;
  en: string;
  fa: string;
  className: string;
};

function WorldGraphic() {
  return (
    <svg
      className="wa-world-svg"
      viewBox="0 0 1200 520"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g fill="currentColor" opacity="0.18">
        <path d="M112 188l41-34 57-6 28 21 53-11 44 21 14 34-27 23-57 11-32 29-48 6-30-20-18-36-28-7-11-31 14-30 48-9z"/>
        <path d="M362 121l57-29 96 14 67-15 84 33 31 54-28 30-16 51-56 18-49 48-76 15-39-39-31-68-26-15-10-43 27-54z"/>
        <path d="M530 332l46-20 35 8 21 41-14 52-39 45-25 6-31-17-24-47 8-43 23-25z"/>
        <path d="M719 143l57-22 112 7 70 38 11 36-38 21-17 42 22 43-18 35-64 10-55 33-62-19-26-46 5-37-26-23-4-37 33-35z"/>
        <path d="M905 387l33-18 51 8 38 28 10 34-22 35-49 12-47-14-25-31 11-35z"/>
        <path d="M988 160l53-28 83 5 52 30 3 38-39 16-34 35-56 13-30-16-8-38-33-19-4-36 13-8z"/>
      </g>

      <g fill="none" stroke="currentColor" opacity="0.22" strokeWidth="2">
        <circle cx="205" cy="255" r="38"/>
        <circle cx="563" cy="406" r="44"/>
        <circle cx="817" cy="259" r="40"/>
        <circle cx="995" cy="436" r="34"/>
        <circle cx="1080" cy="226" r="42"/>
      </g>

      <g fill="currentColor" opacity="0.35">
        {[
          [178,240],[193,226],[204,248],[220,258],[567,401],[548,389],
          [581,416],[812,250],[830,268],[1000,432],[1088,230],[1066,210]
        ].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r="3.5"/>
        ))}
      </g>
    </svg>
  );
}

export default function WoodNestAbout({ fa, navigate }: Props) {
  const tr = (en: string, per: string) => (fa ? per : en);

  const stats: Stat[] = [
    {
      value: '35K',
      en: 'guest nights in Scandinavia',
      fa: 'شب اقامت در اسکاندیناوی',
      className: 'wa-s1'
    },
    {
      value: '970+',
      en: 'retreat bookings in Central Europe',
      fa: 'رزرو اقامت در اروپای مرکزی',
      className: 'wa-s2'
    },
    {
      value: '613',
      en: 'forest escapes in Northern regions',
      fa: 'اقامت جنگلی در مناطق شمالی',
      className: 'wa-s3'
    },
    {
      value: '76',
      en: 'handpicked cabin experiences',
      fa: 'تجربه اقامت منتخب',
      className: 'wa-s4'
    },
    {
      value: '669',
      en: 'lakeside & mountain stays',
      fa: 'اقامت کنار دریاچه و کوهستان',
      className: 'wa-s5'
    }
  ];

  const pillars = [
    {
      icon: Trees,
      en: 'Nature-first stays',
      fa: 'اقامتگاه‌های طبیعت‌محور',
      descEn: 'Every space is chosen to feel quiet, scenic and restorative.',
      descFa: 'هر اقامتگاه برای آرامش، منظره زیبا و حس رهایی انتخاب شده است.'
    },
    {
      icon: HeartHandshake,
      en: 'Thoughtful hospitality',
      fa: 'مهمان‌نوازی با دقت',
      descEn: 'We design experiences that feel warm, clear and effortless.',
      descFa: 'تجربه‌هایی طراحی می‌کنیم که گرم، شفاف و بی‌دردسر باشند.'
    },
    {
      icon: Globe2,
      en: 'Curated destinations',
      fa: 'مقصدهای منتخب',
      descEn: 'From forests to alpine hideaways, every destination is intentional.',
      descFa: 'از جنگل تا خلوتگاه‌های کوهستانی، هر مقصد با دقت انتخاب می‌شود.'
    }
  ];

  return (
    <main className="wa-about" dir={fa ? 'rtl' : 'ltr'}>
      <section className="wa-hero">
        <div className="wa-hero-glow" />
        <div className="wa-hero-inner">
          <div className="wa-mini-nav">
            <button onClick={() => navigate('/')}>WoodNest</button>
            <div>
              <button onClick={() => navigate('/lodges')}>
                {tr('Our Lodges', 'اقامتگاه‌ها')}
              </button>
              <button onClick={() => navigate('/about')}>
                {tr('About Us', 'درباره ما')}
              </button>
              <button onClick={() => navigate('/contact')}>
                {tr('Contact', 'تماس با ما')}
              </button>
            </div>
          </div>

          <div className="wa-hero-grid">
            <div className="wa-copy">
              <span className="wa-eyebrow">
                <Leaf size={14} />
                {tr('OUR STORY', 'داستان ما')}
              </span>

              <h1>
                {tr('A quieter way to explore nature.', 'راهی آرام‌تر برای کشف طبیعت.')}
              </h1>

              <p>
                {tr(
                  'WoodNest was created for people who want more than a booking. We bring together beautiful lodges, slower moments and carefully chosen destinations to make every stay feel meaningful.',
                  'WoodNest برای کسانی ساخته شده که چیزی فراتر از یک رزرو می‌خواهند. ما اقامتگاه‌های زیبا، لحظه‌های آرام و مقصدهای منتخب را کنار هم می‌آوریم تا هر سفر حس متفاوت و ماندگاری داشته باشد.'
                )}
              </p>

              <div className="wa-actions">
                <button className="wa-primary" onClick={() => navigate('/lodges')}>
                  {tr('Explore retreats', 'مشاهده اقامتگاه‌ها')}
                  <ArrowUpRight size={17} />
                </button>

                <button className="wa-secondary" onClick={() => navigate('/contact')}>
                  {tr('Talk to us', 'ارتباط با ما')}
                </button>
              </div>
            </div>

            <div className="wa-visual-wrap">
              <div className="wa-visual" />
              <div className="wa-impact-card">
                <small>{tr('Our impact', 'اثر ما')}</small>
                <strong>2.7k</strong>
                <p>
                  {tr('happy guests hosted across our curated retreat experience.', 'مهمان راضی در تجربه اقامت‌های منتخب ما.')}
                </p>
                <span>
                  <Sparkles size={14} />
                  {tr('Illustrative site statistics', 'آمار نمونه برای سایت')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wa-map-section">
        <div className="wa-section-heading">
          <span className="wa-eyebrow">
            <Mountain size={14} />
            {tr('WOODNEST IN NUMBERS', 'وودنست در اعداد')}
          </span>
          <h2>{tr('Our vision, shaped across destinations.', 'چشم‌انداز ما در مقصدهای مختلف.')}</h2>
          <p>
            {tr(
              'A visual snapshot inspired by our brand story, blending travel, calm living and nature-first stays.',
              'نمایی الهام‌گرفته از داستان برند ما؛ ترکیبی از سفر، آرامش و اقامت‌های طبیعت‌محور.'
            )}
          </p>
        </div>

        <div className="wa-map">
          <WorldGraphic />

          {stats.map((item) => (
            <div key={item.value + item.en} className={`wa-stat ${item.className}`}>
              <strong>{item.value}</strong>
              <span>{fa ? item.fa : item.en}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="wa-pillars">
        <div className="wa-section-heading">
          <span className="wa-eyebrow">
            <HeartHandshake size={14} />
            {tr('WHY WOODNEST', 'چرا وودنست')}
          </span>
          <h2>{tr('More than accommodation.', 'فراتر از یک اقامت ساده.')}</h2>
        </div>

        <div className="wa-pillars-grid">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.en} className="wa-pillar-card">
                <div className="wa-pillar-icon">
                  <Icon size={24} />
                </div>
                <h3>{fa ? item.fa : item.en}</h3>
                <p>{fa ? item.descFa : item.descEn}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="wa-bottom-cta">
        <div>
          <span className="wa-eyebrow">{tr('READY TO ESCAPE?', 'آماده سفر هستی؟')}</span>
          <h2>{tr('Find the retreat that feels like you.', 'اقامتگاهی را پیدا کن که با حس تو هماهنگ باشد.')}</h2>
        </div>

        <button className="wa-primary" onClick={() => navigate('/lodges')}>
          {tr('Browse all lodges', 'مشاهده همه اقامتگاه‌ها')}
          <ArrowUpRight size={17} />
        </button>
      </section>
    </main>
  );
}
