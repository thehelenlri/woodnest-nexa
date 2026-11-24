import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight, ArrowLeft, ArrowRight,
  LayoutDashboard, Sparkles, Menu,
  Layers, Users, Globe, CalendarDays,
  MapPin, BarChart3, CheckCircle2,
  CreditCard, ShieldCheck, Zap, ChevronLeft,
  ChevronRight, Smartphone, Wifi
} from 'lucide-react';

import './landing-showcase.css';

type Props = {
  fa:boolean;
  navigate:(page:string)=>void;
};

export default function LandingShowcase({fa,navigate}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  const [selected,setSelected]=useState('Pro');
  const [date,setDate]=useState(14);
  const [month,setMonth]=useState(
    new Date(2026,10,1)
  );
  const [team,setTeam]=useState('4');
  const [location,setLocation]=useState(0);

  const regions=[
    {name:'Europe',fa:'اروپا',value:'1,240',x:48,y:28},
    {name:'Asia',fa:'آسیا',value:'2,850',x:76,y:40},
    {name:'America',fa:'آمریکا',value:'1,680',x:23,y:45}
  ];

  useEffect(()=>{

    const elements=document.querySelectorAll(
      '.ls-reveal'
    );

    if(!('IntersectionObserver' in window)||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      elements.forEach(el=>el.classList.add('visible'));
      return;
    }

    const observer=new IntersectionObserver(
      entries=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {threshold:.08}
    );

    elements.forEach(el=>observer.observe(el));

    return ()=>observer.disconnect();

  },[]);

  const days=new Date(
    month.getFullYear(),
    month.getMonth()+1,
    0
  ).getDate();

  const offset=new Date(
    month.getFullYear(),
    month.getMonth(),
    1
  ).getDay();

  function changeMonth(amount:number){
    setMonth(old=>new Date(
      old.getFullYear(),
      old.getMonth()+amount,
      1
    ));
    setDate(1);
  }

  function phoneHeader(){
    return (
      <div className="ls-phone-header">
        <span><Sparkles size={15}/> Nexa</span>
        <Menu size={15}/>
      </div>
    );
  }

  return (

    <div className="ls-showcase">

      <header className="ls-heading ls-reveal">

        <span className="ls-label">
          <Smartphone size={15}/>
          NEXA MOBILE EXPERIENCE
        </span>

        <h2>{tr(
          'Your workspace. Everywhere.',
          'فضای کاری شما، در هر مکان.'
        )}</h2>

        <p>{tr(
          'A seamless experience designed around the way you work.',
          'تجربه‌ای یکپارچه، طراحی‌شده برای شیوه کاری شما.'
        )}</p>

      </header>

      {/* SECTION ONE */}

      <section className="ls-scene ls-forest ls-reveal">

        <div className="ls-scene-light"/>

        <div className="ls-phones">

          <article className="ls-phone ls-phone-left">

            {phoneHeader()}

            <h3>{tr(
              'Featured Modules',
              'ماژول‌های منتخب'
            )}</h3>

            <p>{tr(
              'Everything your business needs.',
              'تمام نیازهای کسب‌وکار شما.'
            )}</p>

            <div className="ls-module-card">

              <div className="ls-module-image">
                <div className="ls-mini-dashboard">
                  <small>{tr('Total revenue','درآمد کل')}</small>
                  <strong>$88.5K</strong>
                  <div className="ls-mini-bars">
                    {[35,72,45,85,60,92,70].map((v,i)=>
                      <i key={i} style={{height:v+'%'}}/>
                    )}
                  </div>
                </div>
              </div>

              <div className="ls-module-body">

                <strong>{tr(
                  'Financial overview',
                  'نمای کلی امور مالی'
                )}</strong>

                <p>{tr(
                  'Track your performance.',
                  'عملکرد خود را بررسی کنید.'
                )}</p>

                <button onClick={()=>navigate('Finance')}>
                  {tr('Explore','مشاهده')}
                </button>

              </div>

            </div>

            <div className="ls-module-card">

              <div className="ls-module-body">

                <Users size={23}/>

                <strong>{tr(
                  'Team management',
                  'مدیریت تیم'
                )}</strong>

                <button onClick={()=>navigate('Users')}>
                  {tr('Manage team','مدیریت کاربران')}
                </button>

              </div>

            </div>

          </article>

          <article className="ls-phone ls-phone-center">

            {phoneHeader()}

            <div className="ls-center-title">

              <h3>
                {tr('Your Digital','فضای کاری')}
                <span>{tr('Perfect','مدرن و')}</span>
                {tr('Workspace.','یکپارچه شما.')}
              </h3>

              <p>{tr(
                'Manage, connect and grow your business from one beautiful workspace.',
                'کسب‌وکار خود را از یک فضای کاری زیبا و یکپارچه مدیریت کنید.'
              )}</p>

            </div>

            <div className="ls-phone-spacer"/>

            <div className="ls-phone-rating">
              <span>★ 4.7</span>
              <small>{tr('Demo rating','امتیاز نمونه')}</small>
            </div>

            <button className="ls-white-btn"
              onClick={()=>navigate('Sales')}>
              {tr('Open dashboard','ورود به داشبورد')}
            </button>

          </article>

          <article className="ls-phone ls-phone-right">

            {phoneHeader()}

            <h3>{tr(
              'Build Your Workspace',
              'فضای کاری خود را بسازید'
            )}</h3>

            <div className="ls-photo-card"/>

            <strong>{tr(
              'Nexa Premium',
              'اشتراک حرفه‌ای نکسا'
            )}</strong>

            <label className="ls-field">

              <span>{tr('Workspace plan','نوع اشتراک')}</span>

              <select value={selected}
                onChange={e=>setSelected(e.target.value)}>
                <option value="Basic">Turquoise Trek</option>
                <option value="Pro">Purple Lift</option>
                <option value="Enterprise">Enterprise</option>
              </select>

            </label>

            <label className="ls-field">

              <span>{tr('Team members','تعداد اعضای تیم')}</span>

              <select value={team}
                onChange={e=>setTeam(e.target.value)}>
                <option value="2">2</option>
                <option value="4">4</option>
                <option value="10">10</option>
                <option value="25">25</option>
              </select>

            </label>

            <div className="ls-phone-spacer"/>

            <div className="ls-plan-price">

              {selected==='Enterprise'
                ?tr('Contact us','تماس با ما')
                :selected==='Basic'?'$4,200':'$10,500'}

              {selected!=='Enterprise'&&
                <small>{tr('/month','/ماه')}</small>}

            </div>

            <button className="ls-white-btn"
              onClick={()=>navigate('Pricing')}>
              {tr('View plans','مشاهده تعرفه‌ها')}
            </button>

          </article>

        </div>

      </section>

      {/* SECTION TWO */}

      <header className="ls-heading ls-reveal">

        <span className="ls-label">
          <Globe size={15}/>
          CONNECTED WORKSPACE
        </span>

        <h2>{tr(
          'Designed for a connected world.',
          'طراحی‌شده برای دنیایی یکپارچه.'
        )}</h2>

        <p>{tr(
          'Discover powerful tools with a beautifully consistent interface.',
          'ابزارهای قدرتمند را در یک رابط کاربری هماهنگ تجربه کنید.'
        )}</p>

      </header>

      <section className="ls-bento ls-reveal">

        <article className="ls-bento-map">

          <div className="ls-bento-title">
            <MapPin size={20}/>

            <div>
              <strong>{tr(
                'Global reach',
                'گستره جهانی'
              )}</strong>

              <small>
                {fa?regions[location].fa:regions[location].name}
              </small>
            </div>
          </div>

          <svg className="ls-world"
            viewBox="0 0 400 230"
            aria-hidden="true">

            <g fill="currentColor">

              <path d="M25 40L45 25L85 18L120 30L140 60L121 90L97 96L85 125L64 112L55 80L25 62Z"/>

              <path d="M100 120L135 125L150 153L125 195L110 221L90 188L95 148Z"/>

              <path d="M172 43L190 27L220 35L232 58L208 80L182 70Z"/>

              <path d="M178 83L225 78L245 111L220 160L195 179L178 143L159 110Z"/>

              <path d="M225 38L270 20L320 30L365 55L388 81L352 106L310 92L290 120L268 95L240 82Z"/>

              <path d="M315 157L350 148L377 177L355 197L320 191Z"/>

            </g>

          </svg>

          {regions.map((region,i)=>
            <button className={
              'ls-map-point '+(location===i?'active':'')
            }
              key={region.name}
              style={{
                left:region.x+'%',
                top:region.y+'%'
              }}
              title={region.name}
              aria-label={region.name}
              onClick={()=>setLocation(i)}>
              <MapPin size={18}/>
            </button>
          )}

          <div className="ls-map-value">

            <small>{tr('Demo users','کاربران نمونه')}</small>

            <strong>{regions[location].value}</strong>

          </div>

        </article>

        <article className="ls-bento-modules">

          <div className="ls-feature-module">

            <div className="ls-feature-visual ls-chart-visual">

              <BarChart3 size={45}/>

              <div className="ls-mini-bars">
                {[25,55,42,75,60,95,70].map((v,i)=>
                  <i key={i} style={{height:v+'%'}}/>
                )}
              </div>

            </div>

            <strong>Analytics</strong>

            <p>{tr('Advanced reports','گزارش‌های پیشرفته')}</p>

            <button onClick={()=>navigate('Analytics')}>
              {tr('Explore','مشاهده')}
            </button>

          </div>

          <div className="ls-feature-module">

            <div className="ls-feature-visual ls-team-visual">

              <Users size={55}/>

              <div className="ls-avatar-group">
                {['A','S','M','J'].map(s=>
                  <i key={s}>{s}</i>
                )}
              </div>

            </div>

            <strong>Team Workspace</strong>

            <p>{tr('Better collaboration','همکاری بهتر')}</p>

            <button onClick={()=>navigate('Users')}>
              {tr('Explore','مشاهده')}
            </button>

          </div>

        </article>

        <article className="ls-bento-device">

          <div className="ls-device">

            <div className="ls-device-notch"/>

            <div className="ls-device-status">
              <span>9:41</span>
              <Wifi size={12}/>
            </div>

            {phoneHeader()}

            <h3>
              {tr('Your Business.','کسب‌وکار شما.')}
              <span>{tr('Perfectly','مدرن و')}</span>
              {tr('Connected.','یکپارچه.')}
            </h3>

            <p>{tr(
              'Everything you need in your pocket.',
              'تمام امکانات مورد نیاز، همیشه همراه شما.'
            )}</p>

            <div className="ls-phone-spacer"/>

            <button className="ls-white-btn"
              onClick={()=>navigate('Sales')}>
              {tr('Get started','شروع کنید')}
            </button>

            <div className="ls-home-indicator"/>

          </div>

        </article>

      </section>

      {/* SECTION THREE */}

      <header className="ls-heading ls-reveal">

        <span className="ls-label">
          <CalendarDays size={15}/>
          WORK SMARTER
        </span>

        <h2>{tr(
          'Find your perfect workflow.',
          'بهترین شیوه کاری خود را پیدا کنید.'
        )}</h2>

        <p>{tr(
          'Plan your schedule, organize your team and stay in control.',
          'برنامه‌ریزی، مدیریت تیم و کنترل فعالیت‌ها در یک محیط.'
        )}</p>

      </header>

      <section className="ls-scene ls-day-scene ls-reveal">

        <div className="ls-phones">

          <article className="ls-phone ls-phone-left">

            {phoneHeader()}

            <h3>{tr('Performance','عملکرد')}</h3>

            <div className="ls-paper">

              <small>{tr('Total activity','کل فعالیت‌ها')}</small>
              <strong className="ls-big-number">1,620</strong>

              <svg viewBox="0 0 160 160"
                className="ls-radar">

                {[30,50,70].map(r=>
                  <circle key={r}
                    cx="80" cy="80" r={r}
                    fill="none"
                    stroke="#18c99530"/>
                )}

                <circle cx="80" cy="80"
                  r="39" fill="#18c99520"/>

                <path d="M80 80L80 10A70 70 0 0 1 150 80Z"
                  fill="#18c99525"/>

                <circle cx="80" cy="80"
                  r="6" fill="#159574"/>

                <circle cx="110" cy="55"
                  r="4" fill="#18c995"/>

              </svg>

              <small>{tr('Productivity','بهره‌وری')}</small>
              <strong className="ls-big-number">94.2%</strong>

              <small>{tr('Sample statistics','آمار آزمایشی')}</small>

            </div>

            <button className="ls-white-btn"
              onClick={()=>navigate('Productivity')}>
              {tr('View report','مشاهده گزارش')}
            </button>

          </article>

          <article className="ls-phone ls-phone-center">

            {phoneHeader()}

            <h3>{tr(
              'Find Your Perfect Space.',
              'فضای کاری ایده‌آل شما.'
            )}</h3>

            <p>{tr(
              'A powerful workspace made for modern teams.',
              'فضای کاری قدرتمند برای تیم‌های مدرن.'
            )}</p>

            <div className="ls-floating-features">

              <span><Zap size={14}/> {tr('Fast interface','رابط سریع')}</span>

              <span><ShieldCheck size={14}/> {tr('Access management','مدیریت دسترسی')}</span>

              <span><Layers size={14}/> {tr('21+ modules','بیش از ۲۱ ماژول')}</span>

            </div>

            <div className="ls-phone-spacer"/>

            <button className="ls-white-btn"
              onClick={()=>navigate('Sales')}>
              {tr('Explore Nexa','مشاهده نکسا')}
            </button>

          </article>

          <article className="ls-phone ls-phone-right">

            {phoneHeader()}

            <h3>{tr('Plan your day','برنامه‌ریزی روزانه')}</h3>

            <div className="ls-paper ls-calendar">

              <div className="ls-calendar-heading">

                <button
                  aria-label={tr('Previous month','ماه قبل')}
                  onClick={()=>changeMonth(-1)}>
                  <ChevronLeft size={16}/>
                </button>

                <strong>
                  {month.toLocaleDateString(
                    fa?'fa-IR-u-ca-gregory':'en-US',
                    {month:'short',year:'numeric'}
                  )}
                </strong>

                <button
                  aria-label={tr('Next month','ماه بعد')}
                  onClick={()=>changeMonth(1)}>
                  <ChevronRight size={16}/>
                </button>

              </div>

              <div className="ls-calendar-grid">

                {(fa
                  ?['ی','د','س','چ','پ','ج','ش']
                  :['Su','Mo','Tu','We','Th','Fr','Sa']
                ).map((d,i)=>
                  <small key={i}>{d}</small>
                )}

                {Array.from({length:offset},(_,i)=>
                  <span key={'empty'+i}/>
                )}

                {Array.from({length:days},(_,i)=>

                  <button key={i}
                    className={date===i+1?'selected':''}
                    onClick={()=>setDate(i+1)}>

                    {i+1}

                  </button>

                )}

              </div>

              <p>{tr('Selected date','تاریخ انتخاب‌شده')}: {date}</p>

            </div>

            <label className="ls-field">

              <span>{tr('Team size','اندازه تیم')}</span>

              <select value={team}
                onChange={e=>setTeam(e.target.value)}>
                <option value="2">2 members</option>
                <option value="4">4 members</option>
                <option value="10">10 members</option>
                <option value="25">25 members</option>
              </select>

            </label>

            <div className="ls-phone-spacer"/>

            <button className="ls-white-btn"
              onClick={()=>navigate('Calendar')}>
              {tr('Open calendar','ورود به تقویم')}
            </button>

          </article>

        </div>

      </section>

      <section className="ls-final-cta ls-reveal">

        <Sparkles size={32}/>

        <h2>{tr(
          'Your next chapter starts here.',
          'فصل جدید کسب‌وکار شما از اینجا شروع می‌شود.'
        )}</h2>

        <p>{tr(
          'Discover everything Nexa Admin has to offer.',
          'تمام امکانات نکسا ادمین را تجربه کنید.'
        )}</p>

        <div className="ls-cta-buttons">

          <button onClick={()=>navigate('Pricing')}>
            {tr('Explore pricing','مشاهده تعرفه‌ها')}
            <ArrowUpRight size={16}/>
          </button>

          <button onClick={()=>navigate('Sales')}>
            {tr('Back to dashboard','بازگشت به داشبورد')}
            <LayoutDashboard size={16}/>
          </button>

        </div>

      </section>

    </div>

  );
}
