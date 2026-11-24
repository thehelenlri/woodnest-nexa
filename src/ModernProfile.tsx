import React, { useState, useEffect, useRef } from 'react';
import {
  User, Camera, Pencil, BadgeCheck,
  MapPin, Clock, Briefcase, Plus,
  X, Check, Code2, Globe, CalendarDays,
  Mail, Award, TrendingUp, Activity,
  Target, Zap, ShieldCheck, FolderKanban,
  ChevronDown, Trash2, Monitor
} from 'lucide-react';

import {
  ResponsiveContainer, BarChart, Bar,
  XAxis, Tooltip, CartesianGrid
} from 'recharts';

import './modern-profile.css';

type ProfileData = {
  name: string;
  nameFa: string;
  role: string;
  roleFa: string;
  email: string;
  location: string;
  locationFa: string;
  timezone: string;
  bio: string;
  bioFa: string;
  website: string;
  avatar: string;
  cover: string;
  employment: string;
  skills: string[];
};

const defaults: ProfileData = {
  name: 'Alex Morgan',
  nameFa: 'الکس مورگان',
  role: 'Full Stack Developer',
  roleFa: 'توسعه‌دهنده فول‌استک',
  email: 'admin@nexa.local',
  location: 'London, UK',
  locationFa: 'لندن، انگلستان',
  timezone: 'UTC+00:00',
  bio: 'Passionate developer building modern digital experiences and scalable applications.',
  bioFa: 'توسعه‌دهنده علاقه‌مند به ساخت تجربه‌های دیجیتال مدرن و نرم‌افزارهای مقیاس‌پذیر.',
  website: '',
  avatar: '',
  cover: '',
  employment: 'remote',
  skills: [
    'React',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Tailwind CSS',
    'UI / UX'
  ]
};

const experience = [
  {
    name: 'Nexa Studio',
    title: 'Senior Full Stack Developer',
    titleFa: 'توسعه‌دهنده ارشد فول‌استک',
    date: '2024 - Present',
    dateFa: '۲۰۲۴ تاکنون',
    color: '#18c995',
    initial: 'N'
  },
  {
    name: 'Nova Technology',
    title: 'Frontend Developer',
    titleFa: 'توسعه‌دهنده فرانت‌اند',
    date: '2022 - 2024',
    dateFa: '۲۰۲۲ تا ۲۰۲۴',
    color: '#7770ef',
    initial: 'N'
  },
  {
    name: 'Atlas Digital',
    title: 'Web Developer',
    titleFa: 'توسعه‌دهنده وب',
    date: '2020 - 2022',
    dateFa: '۲۰۲۰ تا ۲۰۲۲',
    color: '#e5a44e',
    initial: 'A'
  },
  {
    name: 'Pixel Studio',
    title: 'UI Developer',
    titleFa: 'توسعه‌دهنده رابط کاربری',
    date: '2019 - 2020',
    dateFa: '۲۰۱۹ تا ۲۰۲۰',
    color: '#438de7',
    initial: 'P'
  }
];

const projects = [
  {
    en: 'Enterprise Dashboard',
    fa: 'داشبورد سازمانی',
    company: 'Nexa Studio',
    progress: 86,
    color: '#18c995',
    tasks: [24, 18, 6]
  },
  {
    en: 'CRM Management Platform',
    fa: 'پلتفرم مدیریت مشتریان',
    company: 'Nova Technology',
    progress: 64,
    color: '#8172ef',
    tasks: [32, 20, 12]
  },
  {
    en: 'E-commerce Website',
    fa: 'فروشگاه اینترنتی',
    company: 'Atlas Digital',
    progress: 42,
    color: '#438de7',
    tasks: [18, 8, 10]
  }
];

const activity = [34, 58, 42, 75, 62, 89, 54];

function readProfile(): ProfileData {
  try {
    const old = JSON.parse(
      localStorage.getItem('nexa-v4-profile') || '{}'
    );

    const current = JSON.parse(
      localStorage.getItem('nexa-modern-profile') || '{}'
    );

    const result = {
      ...defaults,
      ...(old.name ? { name: old.name } : {}),
      ...(old.email ? { email: old.email } : {}),
      ...current
    };

    if (!Array.isArray(result.skills)) {
      result.skills = defaults.skills;
    }

    return result;
  } catch {
    return defaults;
  }
}

function Gauge({ value }: { value: number }) {
  return (
    <div className="up-gauge">
      <svg viewBox="0 0 240 145">
        <path
          d="M25 125 A95 95 0 0 1 215 125"
          fill="none"
          stroke="var(--up-track)"
          strokeWidth="15"
          strokeLinecap="round"
          pathLength="100"
        />

        <path
          d="M25 125 A95 95 0 0 1 215 125"
          fill="none"
          stroke="var(--up-accent)"
          strokeWidth="15"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${value} 100`}
          className="up-gauge-progress"
        />

        <text
          x="120"
          y="125"
          textAnchor="middle"
          fill="currentColor"
          fontSize="51"
          fontWeight="600">
          {value}
        </text>
      </svg>
    </div>
  );
}

export default function ModernProfile({
  fa
}: {
  fa: boolean
}) {

  const [profile, setProfile] = useState<ProfileData>(
    readProfile
  );

  const [draft, setDraft] = useState<ProfileData>(
    profile
  );

  const [editing, setEditing] = useState(false);
  const [skill, setSkill] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [notice, setNotice] = useState('');
  const [removeSkill, setRemoveSkill] = useState<string|null>(null);
  const [tab, setTab] = useState('overview');

  const avatarInput = useRef<HTMLInputElement>(null);
  const coverInput = useRef<HTMLInputElement>(null);

  const tr = (en:string,per:string) => fa?per:en;

  useEffect(() => {
    try {
      localStorage.setItem(
        'nexa-modern-profile',
        JSON.stringify(profile)
      );
    } catch {
      setNotice(tr(
        'Browser storage is full.',
        'فضای ذخیره‌سازی مرورگر پر شده است.'
      ));
    }
  }, [profile]);

  useEffect(() => {
    if (!notice) return;

    const timer = setTimeout(
      () => setNotice(''),
      3500
    );

    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    function onKey(e:KeyboardEvent) {
      if(e.key==='Escape'){
        setEditing(false);
        setRemoveSkill(null);
      }
    }

    window.addEventListener('keydown',onKey);

    return () =>
      window.removeEventListener('keydown',onKey);
  }, []);

  function uploadImage(
    file:File|undefined,
    field:'avatar'|'cover'
  ) {
    if(!file) return;

    if(!['image/jpeg','image/png','image/webp'].includes(file.type)){
      setNotice(tr(
        'Please select a JPG, PNG or WebP image.',
        'لطفاً تصویر JPG، PNG یا WebP انتخاب کنید.'
      ));
      return;
    }

    if(file.size > 5 * 1024 * 1024){
      setNotice(tr(
        'Maximum image size is 5 MB.',
        'حداکثر حجم تصویر ۵ مگابایت است.'
      ));
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement('canvas');

        const max = field==='avatar'?320:1200;

        const ratio = Math.min(
          1,
          max / Math.max(img.width,img.height)
        );

        canvas.width = Math.round(img.width * ratio);
        canvas.height = Math.round(img.height * ratio);

        const context = canvas.getContext('2d');

        if(!context) return;

        context.drawImage(
          img,0,0,canvas.width,canvas.height
        );

        setProfile(old=>({
          ...old,
          [field]:canvas.toDataURL('image/webp',.82)
        }));

        setNotice(tr(
          'Image updated.',
          'تصویر به‌روزرسانی شد.'
        ));
      };

      img.onerror = () => setNotice(tr(
        'Image could not be opened.',
        'تصویر قابل باز شدن نیست.'
      ));

      img.src=String(reader.result);
    };

    reader.readAsDataURL(file);
  }

  function addSkill(){
    const value=skill.trim();

    if(!value) return;

    if(profile.skills.some(
      s=>s.toLowerCase()===value.toLowerCase()
    )){
      setNotice(tr(
        'This skill already exists.',
        'این مهارت قبلاً ثبت شده است.'
      ));
      return;
    }

    setProfile(old=>({
      ...old,
      skills:[...old.skills,value]
    }));

    setSkill('');
  }

  const weekData = activity.map((value,i)=>({
    name:(fa
      ?['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه']
      :['Sat','Sun','Mon','Tue','Wed','Thu','Fri']
    )[i],
    value
  }));

  return (
    <div className="up-page" dir={fa?'rtl':'ltr'}>

      <input
        ref={avatarInput}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        hidden
        onChange={e=>{
          uploadImage(e.target.files?.[0],'avatar');
          e.target.value='';
        }}
      />

      <input
        ref={coverInput}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        hidden
        onChange={e=>{
          uploadImage(e.target.files?.[0],'cover');
          e.target.value='';
        }}
      />

      <div className="up-breadcrumb">
        <User size={16}/>
        {tr('Account','حساب کاربری')}
        <span>/</span>
        <strong>{tr('User profile','پروفایل کاربری')}</strong>
      </div>

      <div className="up-header">
        <div>
          <h1>{tr('My Profile','پروفایل من')}</h1>
          <p>{tr(
            'Manage your personal information and activity.',
            'مدیریت اطلاعات شخصی و فعالیت‌های شما.'
          )}</p>
        </div>

        <button
          className="up-button up-primary"
          onClick={()=>{
            setDraft({...profile,skills:[...profile.skills]});
            setEditing(true);
          }}>
          <Pencil size={15}/>
          {tr('Edit profile','ویرایش پروفایل')}
        </button>
      </div>

      <div className="up-tabs">
        {[
          ['overview','Overview','نمای کلی'],
          ['activity','Activity','فعالیت‌ها'],
          ['projects','Projects','پروژه‌ها']
        ].map(([id,en,per])=>(
          <button
            key={id}
            className={tab===id?'active':''}
            onClick={()=>setTab(id)}>
            {tr(en,per)}
          </button>
        ))}
      </div>

      <div className="up-layout">

        <aside className="up-left">

          <section className="up-card up-identity">

            <div
              className="up-cover"
              style={profile.cover?{
                backgroundImage:`url("${profile.cover}")`
              }:undefined}>

              {!profile.cover&&
                <svg
                  viewBox="0 0 400 130"
                  preserveAspectRatio="xMidYMid slice">
                  <path
                    d="M190 -35 L340 115 L270 165"
                    stroke="#ffffff24"
                    strokeWidth="55"
                    fill="none"/>
                  <path
                    d="M350 -50 L220 120"
                    stroke="#ffffff20"
                    strokeWidth="42"/>
                  <circle
                    cx="90"
                    cy="40"
                    r="85"
                    fill="#ffffff0c"/>
                </svg>
              }

              <button
                className="up-cover-edit"
                title={tr('Change cover','تغییر کاور')}
                onClick={()=>coverInput.current?.click()}>
                <Camera size={15}/>
              </button>

              <span className="up-verified">
                <BadgeCheck size={14}/>
                {tr('Demo profile','پروفایل نمونه')}
              </span>

            </div>

            <div className="up-identity-content">

              <div className="up-avatar-wrap">

                <div className="up-avatar">
                  {profile.avatar
                    ?<img src={profile.avatar} alt="Profile"/>
                    :<User size={46}/>}
                </div>

                <button
                  className="up-camera"
                  title={tr('Change avatar','تغییر تصویر')}
                  onClick={()=>avatarInput.current?.click()}>
                  <Camera size={14}/>
                </button>

              </div>

              <div className="up-name">

                <h2>{fa?profile.nameFa:profile.name}</h2>

                <span className="up-role">
                  {fa?profile.roleFa:profile.role}
                </span>

              </div>

              <p className="up-bio">
                {fa?profile.bioFa:profile.bio}
              </p>

              <div className="up-section">

                <h3><Code2 size={16}/>
                  {tr('Skills','مهارت‌ها')}
                </h3>

                <div className="up-skills">
                  {profile.skills.map(s=>(
                    <span key={s} className="up-skill">
                      {s}
                      <button
                        aria-label={tr('Remove skill','حذف مهارت')+' '+s}
                        onClick={()=>setRemoveSkill(s)}>
                        <X size={11}/>
                      </button>
                    </span>
                  ))}
                </div>

                <form className="up-add-skill"
                  onSubmit={e=>{
                    e.preventDefault();
                    addSkill();
                  }}>
                  <input
                    value={skill}
                    maxLength={40}
                    placeholder={tr(
                      'Add a skill...',
                      'افزودن مهارت...'
                    )}
                    onChange={e=>setSkill(e.target.value)}
                  />
                  <button title={tr('Add','افزودن')}>
                    <Plus size={17}/>
                  </button>
                </form>

              </div>

              <div className="up-section">

                <h3><Briefcase size={16}/>
                  {tr('Position type','نوع همکاری')}
                </h3>

                <div className="up-skills">
                  <span className="up-skill">
                    {profile.employment==='remote'
                      ?tr('Remote','دورکاری')
                      :profile.employment==='hybrid'
                        ?tr('Hybrid','ترکیبی')
                        :tr('On-site','حضوری')}
                  </span>

                  <span className="up-skill">
                    {tr('Full-time','تمام‌وقت')}
                  </span>
                </div>

              </div>

              <div className="up-info-grid">

                <div className="up-info">
                  <span><MapPin size={13}/>
                    {tr('Location','موقعیت مکانی')}
                  </span>
                  <strong>
                    {fa?profile.locationFa:profile.location}
                  </strong>
                </div>

                <div className="up-info">
                  <span><Clock size={13}/>
                    {tr('Timezone','منطقه زمانی')}
                  </span>
                  <strong dir="ltr">{profile.timezone}</strong>
                </div>

              </div>

              <div className="up-contact">
                <Mail size={15}/>
                <span dir="ltr">{profile.email}</span>
              </div>

              {profile.website&&
                <div className="up-contact">
                  <Globe size={15}/>
                  <span dir="ltr">{profile.website}</span>
                </div>
              }

            </div>

          </section>

          <section className="up-card up-experience">

            <div className="up-card-heading">
              <h3><Briefcase size={17}/>
                {tr('Work experience','سوابق کاری')}
              </h3>
              <span className="up-demo-label">
                {tr('Sample','نمونه')}
              </span>
            </div>

            {experience.slice(0,showAll?4:3).map(item=>(
              <div className="up-experience-row"
                key={item.name}>

                <div className="up-company-logo"
                  style={{
                    color:item.color,
                    background:item.color+'18'
                  }}>
                  {item.initial}
                </div>

                <div>
                  <strong>{fa?item.titleFa:item.title}</strong>
                  <p>{item.name}</p>
                  <small>{fa?item.dateFa:item.date}</small>
                </div>

              </div>
            ))}

            <button className="up-more"
              onClick={()=>setShowAll(v=>!v)}>
              {showAll
                ?tr('Show less','نمایش کمتر')
                :tr('See 1 more','نمایش یک مورد دیگر')}
              <ChevronDown size={15}/>
            </button>

          </section>

        </aside>

        <div className="up-right">

          <div className="up-stat-grid">

            {[
              [91,'Ability test','توانایی تخصصی',Zap],
              [90,'Availability','آمادگی همکاری',Clock],
              [87,'Leadership','مهارت رهبری',Award]
            ].map(([value,en,per,Icon],i)=>{

              const StatIcon=Icon as typeof Zap;

              return (
                <section className="up-card up-stat" key={i}>
                  <div className="up-stat-top">
                    <StatIcon size={18}/>
                    <span>{tr('Demo','نمونه')}</span>
                  </div>
                  <strong>{String(value)}%</strong>
                  <p>{tr(String(en),String(per))}</p>
                </section>
              );
            })}

          </div>

          {tab==='overview'&&<>

            <div className="up-score-grid">

              <section className="up-card up-score">
                <h3>{tr('Performance score','امتیاز عملکرد')}</h3>
                <Gauge value={86}/>
                <div className="up-score-caption">
                  <span className="up-green-dot"/>
                  {tr('Excellent performance','عملکرد عالی')}
                </div>
                <small className="up-muted">
                  {tr('Illustrative score','امتیاز آزمایشی')}
                </small>
              </section>

              <section className="up-card">

                <h3>{tr('Overall summary','خلاصه عملکرد')}</h3>

                <div className="up-summary-row">
                  <div className="up-summary-icon gold">
                    <Award size={20}/>
                  </div>
                  <div>
                    <strong>{tr('Top performer','عملکرد برتر')}</strong>
                    <p>{tr('Strong development skills','مهارت توسعه قوی')}</p>
                  </div>
                </div>

                <div className="up-summary-row">
                  <div className="up-summary-icon purple">
                    <Target size={20}/>
                  </div>
                  <div>
                    <strong>{tr('Leadership','رهبری تیم')}</strong>
                    <p>{tr('Effective collaboration','همکاری مؤثر')}</p>
                  </div>
                </div>

                <div className="up-summary-row">
                  <div className="up-summary-icon green">
                    <ShieldCheck size={20}/>
                  </div>
                  <div>
                    <strong>{tr('Reliable member','عضو قابل اعتماد')}</strong>
                    <p>{tr('Consistent project delivery','تحویل منظم پروژه‌ها')}</p>
                  </div>
                </div>

              </section>

            </div>

          </>}

          {(tab==='overview'||tab==='projects')&&

            <section className="up-projects">

              <div className="up-card-heading">
                <h2>{tr('Active projects','پروژه‌های فعال')}</h2>
                <span className="up-demo-label">
                  {tr('Demo data','داده آزمایشی')}
                </span>
              </div>

              {projects.map(project=>(
                <section className="up-project" key={project.en}>

                  <div className="up-project-title">
                    <FolderKanban size={17}/>
                    <strong>{fa?project.fa:project.en}</strong>
                    <span>{project.company}</span>
                  </div>

                  <div className="up-project-grid">

                    {[
                      tr('All tasks','تمام وظایف'),
                      tr('Completed','تکمیل‌شده'),
                      tr('Remaining','باقی‌مانده')
                    ].map((label,i)=>(
                      <div className={
                        'up-card up-project-stat '+
                        (i===1?'highlight':'')
                      } key={i}>
                        <strong>{project.tasks[i]}</strong>
                        <span>{label}</span>
                        <div className="up-progress-track">
                          <div style={{
                            width:project.tasks[0]
                              ?`${project.tasks[i]/project.tasks[0]*100}%`
                              :'0%',
                            background:i===1
                              ?project.color
                              :'var(--up-muted)'
                          }}/>
                        </div>
                      </div>
                    ))}

                  </div>

                </section>
              ))}

            </section>
          }

          {(tab==='overview'||tab==='activity')&&

            <section className="up-card up-activity">

              <div className="up-card-heading">
                <div>
                  <h3><Activity size={17}/>
                    {tr('Weekly activity','فعالیت هفتگی')}
                  </h3>
                  <p className="up-muted">
                    {tr('Sample activity overview','نمای کلی فعالیت آزمایشی')}
                  </p>
                </div>

                <TrendingUp size={20}/>

              </div>

              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={weekData}>
                  <CartesianGrid
                    vertical={false}
                    stroke="var(--border)"
                    strokeDasharray="4 4"
                  />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill:'var(--muted)',
                      fontSize:11
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      background:'var(--panel)',
                      border:'1px solid var(--border)',
                      borderRadius:10
                    }}
                  />
                  <Bar
                    dataKey="value"
                    name={tr('Activity','فعالیت')}
                    fill="#18c995"
                    radius={[7,7,0,0]}
                    maxBarSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>

            </section>
          }

        </div>

      </div>

      {notice&&
        <div className="up-toast" role="status">
          <Check size={17}/>
          {notice}
        </div>
      }

      {editing&&

        <div className="up-overlay">

          <form className="up-modal"
            role="dialog"
            aria-modal="true"
            aria-label={tr('Edit profile','ویرایش پروفایل')}
            onSubmit={e=>{
              e.preventDefault();

              setProfile(draft);

              try {
                const old=JSON.parse(
                  localStorage.getItem('nexa-v4-profile')||'{}'
                );

                localStorage.setItem(
                  'nexa-v4-profile',
                  JSON.stringify({
                    ...old,
                    name:draft.name,
                    email:draft.email,
                    bio:draft.bio
                  })
                );
              } catch {}

              setEditing(false);
              setNotice(tr(
                'Profile updated successfully.',
                'پروفایل با موفقیت ذخیره شد.'
              ));
            }}>

            <div className="up-modal-heading">
              <div>
                <h2>{tr('Edit profile','ویرایش پروفایل')}</h2>
                <p>{tr(
                  'Update your personal details.',
                  'اطلاعات شخصی خود را تغییر دهید.'
                )}</p>
              </div>

              <button type="button"
                onClick={()=>setEditing(false)}>
                <X size={22}/>
              </button>

            </div>

            <div className="up-form-grid">

              {([
                ['name','English name','نام انگلیسی'],
                ['nameFa','Persian name','نام فارسی'],
                ['role','English role','تخصص انگلیسی'],
                ['roleFa','Persian role','تخصص فارسی'],
                ['email','Email address','ایمیل'],
                ['website','Website','وب‌سایت'],
                ['location','Location','موقعیت انگلیسی'],
                ['locationFa','Persian location','موقعیت فارسی'],
                ['timezone','Timezone','منطقه زمانی']
              ] as const).map(([key,en,per])=>(
                <label key={key}>
                  {tr(en,per)}
                  <input
                    required={key!=='website'}
                    type={key==='email'?'email':key==='website'?'url':'text'}
                    value={draft[key]}
                    onChange={e=>setDraft(old=>({
                      ...old,
                      [key]:e.target.value
                    }))}
                  />
                </label>
              ))}

              <label>
                {tr('Employment type','نوع همکاری')}
                <select value={draft.employment}
                  onChange={e=>setDraft(old=>({
                    ...old,
                    employment:e.target.value
                  }))}>
                  <option value="remote">
                    {tr('Remote','دورکاری')}
                  </option>
                  <option value="hybrid">
                    {tr('Hybrid','ترکیبی')}
                  </option>
                  <option value="onsite">
                    {tr('On-site','حضوری')}
                  </option>
                </select>
              </label>

              <label className="up-full">
                {tr('English biography','بیوگرافی انگلیسی')}
                <textarea
                  value={draft.bio}
                  onChange={e=>setDraft(old=>({
                    ...old,bio:e.target.value
                  }))}
                />
              </label>

              <label className="up-full">
                {tr('Persian biography','بیوگرافی فارسی')}
                <textarea
                  value={draft.bioFa}
                  onChange={e=>setDraft(old=>({
                    ...old,bioFa:e.target.value
                  }))}
                />
              </label>

            </div>

            <div className="up-modal-actions">

              <button type="button" className="up-button"
                onClick={()=>setEditing(false)}>
                {tr('Cancel','انصراف')}
              </button>

              <button className="up-button up-primary">
                <Check size={17}/>
                {tr('Save changes','ذخیره تغییرات')}
              </button>

            </div>

          </form>

        </div>
      }

      {removeSkill!==null&&

        <div className="up-overlay">

          <section
            className="up-modal up-confirm"
            role="alertdialog"
            aria-modal="true"
            aria-label={tr('Warning','هشدار')}>

            <div className="up-warning">!</div>

            <h2>{tr('Warning','هشدار')}</h2>

            <p>{tr(
              'Are you sure you want to remove this skill?',
              'آیا از حذف این مهارت مطمئن هستید؟'
            )}</p>

            <strong>{removeSkill}</strong>

            <div className="up-modal-actions">

              <button className="up-button"
                onClick={()=>setRemoveSkill(null)}>
                {tr('Cancel','انصراف')}
              </button>

              <button className="up-button up-danger"
                onClick={()=>{
                  setProfile(old=>({
                    ...old,
                    skills:old.skills.filter(s=>s!==removeSkill)
                  }));
                  setRemoveSkill(null);
                  setNotice(tr('Skill removed','مهارت حذف شد'));
                }}>
                <Trash2 size={15}/>
                {tr('Delete','حذف')}
              </button>

            </div>

          </section>

        </div>
      }

    </div>
  );
}
