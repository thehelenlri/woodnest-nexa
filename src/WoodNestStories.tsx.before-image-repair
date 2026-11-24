import React, { useState } from 'react';
import {
  Trees, KeyRound, Sparkles, Coffee,
  ArrowUpRight, ArrowLeft, ArrowRight,
  Star, Quote, MapPin, Heart,
  Mountain, Wifi, CheckCircle2
} from 'lucide-react';

import './woodnest-stories.css';

type Props = {
  fa: boolean;
  navigate: (path: string) => void;
};

const forest = '/images/nexa-landing-forest.jpg';

const mountain =
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=90';

const lake =
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1400&q=90';

const interior =
  'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1200&q=90';

const reviews = [
  {
    name: 'Emma Wilson',
    nameFa: 'اما ویلسون',
    initials: 'EW',
    location: 'Finland',
    locationFa: 'فنلاند',
    stay: 'Spruce Hill Lodge',
    stayFa: 'کلبه اسپیروس هیل',
    image: forest,
    lodgeId: 1,
    title: 'A little piece of paradise.',
    titleFa: 'تکه‌ای کوچک از بهشت.',
    text: 'Waking up to the sound of rain and the peaceful forest was absolutely magical. A beautiful escape from the noise of everyday life.',
    textFa: 'بیدار شدن با صدای باران و آرامش جنگل تجربه‌ای جادویی بود. فرصتی زیبا برای فاصله گرفتن از شلوغی زندگی روزمره.'
  },
  {
    name: 'Alex Morgan',
    nameFa: 'الکس مورگان',
    initials: 'AM',
    location: 'Switzerland',
    locationFa: 'سوئیس',
    stay: 'Alpine Hideaway',
    stayFa: 'اقامتگاه آلپاین',
    image: mountain,
    lodgeId: 4,
    title: 'Somewhere extraordinary.',
    titleFa: 'جایی فراتر از تصور.',
    text: 'The mountain views were breathtaking. Every little detail felt thoughtfully designed, from the cozy atmosphere to the peaceful surroundings.',
    textFa: 'منظره کوهستان فوق‌العاده بود. از فضای دنج گرفته تا محیط آرام اطراف، تمام جزئیات حس زیبایی داشتند.'
  },
  {
    name: 'Sarah Johnson',
    nameFa: 'سارا جانسون',
    initials: 'SJ',
    location: 'Norway',
    locationFa: 'نروژ',
    stay: 'Evergreen Pine Lodge',
    stayFa: 'کلبه همیشه‌سبز',
    image: lake,
    lodgeId: 3,
    title: 'Exactly what we needed.',
    titleFa: 'دقیقاً همان چیزی که نیاز داشتیم.',
    text: 'A warm cabin, beautiful landscapes and uninterrupted quiet. We finally had time to slow down and enjoy the little things together.',
    textFa: 'کلبه‌ای گرم، مناظری زیبا و سکوتی دلنشین. بالاخره فرصتی داشتیم تا آرام‌تر زندگی کنیم و از لحظه‌های کوچک لذت ببریم.'
  }
];

export function WoodNestBenefits({
  fa, navigate
}: Props) {

  const tr = (en: string, per: string) =>
    fa ? per : en;

  return (
    <section className="ws-benefits wn-container">

      <div className="ws-heading">

        <div>

          <div className="ws-eyebrow">
            <span/>
            04 / THE WOODNEST DIFFERENCE
          </div>

          <h2>
            {tr('More than a stay.','فراتر از یک اقامت.')}
            <span>
              {tr(
                'A feeling worth finding.',
                'احساسی ارزشمند برای کشف کردن.'
              )}
            </span>
          </h2>

        </div>

        <p>
          {tr(
            'Beautiful places. Thoughtful details. A slower way of experiencing the world.',
            'مکان‌های زیبا، جزئیات حساب‌شده و تجربه‌ای آرام‌تر از جهان اطراف.'
          )}
        </p>

      </div>

      <div className="ws-bento">

        <article className="ws-nature ws-visual">

          <div
            className="ws-image"
            style={{
              backgroundImage: `url("${forest}")`
            }}
          />

          <div className="ws-shade"/>

          <span className="ws-number">01</span>

          <button
            className="ws-round-button"
            aria-label={tr(
              'Explore nature retreats',
              'مشاهده اقامتگاه‌ها'
            )}
            onClick={()=>navigate('/lodges')}>
            <ArrowUpRight size={22}/>
          </button>

          <div className="ws-nature-content">

            <div className="ws-glass-icon">
              <Trees size={28}/>
            </div>

            <small>INTO THE WILD</small>

            <h3>
              {tr('Closer to nature.','نزدیک‌تر به طبیعت.')}
            </h3>

            <p>
              {tr(
                'Wake up somewhere extraordinary. Surrounded by trees, fresh air and peaceful landscapes.',
                'در مکانی خارق‌العاده، میان درختان، هوای تازه و مناظر آرام از خواب بیدار شوید.'
              )}
            </p>

            <div className="ws-tag">
              <Mountain size={15}/>
              {tr('Nature inspired','الهام‌گرفته از طبیعت')}
            </div>

          </div>

        </article>

        <article className="ws-benefit ws-arrival">

          <div className="ws-benefit-top">

            <div className="ws-feature-icon">
              <KeyRound size={29}/>
            </div>

            <span>02 / FREEDOM</span>

          </div>

          <div className="ws-orbit">
            <i/><i/><i/>
          </div>

          <div className="ws-benefit-content">

            <h3>
              {tr(
                'Arrive effortlessly.',
                'ورودی آسان و بی‌دغدغه.'
              )}
            </h3>

            <p>
              {tr(
                'Flexible arrivals and self check-in. Your time, your rules.',
                'ورود انعطاف‌پذیر و پذیرش مستقل؛ زمان و انتخاب متعلق به شماست.'
              )}
            </p>

            <div className="ws-feature-line">
              <CheckCircle2 size={15}/>
              {tr('Self check-in','ورود مستقل')}
            </div>

          </div>

        </article>

        <article className="ws-benefit ws-comfort">

          <div className="ws-benefit-top">

            <div className="ws-feature-icon">
              <Sparkles size={29}/>
            </div>

            <span>03 / COMFORT</span>

          </div>

          <div className="ws-sparkle-decoration">
            <Sparkles size={130}/>
          </div>

          <div className="ws-benefit-content">

            <h3>
              {tr(
                'Thoughtfully designed.',
                'طراحی با توجه به جزئیات.'
              )}
            </h3>

            <p>
              {tr(
                'Modern comfort and beautiful interiors, in the middle of nowhere.',
                'امکانات مدرن و فضاهای دلنشین، در قلب طبیعت بکر.'
              )}
            </p>

            <div className="ws-feature-line">
              <Wifi size={16}/>
              {tr('Modern amenities','امکانات مدرن')}
            </div>

          </div>

        </article>

        <article className="ws-slow ws-visual">

          <div
            className="ws-image"
            style={{
              backgroundImage: `url("${interior}")`
            }}
          />

          <div className="ws-shade"/>

          <div className="ws-slow-content">

            <div className="ws-glass-icon">
              <Coffee size={27}/>
            </div>

            <div>
              <small>04 / SLOW LIVING</small>

              <h3>
                {tr(
                  'Slow mornings. Better memories.',
                  'صبح‌های آرام، خاطرات زیباتر.'
                )}
              </h3>

              <p>
                {tr(
                  'Disconnect from the ordinary. Reconnect with yourself.',
                  'از روزمرگی فاصله بگیرید و دوباره با خودتان ارتباط برقرار کنید.'
                )}
              </p>
            </div>

          </div>

          <button
            className="ws-round-button"
            aria-label={tr('Explore lodges','مشاهده کلبه‌ها')}
            onClick={()=>navigate('/lodges')}>
            <ArrowUpRight size={22}/>
          </button>

        </article>

      </div>

      <div className="ws-benefits-footer">

        <span>
          <Heart size={16}/>
          {tr(
            'Designed around the way you want to feel.',
            'طراحی‌شده برای احساسی که می‌خواهید تجربه کنید.'
          )}
        </span>

        <button
          className="ws-text-button"
          onClick={()=>navigate('/lodges')}>

          {tr('Discover your escape','اقامتگاه خود را کشف کنید')}
          <ArrowUpRight size={17}/>

        </button>

      </div>

    </section>
  );
}

export function WoodNestStories({
  fa, navigate
}: Props) {

  const [index,setIndex] = useState(0);

  const review = reviews[index];

  const tr = (en:string,per:string) =>
    fa ? per : en;

  function change(amount:number) {
    setIndex(old =>
      (old + amount + reviews.length) %
      reviews.length
    );
  }

  return (

    <section className="ws-stories">

      <div className="ws-stories-background"/>

      <div className="wn-container ws-stories-inner">

        <div className="ws-heading">

          <div>

            <div className="ws-eyebrow">
              <span/>
              05 / STORIES FROM THE WILD
            </div>

            <h2>
              {tr(
                'Memories worth keeping.',
                'خاطراتی ارزشمند برای همیشه.'
              )}

              <span>
                {tr(
                  'Every retreat has a story.',
                  'هر اقامت، داستانی دارد.'
                )}
              </span>
            </h2>

          </div>

          <div className="ws-review-label">

            <div className="ws-stars">
              {[0,1,2,3,4].map(i=>
                <Star
                  key={i}
                  size={16}
                  fill="currentColor"
                />
              )}
            </div>

            <small>
              {tr(
                'Illustrative guest experiences',
                'تجربه‌های نمونه مسافران'
              )}
            </small>

          </div>

        </div>

        <div
          className="ws-review-layout"
          key={index}>

          <article className="ws-review-photo">

            <div
              className="ws-review-image"
              style={{
                backgroundImage:
                  `url("${review.image}")`
              }}
            />

            <div className="ws-shade"/>

            <div className="ws-photo-counter">
              0{index+1} / 0{reviews.length}
            </div>

            <div className="ws-photo-location">

              <div className="ws-glass-icon">
                <MapPin size={23}/>
              </div>

              <div>
                <small>
                  {fa?review.locationFa:review.location}
                </small>
                <h3>
                  {fa?review.stayFa:review.stay}
                </h3>
              </div>

              <button
                className="ws-round-button"
                aria-label={tr(
                  'View lodge',
                  'مشاهده اقامتگاه'
                )}
                onClick={()=>navigate(
                  '/lodges/'+review.lodgeId
                )}>
                <ArrowUpRight size={20}/>
              </button>

            </div>

          </article>

          <article className="ws-review-card">

            <div className="ws-review-top">

              <Quote size={48}
                strokeWidth={1.2}/>

              <div className="ws-stars">
                {[0,1,2,3,4].map(i=>
                  <Star
                    key={i}
                    size={15}
                    fill="currentColor"
                  />
                )}
              </div>

            </div>

            <div className="ws-review-text">

              <span className="ws-review-category">
                THE GUEST JOURNAL
              </span>

              <h3>
                {fa?review.titleFa:review.title}
              </h3>

              <p>
                &ldquo;{fa?review.textFa:review.text}&rdquo;
              </p>

            </div>

            <div className="ws-review-person">

              <div className="ws-review-avatar">
                {review.initials}
              </div>

              <div>
                <strong>
                  {fa?review.nameFa:review.name}
                </strong>
                <small>
                  {fa?review.locationFa:review.location}
                </small>
              </div>

              <span className="ws-demo-label">
                {tr('Sample review','نظر آزمایشی')}
              </span>

            </div>

          </article>

        </div>

        <div className="ws-review-controls">

          <div className="ws-review-index">
            <strong>0{index+1}</strong>
            <span>/ 0{reviews.length}</span>
          </div>

          <div className="ws-progress">

            {reviews.map((item,i)=>

              <button
                key={item.name}
                className={
                  i===index?'active':''
                }
                aria-label={
                  tr('Show review','نمایش نظر')+
                  ' '+(i+1)
                }
                aria-pressed={i===index}
                onClick={()=>setIndex(i)}
              />

            )}

          </div>

          <div className="ws-arrows">

            <button
              aria-label={tr('Previous','قبلی')}
              onClick={()=>change(-1)}>
              {fa?<ArrowRight/>:<ArrowLeft/>}
            </button>

            <button
              aria-label={tr('Next','بعدی')}
              onClick={()=>change(1)}>
              {fa?<ArrowLeft/>:<ArrowRight/>}
            </button>

          </div>

        </div>

        <div className="ws-review-thumbnails">

          {reviews.map((item,i)=>

            <button
              key={item.name}
              onClick={()=>setIndex(i)}
              className={
                'ws-thumbnail '+
                (index===i?'active':'')
              }>

              <div
                className="ws-thumbnail-image"
                style={{
                  backgroundImage:
                    `url("${item.image}")`
                }}
              />

              <div>
                <strong>
                  {fa?item.nameFa:item.name}
                </strong>
                <small>
                  {fa?item.locationFa:item.location}
                </small>
              </div>

              <ArrowUpRight size={15}/>

            </button>

          )}

        </div>

      </div>

    </section>

  );
}
