import React, { useState, useEffect, useRef } from 'react';
import {
  User, Settings, Palette, Bell,
  ShieldCheck, Lock, CreditCard, Database,
  Moon, Sun, Globe, Check, Camera,
  Download, Trash2, X, ChevronRight,
  Smartphone, Monitor, Mail, Eye,
  Save, Info, Laptop, AlertTriangle
} from 'lucide-react';

import './modern-settings.css';

type Props = {
  fa: boolean;
  theme: string;
  toggleTheme: () => void;
};

const defaultPreferences = {
  accent: '#18c995',
  emailNotifications: true,
  pushNotifications: true,
  orderNotifications: true,
  projectNotifications: true,
  marketingNotifications: false,
  weeklyReport: true,
  publicProfile: false,
  showEmail: false,
  showActivity: true,
  analytics: false
};

type Preferences = typeof defaultPreferences;

const defaultAccount = {
  name: 'Alex Morgan',
  nameFa: 'الکس مورگان',
  email: 'admin@nexa.local',
  bio: '',
  bioFa: '',
  avatar: ''
};

function readAccount() {
  try {
    return {
      ...defaultAccount,
      ...JSON.parse(
        localStorage.getItem('nexa-v4-profile') || '{}'
      ),
      ...JSON.parse(
        localStorage.getItem('nexa-modern-profile') || '{}'
      )
    };
  } catch {
    return defaultAccount;
  }
}

function readPreferences(): Preferences {
  try {
    return {
      ...defaultPreferences,
      ...JSON.parse(
        localStorage.getItem('nexa-modern-settings') || '{}'
      )
    };
  } catch {
    return defaultPreferences;
  }
}

const sections = [
  { id:'general', en:'General', fa:'عمومی', icon:User },
  { id:'appearance', en:'Appearance', fa:'ظاهر سایت', icon:Palette },
  { id:'notifications', en:'Notifications', fa:'اعلان‌ها', icon:Bell },
  { id:'security', en:'Security', fa:'امنیت', icon:ShieldCheck },
  { id:'privacy', en:'Privacy', fa:'حریم خصوصی', icon:Lock },
  { id:'billing', en:'Billing', fa:'اشتراک و پرداخت', icon:CreditCard },
  { id:'data', en:'Data Management', fa:'مدیریت داده‌ها', icon:Database }
];

function Switch({
  checked,
  onChange,
  label
}:{
  checked:boolean;
  onChange:()=>void;
  label:string;
}){
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={'ms-switch '+(checked?'on':'')}
      onClick={onChange}>
      <span/>
    </button>
  );
}

export default function ModernSettings({
  fa,theme,toggleTheme
}:Props){

  const [active,setActive]=useState('general');
  const [account,setAccount]=useState(readAccount);
  const [prefs,setPrefs]=useState(readPreferences);
  const [notice,setNotice]=useState('');
  const [reset,setReset]=useState(false);

  const fileInput=useRef<HTMLInputElement>(null);

  const tr=(en:string,per:string)=>fa?per:en;

  useEffect(()=>{
    document.documentElement.style.setProperty(
      '--nexa-user-accent',
      prefs.accent
    );
  },[prefs.accent]);

  useEffect(()=>{
    if(!notice)return;
    const timer=setTimeout(()=>setNotice(''),3500);
    return ()=>clearTimeout(timer);
  },[notice]);

  useEffect(()=>{
    function key(e:KeyboardEvent){
      if(e.key==='Escape')setReset(false);
    }
    window.addEventListener('keydown',key);
    return ()=>window.removeEventListener('keydown',key);
  },[]);

  function save(){
    try {
      const previous=JSON.parse(
        localStorage.getItem('nexa-modern-profile')||'{}'
      );

      const old=JSON.parse(
        localStorage.getItem('nexa-v4-profile')||'{}'
      );

      localStorage.setItem(
        'nexa-modern-profile',
        JSON.stringify({...previous,...account})
      );

      localStorage.setItem(
        'nexa-v4-profile',
        JSON.stringify({
          ...old,
          name:account.name,
          email:account.email,
          bio:account.bio
        })
      );

      localStorage.setItem(
        'nexa-modern-settings',
        JSON.stringify(prefs)
      );

      setNotice(tr(
        'Settings saved successfully.',
        'تنظیمات با موفقیت ذخیره شد.'
      ));
    }catch{
      setNotice(tr(
        'Unable to save settings.',
        'ذخیره تنظیمات ناموفق بود.'
      ));
    }
  }

  function upload(file:File|undefined){
    if(!file)return;

    if(!['image/jpeg','image/png','image/webp'].includes(file.type)
      ||file.size>5*1024*1024){
      setNotice(tr(
        'Choose a JPG, PNG or WebP under 5 MB.',
        'تصویر JPG، PNG یا WebP کمتر از ۵ مگابایت انتخاب کنید.'
      ));
      return;
    }

    const reader=new FileReader();

    reader.onload=()=>{
      const image=new Image();

      image.onload=()=>{
        const canvas=document.createElement('canvas');
        const scale=Math.min(
          1,320/Math.max(image.width,image.height)
        );

        canvas.width=Math.max(1,Math.round(image.width*scale));
        canvas.height=Math.max(1,Math.round(image.height*scale));

        const ctx=canvas.getContext('2d');

        if(!ctx)return;

        ctx.drawImage(
          image,0,0,canvas.width,canvas.height
        );

        setAccount((old:typeof account)=>({
          ...old,
          avatar:canvas.toDataURL('image/webp',.8)
        }));
      };

      image.onerror=()=>setNotice(tr(
        'Invalid image.',
        'تصویر نامعتبر است.'
      ));

      image.src=String(reader.result);
    };

    reader.readAsDataURL(file);
  }

  function toggle(key:keyof Preferences){
    setPrefs(old=>({...old,[key]:!old[key]}));
  }

  function preference(
    key:keyof Preferences,
    en:string,
    per:string,
    desc:string,
    descFa:string
  ){
    return (
      <div className="ms-setting-row" key={key}>
        <div>
          <strong>{tr(en,per)}</strong>
          <p>{tr(desc,descFa)}</p>
        </div>
        <Switch
          checked={Boolean(prefs[key])}
          label={tr(en,per)}
          onChange={()=>toggle(key)}
        />
      </div>
    );
  }

  function exportSettings(){
    const blob=new Blob([
      JSON.stringify({account,preferences:prefs},null,2)
    ],{type:'application/json'});

    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;
    a.download='nexa-settings.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function openPricing(){
    const buttons=Array.from(
      document.querySelectorAll<HTMLButtonElement>(
        '.sidebar .menu-item'
      )
    );

    const pricing=buttons.find(button=>{
      const text=button.textContent?.trim();
      return text==='Pricing'||text==='تعرفه‌ها';
    });

    if(pricing)pricing.click();
    else setNotice(tr(
      'Open Pricing from the sidebar.',
      'از منوی کناری وارد تعرفه‌ها شوید.'
    ));
  }

  const current=sections.find(s=>s.id===active)!;
  const CurrentIcon=current.icon;

  return (
    <div className="ms-page" dir={fa?'rtl':'ltr'}
      style={{'--ms-accent':prefs.accent} as React.CSSProperties}>

      <div className="ms-breadcrumb">
        <Settings size={15}/>
        {tr('Account','حساب کاربری')}
        <ChevronRight size={13}/>
        {tr('Settings','تنظیمات')}
      </div>

      <header className="ms-header">
        <div>
          <h1>{tr('Settings','تنظیمات کاربری')}</h1>
          <p>{tr(
            'Manage your account and workspace preferences.',
            'حساب کاربری و تنظیمات فضای کاری خود را مدیریت کنید.'
          )}</p>
        </div>

        <button className="ms-btn ms-primary" onClick={save}>
          <Save size={16}/>
          {tr('Save changes','ذخیره تغییرات')}
        </button>
      </header>

      <div className="ms-layout">

        <aside className="ms-navigation">

          <div className="ms-account-mini">
            <div className="ms-small-avatar">
              {account.avatar
                ?<img src={account.avatar} alt=""/>
                :<User size={23}/>}
            </div>
            <div>
              <strong>{fa?account.nameFa:account.name}</strong>
              <p>{account.email}</p>
            </div>
          </div>

          <div className="ms-nav-label">
            {tr('PREFERENCES','تنظیمات')}
          </div>

          {sections.map(section=>{
            const Icon=section.icon;

            return (
              <button
                key={section.id}
                className={'ms-nav-item '+(
                  active===section.id?'active':''
                )}
                onClick={()=>setActive(section.id)}>
                <Icon size={17}/>
                <span>{fa?section.fa:section.en}</span>
                <ChevronRight size={14}/>
              </button>
            );
          })}

          <div className="ms-version">
            <span className="ms-online"/>
            Nexa Admin
            <small>v1.0 UI</small>
          </div>

        </aside>

        <div className="ms-content">

          <section className="ms-card">

            <div className="ms-card-heading">
              <div className="ms-section-icon">
                <CurrentIcon size={21}/>
              </div>
              <div>
                <h2>{fa?current.fa:current.en}</h2>
                <p>{tr(
                  'Manage your preferences',
                  'مدیریت تنظیمات این بخش'
                )}</p>
              </div>
            </div>

            {active==='general'&&<>

              <div className="ms-profile-cover">
                <div className="ms-cover-decoration"/>
                <div className="ms-cover-avatar">
                  {account.avatar
                    ?<img src={account.avatar} alt="Profile"/>
                    :<User size={38}/>}
                  <button onClick={()=>fileInput.current?.click()}
                    aria-label={tr('Change photo','تغییر تصویر')}>
                    <Camera size={15}/>
                  </button>
                </div>
              </div>

              <input ref={fileInput}
                type="file"
                hidden
                accept="image/jpeg,image/png,image/webp"
                onChange={e=>{
                  upload(e.target.files?.[0]);
                  e.target.value='';
                }}/>

              <form className="ms-form"
                onSubmit={e=>{e.preventDefault();save()}}>

                <div className="ms-fields">

                  <label>
                    {tr('English name','نام انگلیسی')}
                    <input required value={account.name}
                      onChange={e=>setAccount((old:typeof account)=>({
                        ...old,name:e.target.value
                      }))}/>
                  </label>

                  <label>
                    {tr('Persian name','نام فارسی')}
                    <input required value={account.nameFa}
                      onChange={e=>setAccount((old:typeof account)=>({
                        ...old,nameFa:e.target.value
                      }))}/>
                  </label>

                  <label className="ms-full">
                    {tr('Email address','آدرس ایمیل')}
                    <input required type="email"
                      value={account.email}
                      onChange={e=>setAccount((old:typeof account)=>({
                        ...old,email:e.target.value
                      }))}/>
                  </label>

                  <label className="ms-full">
                    {tr('Biography','درباره من')}
                    <textarea value={fa?account.bioFa:account.bio}
                      onChange={e=>setAccount((old:typeof account)=>({
                        ...old,[fa?'bioFa':'bio']:e.target.value
                      }))}/>
                  </label>

                </div>

                <button className="ms-btn ms-primary">
                  <Check size={16}/>
                  {tr('Save profile','ذخیره پروفایل')}
                </button>

              </form>

            </>}

            {active==='appearance'&&<>

              <h3>{tr('Color mode','پوسته سایت')}</h3>

              <p className="ms-muted">
                {tr(
                  'Choose your preferred interface appearance.',
                  'ظاهر مورد علاقه خود را انتخاب کنید.'
                )}
              </p>

              <div className="ms-theme-grid">

                {['light','dark'].map(mode=>(
                  <button
                    key={mode}
                    className={'ms-theme-option '+(
                      theme===mode?'selected':''
                    )}
                    onClick={()=>{
                      if(theme!==mode)toggleTheme();
                    }}>

                    <div className={'ms-theme-preview '+mode}>
                      <div className="ms-preview-sidebar">
                        <i/><i/><i/><i/><i/>
                      </div>
                      <div className="ms-preview-main">
                        <div className="ms-preview-top"/>
                        <div className="ms-preview-cards">
                          <i/><i/><i/>
                        </div>
                        <div className="ms-preview-chart">
                          {[25,48,38,70,55,85,65].map((h,i)=>
                            <span key={i} style={{height:h+'%'}}/>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="ms-theme-label">
                      {mode==='light'?<Sun size={17}/>:<Moon size={17}/>}
                      {mode==='light'
                        ?tr('Light mode','حالت روز')
                        :tr('Dark mode','حالت شب')}
                      {theme===mode&&<Check size={16}/>}
                    </div>

                  </button>
                ))}

              </div>

              <div className="ms-divider"/>

              <h3>{tr('Accent color','رنگ اصلی')}</h3>

              <p className="ms-muted">
                {tr(
                  'Personalize supported workspace controls.',
                  'رنگ کنترل‌های سازگار سایت را شخصی‌سازی کنید.'
                )}
              </p>

              <div className="ms-colors">
                {[
                  '#18c995','#438de7','#8b6bef',
                  '#ec6094','#e6a23c','#ef624e'
                ].map(color=>(
                  <button key={color}
                    aria-label={color}
                    aria-pressed={prefs.accent===color}
                    style={{background:color}}
                    className={prefs.accent===color?'selected':''}
                    onClick={()=>setPrefs(old=>({...old,accent:color}))}>
                    {prefs.accent===color&&<Check size={21}/>}
                  </button>
                ))}
              </div>

              <div className="ms-setting-row">
                <div>
                  <strong>{tr('Language','زبان سایت')}</strong>
                  <p>{tr(
                    'Use the language button in the main header.',
                    'از دکمه تغییر زبان در بالای سایت استفاده کنید.'
                  )}</p>
                </div>
                <span className="ms-pill">
                  <Globe size={14}/>
                  {fa?'فارسی':'English'}
                </span>
              </div>

            </>}

            {active==='notifications'&&<>

              <div className="ms-info">
                <Info size={17}/>
                {tr(
                  'These are local notification preferences. Delivery services are not connected.',
                  'این تنظیمات به‌صورت محلی ذخیره می‌شوند و سرویس ارسال اعلان هنوز متصل نیست.'
                )}
              </div>

              {preference('emailNotifications',
                'Email notifications','اعلان ایمیلی',
                'Receive important account updates.',
                'دریافت به‌روزرسانی‌های مهم حساب.')}

              {preference('pushNotifications',
                'Push notifications','اعلان مرورگر',
                'Notifications inside your workspace.',
                'اعلان‌های مربوط به فضای کاری.')}

              {preference('orderNotifications',
                'Order updates','اعلان سفارش‌ها',
                'Updates about new orders.',
                'اطلاع‌رسانی سفارش‌های جدید.')}

              {preference('projectNotifications',
                'Project activity','فعالیت پروژه‌ها',
                'Task and project updates.',
                'به‌روزرسانی وظایف و پروژه‌ها.')}

              {preference('weeklyReport',
                'Weekly reports','گزارش هفتگی',
                'Weekly performance summaries.',
                'خلاصه هفتگی عملکرد.')}

              {preference('marketingNotifications',
                'Marketing emails','ایمیل تبلیغاتی',
                'News and promotional updates.',
                'اخبار و پیشنهادهای تبلیغاتی.')}

            </>}

            {active==='security'&&<>

              <div className="ms-info">
                <ShieldCheck size={20}/>
                {tr(
                  'Security preview. Real authentication and two-factor verification require backend integration.',
                  'پیش‌نمایش امنیت حساب. احراز هویت واقعی و تأیید دومرحله‌ای نیازمند اتصال بک‌اند است.'
                )}
              </div>

              <div className="ms-setting-row">
                <div>
                  <strong>{tr('Password','رمز عبور')}</strong>
                  <p>{tr(
                    'Password management requires an authentication service.',
                    'مدیریت رمز عبور نیازمند سرویس احراز هویت است.'
                  )}</p>
                </div>
                <Lock size={19}/>
              </div>

              <div className="ms-setting-row">
                <div>
                  <strong>{tr('Two-factor authentication','تأیید دومرحله‌ای')}</strong>
                  <p>{tr(
                    'Not connected in the demo version.',
                    'در نسخه نمایشی متصل نیست.'
                  )}</p>
                </div>
                <span className="ms-pill">
                  {tr('Not configured','تنظیم نشده')}
                </span>
              </div>

              <h3>{tr('Current device','دستگاه فعلی')}</h3>

              <div className="ms-device">
                <div className="ms-section-icon">
                  <Laptop size={23}/>
                </div>
                <div>
                  <strong>{tr('Current browser','مرورگر فعلی')}</strong>
                  <p>{tr('Local workspace','فضای کاری محلی')}</p>
                </div>
                <span className="ms-pill">
                  {tr('This device','این دستگاه')}
                </span>
              </div>

            </>}

            {active==='privacy'&&<>

              <div className="ms-info">
                <Eye size={18}/>
                {tr(
                  'These preferences are saved locally and are not server-enforced.',
                  'این ترجیحات محلی هستند و هنوز در سمت سرور اعمال نمی‌شوند.'
                )}
              </div>

              {preference('publicProfile',
                'Public profile','پروفایل عمومی',
                'Preferred profile visibility.',
                'ترجیحات نمایش عمومی پروفایل.')}

              {preference('showEmail',
                'Show email address','نمایش ایمیل',
                'Preferred email visibility.',
                'ترجیحات نمایش آدرس ایمیل.')}

              {preference('showActivity',
                'Activity visibility','نمایش فعالیت‌ها',
                'Preferred visibility of recent activity.',
                'ترجیحات نمایش فعالیت‌های اخیر.')}

              {preference('analytics',
                'Anonymous analytics','آمار ناشناس',
                'Preference for optional analytics.',
                'ترجیحات جمع‌آوری آمار اختیاری.')}

            </>}

            {active==='billing'&&<>

              <div className="ms-plan">

                <div className="ms-section-icon">
                  <CreditCard size={27}/>
                </div>

                <div>
                  <small>{tr('Workspace subscription','اشتراک فضای کاری')}</small>
                  <h2>Nexa Premium</h2>
                  <p>{tr(
                    'Explore available subscription plans.',
                    'پلن‌های اشتراک موجود را بررسی کنید.'
                  )}</p>
                </div>

                <button className="ms-btn ms-primary"
                  onClick={openPricing}>
                  {tr('View plans','مشاهده تعرفه‌ها')}
                  <ChevronRight size={15}/>
                </button>

              </div>

              <div className="ms-setting-row">
                <div>
                  <strong>{tr('Payment method','روش پرداخت')}</strong>
                  <p>{tr(
                    'Payments are handled by your configured provider.',
                    'پرداخت توسط درگاه تنظیم‌شده انجام می‌شود.'
                  )}</p>
                </div>
                <CreditCard size={21}/>
              </div>

            </>}

            {active==='data'&&<>

              <div className="ms-setting-row">
                <div>
                  <strong>{tr('Export settings','خروجی تنظیمات')}</strong>
                  <p>{tr(
                    'Download your profile and preferences as JSON.',
                    'اطلاعات پروفایل و تنظیمات را با فرمت JSON دریافت کنید.'
                  )}</p>
                </div>

                <button className="ms-btn" onClick={exportSettings}>
                  <Download size={16}/>
                  {tr('Export','خروجی')}
                </button>
              </div>

              <div className="ms-danger-zone">
                <h3><AlertTriangle size={18}/>
                  {tr('Reset preferences','بازنشانی تنظیمات')}
                </h3>

                <p>{tr(
                  'Restore default preferences without deleting your profile or records.',
                  'بازگرداندن تنظیمات پیش‌فرض بدون حذف پروفایل و رکوردهای سایت.'
                )}</p>

                <button className="ms-btn ms-danger"
                  onClick={()=>setReset(true)}>
                  <Trash2 size={16}/>
                  {tr('Reset settings','بازنشانی تنظیمات')}
                </button>
              </div>

            </>}

          </section>

          <div className="ms-bottom">
            <ShieldCheck size={15}/>
            {tr(
              'Your preferences are stored in this browser.',
              'تنظیمات شما در این مرورگر ذخیره می‌شوند.'
            )}
          </div>

        </div>

      </div>

      {notice&&<div className="ms-toast" role="status">
        <Info size={17}/>{notice}
        <button aria-label="Close" onClick={()=>setNotice('')}>
          <X size={16}/>
        </button>
      </div>}

      {reset&&<div className="ms-overlay">
        <section className="ms-modal" role="alertdialog"
          aria-modal="true" aria-label={tr('Warning','هشدار')}>

          <div className="ms-warning">!</div>

          <h2>{tr('Warning','هشدار')}</h2>

          <p>{tr(
            'Are you sure you want to reset your preferences?',
            'آیا از بازنشانی تنظیمات مطمئن هستید؟'
          )}</p>

          <div className="ms-modal-actions">
            <button className="ms-btn" autoFocus
              onClick={()=>setReset(false)}>
              {tr('Cancel','انصراف')}
            </button>

            <button className="ms-btn ms-danger"
              onClick={()=>{
                try{
                  localStorage.removeItem('nexa-modern-settings');
                  setPrefs({...defaultPreferences});
                  setReset(false);
                  setNotice(tr(
                    'Preferences restored.',
                    'تنظیمات پیش‌فرض بازیابی شد.'
                  ));
                }catch{
                  setNotice(tr('Reset failed.','بازنشانی ناموفق بود.'));
                }
              }}>
              {tr('Reset','بازنشانی')}
            </button>
          </div>

        </section>
      </div>}

    </div>
  );
}
