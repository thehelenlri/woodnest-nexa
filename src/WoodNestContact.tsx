import { useState } from 'react';
import {
  Trees, Leaf, Mail, ArrowUpRight,
  ArrowRight, Send, Check, X,
  MessageCircle, Compass, Heart,
  Plus, Minus, Clock
} from 'lucide-react';

import './woodnest-contact.css';

type Props = {
  fa: boolean;
  navigate: (path: string) => void;
};

function ForestIllustration() {
  return (
    <svg
      className="wc-forest"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true">

      <defs>

        <linearGradient id="wc-sky" x2="0" y2="1">
          <stop className="wc-sky-start"/>
          <stop offset="1" className="wc-sky-end"/>
        </linearGradient>

        <pattern id="wc-dots" width="18" height="18"
          patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="2"
            fill="currentColor" opacity=".15"/>
        </pattern>

        <pattern id="wc-lines" width="12" height="12"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)">
          <path d="M0 0V12"
            stroke="currentColor"
            strokeWidth="3"
            opacity=".13"/>
        </pattern>

        <g id="wc-pine">
          <path d="M0 0L-28 65H-15L-48 112H-23L-65 170H-8V193H8V170H65L23 112H48L15 65H28Z"
            fill="currentColor"/>
          <path d="M0 18V170M0 90L-29 125M0 125L34 151"
            stroke="#ffffff20"
            strokeWidth="3"
            fill="none"/>
        </g>

        <g id="wc-plant">
          <path d="M0 120Q-8 50 0 0"
            stroke="currentColor"
            strokeWidth="5" fill="none"/>

          {Array.from({length:6},(_,i)=>
            <g key={i} transform={`translate(0 ${i*18})`}>
              <ellipse cx="-15" cy="0"
                rx="22" ry="7"
                transform="rotate(35 -15 0)"
                fill="currentColor"/>
              <ellipse cx="15" cy="8"
                rx="22" ry="7"
                transform="rotate(-35 15 8)"
                fill="currentColor"/>
            </g>
          )}
        </g>

        <g id="wc-mushroom">
          <path d="M-13 0Q-22 34 -12 60H12Q22 34 13 0Z"
            className="wc-mushroom-stem"/>
          <path d="M-58 5Q-48 -68 0 -68Q48 -68 58 5Q0 31 -58 5Z"
            className="wc-mushroom-cap"/>
          {[
            [-25,-20],[10,-40],[30,-9],
            [-8,0],[40,0],[-15,-45]
          ].map(([x,y],i)=>
            <circle key={i} cx={x} cy={y}
              r={i%2?5:7} fill="#f9ddaa"/>
          )}
        </g>

        <g id="wc-butterfly">
          <path d="M0 0C-55 -55 -55 15 0 8C55 15 55 -55 0 0Z"
            fill="#edba7c"/>
          <path d="M0 4C-30 40 -38 0 0 4C38 0 30 40 0 4Z"
            fill="#d98164"/>
          <path d="M0 -9V15"
            stroke="#263b35" strokeWidth="3"/>
          <circle cx="-19" cy="-12" r="5"
            fill="#fff1d0"/>
          <circle cx="19" cy="-12" r="5"
            fill="#fff1d0"/>
        </g>

        <g id="wc-fish">
          <ellipse rx="37" ry="17"
            fill="currentColor"/>
          <path d="M-30 0L-55 -19V19Z"
            fill="currentColor"/>
          <circle cx="24" cy="-4" r="4"
            fill="#f1efdd"/>
          <path d="M-12 -12Q3 0 -12 12M1 -14Q17 0 1 14"
            fill="none"
            stroke="#ffffff65"
            strokeWidth="2"/>
        </g>

      </defs>

      <rect width="1440" height="900"
        fill="url(#wc-sky)"/>

      <circle cx="265" cy="155" r="77"
        className="wc-moon"/>

      <path className="wc-mountains"
        d="M0 325L160 110L280 240L450 90L670 330L870 140L1060 290L1260 90L1440 240V900H0Z"/>

      <path className="wc-hills"
        d="M0 390Q240 220 510 370T1050 325T1440 350V900H0Z"/>

      <g className="wc-trees-back">
        {Array.from({length:23},(_,i)=>
          <use key={i}
            href="#wc-pine"
            transform={`translate(${i*68} ${230+(i*37)%120}) scale(${.8+(i%4)*.24})`}/>
        )}
      </g>

      <path className="wc-ground"
        d="M0 490Q210 380 440 490T890 470T1440 440V900H0Z"/>

      <path className="wc-water"
        d="M0 610Q210 540 400 620T850 640T1440 570V900H0Z"/>

      <g className="wc-water-lines"
        fill="none" strokeWidth="5"
        strokeLinecap="round">

        {Array.from({length:14},(_,i)=>
          <path key={i}
            d={`M${30+(i*127)%1200} ${635+i*15}q55 -12 115 0`}/>
        )}

      </g>

      <path className="wc-island"
        d="M0 680Q160 600 310 710T670 780L770 900H0Z"/>

      <path className="wc-island"
        d="M1100 700Q1300 620 1440 690V900H940Z"/>

      <g transform="translate(145 395)">

        <rect x="0" y="85" width="290" height="160"
          rx="5" className="wc-cabin"/>

        <path d="M-30 90L80 -10H215L320 90Z"
          className="wc-roof"/>

        <path d="M15 110H280M15 135H280M15 160H280M15 185H280M15 210H280"
          stroke="#00000020" strokeWidth="4"/>

        <rect x="30" y="120"
          width="70" height="65"
          rx="4" className="wc-window"/>

        <rect x="140" y="115"
          width="105" height="130"
          rx="4" className="wc-window"/>

        <path d="M65 120V185M30 152H100M192 115V245M140 177H245"
          stroke="#30463e" strokeWidth="5"/>

        <rect x="220" y="-20"
          width="24" height="67"
          className="wc-roof"/>

        <path d="M-14 245H304V260H-14Z"
          className="wc-roof"/>

      </g>

      <g className="wc-trees-front">

        <use href="#wc-pine"
          transform="translate(20 280) scale(2.4)"/>

        <use href="#wc-pine"
          transform="translate(1400 220) scale(2.8)"/>

        <use href="#wc-pine"
          transform="translate(1325 430) scale(1.6)"/>

        <use href="#wc-pine"
          transform="translate(480 410) scale(1.15)"/>

      </g>

      <use href="#wc-mushroom"
        transform="translate(95 720) scale(1.5)"/>

      <use href="#wc-mushroom"
        transform="translate(200 795) scale(.8)"/>

      <use href="#wc-mushroom"
        transform="translate(1250 725) scale(1.7)"/>

      <use href="#wc-mushroom"
        transform="translate(1350 810) scale(.85)"/>

      {/* Little woodland fox */}

      <g transform="translate(350 745)">

        <path d="M30 45Q-85 10 -74 85Q-25 124 45 70Z"
          fill="#b76c48"/>

        <path d="M-74 85Q-87 46 -53 42L-31 92Z"
          fill="#ecd5ae"/>

        <ellipse cx="42" cy="55" rx="48" ry="48"
          fill="#c98253"/>

        <path d="M-5 10L0 -55L35 -27L75 -55L85 15Z"
          fill="#c98253"/>

        <path d="M0 -40L10 -10L27 -26ZM66 -26L78 -39L76 -8Z"
          fill="#efd5b0"/>

        <path d="M-6 13Q20 10 40 46Q60 10 86 13L42 66Z"
          fill="#f3e3c5"/>

        <circle cx="20" cy="12" r="4" fill="#152b29"/>
        <circle cx="62" cy="12" r="4" fill="#152b29"/>
        <ellipse cx="41" cy="46" rx="7" ry="5" fill="#152b29"/>

      </g>

      {/* Fish in the illustrated river */}

      <g className="wc-fishes">

        <use href="#wc-fish"
          transform="translate(650 795) rotate(-15)"/>

        <use href="#wc-fish"
          transform="translate(1000 850) scale(.7)"/>

        <use href="#wc-fish"
          transform="translate(780 700) scale(.45)"/>

      </g>

      <g className="wc-plants">

        {[30,105,260,1180,1300,1420].map((x,i)=>
          <use key={i}
            href="#wc-plant"
            transform={`translate(${x} ${760+(i%3)*25}) scale(${1.1+(i%3)*.35})`}/>
        )}

      </g>

      <g transform="translate(450 260)">
        <g className="wc-butterfly">
          <use href="#wc-butterfly"/>
        </g>
      </g>

      <g transform="translate(1180 160)">
        <g className="wc-butterfly wc-butterfly-two">
          <use href="#wc-butterfly" transform="scale(.7)"/>
        </g>
      </g>

      <g className="wc-fireflies">

        {Array.from({length:26},(_,i)=>
          <circle key={i}
            cx={45+(i*193)%1350}
            cy={120+(i*79)%680}
            r={i%3===0?4:2}
            style={{animationDelay:`${i%7*.7}s`}}/>
        )}

      </g>

      <rect width="1440" height="900"
        fill="url(#wc-dots)"
        color="#e9e5c5" opacity=".35"/>

      <path d="M0 0H240L100 490H0Z"
        fill="url(#wc-lines)"
        color="#fff"/>

    </svg>
  );
}

export default function WoodNestContact({
  fa,navigate
}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [subject,setSubject]=useState('booking');
  const [message,setMessage]=useState('');
  const [error,setError]=useState('');
  const [sent,setSent]=useState(false);
  const [reference,setReference]=useState('');
  const [activeFAQ,setActiveFAQ]=useState<number|null>(0);

  const subjects=[
    ['booking','Booking inquiry','سوال درباره رزرو'],
    ['lodges','Accommodation information','اطلاعات اقامتگاه'],
    ['account','Account support','پشتیبانی حساب کاربری'],
    ['feedback','Feedback & suggestions','نظرات و پیشنهادها'],
    ['other','Something else','سایر موارد']
  ];

  const faqs=[
    [
      'Where can I find my reservations?',
      'رزروهای خود را کجا پیدا کنم؟',
      'Open your account and visit My bookings.',
      'وارد حساب کاربری و بخش رزروهای من شوید.'
    ],
    [
      'Can I ask about a specific cabin?',
      'آیا می‌توانم درباره یک کلبه سوال بپرسم؟',
      'Yes. Include the accommodation name in your message.',
      'بله، نام اقامتگاه موردنظر را در پیام خود بنویسید.'
    ],
    [
      'Will my message be sent by email?',
      'آیا پیام من از طریق ایمیل ارسال می‌شود؟',
      'This demo stores messages in your browser. Email delivery is not connected yet.',
      'در این نسخه آزمایشی پیام‌ها در مرورگر ذخیره می‌شوند و ارسال ایمیل هنوز متصل نیست.'
    ]
  ];

  function submit(){

    setError('');

    if(name.trim().length<2){
      setError(tr(
        'Please enter your full name.',
        'لطفاً نام کامل خود را وارد کنید.'
      ));
      return;
    }

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())){
      setError(tr(
        'Please enter a valid email.',
        'لطفاً ایمیل معتبر وارد کنید.'
      ));
      return;
    }

    if(message.trim().length<10){
      setError(tr(
        'Your message must contain at least 10 characters.',
        'پیام شما باید حداقل ۱۰ کاراکتر داشته باشد.'
      ));
      return;
    }

    try{

      const stored=JSON.parse(
        localStorage.getItem('woodnest-messages')||'[]'
      );

      const messages=Array.isArray(stored)?stored:[];

      const id='WN-M-'+Date.now();

      localStorage.setItem(
        'woodnest-messages',
        JSON.stringify([
          ...messages,
          {
            id,
            name:name.trim(),
            email:email.trim(),
            subject,
            message:message.trim(),
            createdAt:new Date().toISOString(),
            status:'unread'
          }
        ])
      );

      setReference(id);
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');

    }catch{
      setError(tr(
        'Unable to save your message.',
        'ذخیره پیام ناموفق بود.'
      ));
    }
  }

  return (

    <main className="wc-page" dir={fa?'rtl':'ltr'}>

      <section className="wc-adventure">

        <ForestIllustration/>

        <div className="wc-adventure-shade"/>

        <div className="wc-top-label">

          <Trees size={19}/>

          WOODNEST / {tr('CONTACT US','تماس با ما')}

        </div>

        <div className="wc-layout">

          <div className="wc-intro">

            <span className="wc-kicker">
              <Leaf size={16}/>
              {tr('A LITTLE HELLO','یک سلام دوستانه')}
            </span>

            <h1>
              {tr("Every adventure",'هر ماجراجویی')}
              <span>{tr('begins with','با یک')}</span>
              {tr('a hello.','سلام آغاز می‌شود.')}
            </h1>

            <p>
              {tr(
                'Have a question, a little curiosity, or a dream escape in mind? We would love to hear from you.',
                'سوالی دارید یا به یک سفر رویایی فکر می‌کنید؟ خوشحال می‌شویم از شما بشنویم.'
              )}
            </p>

            <div className="wc-intro-buttons">

              <button onClick={()=>navigate('/lodges')}>
                <Compass size={18}/>
                {tr('Explore the forest','کشف اقامتگاه‌ها')}
                <ArrowUpRight size={16}/>
              </button>

            </div>

            <div className="wc-letter">

              <Mail size={24}/>

              <div>
                <strong>
                  {tr('A letter to WoodNest','نامه‌ای به وودنست')}
                </strong>

                <small>
                  {tr('From your world to ours.','از دنیای شما به دنیای ما.')}
                </small>
              </div>

              <Heart size={18}/>

            </div>

          </div>

          <form className="wc-form"
            onSubmit={e=>{
              e.preventDefault();
              submit();
            }}>

            <div className="wc-form-heading">

              <div className="wc-form-icon">
                <MessageCircle size={25}/>
              </div>

              <span>THE WOODNEST POST</span>

              <h2>{tr("Let's get in touch.",'با ما در ارتباط باشید.')}</h2>

              <p>{tr(
                'Leave a little message in our forest mailbox.',
                'پیام خود را در صندوق پستی جنگلی ما بگذارید.'
              )}</p>

            </div>

            <div className="wc-fields">

              <label>
                {tr('Full name','نام کامل')} *
                <input
                  required
                  autoComplete="name"
                  maxLength={100}
                  value={name}
                  placeholder={tr('Your name','نام شما')}
                  onChange={e=>setName(e.target.value)}/>
              </label>

              <label>
                {tr('Email address','آدرس ایمیل')} *
                <input
                  type="email"
                  required
                  dir="ltr"
                  autoComplete="email"
                  value={email}
                  placeholder="you@example.com"
                  onChange={e=>setEmail(e.target.value)}/>
              </label>

            </div>

            <label>
              {tr('What is on your mind?','موضوع پیام')}

              <select value={subject}
                onChange={e=>setSubject(e.target.value)}>

                {subjects.map(([id,en,per])=>
                  <option key={id} value={id}>
                    {tr(en,per)}
                  </option>
                )}

              </select>

            </label>

            <label>
              {tr('Your message','پیام شما')} *

              <textarea
                required
                rows={5}
                maxLength={1000}
                value={message}
                placeholder={tr(
                  'Tell us a little about your adventure...',
                  'کمی درباره سفر یا سوال خود بنویسید...'
                )}
                onChange={e=>setMessage(e.target.value)}/>

              <small className="wc-counter">
                {message.length} / 1000
              </small>

            </label>

            {error&&
              <div className="wc-error" role="alert">
                {error}
              </div>
            }

            <button className="wc-send" type="submit">

              {tr('Send your message','ثبت پیام شما')}

              <Send size={18}/>

            </button>

            <div className="wc-form-note">

              <Leaf size={14}/>

              {tr(
                'Demo form - messages are saved locally.',
                'فرم آزمایشی؛ پیام‌ها در مرورگر ذخیره می‌شوند.'
              )}

            </div>

          </form>

        </div>

        <div className="wc-scene-caption">
          <span>01 / THE ENCHANTED FOREST</span>
          <span>WOODNEST COLLECTION</span>
        </div>

      </section>

      <section className="wc-information wn-container">

        <div className="wc-section-heading">

          <span>THE LITTLE THINGS</span>

          <h2>
            {tr(
              'Here for every step of your journey.',
              'در هر قدم از سفر همراه شما.'
            )}
          </h2>

        </div>

        <div className="wc-info-grid">

          <article>

            <div className="wc-info-icon">
              <Compass size={27}/>
            </div>

            <small>01 / DISCOVER</small>

            <h3>{tr('Find your retreat','اقامتگاه خود را پیدا کنید')}</h3>

            <p>{tr(
              'Explore our collection of forest and mountain escapes.',
              'مجموعه اقامتگاه‌های جنگلی و کوهستانی را کشف کنید.'
            )}</p>

            <button onClick={()=>navigate('/lodges')}>
              {tr('Explore lodges','مشاهده اقامتگاه‌ها')}
              <ArrowUpRight size={16}/>
            </button>

          </article>

          <article>

            <div className="wc-info-icon">
              <Clock size={27}/>
            </div>

            <small>02 / YOUR JOURNEY</small>

            <h3>{tr('Your reservations','رزروهای شما')}</h3>

            <p>{tr(
              'Review your upcoming adventures and saved bookings.',
              'سفرهای آینده و رزروهای ذخیره‌شده را مشاهده کنید.'
            )}</p>

            <button onClick={()=>navigate('/my-bookings')}>
              {tr('My bookings','رزروهای من')}
              <ArrowUpRight size={16}/>
            </button>

          </article>

          <article>

            <div className="wc-info-icon">
              <Heart size={27}/>
            </div>

            <small>03 / OUR STORY</small>

            <h3>{tr('Get to know us','بیشتر با ما آشنا شوید')}</h3>

            <p>{tr(
              'Discover the inspiration behind the WoodNest experience.',
              'با داستان و الهام پشت تجربه وودنست آشنا شوید.'
            )}</p>

            <button onClick={()=>navigate('/about')}>
              {tr('About WoodNest','درباره وودنست')}
              <ArrowUpRight size={16}/>
            </button>

          </article>

        </div>

      </section>

      <section className="wc-faq wn-container">

        <div className="wc-faq-intro">

          <div className="wc-info-icon">
            <Trees size={27}/>
          </div>

          <span>GOOD TO KNOW</span>

          <h2>{tr(
            'A little forest wisdom.',
            'پاسخ سوالات شما.'
          )}</h2>

          <p>{tr(
            'Some helpful answers before your next adventure.',
            'چند پاسخ مفید قبل از ماجراجویی بعدی شما.'
          )}</p>

        </div>

        <div className="wc-faq-list">

          {faqs.map(([en,per,answer,answerFa],i)=>
            <article key={i}
              className={activeFAQ===i?'active':''}>

              <button
                aria-expanded={activeFAQ===i}
                aria-controls={'wc-answer-'+i}
                onClick={()=>setActiveFAQ(
                  activeFAQ===i?null:i
                )}>

                <span>0{i+1}</span>

                <strong>{tr(en,per)}</strong>

                {activeFAQ===i
                  ?<Minus size={19}/>
                  :<Plus size={19}/>}

              </button>

              <div id={'wc-answer-'+i}
                hidden={activeFAQ!==i}>

                <p>{tr(answer,answerFa)}</p>

              </div>

            </article>
          )}

        </div>

      </section>

      <section className="wc-bottom-cta wn-container">

        <Leaf size={30}/>

        <h2>{tr(
          'See you among the trees.',
          'در میان درختان می‌بینیمتان.'
        )}</h2>

        <button onClick={()=>navigate('/')}>
          {tr('Back to WoodNest','بازگشت به وودنست')}
          <ArrowRight size={17}/>
        </button>

      </section>

      {sent&&

        <div className="wc-overlay">

          <section className="wc-modal"
            role="dialog"
            aria-modal="true"
            aria-label={tr('Message saved','پیام ذخیره شد')}
            onKeyDown={e=>{
              if(e.key==='Escape')setSent(false);
            }}>

            <button className="wc-close"
              aria-label={tr('Close','بستن')}
              onClick={()=>setSent(false)}>

              <X size={20}/>

            </button>

            <div className="wc-success-icon">
              <Check size={38}/>
            </div>

            <span>WOODNEST POST</span>

            <h2>{tr(
              'A little letter, safely saved.',
              'نامه کوچک شما ذخیره شد.'
            )}</h2>

            <p>{tr(
              'Your demo message has been saved in this browser. No email has been sent.',
              'پیام آزمایشی شما در این مرورگر ذخیره شد. هنوز ایمیلی ارسال نشده است.'
            )}</p>

            <div className="wc-reference">
              {reference}
            </div>

            <button className="wc-send"
              autoFocus
              onClick={()=>setSent(false)}>

              {tr('Lovely!','بسیار عالی!')}
              <Leaf size={17}/>

            </button>

          </section>

        </div>

      }

    </main>

  );
}
