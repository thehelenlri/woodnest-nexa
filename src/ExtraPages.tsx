import ModernRoles from './ModernRoles';
import CinematicLanding from './CinematicLanding';
import ModernSettings from './ModernSettings';
import ModernProfile from './ModernProfile';
import ModernFAQ from './ModernFAQ';
import PremiumPricing from './PremiumPricing';
﻿import React, { useState, useEffect } from 'react';
import {
  Plus, Search, Trash2, Pencil, X, Check,
  Send, ChevronLeft, ChevronRight, User,
  Mail, CalendarDays, Download, ArrowUpRight,
  Settings, Shield, CheckCircle, HelpCircle
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar,
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip
} from 'recharts';

type Item = {
  id: number;
  name: string;
  email: string;
  amount: number;
  status: string;
  date: string;
};

type Props = {
  page: string;
  fa: boolean;
  theme: string;
  toggleTheme: () => void;
};

const config: Record<string, [string, string, string[]]> = {
  Finance: ['امور مالی', 'Financial transactions', [
    'Monthly revenue', 'Hosting expense',
    'Customer payment', 'Software subscription'
  ]],
  Logistics: ['حمل و نقل', 'Shipment management', [
    'Shipment NX-1001', 'Express delivery',
    'Warehouse transfer', 'International shipment'
  ]],
  Productivity: ['بهره‌وری', 'Team productivity', [
    'Design homepage', 'Develop API',
    'Review project', 'Optimize database'
  ]],
  Campaign: ['کمپین‌ها', 'Marketing campaigns', [
    'Summer campaign', 'Email marketing',
    'Social media ads', 'Brand awareness'
  ]],
  Payments: ['پرداخت‌ها', 'Payment management', [
    'Credit card payment', 'Bank transfer',
    'Subscription payment', 'Online payment'
  ]],
  eCommerce: ['فروشگاه', 'Product management', [
    'Wireless headphones', 'Smart watch',
    'Mechanical keyboard', 'Laptop stand'
  ]],
  Orders: ['سفارش‌ها', 'Order management', [
    'Order #1001', 'Order #1002',
    'Order #1003', 'Order #1004'
  ]],
  Contact: ['مخاطبین', 'Contact management', [
    'Sarah Johnson', 'Alex Morgan',
    'Emma Wilson', 'Daniel Miller'
  ]],
  Users: ['کاربران', 'User management', [
    'Administrator', 'Sarah Johnson',
    'Alex Morgan', 'Emma Wilson'
  ]],
  PropXYZ: ['املاک', 'Property management', [
    'Modern apartment', 'Luxury villa',
    'Office building', 'Commercial property'
  ]]
};

const persianNames: Record<string, string[]> = {
  Finance: ['درآمد ماهانه','هزینه هاست','پرداخت مشتری','اشتراک نرم‌افزار'],
  Logistics: ['محموله ۱۰۰۱','ارسال سریع','انتقال انبار','ارسال بین‌المللی'],
  Productivity: ['طراحی صفحه اصلی','توسعه API','بررسی پروژه','بهینه‌سازی دیتابیس'],
  Campaign: ['کمپین تابستانی','بازاریابی ایمیلی','تبلیغات شبکه اجتماعی','معرفی برند'],
  Payments: ['پرداخت کارتی','انتقال بانکی','پرداخت اشتراک','پرداخت آنلاین'],
  eCommerce: ['هدفون بی‌سیم','ساعت هوشمند','کیبورد مکانیکی','پایه لپ‌تاپ'],
  Orders: ['سفارش ۱۰۰۱','سفارش ۱۰۰۲','سفارش ۱۰۰۳','سفارش ۱۰۰۴'],
  Contact: ['سارا احمدی','علی محمدی','مریم حسینی','رضا کریمی'],
  Users: ['مدیر سیستم','سارا احمدی','علی محمدی','مریم حسینی'],
  PropXYZ: ['آپارتمان مدرن','ویلای لوکس','ساختمان اداری','ملک تجاری']
};

const statuses = ['Active','Pending','Completed','Cancelled'];

const chartData = [
  {name:'Jan', income:3800, expense:1800},
  {name:'Feb', income:5200, expense:2200},
  {name:'Mar', income:3200, expense:1400},
  {name:'Apr', income:4100, expense:2600},
  {name:'May', income:5500, expense:1900},
  {name:'Jun', income:4800, expense:2300},
  {name:'Jul', income:6200, expense:2900},
  {name:'Aug', income:7100, expense:3100}
];

function load<T>(key:string, fallback:T):T {
  try {
    const value = localStorage.getItem('nexa-v4-' + key);
    return value ? JSON.parse(value) as T : fallback;
  } catch {
    return fallback;
  }
}

function useStored<T>(key:string, initial:T) {
  const [value,setValue] = useState<T>(()=>load(key,initial));

  useEffect(()=>{
    localStorage.setItem('nexa-v4-' + key,JSON.stringify(value));
  },[key,value]);

  return [value,setValue] as const;
}

function Confirm({
  fa,onCancel,onConfirm
}:{
  fa:boolean;
  onCancel:()=>void;
  onConfirm:()=>void;
}) {
  return (
    <div className="nx-overlay" onClick={onCancel}>
      <section
        className="nx-modal nx-confirm"
        role="alertdialog"
        aria-modal="true"
        aria-label={fa?'هشدار':'Warning'}
        onClick={e=>e.stopPropagation()}
      >
        <div className="nx-warning">!</div>
        <h2>{fa?'هشدار':'Warning'}</h2>
        <p>{fa?'آیا از حذف این مورد مطمئن هستید؟':'Are you sure you want to delete this item?'}</p>
        <div className="nx-actions">
          <button className="nx-btn" onClick={onCancel}>
            {fa?'انصراف':'Cancel'}
          </button>
          <button className="nx-btn nx-danger" onClick={onConfirm}>
            {fa?'حذف':'Delete'}
          </button>
        </div>
      </section>
    </div>
  );
}

function Records({page,fa}:{page:string;fa:boolean}) {
  const definition=config[page];
  const initial:Item[]=definition[2].map((name,i)=>({
    id:i+1,
    name,
    email:'demo'+(i+1)+'@example.com',
    amount:1200+i*750,
    status:statuses[i%4],
    date:'2026-11-'+String(10+i).padStart(2,'0')
  }));

  const [rows,setRows]=useStored<Item[]>(page,initial);
  const [query,setQuery]=useState('');
  const [filter,setFilter]=useState('');
  const [editing,setEditing]=useState<Item|null>(null);
  const [deleting,setDeleting]=useState<number|null>(null);
  const [notice,setNotice]=useState('');

  const displayName=(r:Item)=>{
    const index=definition[2].indexOf(r.name);
    return fa && index>=0 ? persianNames[page][index] : r.name;
  };

  const visible=rows.filter(r=>
    (!filter||r.status===filter)&&
    (displayName(r)+' '+r.email).toLowerCase().includes(query.toLowerCase())
  );

  const statusLabel=(s:string)=>fa?({
    Active:'فعال',
    Pending:'در انتظار',
    Completed:'تکمیل‌شده',
    Cancelled:'لغوشده'
  }[s]||s):s;

  function download(){
    const csv=[
      ['ID','Name','Email','Amount','Status','Date'],
      ...visible.map(r=>[r.id,r.name,r.email,r.amount,r.status,r.date])
    ].map(r=>r.map(v=>{
      let s=String(v);
      if (/^[=+@-]/.test(s)) s="'"+s;
      return '"'+s.replace(/"/g,'""')+'"';
    }).join(',')).join('\n');

    const url=URL.createObjectURL(
      new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'})
    );
    const a=document.createElement('a');
    a.href=url;
    a.download=page+'.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return <>
    <div className="nx-heading">
      <div>
        <small>WORKSPACE / {page}</small>
        <h1>{fa?definition[0]:page}</h1>
        <p>{fa?'مدیریت اطلاعات و رکوردها':definition[1]}</p>
      </div>
      <div className="nx-actions">
        <button className="nx-btn" onClick={download}>
          <Download size={15}/>{fa?'خروجی':'Export'}
        </button>
        <button className="nx-btn nx-primary"
          onClick={()=>setEditing({
            id:Date.now(),name:'',email:'',
            amount:0,status:'Active',
            date:new Date().toISOString().slice(0,10)
          })}>
          <Plus size={16}/>{fa?'افزودن':'Add new'}
        </button>
      </div>
    </div>

    <div className="nx-stats">
      {[
        [fa?'کل رکوردها':'Total records',rows.length],
        [fa?'فعال':'Active',rows.filter(r=>r.status==='Active').length],
        [fa?'در انتظار':'Pending',rows.filter(r=>r.status==='Pending').length],
        [fa?'تکمیل‌شده':'Completed',rows.filter(r=>r.status==='Completed').length]
      ].map(([label,value])=>
        <div className="card nx-stat" key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
          <ArrowUpRight size={16}/>
        </div>
      )}
    </div>

    {['Finance','Payments','Campaign','Productivity'].includes(page)&&
      <div className="card nx-chart">
        <h3>{fa?'گزارش آزمایشی':'Demo report'}</h3>
        <ResponsiveContainer width="100%" height={230}>
          <BarChart data={chartData}>
            <CartesianGrid vertical={false} stroke="var(--grid)"/>
            <XAxis dataKey="name"/>
            <YAxis/>
            <Tooltip/>
            <Bar dataKey="income" fill="#19c995" radius={[6,6,0,0]}/>
            <Bar dataKey="expense" fill="#5264f5" radius={[6,6,0,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </div>
    }

    <div className="card nx-table-card">
      <div className="nx-toolbar">
        <label className="nx-search">
          <Search size={16}/>
          <input placeholder={fa?'جستجو...':'Search records...'}
            value={query} onChange={e=>setQuery(e.target.value)}/>
        </label>
        <select value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="">{fa?'همه وضعیت‌ها':'All statuses'}</option>
          {statuses.map(s=><option key={s}>{s}</option>)}
        </select>
      </div>

      {notice&&<p role="status" className="nx-success">{notice}</p>}

      <div className="nx-table-wrap">
        <table className="nx-table">
          <thead><tr>
            <th>#</th>
            <th>{fa?'عنوان':'Name'}</th>
            <th>{fa?'ایمیل':'Email'}</th>
            <th>{fa?'مبلغ':'Amount'}</th>
            <th>{fa?'وضعیت':'Status'}</th>
            <th>{fa?'تاریخ':'Date'}</th>
            <th>{fa?'عملیات':'Actions'}</th>
          </tr></thead>
          <tbody>
            {visible.map((r,i)=><tr key={r.id}>
              <td>{i+1}</td>
              <td><div className="nx-person">
                <span className="nx-avatar">{displayName(r).slice(0,1)}</span>
                <strong>{displayName(r)}</strong>
              </div></td>
              <td>{r.email}</td>
              <td>${r.amount.toLocaleString()}</td>
              <td><span className={'nx-status '+r.status.toLowerCase()}>
                {statusLabel(r.status)}
              </span></td>
              <td>{r.date}</td>
              <td><div className="nx-actions">
                <button className="nx-btn" aria-label="Edit"
                  onClick={()=>setEditing({...r})}><Pencil size={15}/></button>
                <button className="nx-btn nx-delete-icon" aria-label="Delete"
                  onClick={()=>setDeleting(r.id)}><Trash2 size={15}/></button>
              </div></td>
            </tr>)}
          </tbody>
        </table>
        {!visible.length&&<div className="nx-empty">
          {fa?'رکوردی یافت نشد':'No records found'}
        </div>}
      </div>
    </div>

    {editing&&<div className="nx-overlay">
      <form className="nx-modal" onSubmit={e=>{
        e.preventDefault();
        const item={...editing};
        setRows(old=>old.some(r=>r.id===item.id)
          ?old.map(r=>r.id===item.id?item:r)
          :[...old,item]);
        setEditing(null);
        setNotice(fa?'اطلاعات ذخیره شد':'Record saved');
      }}>
        <div className="nx-heading">
          <h2>{fa?'اطلاعات رکورد':'Record details'}</h2>
          <button type="button" onClick={()=>setEditing(null)}><X/></button>
        </div>
        <label>{fa?'عنوان':'Name'}
          <input required value={editing.name}
            onChange={e=>setEditing({...editing,name:e.target.value})}/>
        </label>
        <label>{fa?'ایمیل':'Email'}
          <input type="email" value={editing.email}
            onChange={e=>setEditing({...editing,email:e.target.value})}/>
        </label>
        <label>{fa?'مبلغ':'Amount'}
          <input type="number" min="0" required value={editing.amount}
            onChange={e=>setEditing({...editing,amount:Number(e.target.value)})}/>
        </label>
        <label>{fa?'وضعیت':'Status'}
          <select value={editing.status}
            onChange={e=>setEditing({...editing,status:e.target.value})}>
            {statuses.map(s=><option key={s}>{s}</option>)}
          </select>
        </label>
        <label>{fa?'تاریخ':'Date'}
          <input type="date" required value={editing.date}
            onChange={e=>setEditing({...editing,date:e.target.value})}/>
        </label>
        <button className="nx-btn nx-primary">
          <Check size={16}/>{fa?'ذخیره':'Save'}
        </button>
      </form>
    </div>}

    {deleting!==null&&<Confirm fa={fa}
      onCancel={()=>setDeleting(null)}
      onConfirm={()=>{
        setRows(old=>old.filter(r=>r.id!==deleting));
        setDeleting(null);
        setNotice(fa?'رکورد حذف شد':'Record deleted');
      }}/>}
  </>;
}

function Analytics({fa}:{fa:boolean}){
  return <>
    <h1>{fa?'تجزیه و تحلیل':'Analytics'}</h1>
    <p className="nx-muted">{fa?'آمار و نمودارهای آزمایشی':'Demo analytics overview'}</p>
    <div className="nx-stats">
      {[
        [fa?'بازدید':'Visitors','52,340'],
        [fa?'کاربران فعال':'Active users','12,842'],
        [fa?'نرخ تبدیل':'Conversion','8.4%'],
        [fa?'درآمد':'Revenue','$189,541']
      ].map(([label,value])=><div className="card nx-stat" key={label}>
        <span>{label}</span><strong>{value}</strong>
      </div>)}
    </div>
    <div className="card nx-chart">
      <h3>{fa?'روند درآمد':'Revenue overview'}</h3>
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={chartData}>
          <CartesianGrid stroke="var(--grid)" vertical={false}/>
          <XAxis dataKey="name"/><YAxis/><Tooltip/>
          <Line type="monotone" dataKey="income" stroke="#19d3a0" strokeWidth={3}/>
          <Line type="monotone" dataKey="expense" stroke="#7065ff" strokeWidth={3}/>
        </LineChart>
      </ResponsiveContainer>
    </div>
    <div className="card nx-chart">
      <h3>{fa?'عملکرد ماهانه':'Monthly performance'}</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={chartData}>
          <XAxis dataKey="name"/><YAxis/><Tooltip/>
          <Bar dataKey="income" fill="#20c997" radius={[7,7,0,0]}/>
        </BarChart>
      </ResponsiveContainer>
    </div>
  </>;
}

type Task={id:number;title:string;stage:number;person:string};

function Kanban({fa}:{fa:boolean}){
  const columns=fa
    ?['جدید','در حال انجام','در حال بررسی','تکمیل‌شده']
    :['New','In progress','Review','Completed'];

  const [tasks,setTasks]=useStored<Task[]>('kanban',[
    {id:1,title:'Website redesign',stage:0,person:'Sarah'},
    {id:2,title:'CRM integration',stage:0,person:'Alex'},
    {id:3,title:'Mobile application',stage:1,person:'Emma'},
    {id:4,title:'API development',stage:1,person:'Daniel'},
    {id:5,title:'Design system',stage:2,person:'Sarah'},
    {id:6,title:'Database migration',stage:3,person:'Alex'}
  ]);

  const [name,setName]=useState('');
  const [deleting,setDeleting]=useState<number|null>(null);

  function move(id:number,stage:number){
    setTasks(old=>old.map(t=>t.id===id?{...t,stage}:t));
  }

  return <>
    <div className="nx-heading">
      <h1>{fa?'برد مدیریت وظایف':'Kanban board'}</h1>
      <form className="nx-actions" onSubmit={e=>{
        e.preventDefault();
        if(name.trim()){
          setTasks(old=>[...old,{id:Date.now(),title:name,stage:0,person:'Admin'}]);
          setName('');
        }
      }}>
        <input required value={name} placeholder={fa?'عنوان وظیفه':'Task title'}
          onChange={e=>setName(e.target.value)}/>
        <button className="nx-btn nx-primary"><Plus size={16}/>{fa?'افزودن':'New task'}</button>
      </form>
    </div>
    <div className="nx-kanban">
      {columns.map((column,i)=>
        <section key={i} className={'nx-column column-'+i}
          onDragOver={e=>e.preventDefault()}
          onDrop={e=>{
            e.preventDefault();
            const id=Number(e.dataTransfer.getData('text/plain'));
            move(id,i);
          }}>
          <h3>{column}<span>{tasks.filter(t=>t.stage===i).length}</span></h3>
          {tasks.filter(t=>t.stage===i).map(task=>
            <article className="card nx-task" key={task.id} draggable
              onDragStart={e=>e.dataTransfer.setData('text/plain',String(task.id))}>
              <strong>{task.title}</strong>
              <p>{fa?'پروژه آزمایشی':'Demo project'}</p>
              <div className="nx-person">
                <span className="nx-avatar">{task.person[0]}</span>
                {task.person}
              </div>
              <select aria-label={fa?'مرحله':'Stage'} value={task.stage}
                onChange={e=>move(task.id,Number(e.target.value))}>
                {columns.map((c,j)=><option value={j} key={j}>{c}</option>)}
              </select>
              <button className="nx-btn nx-delete-icon"
                onClick={()=>setDeleting(task.id)}><Trash2 size={14}/></button>
            </article>
          )}
        </section>
      )}
    </div>
    {deleting!==null&&<Confirm fa={fa}
      onCancel={()=>setDeleting(null)}
      onConfirm={()=>{
        setTasks(old=>old.filter(t=>t.id!==deleting));
        setDeleting(null);
      }}/>}
  </>;
}

function MailBox({fa}:{fa:boolean}){
  type Message={id:number;from:string;subject:string;body:string;read:boolean};
  const [messages,setMessages]=useStored<Message[]>('mail',[
    {id:1,from:'sarah@example.com',subject:'Project update',body:'The new dashboard design is ready for review.',read:false},
    {id:2,from:'alex@example.com',subject:'Monthly report',body:'Please review the monthly financial report.',read:false},
    {id:3,from:'team@example.com',subject:'Welcome to Nexa',body:'Welcome to your new workspace.',read:true}
  ]);
  const [selected,setSelected]=useState<number|null>(null);
  const [compose,setCompose]=useState(false);
  const [subject,setSubject]=useState('');
  const [body,setBody]=useState('');
  const [to,setTo]=useState('');
  const [deleting,setDeleting]=useState(false);
  const current=messages.find(m=>m.id===selected);
  return <>
    <div className="nx-heading">
      <h1>{fa?'صندوق پیام‌ها':'Mail'}</h1>
      <button className="nx-btn nx-primary" onClick={()=>setCompose(true)}>
        <Plus size={16}/>{fa?'پیام جدید':'Compose'}
      </button>
    </div>
    <div className="nx-split">
      <section className="card nx-inbox">
        {messages.map(m=><button key={m.id} className="nx-mail-item"
          onClick={()=>{
            setSelected(m.id);
            setMessages(old=>old.map(x=>x.id===m.id?{...x,read:true}:x));
          }}>
          <Mail size={17}/>
          <div><strong>{m.subject}</strong><p>{m.from}</p></div>
          {!m.read&&<span className="nx-unread"/>}
        </button>)}
      </section>
      <section className="card">
        {current?<>
          <h2>{current.subject}</h2>
          <p>{current.from}</p><hr/><p>{current.body}</p>
          <button className="nx-btn nx-delete-icon" onClick={()=>setDeleting(true)}>
            <Trash2 size={15}/>{fa?'حذف':'Delete'}
          </button>
        </>:<div className="nx-empty">{fa?'یک پیام انتخاب کنید':'Select a message'}</div>}
      </section>
    </div>
    {compose&&<div className="nx-overlay">
      <form className="nx-modal" onSubmit={e=>{
        e.preventDefault();
        setMessages(old=>[{
          id:Date.now(),from:to,subject,body,read:true
        },...old]);
        setCompose(false);setTo('');setSubject('');setBody('');
      }}>
        <h2>{fa?'پیام آزمایشی جدید':'New local demo message'}</h2>
        <input type="email" required placeholder="Email" value={to} onChange={e=>setTo(e.target.value)}/>
        <input required placeholder={fa?'موضوع':'Subject'} value={subject} onChange={e=>setSubject(e.target.value)}/>
        <textarea required value={body} onChange={e=>setBody(e.target.value)}/>
        <div className="nx-actions">
          <button className="nx-btn nx-primary"><Send size={15}/>{fa?'ذخیره پیام':'Save message'}</button>
          <button type="button" className="nx-btn" onClick={()=>setCompose(false)}>{fa?'انصراف':'Cancel'}</button>
        </div>
      </form>
    </div>}
    {deleting&&<Confirm fa={fa}
      onCancel={()=>setDeleting(false)}
      onConfirm={()=>{
        setMessages(old=>old.filter(m=>m.id!==selected));
        setSelected(null);setDeleting(false);
      }}/>}
  </>;
}

function Chat({fa}:{fa:boolean}){
  const people=['Sarah Johnson','Alex Morgan','Emma Wilson','Daniel Miller'];
  const [person,setPerson]=useState(people[0]);
  const [text,setText]=useState('');
  const [messages,setMessages]=useStored<Record<string,string[]>>('chat',{});
  return <>
    <h1>{fa?'گفتگوها':'Chat'}</h1>
    <div className="nx-split">
      <section className="card">
        {people.map(p=><button key={p} className="nx-mail-item" onClick={()=>setPerson(p)}>
          <span className="nx-avatar">{p[0]}</span>{p}
        </button>)}
      </section>
      <section className="card">
        <h3>{person}</h3>
        <div className="nx-chat-area">
          <div className="nx-bubble received">{fa?'سلام! چطور می‌توانم کمک کنم؟':'Hello! How can I help you?'}</div>
          {(messages[person]||[]).map((m,i)=><div key={i} className="nx-bubble sent">{m}</div>)}
        </div>
        <form className="nx-actions" onSubmit={e=>{
          e.preventDefault();
          if(!text.trim())return;
          setMessages(old=>({...old,[person]:[...(old[person]||[]),text]}));
          setText('');
        }}>
          <input value={text} onChange={e=>setText(e.target.value)} placeholder={fa?'پیام بنویسید...':'Type a message...'} required/>
          <button className="nx-btn nx-primary"><Send size={16}/></button>
        </form>
      </section>
    </div>
  </>;
}

function Calendar({fa}:{fa:boolean}){
  const [month,setMonth]=useState(new Date());
  const [events,setEvents]=useStored<Record<string,string[]>>('events',{});
  const [date,setDate]=useState('');
  const [title,setTitle]=useState('');
  const year=month.getFullYear(),m=month.getMonth();
  const days=new Date(year,m+1,0).getDate();
  const offset=new Date(year,m,1).getDay();
  return <>
    <div className="nx-heading">
      <h1>{fa?'تقویم':'Calendar'}</h1>
      <div className="nx-actions">
        <button className="nx-btn" onClick={()=>setMonth(new Date(year,m-1,1))}><ChevronLeft size={16}/></button>
        <strong>{month.toLocaleDateString(fa?'fa-IR-u-ca-gregory':'en-US',{month:'long',year:'numeric'})}</strong>
        <button className="nx-btn" onClick={()=>setMonth(new Date(year,m+1,1))}><ChevronRight size={16}/></button>
      </div>
    </div>
    <div className="card nx-calendar">
      {(fa?['ی','د','س','چ','پ','ج','ش']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']).map((d,i)=><strong key={i}>{d}</strong>)}
      {Array.from({length:offset},(_,i)=><div key={'empty'+i}/>)}
      {Array.from({length:days},(_,i)=>{
        const key=year+'-'+String(m+1).padStart(2,'0')+'-'+String(i+1).padStart(2,'0');
        return <button className="nx-day" key={key} onClick={()=>setDate(key)}>
          <strong>{i+1}</strong>
          {(events[key]||[]).map((event,j)=><span className="nx-event" key={j}>{event}</span>)}
        </button>;
      })}
    </div>
    {date&&<div className="nx-overlay">
      <form className="nx-modal" onSubmit={e=>{
        e.preventDefault();
        setEvents(old=>({...old,[date]:[...(old[date]||[]),title]}));
        setTitle('');setDate('');
      }}>
        <h2>{fa?'رویداد جدید':'New event'}</h2>
        <p>{date}</p>
        <input required value={title} onChange={e=>setTitle(e.target.value)} placeholder={fa?'عنوان رویداد':'Event title'}/>
        <div className="nx-actions">
          <button className="nx-btn nx-primary">{fa?'ذخیره':'Save'}</button>
          <button type="button" className="nx-btn" onClick={()=>setDate('')}>{fa?'انصراف':'Cancel'}</button>
        </div>
      </form>
    </div>}
  </>;
}

function Roles({fa}:{fa:boolean}){
  const roles=['Administrator','Manager','Editor','Viewer'];
  const permissions=['Create','Read','Update','Delete','Export','Manage users'];
  const [matrix,setMatrix]=useStored<Record<string,boolean>>('permissions',{});
  return <>
    <h1>{fa?'نقش‌ها و دسترسی‌ها':'Roles & Permissions'}</h1>
    <p className="nx-muted">{fa?'تنظیمات نمایشی سطح دسترسی':'Demo permission settings — not server-enforced'}</p>
    <section className="card nx-table-wrap">
      <table className="nx-table">
        <thead><tr><th>{fa?'دسترسی':'Permission'}</th>
          {roles.map(r=><th key={r}>{r}</th>)}
        </tr></thead>
        <tbody>{permissions.map(p=><tr key={p}><td>{p}</td>
          {roles.map(r=><td key={r}>
            <input type="checkbox" checked={matrix[r+p]??(r==='Administrator'||p==='Read')}
              onChange={e=>setMatrix(old=>({...old,[r+p]:e.target.checked}))}/>
          </td>)}
        </tr>)}</tbody>
      </table>
    </section>
  </>;
}

function Profile({fa,theme,toggleTheme,page}:Props){
  const [profile,setProfile]=useStored('profile',{
    name:'Administrator',email:'admin@nexa.local',
    bio:'Nexa Workspace Administrator',notifications:true
  });
  const [notice,setNotice]=useState(false);
  return <>
    <h1>{fa?(page==='User Profile'?'پروفایل کاربری':'تنظیمات کاربری'):page}</h1>
    <form className="card nx-profile" onSubmit={e=>{e.preventDefault();setNotice(true)}}>
      <div className="nx-profile-avatar">{profile.name[0]||'A'}</div>
      <label>{fa?'نام':'Name'}<input required value={profile.name}
        onChange={e=>{setNotice(false);setProfile({...profile,name:e.target.value})}}/></label>
      <label>{fa?'ایمیل':'Email'}<input required type="email" value={profile.email}
        onChange={e=>{setNotice(false);setProfile({...profile,email:e.target.value})}}/></label>
      <label>{fa?'درباره من':'Biography'}<textarea value={profile.bio}
        onChange={e=>setProfile({...profile,bio:e.target.value})}/></label>
      <label className="nx-actions">
        <input type="checkbox" checked={profile.notifications}
          onChange={e=>setProfile({...profile,notifications:e.target.checked})}/>
        {fa?'اعلان‌ها':'Notifications preference'}
      </label>
      <button type="button" className="nx-btn" onClick={toggleTheme}>
        {theme==='dark'?(fa?'حالت روز':'Light mode'):(fa?'حالت شب':'Dark mode')}
      </button>
      <button className="nx-btn nx-primary">{fa?'ذخیره':'Save changes'}</button>
      {notice&&<p className="nx-success">{fa?'تنظیمات ذخیره شد':'Settings saved'}</p>}
    </form>
  </>;
}

function Pricing({fa}:{fa:boolean}){
      return <PremiumPricing fa={fa}/>;
    }

function FAQ({fa}:{fa:boolean}){
      return <ModernFAQ fa={fa}/>;
    }

function Landing({fa}:{fa:boolean}){
      return <CinematicLanding fa={fa}/>;
    }

export default function ExtraPages(props:Props){
  const {page,fa}=props;
  let content:React.ReactNode;
  if(config[page])content=<Records key={page} page={page} fa={fa}/>;
  else switch(page){
    case 'Analytics':content=<Analytics fa={fa}/>;break;
    case 'Kanban':content=<Kanban fa={fa}/>;break;
    case 'Mail':content=<MailBox fa={fa}/>;break;
    case 'Chat':content=<Chat fa={fa}/>;break;
    case 'Calendar':content=<Calendar fa={fa}/>;break;
    case 'Roles & Permissions':content=<ModernRoles fa={fa}/>;break;
    case 'User Settings':content=<ModernSettings {...props}/>;break;
    case 'User Profile':content=<ModernProfile fa={fa}/>;break;
    case 'Pricing':content=<Pricing fa={fa}/>;break;
    case 'FAQ':content=<FAQ fa={fa}/>;break;
    case 'Landing Page':content=<Landing fa={fa}/>;break;
    default:content=<div className="card">{page}</div>;
  }
  return <main className="nx-page" dir={fa?'rtl':'ltr'}>{content}</main>;
}
