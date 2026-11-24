import React, {useState,useEffect} from 'react';
import {
  Sun, Moon, LayoutDashboard, Globe
} from 'lucide-react';

import CinematicLanding from './CinematicLanding';
import './landing-showcase.css';

export default function StandaloneLanding(){

  const [fa,setFa]=useState(
    localStorage.getItem('nexa-v4-lang')==='fa'
  );

  const [dark,setDark]=useState(
    localStorage.getItem('admincn-theme')!=='light'
  );

  useEffect(()=>{
    document.documentElement.lang=fa?'fa':'en';
    document.documentElement.dir=fa?'rtl':'ltr';
    localStorage.setItem('nexa-v4-lang',fa?'fa':'en');
  },[fa]);

  useEffect(()=>{
    document.documentElement.dataset.theme=dark?'dark':'light';
    localStorage.setItem('admincn-theme',dark?'dark':'light');
  },[dark]);

  return (

    <div className="landing-standalone">

      <CinematicLanding fa={fa}/>

      <div className="ls-floating-controls">

        <button
          title={fa?'بازگشت به داشبورد':'Back to dashboard'}
          onClick={()=>window.location.assign('/')}>

          <LayoutDashboard size={17}/>

        </button>

        <button onClick={()=>setDark(v=>!v)}
          title={fa?'تغییر پوسته':'Toggle theme'}>

          {dark?<Sun size={17}/>:<Moon size={17}/>}

        </button>

        <button onClick={()=>setFa(v=>!v)}>

          <Globe size={16}/>
          {fa?'EN':'FA'}

        </button>

      </div>

    </div>

  );
}
