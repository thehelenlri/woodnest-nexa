import { useState } from 'react';
import {
  Trees, ArrowUpRight, ArrowUp,
  ArrowRight, Heart, Mail, MapPin,
  Check, Mountain, Compass
} from 'lucide-react';

import './woodnest-footer.css';

type Props = {
  fa: boolean;
  navigate: (path: string) => void;
};

function FooterLandscape() {
  return (
    <svg
      className="wf-landscape"
      viewBox="0 0 1440 550" preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true">

      <defs>

        <linearGradient id="wf-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="wf-sky-top"/>
          <stop offset="1" className="wf-sky-bottom"/>
        </linearGradient>

        <linearGradient id="wf-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="wf-water-light"/>
          <stop offset="1" className="wf-water-dark"/>
        </linearGradient>

        <radialGradient id="wf-window">
          <stop offset="0" stopColor="#fff3b8"/>
          <stop offset="1" stopColor="#eaa04b"/>
        </radialGradient>

        <g id="wf-tree">
          <path
            d="M0 0 L-13 25 H-6
               L-23 48 H-12
               L-32 73 H-4
               V84 H4 V73
               H32 L12 48 H23
               L6 25 H13 Z"
            fill="currentColor"/>
        </g>

        <g id="wf-cabin">

          <rect
            x="5" y="40"
            width="180" height="100"
            rx="2"
            className="wf-cabin-wall"/>

          <path
            d="M-15 43 L40 -10 H151 L202 43 Z"
            className="wf-roof"/>

          <path
            d="M8 54 H182 M8 72 H182
               M8 90 H182 M8 108 H182
               M8 126 H182"
            stroke="#081e2560"
            strokeWidth="2"/>

          <rect
            x="22" y="62"
            width="42" height="38"
            rx="1"
            fill="url(#wf-window)"
            className="wf-window"/>

          <rect
            x="83" y="55"
            width="78" height="85"
            rx="1"
            fill="url(#wf-window)"
            className="wf-window"/>

          <g stroke="#33403c" strokeWidth="4">
            <path d="M43 62V100 M22 81H64"/>
            <path d="M122 55V140 M83 95H161"/>
          </g>

          <rect
            x="145" y="-33"
            width="15" height="39"
            className="wf-roof"/>

          <path
            d="M-5 140H196V150H-5Z"
            className="wf-roof"/>

        </g>

      </defs>

      <rect
        width="1440"
        height="550"
        fill="url(#wf-sky)"/>

      {/* Stars */}

      <g className="wf-stars">
        {Array.from({length:36},(_,i)=>(
          <circle
            key={i}
            cx={35+(i*137)%1370}
            cy={12+(i*31)%150}
            r={i%5===0?1.8:.8}
            fill="#e6f1ed"
            style={{
              animationDelay:(i%7)*.6+'s'
            }}/>
        ))}
      </g>

      {/* Sun / Moon */}

      <circle
        cx="1120"
        cy="105"
        r="45"
        className="wf-celestial-halo"/>

      <circle
        cx="1120"
        cy="105"
        r="32"
        className="wf-celestial"/>

      {/* Far mountains */}

      <path
        className="wf-mountain-far"
        d="M0 184
           L80 130 L160 45
           L233 115 L345 25
           L440 123 L510 160
           L620 105 L710 190
           L810 110 L940 40
           L1060 165 L1170 100
           L1300 45 L1440 150
           V550 H0 Z"/>

      {/* Mountain snow */}

      <g className="wf-snow">

        <path d="M160 45L102 108L163 90L198 101Z"/>

        <path d="M345 25L266 109L325 85L350 99L385 80L417 100Z"/>

        <path d="M940 40L861 89L919 78L950 102L980 90Z"/>

        <path d="M1300 45L1229 94L1295 76L1348 93Z"/>

      </g>

      {/* Mountain shadows */}

      <g className="wf-mountain-shadow">

        <path d="M160 45L160 180L233 115Z"/>

        <path d="M345 25L350 99L440 123L490 183L345 142Z"/>

        <path d="M940 40L950 102L1060 165L1014 175Z"/>

      </g>

      {/* Middle mountains */}

      <path
        className="wf-mountain-middle"
        d="M0 240L140 130L260 210
           L390 128L560 265L730 175
           L860 230L1020 130
           L1180 240L1330 145L1440 220
           V550H0Z"/>

      <path
        className="wf-mountain-near"
        d="M0 282Q120 195 250 240
           T510 290T800 230
           T1100 270T1440 222
           V550H0Z"/>

      {/* Forest hills */}

      <path
        className="wf-hill-back"
        d="M0 325Q170 235 330 310
           T680 330T1030 277T1440 315
           V550H0Z"/>

      <path
        className="wf-hill-middle"
        d="M0 390Q180 288 410 368
           T800 350T1150 322T1440 370
           V550H0Z"/>

      {/* Background pine forest */}

      <g className="wf-trees-back">

        {Array.from({length:65},(_,i)=>{

          const x=i*23;

          const y=
            274+
            Math.sin(i*.45)*23+
            (i*7)%29;

          const size=.25+(i%6)*.075;

          return <use
            key={i}
            href="#wf-tree"
            transform={
              `translate(${x} ${y}) scale(${size})`
            }/>;
        })}

      </g>

      {/* River */}

      <path
        d="M710 294
           C880 345 590 365 730 410
           C840 450 600 480 500 550
           H1090
           C850 475 970 440 825 405
           C690 370 925 340 754 294Z"
        fill="url(#wf-river)"/>

      <g
        className="wf-river-lines"
        fill="none"
        strokeLinecap="round">

        <path d="M714 381Q768 389 812 381"/>
        <path d="M741 426Q809 439 863 428"/>
        <path d="M700 477Q800 491 900 473"/>
        <path d="M615 522Q745 537 890 520"/>

      </g>

      {/* Small stone bridge */}

      <g transform="translate(700 351)">

        <path
          d="M-18 0H155V15H-18Z"
          className="wf-bridge"/>

        {[0,35,70,105,140].map(x=>
          <path
            key={x}
            d={`M${x} 10V48H${x+8}V10Z`}
            className="wf-bridge"/>
        )}

        {[0,35,70,105].map(x=>
          <path
            key={x}
            d={`M${x+6} 33Q${x+21} 4 ${x+36} 33`}
            stroke="currentColor"
            strokeWidth="5"
            fill="none"
            className="wf-bridge-arch"/>
        )}

      </g>

      {/* Meadow */}

      <path
        className="wf-meadow"
        d="M0 411Q170 345 375 396
           Q500 430 620 404
           L506 550H0Z"/>

      <path
        className="wf-meadow"
        d="M950 410Q1160 338 1440 407
           V550H1070Z"/>

      {/* Main cabins */}

      <use
        href="#wf-cabin"
        transform="translate(200 270) scale(1.05)"/>

      <use
        href="#wf-cabin"
        transform="translate(1110 325) scale(.65)"/>

      <use
        href="#wf-cabin"
        transform="translate(460 330) scale(.42)"/>

      {/* Middle pine trees */}

      <g className="wf-trees-middle">

        {Array.from({length:27},(_,i)=>{

          const x=i*57;

          if(x>170&&x<435)return null;
          if(x>630&&x<1000)return null;
          if(x>1090&&x<1250)return null;

          return <use
            key={i}
            href="#wf-tree"
            transform={
              `translate(${x} ${330+(i*13)%70})
               scale(${.65+(i%4)*.19})`
            }/>;
        })}

      </g>

      {/* Foreground pines */}

      <g className="wf-trees-front">

        {[

          [12,370,2.3],
          [80,420,1.65],
          [145,392,1.9],
          [320,440,1.4],
          [430,403,2],
          [500,451,1.3],
          [1000,440,1.6],
          [1080,385,2.15],
          [1230,420,1.7],
          [1330,365,2.6],
          [1410,410,2.2]

        ].map(([x,y,s],i)=>
          <use
            key={i}
            href="#wf-tree"
            transform={
              `translate(${x} ${y}) scale(${s})`
            }/>
        )}

      </g>

      <path
        className="wf-ground"
        d="M0 510Q160 475 320 530
           T530 550H0Z
           M1440 500Q1230 470 1030 550
           H1440Z"/>

    </svg>
  );
}

export default function WoodNestFooter({
  fa,navigate
}:Props){

  const [email,setEmail]=useState('');
  const [message,setMessage]=useState('');
  const [success,setSuccess]=useState(false);

  const tr=(en:string,per:string)=>fa?per:en;

  const groups=[
    {
      en:'Explore',
      fa:'کشف کنید',
      links:[
        ['Home','خانه','/'],
        ['All lodges','همه اقامتگاه‌ها','/lodges'],
        ['Destinations','مقصدها','/destinations'],
        ['Favorites','علاقه‌مندی‌ها','/favorites']
      ]
    },
    {
      en:'Destinations',
      fa:'مقصدهای گردشگری',
      links:[
        ['Finland','فنلاند','/lodges?destination=Finland'],
        ['Norway','نروژ','/lodges?destination=Norway'],
        ['Switzerland','سوئیس','/lodges?destination=Switzerland'],
        ['Austria','اتریش','/lodges?destination=Austria'],
        ['Italy','ایتالیا','/lodges?destination=Italy']
      ]
    },
    {
      en:'WoodNest',
      fa:'وودنست',
      links:[
        ['About us','درباره ما','/about'],
        ['Contact us','تماس با ما','/contact'],
        ['Admin Panel','پنل ادمین','/admin']
      ]
    },
    {
      en:'Your account',
      fa:'حساب کاربری',
      links:[
        ['Sign in','ورود','/login'],
        ['Create account','ثبت‌نام','/register'],
        ['My bookings','رزروهای من','/my-bookings']
      ]
    }
  ];

  function subscribe(){

    const value=email.trim().toLowerCase();

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)){

      setSuccess(false);

      setMessage(tr(
        'Enter a valid email address.',
        'آدرس ایمیل معتبر وارد کنید.'
      ));

      return;
    }

    try{

      const raw=JSON.parse(
        localStorage.getItem('woodnest-newsletter')||'[]'
      );

      const list:string[]=Array.isArray(raw)
        ?raw.filter((v:unknown)=>typeof v==='string')
        :[];

      if(!list.includes(value)){
        localStorage.setItem(
          'woodnest-newsletter',
          JSON.stringify([...list,value])
        );
      }

      setEmail('');
      setSuccess(true);

      setMessage(tr(
        'Email saved in this browser.',
        'ایمیل در این مرورگر ذخیره شد.'
      ));

    }catch{

      setSuccess(false);

      setMessage(tr(
        'Unable to save email.',
        'ذخیره ایمیل ناموفق بود.'
      ));

    }
  }

  return (

    <footer
      className="wf-footer"
      dir={fa?'rtl':'ltr'}>

      <div className="wf-inner">

        <div className="wf-top">

          <button
            className="wf-brand"
            onClick={()=>navigate('/')}>

            <div className="wf-brand-icon">
              <Trees size={29}/>
            </div>

            WoodNest<span>.</span>

          </button>

          <button
            className="wf-back-top"
            onClick={()=>window.scrollTo({
              top:0,
              behavior:window.matchMedia(
                '(prefers-reduced-motion: reduce)'
              ).matches?'auto':'smooth'
            })}>

            {tr('Back to top','بازگشت به بالا')}

            <ArrowUp size={17}/>

          </button>

        </div>

        <div className="wf-intro">

          <div>

            <span className="wf-eyebrow">
              <span/>
              A LITTLE CLOSER TO NATURE
            </span>

            <h2>
              {tr(
                'Your escape begins here.',
                'آرامش شما از اینجا آغاز می‌شود.'
              )}
            </h2>

            <p>
              {tr(
                'Beautiful places. Peaceful moments. Unforgettable stays.',
                'مکان‌های زیبا، لحظات آرام و اقامت‌هایی فراموش‌نشدنی.'
              )}
            </p>

          </div>

          <button
            className="wf-explore"
            onClick={()=>navigate('/lodges')}>

            <Compass size={19}/>

            {tr('Find your retreat','اقامتگاه خود را پیدا کنید')}

            <ArrowUpRight size={17}/>

          </button>

        </div>

        <div className="wf-links-grid">

          {groups.map(group=>

            <div
              key={group.en}
              className="wf-link-group">

              <h3>{fa?group.fa:group.en}</h3>

              {group.links.map(([en,per,url])=>

                <button
                  key={url}
                  onClick={()=>navigate(url)}>

                  {tr(en,per)}

                  <ArrowUpRight size={12}/>

                </button>

              )}

            </div>

          )}

          <div className="wf-link-group wf-contact">

            <h3>
              {tr('Get in touch','ارتباط با ما')}
            </h3>

            <button onClick={()=>navigate('/contact')}>
              <Mail size={15}/>
              {tr('Contact WoodNest','تماس با وودنست')}
            </button>

            <div className="wf-contact-line">
              <MapPin size={15}/>
              {tr(
                'Inspired by Nordic nature',
                'الهام‌گرفته از طبیعت شمال اروپا'
              )}
            </div>

            <div className="wf-contact-line">
              <Mountain size={15}/>
              {tr(
                'Made for explorers',
                'برای عاشقان طبیعت'
              )}
            </div>

          </div>

        </div>

        <div className="wf-newsletter">

          <div className="wf-newsletter-title">

            <div className="wf-mail-icon">
              <Mail size={24}/>
            </div>

            <div>

              <h3>
                {tr(
                  'Stay inspired.',
                  'با ما همراه باشید.'
                )}
              </h3>

              <p>
                {tr(
                  'A little nature in your inbox.',
                  'کمی از آرامش طبیعت در صندوق ایمیل شما.'
                )}
              </p>

            </div>

          </div>

          <form onSubmit={e=>{
            e.preventDefault();
            subscribe();
          }}>

            <div className="wf-email-field">

              <input
                type="email"
                required
                dir="ltr"
                value={email}
                aria-label={tr(
                  'Email address',
                  'آدرس ایمیل'
                )}
                placeholder={tr(
                  'Your email address',
                  'آدرس ایمیل شما'
                )}
                onChange={e=>{
                  setEmail(e.target.value);
                  setMessage('');
                }}/>

              <button type="submit">

                {tr('Subscribe','عضویت')}

                <ArrowRight size={16}/>

              </button>

            </div>

            {message&&
              <div
                role="status"
                className={
                  'wf-message '+
                  (success?'success':'error')
                }>

                {success&&<Check size={14}/>}

                {message}

              </div>
            }

          </form>

        </div>

        <div className="wf-bottom">

          <span>
            © {new Date().getFullYear()} WoodNest.
            {' '}
            {tr(
              'All rights reserved.',
              'تمام حقوق محفوظ است.'
            )}
          </span>

          <span className="wf-made-with">

            <Heart size={14} fill="currentColor"/>

            {tr(
              'Made for nature lovers.',
              'ساخته‌شده برای دوستداران طبیعت.'
            )}

          </span>

        </div>

      </div>

      <div className="wf-art">
        <FooterLandscape/>
      </div>

    </footer>

  );
}
