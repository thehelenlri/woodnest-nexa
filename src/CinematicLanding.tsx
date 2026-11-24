import LandingShowcase from './LandingShowcase';
﻿import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight, ArrowRight, Sparkles,
  LayoutDashboard, Globe, Star,
  ShieldCheck, Zap, Layers, Menu, X,
  BarChart3, Users, ChevronRight
} from 'lucide-react';

import './cinematic-landing.css';

export default function CinematicLanding({
  fa
}:{
  fa:boolean
}) {

  const [progress,setProgress]=useState(0);
  const [ready,setReady]=useState(false);
  const [mobileMenu,setMobileMenu]=useState(false);
  const [section,setSection]=useState('home');

  const tr=(en:string,per:string)=>fa?per:en;

  useEffect(()=>{
    if(window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches){
      setProgress(100);
      setReady(true);
      return;
    }

    const start=performance.now();
    let frame=0;

    function animate(now:number){
      const elapsed=now-start;
      const value=Math.min(
        100,
        Math.round(elapsed/1600*100)
      );

      setProgress(value);

      if(value<100){
        frame=requestAnimationFrame(animate);
      }else{
        setReady(true);
      }
    }

    frame=requestAnimationFrame(animate);

    return ()=>cancelAnimationFrame(frame);
  },[]);

  function navigate(page:string){
      sessionStorage.setItem('nexa-open-page',page);
      window.location.assign('/');
    }

  function openSection(id:string){
    setSection(id);
    setMobileMenu(false);

    requestAnimationFrame(()=>{
      document.getElementById(
        'cl-section-'+id
      )?.scrollIntoView({
        behavior:'smooth',
        block:'start'
      });
    });
  }

  const features=[
    {
      icon:LayoutDashboard,
      en:'Modern dashboard',
      fa:'داشبورد مدرن',
      desc:'Manage your entire workspace from one interface.',
      descFa:'تمام فضای کاری خود را از یک رابط مدیریت کنید.'
    },
    {
      icon:BarChart3,
      en:'Smart analytics',
      fa:'تحلیل هوشمند',
      desc:'Explore reports, charts and performance metrics.',
      descFa:'گزارش‌ها، نمودارها و شاخص‌های عملکرد را بررسی کنید.'
    },
    {
      icon:Users,
      en:'Team management',
      fa:'مدیریت تیم',
      desc:'Organize customers, users and projects.',
      descFa:'کاربران، مشتریان و پروژه‌های خود را مدیریت کنید.'
    },
    {
      icon:Globe,
      en:'Multilingual experience',
      fa:'تجربه دوزبانه',
      desc:'English and Persian with RTL support.',
      descFa:'پشتیبانی از فارسی و انگلیسی با چینش راست‌چین.'
    },
    {
      icon:Layers,
      en:'Powerful modules',
      fa:'ماژول‌های قدرتمند',
      desc:'Finance, CRM, orders, calendar and more.',
      descFa:'امور مالی، مدیریت مشتریان، سفارش‌ها و تقویم.'
    },
    {
      icon:Zap,
      en:'Productive workspace',
      fa:'فضای کاری بهینه',
      desc:'Simplify your everyday management activities.',
      descFa:'فعالیت‌های مدیریتی روزانه را ساده‌تر کنید.'
    }
  ];

  return (
    <div className="cl-page" dir={fa?'rtl':'ltr'}>

      <section
        id="cl-section-home"
        className={'cl-hero '+(ready?'ready':'loading')}>

        <div className="cl-background"/>
        <div className="cl-shade"/>
        <div className="cl-mist"/>

        <svg
          className="cl-frame"
          viewBox="0 0 1000 650"
          preserveAspectRatio="none"
          aria-hidden="true">

          <rect
            x="2"
            y="2"
            width="996"
            height="646"
            rx="30"
            fill="none"
            stroke="rgba(255,255,255,.48)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            pathLength="100"
            strokeDasharray={`${progress} 100`}
          />

        </svg>

        {!ready&&
          <div className="cl-loader" role="status">
            <span>{progress}%</span>
            <small>NEXA ADMIN</small>
          </div>
        }

        <div
          className="cl-content"
          inert={!ready}>

          <header className="cl-navigation">

            <button
              className="cl-brand"
              onClick={()=>openSection('home')}>

              <span className="cl-brand-icon">
                <Sparkles size={19}/>
              </span>

              Nexa Admin

            </button>

            <nav className={
              'cl-nav-links '+(mobileMenu?'shown':'')
            }>

              <button
                className={section==='home'?'active':''}
                onClick={()=>openSection('home')}>
                {tr('Home','خانه')}
              </button>

              <button
                className={section==='features'?'active':''}
                onClick={()=>openSection('features')}>
                {tr('Features','امکانات')}
              </button>

              <button onClick={()=>navigate('Analytics')}>
                {tr('Analytics','آمار')}
              </button>

              <button onClick={()=>navigate('Pricing')}>
                {tr('Pricing','تعرفه‌ها')}
              </button>

              <button onClick={()=>navigate('FAQ')}>
                FAQ
              </button>

            </nav>

            <button className="cl-book"
              onClick={()=>navigate('Pricing')}>
              {tr('Get started','شروع کنید')}
              <ArrowUpRight size={14}/>
            </button>

            <button className="cl-mobile-toggle"
              aria-label={tr('Menu','منو')}
              aria-expanded={mobileMenu}
              onClick={()=>setMobileMenu(v=>!v)}>
              {mobileMenu?<X/>:<Menu/>}
            </button>

          </header>

          <div className="cl-title">

            <div className="cl-kicker">
              <span/>
              {tr(
                'YOUR DIGITAL WORKSPACE',
                'فضای کاری دیجیتال شما'
              )}
            </div>

            <h1>
              <span>
                {tr('Your Business.','کسب‌وکار شما.')}
              </span>

              <span className="cl-dim">
                {tr('Perfectly','به شکلی مدرن')}
              </span>

              <span>
                {tr('Connected.','و یکپارچه.')}
              </span>
            </h1>

          </div>

          <div className="cl-bottom">

            <div className="cl-description">

              <p>
                {tr(
                  'Discover a smarter way to manage your business. One modern workspace for your team, projects and everyday operations.',
                  'روش هوشمندانه‌تری برای مدیریت کسب‌وکار کشف کنید. یک فضای کاری مدرن برای تیم، پروژه‌ها و فعالیت‌های روزانه شما.'
                )}
              </p>

              <button
                onClick={()=>openSection('features')}
                className="cl-explore">

                {tr('Explore features','مشاهده امکانات')}
                <ArrowRight size={15}/>

              </button>

            </div>

            <div className="cl-rating">

              <div>
                <Star size={17} fill="#ffbf63"
                  color="#ffbf63"/>
                <strong>4.7</strong>
              </div>

              <small>
                {tr('Demo rating','امتیاز نمونه')}
              </small>

            </div>

            <article className="cl-glass-card">

              <div className="cl-glass-heading">

                <div>
                  <small>NEXA PREMIUM</small>
                  <h2>{tr(
                    'Your next workspace',
                    'فضای کاری جدید شما'
                  )}</h2>
                </div>

                <button
                  aria-label={tr('View plans','تعرفه‌ها')}
                  onClick={()=>navigate('Pricing')}>
                  <ArrowUpRight size={17}/>
                </button>

              </div>

              <div className="cl-mini-grid">

                <div>
                  <Layers size={15}/>
                  <span>{tr('Modules','ماژول‌ها')}</span>
                  <strong>21+</strong>
                </div>

                <div>
                  <Globe size={15}/>
                  <span>{tr('Languages','زبان‌ها')}</span>
                  <strong>2</strong>
                </div>

                <div>
                  <Zap size={15}/>
                  <span>{tr('Framework','فریم‌ورک')}</span>
                  <strong>React</strong>
                </div>

                <div>
                  <LayoutDashboard size={15}/>
                  <span>{tr('Design','طراحی')}</span>
                  <strong>Modern</strong>
                </div>

              </div>

              <div className="cl-card-caption">

                <div>
                  <strong>Nexa Premium</strong>
                  <small>
                    {tr('Explore our plans','پلن‌های اشتراک')}
                  </small>
                </div>

                <ShieldCheck size={20}/>

              </div>

              <button
                className="cl-reserve"
                onClick={()=>navigate('Pricing')}>

                {tr('Choose your plan','انتخاب پلن اشتراک')}

                <ChevronRight size={16}/>

              </button>

            </article>

          </div>

        </div>

      </section>

      <section
        id="cl-section-features"
        className="cl-features">

        <header className="cl-section-heading">

          <span>NEXA EXPERIENCE</span>

          <h2>{tr(
            'Everything you need.',
            'هر آنچه نیاز دارید.'
          )}</h2>

          <p>{tr(
            'One workspace. Endless possibilities.',
            'یک فضای کاری، امکانات گسترده.'
          )}</p>

        </header>

        <div className="cl-feature-grid">

          {features.map(feature=>{
            const Icon=feature.icon;

            return (
              <article
                className="cl-feature-card"
                key={feature.en}>

                <div className="cl-feature-icon">
                  <Icon size={23}/>
                </div>

                <h3>{fa?feature.fa:feature.en}</h3>

                <p>{fa?feature.descFa:feature.desc}</p>

              </article>
            );
          })}

        </div>

        <div className="cl-cta">

          <div>
            <h2>{tr(
              'Ready to get started?',
              'آماده شروع هستید؟'
            )}</h2>

            <p>{tr(
              'Explore your Nexa workspace today.',
              'همین حالا فضای کاری نکسا را تجربه کنید.'
            )}</p>
          </div>

          <button onClick={()=>navigate('Sales')}>

            <LayoutDashboard size={18}/>
            {tr('Open dashboard','ورود به داشبورد')}
            <ArrowUpRight size={16}/>

          </button>

        </div>

      </section>

      <LandingShowcase fa={fa} navigate={navigate}/>

      <footer className="cl-footer">

        <strong>Nexa Admin</strong>

        <span>React / TypeScript</span>

        <button onClick={()=>navigate('FAQ')}>
          {tr('Help center','مرکز راهنما')}
          <ArrowUpRight size={13}/>
        </button>

      </footer>

    </div>
  );
}

// NEXA_LANDING_SHOWCASE
