import React, { useState } from 'react';
import {
  CheckCircle2, Users, Cloud, Mail,
  Sparkles, ArrowRight, ShieldCheck,
  X, CreditCard, Globe
} from 'lucide-react';
import './premium-pricing.css';

// ======================================
// YOUR PAYMENT LINKS
// ======================================

const PAYMENT_LINKS = {
  turquoise: '',
  purple: ''
};

const CONTACT_EMAIL = '';

type Plan = {
  id: 'turquoise' | 'purple' | 'white';
  name: string;
  nameFa: string;
  price: number | null;
  description: string;
  descriptionFa: string;
  seats: string;
  seatsFa: string;
  storage: string;
  features: string[];
  featuresFa: string[];
};

const plans: Plan[] = [
  {
    id: 'turquoise',
    name: 'Turquoise Trek',
    nameFa: 'پلن فیروزه‌ای',
    price: 4200,
    description: 'Seamless Web 3.0 integration. Enhanced privacy. Decentralized apps.',
    descriptionFa: 'یکپارچگی پیشرفته، حریم خصوصی و ابزارهای مدیریت حرفه‌ای.',
    seats: '2 free seats available',
    seatsFa: '۲ کاربر رایگان',
    storage: '250 MB',
    features: [
      'Seamless integration',
      'Enhanced privacy',
      'Decentralized applications'
    ],
    featuresFa: [
      'یکپارچگی آسان',
      'حریم خصوصی پیشرفته',
      'برنامه‌های غیرمتمرکز'
    ]
  },
  {
    id: 'purple',
    name: 'Purple Lift',
    nameFa: 'پلن بنفش',
    price: 10500,
    description: 'Supercharged crypto tools. Personalized guidance. Market insights.',
    descriptionFa: 'ابزارهای پیشرفته، راهنمایی اختصاصی و تحلیل حرفه‌ای بازار.',
    seats: '4 free seats available',
    seatsFa: '۴ کاربر رایگان',
    storage: '1 GB',
    features: [
      'Supercharged tools',
      'Personalized guidance',
      'Market insights'
    ],
    featuresFa: [
      'ابزارهای پیشرفته',
      'راهنمایی اختصاصی',
      'تحلیل بازار'
    ]
  },
  {
    id: 'white',
    name: 'Off-white',
    nameFa: 'پلن سازمانی',
    price: null,
    description: 'Own your data. Censorship-resistant. Decentralized social media.',
    descriptionFa: 'مالکیت کامل داده‌ها و امکانات اختصاصی برای سازمان‌ها.',
    seats: 'Unlimited seats available',
    seatsFa: 'کاربران نامحدود',
    storage: '1 TB+',
    features: [
      'Own your data',
      'Censorship-resistant',
      'Decentralized social media'
    ],
    featuresFa: [
      'مالکیت کامل داده‌ها',
      'زیرساخت مقاوم',
      'شبکه اجتماعی غیرمتمرکز'
    ]
  }
];

function PlanLogo({color}:{color:string}) {
  return (
    <svg className={'pp-logo '+color}
      viewBox="0 0 60 60"
      aria-hidden="true">
      <defs>
        <clipPath id={'pp-clip-'+color}>
          <circle cx="30" cy="30" r="30"/>
        </clipPath>
      </defs>
      <g clipPath={'url(#pp-clip-'+color+')'}>
        <circle cx="30" cy="30" r="30"
          fill="currentColor"/>
        <path
          d="M8 -5 Q44 9 23 29 T44 65
             M-8 24 Q23 49 38 25 T64 13
             M35 -9 Q17 20 54 21"
          fill="none"
          stroke="#ffffff"
          strokeOpacity=".8"
          strokeWidth="10"
        />
      </g>
    </svg>
  );
}

export default function PremiumPricing({
  fa
}:{
  fa:boolean
}) {
  const [selected,setSelected]=useState<Plan|null>(null);
  const [error,setError]=useState('');

  const tr=(en:string,per:string)=>fa?per:en;

  function checkout(){
    if(!selected || selected.id==='white') return;

    const url=PAYMENT_LINKS[selected.id];

    if(!url){
      setError(tr(
        'Payment link has not been configured yet.',
        'لینک درگاه پرداخت هنوز تنظیم نشده است.'
      ));
      return;
    }

    try {
      const paymentUrl=new URL(url);
      if(paymentUrl.protocol!=='https:'){
        throw new Error('Invalid payment URL');
      }
      window.location.assign(paymentUrl.href);
    } catch {
      setError(tr(
        'Invalid payment link.',
        'لینک پرداخت معتبر نیست.'
      ));
    }
  }

  function contact(){
    if(!CONTACT_EMAIL){
      setError(tr(
        'Contact email has not been configured.',
        'ایمیل فروش هنوز تنظیم نشده است.'
      ));
      return;
    }

    window.location.href=
      'mailto:'+CONTACT_EMAIL+
      '?subject='+encodeURIComponent('Enterprise plan inquiry');
  }

  return (
    <div className="pp-page" dir={fa?'rtl':'ltr'}>

      <div className="pp-background"/>

      <header className="pp-heading">
        <span className="pp-eyebrow">
          <Sparkles size={14}/>
          NEXA PREMIUM
        </span>
        <h1>{tr('Choose your plan','پلن مناسب خود را انتخاب کنید')}</h1>
        <p>{tr(
          'Powerful features. Flexible plans. Endless possibilities.',
          'امکانات قدرتمند، پلن‌های متنوع و فرصت‌های نامحدود.'
        )}</p>
      </header>

      <div className="pp-grid">

        {plans.map(plan=>(
          <article key={plan.id}
            className={'pp-card '+plan.id}>

            <div className="pp-glow"/>

            <svg className="pp-decoration"
              viewBox="0 0 200 200">
              <path d="M45 20 L120 95 Q150 130 95 170
                       M150 -30 L120 50 Q100 95 180 80"
                fill="none"
                stroke="currentColor"
                strokeWidth="34"/>
            </svg>

            <div className="pp-content">

              <div className="pp-top">
                <PlanLogo color={plan.id}/>

                {plan.id==='purple'&&
                  <span className="pp-popular">
                    <Sparkles size={12}/>
                    {tr('Most popular','محبوب‌ترین')}
                  </span>
                }
              </div>

              <h2>{fa?plan.nameFa:plan.name}</h2>

              <p className="pp-description">
                {fa?plan.descriptionFa:plan.description}
              </p>

              <div className="pp-price">
                {plan.price!==null?<>
                  <strong dir="ltr">
                    ${plan.price.toLocaleString('en-US')}
                  </strong>
                  <span>{tr('/month','/ ماه')}</span>
                </>:<strong className="pp-contact-price">
                  {tr('Contact us','تماس با ما')}
                </strong>}
              </div>

              <button className="pp-buy"
                onClick={()=>{
                  setError('');
                  setSelected(plan);
                }}>
                {plan.id==='white'?
                  <><Mail size={16}/>{tr('Contact us','تماس با ما')}</>
                  :tr('Choose this plan','خرید این پلن')}
              </button>

              <div className="pp-resources">
                <div>
                  <Users size={17}/>
                  {fa?plan.seatsFa:plan.seats}
                </div>
                <div>
                  <Cloud size={17}/>
                  <span dir="ltr">{plan.storage}</span>
                  {tr('of cloud storage','فضای ابری')}
                </div>
              </div>

              <div className="pp-divider">
                <span>
                  {plan.id==='purple'
                    ?'TURQUOISE TREK +'
                    :plan.id==='white'
                    ?'TURQUOISE & PURPLE +'
                    :' '}
                </span>
              </div>

              <div className="pp-features">
                {(fa?plan.featuresFa:plan.features)
                  .map((feature,i)=>(
                    <div key={feature}>
                      <CheckCircle2 size={17}/>
                      <span>{feature}</span>
                      {plan.id==='purple'&&i===0&&
                        <small className="pp-ai">
                          <Sparkles size={10}/>
                          AI
                        </small>
                      }
                    </div>
                  ))
                }
              </div>

            </div>
          </article>
        ))}

      </div>

      <footer className="pp-footer">
        <ShieldCheck size={16}/>
        {tr(
          'Payments are handled by the configured payment provider.',
          'پرداخت از طریق درگاه پرداخت تنظیم‌شده انجام می‌شود.'
        )}
      </footer>

      {selected&&
        <div className="pp-overlay"
          onClick={()=>setSelected(null)}
          onKeyDown={e=>{
            if(e.key==='Escape')setSelected(null);
          }}>

          <section className="pp-checkout"
            role="dialog"
            aria-modal="true"
            aria-label={tr('Checkout','پرداخت')}
            onClick={e=>e.stopPropagation()}>

            <div className="pp-checkout-head">
              <PlanLogo color={selected.id}/>
              <button className="pp-close"
                autoFocus
                aria-label={tr('Close','بستن')}
                onClick={()=>setSelected(null)}>
                <X size={20}/>
              </button>
            </div>

            <h2>{selected.id==='white'
              ?tr('Contact sales','تماس با بخش فروش')
              :tr('Order summary','خلاصه سفارش')}</h2>

            <p>{fa?selected.nameFa:selected.name}</p>

            {selected.price!==null&&<>
              <div className="pp-order-row">
                <span>{tr('Subscription','اشتراک')}</span>
                <strong dir="ltr">
                  ${selected.price.toLocaleString('en-US')}
                </strong>
              </div>

              <div className="pp-order-row">
                <span>{tr('Billing cycle','دوره اشتراک')}</span>
                <strong>{tr('Monthly','ماهانه')}</strong>
              </div>

              <div className="pp-order-row total">
                <span>{tr('Total','مبلغ کل')}</span>
                <strong dir="ltr">
                  ${selected.price.toLocaleString('en-US')}
                </strong>
              </div>
            </>}

            {error&&<p role="alert" className="pp-error">
              {error}
            </p>}

            <button className="pp-pay"
              onClick={selected.id==='white'?contact:checkout}>
              {selected.id==='white'
                ?<><Mail size={18}/>{tr('Send email','ارسال ایمیل')}</>
                :<><CreditCard size={18}/>{tr('Continue to payment','ادامه و پرداخت')}<ArrowRight size={17}/></>}
            </button>

            <button className="pp-cancel"
              onClick={()=>setSelected(null)}>
              {tr('Cancel','انصراف')}
            </button>

          </section>
        </div>
      }
    </div>
  );
}
