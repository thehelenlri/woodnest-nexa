import { useState, useEffect } from 'react';
import {
  CalendarDays, Calendar, Plus, ChevronLeft,
  ChevronRight, Clock, MapPin, Users,
  Search, X, Check, Download, Copy,
  Trash2, Edit3, CalendarCheck, ListTodo,
  Briefcase, User, Wrench, Megaphone,
  AlertTriangle, ArrowUpRight
} from 'lucide-react';

import './admin-calendar.css';

type Props = {
  fa?: boolean;
  theme?: string;
};

type View = 'month' | 'week' | 'day';

type Category =
  'reservations' | 'meetings' |
  'maintenance' | 'marketing' | 'personal';

type EventItem = {
  id: string;
  title: string;
  date: string;
  start: string;
  end: string;
  category: Category;
  location: string;
  members: string;
  description: string;
};

const categories = [
  {
    id:'reservations',
    en:'Reservations',
    fa:'رزرو اقامتگاه',
    color:'#65c9a3',
    icon:CalendarCheck
  },
  {
    id:'meetings',
    en:'Team meetings',
    fa:'جلسات تیمی',
    color:'#83a7e9',
    icon:Users
  },
  {
    id:'maintenance',
    en:'Maintenance',
    fa:'تعمیرات و نگهداری',
    color:'#d9ba7b',
    icon:Wrench
  },
  {
    id:'marketing',
    en:'Marketing',
    fa:'بازاریابی',
    color:'#b49add',
    icon:Megaphone
  },
  {
    id:'personal',
    en:'Personal',
    fa:'شخصی',
    color:'#e099aa',
    icon:User
  }
] as const;

function uid(){
  return Date.now().toString(36)+
    Math.random().toString(36).slice(2,8);
}

function dateKey(d:Date){

  return [
    d.getFullYear(),
    String(d.getMonth()+1).padStart(2,'0'),
    String(d.getDate()).padStart(2,'0')
  ].join('-');

}

function parseDate(value:string){
  return new Date(value+'T12:00:00');
}

function addDays(date:Date,n:number){

  const result=new Date(date);

  result.setDate(result.getDate()+n);

  return result;

}

function weekStart(date:Date){

  return addDays(
    date,-((date.getDay()+6)%7)
  );

}

function monthDays(date:Date){

  const first=new Date(
    date.getFullYear(),
    date.getMonth(),1,12
  );

  const start=weekStart(first);

  return Array.from(
    {length:42},
    (_,i)=>addDays(start,i)
  );

}

function minutes(value:string){

  const [h,m]=value.split(':').map(Number);

  return h*60+m;

}

function timeString(value:number){

  const h=Math.floor(value/60);
  const m=value%60;

  return String(h).padStart(2,'0')+
    ':'+String(m).padStart(2,'0');

}

function makeEvent(
  title:string,
  day:number,
  start:string,
  end:string,
  category:Category,
  location:string
):EventItem{

  return {
    id:uid(),
    title,
    date:dateKey(addDays(weekStart(new Date()),day)),
    start,end,category,location,
    members:'WoodNest Team',
    description:'Sample workspace event'
  };

}

function initialEvents():EventItem[]{

  return [
    makeEvent(
      'Spruce Hill check-in',
      0,'09:00','10:30',
      'reservations','Spruce Hill Lodge'
    ),
    makeEvent(
      'Weekly planning',
      0,'11:00','12:30',
      'meetings','Nexa Office'
    ),
    makeEvent(
      'WoodNest team meeting',
      1,'10:00','11:30',
      'meetings','Meeting room'
    ),
    makeEvent(
      'Winter campaign review',
      1,'13:00','14:30',
      'marketing','Marketing studio'
    ),
    makeEvent(
      'Maple Cottage inspection',
      2,'09:30','11:30',
      'maintenance','Maple Cottage'
    ),
    makeEvent(
      'Alpine reservation',
      2,'13:00','14:00',
      'reservations','Alpine Hideaway'
    ),
    makeEvent(
      'Content planning',
      3,'08:30','10:30',
      'marketing','Nexa Office'
    ),
    makeEvent(
      'Supplier meeting',
      3,'12:00','13:00',
      'meetings','Main office'
    ),
    makeEvent(
      'Silent Lake check-in',
      4,'10:00','12:00',
      'reservations','Silent Lake Retreat'
    ),
    makeEvent(
      'Cabin maintenance',
      4,'14:00','16:00',
      'maintenance','Evergreen Pine Lodge'
    ),
    makeEvent(
      'Weekend retreat',
      5,'09:00','11:30',
      'personal','WoodNest'
    ),
    makeEvent(
      'Guest check-out',
      6,'10:00','11:00',
      'reservations','Golden Meadow Cabin'
    )
  ];

}

function loadEvents():EventItem[]{

  try{

    const value=JSON.parse(
      localStorage.getItem('nexa-calendar-v1')||'null'
    );

    return Array.isArray(value)
      ?value:initialEvents();

  }catch{

    return initialEvents();

  }

}

function blankEvent(
  date:string,
  start='09:00'
):EventItem{

  return {
    id:uid(),
    title:'',
    date,
    start,
    end:timeString(
      Math.min(1439,minutes(start)+60)
    ),
    category:'meetings',
    location:'',
    members:'',
    description:''
  };

}

export default function AdminCalendar({
  fa=false,theme='dark'
}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  const [events,setEvents]=useState(loadEvents);

  const [selectedDate,setSelectedDate]=useState(
    dateKey(new Date())
  );

  const [miniDate,setMiniDate]=useState(
    dateKey(new Date())
  );

  const [view,setView]=useState<View>('week');

  const [enabled,setEnabled]=useState<Category[]>(
    categories.map(c=>c.id)
  );

  const [query,setQuery]=useState('');

  const [modal,setModal]=useState('');

  const [selectedId,setSelectedId]=useState('');

  const [draft,setDraft]=useState<EventItem>(
    ()=>blankEvent(dateKey(new Date()))
  );

  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');

  const [now,setNow]=useState(new Date());

  const [dragId,setDragId]=useState('');
  const [dragTarget,setDragTarget]=useState('');

  useEffect(()=>{

    try{

      localStorage.setItem(
        'nexa-calendar-v1',
        JSON.stringify(events)
      );

    }catch{

      setNotice(tr(
        'Unable to save calendar data.',
        'ذخیره اطلاعات تقویم ناموفق بود.'
      ));

    }

  },[events]);

  useEffect(()=>{

    const timer=window.setInterval(
      ()=>setNow(new Date()),60000
    );

    return ()=>window.clearInterval(timer);

  },[]);

  useEffect(()=>{

    if(!notice)return;

    const timer=window.setTimeout(
      ()=>setNotice(''),3500
    );

    return ()=>window.clearTimeout(timer);

  },[notice]);

  useEffect(()=>{

    const handler=(e:KeyboardEvent)=>{

      if(e.key==='Escape'){
        setModal('');
      }

    };

    window.addEventListener('keydown',handler);

    return ()=>window.removeEventListener(
      'keydown',handler
    );

  },[]);

  const today=dateKey(now);

  const current=parseDate(selectedDate);

  const miniCurrent=parseDate(miniDate);

  const locale=fa?'fa-IR-u-ca-gregory':'en-US';

  const monthTitle=(d:Date)=>
    new Intl.DateTimeFormat(locale,{
      month:'long',
      year:'numeric'
    }).format(d);

  const weekday=(d:Date,short=false)=>
    new Intl.DateTimeFormat(locale,{
      weekday:short?'short':'long'
    }).format(d);

  const prettyDate=(date:string)=>
    new Intl.DateTimeFormat(locale,{
      weekday:'long',
      month:'long',
      day:'numeric',
      year:'numeric'
    }).format(parseDate(date));

  const getCategory=(id:Category)=>
    categories.find(c=>c.id===id)||categories[0];

  const categoryLabel=(id:Category)=>{

    const item=getCategory(id);

    return fa?item.fa:item.en;

  };

  const visibleEvents=events.filter(event=>

    enabled.includes(event.category)
    &&
    [
      event.title,
      event.location,
      event.members,
      event.description,
      categoryLabel(event.category)
    ].join(' ').toLowerCase()
      .includes(query.trim().toLowerCase())

  );

  const upcoming=visibleEvents.filter(e=>
    parseDate(e.date).getTime()>=
      parseDate(today).getTime()
    &&
    new Date(e.date+'T'+e.end+':00')>=now
  ).sort((a,b)=>
    (a.date+a.start).localeCompare(b.date+b.start)
  );

  const selected=events.find(
    e=>e.id===selectedId
  );

  const days=view==='day'
    ?[current]
    :Array.from(
      {length:7},
      (_,i)=>addDays(weekStart(current),i)
    );

  const monthGrid=monthDays(current);

  const miniGrid=monthDays(miniCurrent);

  const calendarEvents=view==='month'
    ?visibleEvents.filter(e=>
      e.date.slice(0,7)===selectedDate.slice(0,7)
    )
    :visibleEvents.filter(e=>
      days.some(d=>dateKey(d)===e.date)
    );

  const hours=Array.from(
    {length:24},
    (_,i)=>i
  );

  const rowHeight=64;

  const timelineHeight=24*rowHeight;

  function chooseDate(date:string){

    setSelectedDate(date);
    setMiniDate(date);

  }

  function navigate(direction:number){

    if(view==='month'){

      const next=new Date(
        current.getFullYear(),
        current.getMonth()+direction,1,12
      );

      chooseDate(dateKey(next));

    }else{

      chooseDate(dateKey(addDays(
        current,
        direction*(view==='week'?7:1)
      )));

    }

  }

  function navigateMini(direction:number){

    setMiniDate(dateKey(new Date(
      miniCurrent.getFullYear(),
      miniCurrent.getMonth()+direction,
      1,12
    )));

  }

  function toggleCategory(id:Category){

    setEnabled(old=>
      old.includes(id)
        ?old.filter(v=>v!==id)
        :[...old,id]
    );

  }

  function openNew(date=selectedDate,start='09:00'){

    setDraft(blankEvent(date,start));
    setError('');
    setModal('form');

  }

  function openDetails(event:EventItem){

    setSelectedId(event.id);
    setModal('details');

  }

  function editEvent(event:EventItem){

    setDraft({...event});
    setError('');
    setModal('form');

  }

  function duplicateEvent(event:EventItem){

    setDraft({
      ...event,
      id:uid(),
      title:event.title+tr(' (Copy)',' (کپی)')
    });

    setError('');
    setModal('form');

  }

  function saveEvent(){

    if(
      !draft.title.trim()||
      !draft.date||
      !draft.start||
      !draft.end||
      !Number.isFinite(minutes(draft.start))||
      !Number.isFinite(minutes(draft.end))||
      minutes(draft.end)<=minutes(draft.start)
    ){

      setError(tr(
        'Enter a title and a valid time range.',
        'عنوان و بازه زمانی معتبر وارد کنید.'
      ));

      return;

    }

    const record={
      ...draft,
      title:draft.title.trim()
    };

    setEvents(old=>
      old.some(e=>e.id===record.id)
        ?old.map(e=>e.id===record.id?record:e)
        :[...old,record]
    );

    setEnabled(old=>
      old.includes(record.category)
        ?old:[...old,record.category]
    );

    chooseDate(record.date);

    setQuery('');
    setModal('');

    setNotice(tr(
      'Event saved successfully',
      'رویداد با موفقیت ذخیره شد'
    ));

  }

  function deleteEvent(){

    setEvents(old=>old.filter(
      e=>e.id!==selectedId
    ));

    setModal('');

    setNotice(tr(
      'Event deleted',
      'رویداد حذف شد'
    ));

  }

  function moveEvent(
    id:string,
    date:string,
    start?:number
  ){

    const event=events.find(e=>e.id===id);

    if(!event)return;

    const duration=
      minutes(event.end)-minutes(event.start);

    let nextStart=event.start;
    let nextEnd=event.end;

    if(start!==undefined){

      const adjusted=Math.max(
        0,Math.min(
          1439-duration,start
        )
      );

      nextStart=timeString(adjusted);
      nextEnd=timeString(adjusted+duration);

    }

    setEvents(old=>old.map(e=>
      e.id===id
        ?{
          ...e,
          date,
          start:nextStart,
          end:nextEnd
        }
        :e
    ));

    setDragId('');
    setDragTarget('');

    setNotice(tr(
      'Event rescheduled',
      'زمان رویداد تغییر کرد'
    ));

  }

  function exportCalendar(items:EventItem[]){

    const esc=(value:string)=>value
      .replace(/\\/g,'\\\\')
      .replace(/\r?\n/g,'\\n')
      .replace(/,/g,'\\,')
      .replace(/;/g,'\\;');

    const stamp=new Date().toISOString()
      .replace(/[-:]/g,'')
      .replace(/\.\d+Z$/,'Z');

    const lines=[
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Nexa//Calendar//EN',
      'CALSCALE:GREGORIAN'
    ];

    for(const item of items){

      const date=item.date.replace(/-/g,'');

      lines.push(
        'BEGIN:VEVENT',
        'UID:'+item.id+'@nexa.local',
        'DTSTAMP:'+stamp,
        'DTSTART:'+date+'T'+
          item.start.replace(':','')+'00',
        'DTEND:'+date+'T'+
          item.end.replace(':','')+'00',
        'SUMMARY:'+esc(item.title),
        'LOCATION:'+esc(item.location),
        'DESCRIPTION:'+esc(
          item.description+
          (item.members?'\nMembers: '+item.members:'')
        ),
        'CATEGORIES:'+esc(item.category),
        'END:VEVENT'
      );

    }

    lines.push('END:VCALENDAR');

    const encoder=new TextEncoder();

    const fold=(line:string)=>{

      let result='';
      let size=0;

      for(const char of line){

        const length=encoder.encode(char).length;

        if(size+length>75){
          result+='\r\n ';
          size=1;
        }

        result+=char;
        size+=length;

      }

      return result;

    };

    const content=
      lines.map(fold).join('\r\n')+'\r\n';

    const url=URL.createObjectURL(
      new Blob([content],{
        type:'text/calendar;charset=utf-8'
      })
    );

    const link=document.createElement('a');

    link.href=url;
    link.download='nexa-calendar.ics';
    link.click();

    window.setTimeout(
      ()=>URL.revokeObjectURL(url),1000
    );

    setNotice(tr(
      'Calendar exported',
      'فایل تقویم آماده شد'
    ));

  }

  function dayEvents(date:string){

    return visibleEvents.filter(
      e=>e.date===date
    ).sort((a,b)=>
      a.start.localeCompare(b.start)
    );

  }

  function layoutDay(date:string){

    const items=dayEvents(date);

    const lanes:EventItem[][]=[];

    const positioned=items.map(event=>{

      let lane=lanes.findIndex(list=>
        minutes(list[list.length-1].end)<=
          minutes(event.start)
      );

      if(lane===-1){

        lane=lanes.length;
        lanes.push([]);

      }

      lanes[lane].push(event);

      return {event,lane};

    });

    return positioned.map(item=>({
      ...item,
      lanes:Math.max(1,lanes.length)
    }));

  }

  const currentMinute=
    now.getHours()*60+now.getMinutes();

  const stats=[
    {
      label:tr('Today events','رویدادهای امروز'),
      value:events.filter(e=>e.date===today).length,
      icon:CalendarDays,
      color:'#65c9a3'
    },
    {
      label:tr('Upcoming','رویدادهای پیش رو'),
      value:upcoming.length,
      icon:Clock,
      color:'#83a7e9'
    },
    {
      label:tr('Reservations','رزروها'),
      value:calendarEvents.filter(
        e=>e.category==='reservations'
      ).length,
      icon:CalendarCheck,
      color:'#d9ba7b'
    },
    {
      label:tr('Scheduled hours','ساعات برنامه ریزی'),
      value:(
        calendarEvents.reduce(
          (sum,e)=>sum+
            minutes(e.end)-minutes(e.start),
          0
        )/60
      ).toFixed(1)+'h',
      icon:ListTodo,
      color:'#b49add'
    }
  ];

  return <div
    className={'cl-page cl-theme-'+theme}
    dir={fa?'rtl':'ltr'}>

    <header className="cl-heading">

      <div>

        <span className="cl-eyebrow">

          <CalendarDays size={16}/>

          NEXA / PLANNING STUDIO

        </span>

        <h1>{tr('Calendar','تقویم و برنامه ریزی')}</h1>

        <p>{tr(
          'Organize your schedule, meetings and reservations.',
          'مدیریت برنامه ها، جلسات و رزرو اقامتگاه ها.'
        )}</p>

      </div>

      <div className="cl-actions">

        <button className="cl-btn"
          onClick={()=>exportCalendar(visibleEvents)}>

          <Download size={16}/>
          {tr('Export calendar','خروجی تقویم')}

        </button>

        <button className="cl-primary"
          onClick={()=>openNew()}>

          <Plus size={18}/>
          {tr('Add event','رویداد جدید')}

        </button>

      </div>

    </header>

    <div className="cl-stats">

      {stats.map(item=>{

        const Icon=item.icon;

        return <article
          className="cl-card cl-stat"
          key={item.label}>

          <span className="cl-stat-icon"
            style={{color:item.color}}>

            <Icon size={21}/>

          </span>

          <div>

            <small>{item.label}</small>
            <strong>{item.value}</strong>

          </div>

        </article>;

      })}

    </div>

    <div className="cl-workspace">

      <aside className="cl-sidebar">

        <section className="cl-card cl-mini">

          <div className="cl-profile">

            <span className="cl-avatar">N</span>

            <div>
              <strong>Nexa Workspace</strong>
              <small>WoodNest Administration</small>
            </div>

            <CalendarDays size={17}/>

          </div>

          <div className="cl-section-head">

            <h3>{monthTitle(miniCurrent)}</h3>

            <div className="cl-actions">

              <button className="cl-icon"
                aria-label="Previous month"
                onClick={()=>navigateMini(-1)}>

                <ChevronLeft size={16}/>

              </button>

              <button className="cl-icon"
                aria-label="Next month"
                onClick={()=>navigateMini(1)}>

                <ChevronRight size={16}/>

              </button>

            </div>

          </div>

          <div className="cl-mini-grid">

            {Array.from({length:7},(_,i)=>

              <span
                className="cl-mini-weekday"
                key={'weekday-'+i}>

                {weekday(new Date(2026,0,5+i),true)}

              </span>

            )}

            {miniGrid.map(day=>{

              const key=dateKey(day);

              const count=events.filter(
                e=>e.date===key
              ).length;

              return <button
                key={key}
                title={prettyDate(key)}
                className={[
                  'cl-mini-day',
                  day.getMonth()!==miniCurrent.getMonth()
                    ?'outside':'',
                  key===selectedDate?'selected':'',
                  key===today?'today':''
                ].join(' ')}
                onClick={()=>chooseDate(key)}>

                {day.getDate()}

                {count>0&&<i/>}

              </button>;

            })}

          </div>

        </section>

        <section className="cl-card cl-next">

          <div className="cl-next-label">

            <Clock size={15}/>

            {tr('UP NEXT','رویداد بعدی')}

          </div>

          {upcoming[0]?

            <>

              <div className="cl-next-art">

                <div className="cl-art-ring"/>
                <div className="cl-art-ring second"/>

                <span>

                  <CalendarCheck
                    size={47}
                    strokeWidth={1.3}/>

                </span>

              </div>

              <small>{prettyDate(upcoming[0].date)}</small>

              <h3>{upcoming[0].title}</h3>

              <span className="cl-next-time">

                <Clock size={14}/>

                {upcoming[0].start}
                {' - '}
                {upcoming[0].end}

              </span>

              <button className="cl-primary"
                onClick={()=>openDetails(upcoming[0])}>

                {tr('View details','مشاهده جزئیات')}
                <ArrowUpRight size={15}/>

              </button>

            </>

            :

            <div className="cl-empty">

              <CalendarCheck size={28}/>

              {tr(
                'No upcoming events',
                'رویدادی در پیش نیست'
              )}

            </div>

          }

        </section>

        <section className="cl-card">

          <div className="cl-section-head">

            <h3>{tr('My calendars','تقویم های من')}</h3>

            <button className="cl-icon"
              aria-label="Enable all categories"
              onClick={()=>setEnabled(
                categories.map(c=>c.id)
              )}>

              <Check size={15}/>

            </button>

          </div>

          <div className="cl-categories">

            {categories.map(category=>

              <label key={category.id}>

                <input type="checkbox"
                  checked={enabled.includes(category.id)}
                  style={{accentColor:category.color}}
                  onChange={()=>toggleCategory(category.id)}/>

                <span className="cl-dot"
                  style={{background:category.color}}/>

                <span>

                  {fa?category.fa:category.en}

                </span>

                <small>

                  {events.filter(
                    e=>e.category===category.id
                  ).length}

                </small>

              </label>

            )}

          </div>

        </section>

        <section className="cl-card">

          <h3>{tr(
            'Category distribution',
            'توزیع دسته بندی ها'
          )}</h3>

          <div className="cl-category-meters">

            {categories.map(c=>{

              const count=events.filter(
                e=>e.category===c.id
              ).length;

              return <div key={c.id}>

                <div>

                  <span>

                    <i style={{background:c.color}}/>

                    {fa?c.fa:c.en}

                  </span>

                  <small>{count}</small>

                </div>

                <div className="cl-meter">

                  <i style={{
                    background:c.color,
                    width:count/Math.max(1,events.length)*100+'%'
                  }}/>

                </div>

              </div>;

            })}

          </div>

        </section>

      </aside>

      <main className="cl-card cl-main">

        <div className="cl-calendar-toolbar">

          <div>

            <h2>{monthTitle(current)}</h2>

            <small>

              {calendarEvents.length}
              {' '}
              {tr('scheduled events','رویداد برنامه ریزی شده')}

            </small>

          </div>

          <div className="cl-view-switch">

            {([
              ['month',tr('Month','ماه')],
              ['week',tr('Week','هفته')],
              ['day',tr('Day','روز')]
            ] as const).map(([id,label])=>

              <button
                key={id}
                className={view===id?'active':''}
                aria-pressed={view===id}
                onClick={()=>setView(id)}>

                {label}

              </button>

            )}

          </div>

          <div className="cl-actions">

            <button className="cl-icon"
              aria-label="Previous period"
              onClick={()=>navigate(-1)}>

              <ChevronLeft size={17}/>

            </button>

            <button className="cl-btn"
              onClick={()=>chooseDate(today)}>

              {tr('Today','امروز')}

            </button>

            <button className="cl-icon"
              aria-label="Next period"
              onClick={()=>navigate(1)}>

              <ChevronRight size={17}/>

            </button>

          </div>

        </div>

        <div className="cl-calendar-search">

          <Search size={16}/>

          <input
            value={query}
            placeholder={tr(
              'Search events, locations or members...',
              'جستجوی رویداد، مکان یا اعضا...'
            )}
            onChange={e=>setQuery(e.target.value)}/>

          {query&&

            <button className="cl-icon"
              aria-label="Clear search"
              onClick={()=>setQuery('')}>

              <X size={15}/>

            </button>

          }

        </div>

        {view==='month'?

          <div className="cl-month-scroll">

            <div className="cl-month-weekdays">

              {Array.from({length:7},(_,i)=>

                <div key={i}>

                  {weekday(
                    new Date(2026,0,5+i),true
                  )}

                </div>

              )}

            </div>

            <div className="cl-month-grid">

              {monthGrid.map(day=>{

                const key=dateKey(day);

                return <div
                  key={key}
                  className={[
                    'cl-month-cell',
                    day.getMonth()!==current.getMonth()
                      ?'outside':'',
                    key===today?'today':'',
                    key===selectedDate?'selected':'',
                    dragTarget===key?'drag-target':''
                  ].join(' ')}
                  onDragOver={e=>{

                    e.preventDefault();
                    setDragTarget(key);

                  }}
                  onDragLeave={()=>setDragTarget('')}
                  onDrop={e=>{

                    e.preventDefault();

                    moveEvent(
                      e.dataTransfer.getData('text/plain')
                        ||dragId,
                      key
                    );

                  }}>

                  <div className="cl-month-cell-head">

                    <button
                      className="cl-day-number"
                      onClick={()=>{

                        chooseDate(key);
                        setView('day');

                      }}>

                      {day.getDate()}

                    </button>

                    <button className="cl-icon"
                      aria-label="Add event"
                      onClick={()=>openNew(key)}>

                      <Plus size={13}/>

                    </button>

                  </div>

                  {dayEvents(key).slice(0,3).map(event=>{

                    const c=getCategory(event.category);

                    return <button
                      draggable
                      key={event.id}
                      className="cl-month-event"
                      style={{
                        background:c.color+'24',
                        borderColor:c.color+'66'
                      }}
                      onDragStart={e=>{

                        setDragId(event.id);

                        e.dataTransfer.setData(
                          'text/plain',event.id
                        );

                        e.dataTransfer.effectAllowed='move';

                      }}
                      onDragEnd={()=>{

                        setDragId('');
                        setDragTarget('');

                      }}
                      onClick={()=>openDetails(event)}>

                      <i style={{background:c.color}}/>

                      <span>

                        {event.start} {event.title}

                      </span>

                    </button>;

                  })}

                  {dayEvents(key).length>3&&

                    <button className="cl-more"
                      onClick={()=>{

                        chooseDate(key);
                        setView('day');

                      }}>

                      +{dayEvents(key).length-3}
                      {' '}
                      {tr('more','بیشتر')}

                    </button>

                  }

                </div>;

              })}

            </div>

          </div>

          :

          <div className="cl-timeline-scroll">

            <div
              className={
                'cl-timeline '+(view==='day'?'single':'')
              }
              style={{
                gridTemplateColumns:
                  '56px repeat('+days.length+',minmax(0,1fr))'
              }}>

              <div className="cl-time-corner">

                <Calendar size={18}/>

              </div>

              {days.map(day=>{

                const key=dateKey(day);

                return <button
                  key={key}
                  className={[
                    'cl-day-header',
                    key===selectedDate?'selected':'',
                    key===today?'today':''
                  ].join(' ')}
                  onClick={()=>chooseDate(key)}>

                  <small>{weekday(day,true)}</small>

                  <strong>{day.getDate()}</strong>

                  <span>

                    {dayEvents(key).length}
                    {' '}
                    {tr('events','رویداد')}

                  </span>

                </button>;

              })}

              <div className="cl-time-axis"
                style={{height:timelineHeight}}>

                {hours.map(hour=>

                  <div
                    key={hour}
                    style={{height:rowHeight}}>

                    {timeString(hour*60)}

                  </div>

                )}

              </div>

              {days.map(day=>{

                const key=dateKey(day);

                return <div
                  key={key}
                  className={[
                    'cl-day-column',
                    key===today?'today':'',
                    dragTarget===key?'drag-target':''
                  ].join(' ')}
                  style={{height:timelineHeight}}
                  onDragOver={e=>{

                    e.preventDefault();
                    setDragTarget(key);

                  }}
                  onDragLeave={()=>setDragTarget('')}
                  onDrop={e=>{

                    e.preventDefault();

                    const rect=
                      e.currentTarget.getBoundingClientRect();

                    const y=e.clientY-rect.top;

                    const time=Math.round(
                      y/rowHeight*60/15
                    )*15;

                    moveEvent(
                      e.dataTransfer.getData('text/plain')
                        ||dragId,
                      key,
                      time
                    );

                  }}>

                  {hours.map(hour=>

                    <button
                      className="cl-hour-slot"
                      key={hour}
                      aria-label={
                        'Add event '+key+' '+timeString(hour*60)
                      }
                      style={{height:rowHeight}}
                      onClick={()=>openNew(
                        key,timeString(hour*60)
                      )}>

                      <Plus size={15}/>

                    </button>

                  )}

                  {layoutDay(key).map(item=>{

                    const event=item.event;

                    const c=getCategory(event.category);

                    const top=
                      minutes(event.start)/60*rowHeight;

                    const height=
                      (
                        minutes(event.end)-
                        minutes(event.start)
                      )/60*rowHeight;

                    return <button
                      draggable
                      key={event.id}
                      className="cl-event-block"
                      title={
                        event.title+' / '+
                        event.start+' - '+event.end
                      }
                      style={{
                        top:top+2,
                        height:Math.max(14,height-4),
                        insetInlineStart:
                          item.lane/item.lanes*100+'%',
                        width:100/item.lanes+'%',
                        background:c.color+'30',
                        borderColor:c.color+'80'
                      }}
                      onDragStart={e=>{

                        setDragId(event.id);

                        e.dataTransfer.setData(
                          'text/plain',event.id
                        );

                        e.dataTransfer.effectAllowed='move';

                      }}
                      onDragEnd={()=>{

                        setDragId('');
                        setDragTarget('');

                      }}
                      onClick={()=>openDetails(event)}>

                      <strong>{event.title}</strong>

                      {height>36&&

                        <small>
                          {event.start} - {event.end}
                        </small>

                      }

                      {height>65&&event.location&&

                        <span className="cl-event-location">

                          <MapPin size={10}/>

                          {event.location}

                        </span>

                      }

                      {height>90&&event.members&&

                        <span className="cl-event-members">

                          {event.members.split(',')
                            .filter(v=>v.trim())
                            .slice(0,3)
                            .map((name,i)=>

                              <i key={i}>

                                {name.trim()[0]}

                              </i>

                            )}

                        </span>

                      }

                    </button>;

                  })}

                  {key===today&&

                    <div
                      className="cl-now-line"
                      style={{
                        top:currentMinute/60*rowHeight
                      }}>

                      <i/>

                    </div>

                  }

                </div>;

              })}

            </div>

          </div>

        }

        <footer className="cl-calendar-footer">

          <span>

            <i/>

            {tr(
              'Local calendar workspace',
              'تقویم محلی'
            )}

          </span>

          <small>

            {tr(
              'Click an empty slot to add an event. Drag events to reschedule.',
              'برای افزودن رویداد روی خانه خالی کلیک کنید. برای تغییر زمان، رویداد را بکشید.'
            )}

          </small>

        </footer>

      </main>

    </div>

    <section className="cl-card cl-upcoming">

      <div className="cl-section-head">

        <div>

          <h3>{tr(
            'Upcoming schedule',
            'برنامه های پیش رو'
          )}</h3>

          <small>

            {tr(
              'Your next scheduled events',
              'رویدادهای برنامه ریزی شده بعدی'
            )}

          </small>

        </div>

        <button className="cl-btn"
          onClick={()=>openNew()}>

          <Plus size={15}/>
          {tr('Add event','افزودن رویداد')}

        </button>

      </div>

      <div className="cl-upcoming-grid">

        {upcoming.slice(0,6).map(event=>{

          const c=getCategory(event.category);

          const Icon=c.icon;

          return <button
            className="cl-upcoming-item"
            key={event.id}
            onClick={()=>openDetails(event)}>

            <span className="cl-upcoming-icon"
              style={{
                color:c.color,
                background:c.color+'18'
              }}>

              <Icon size={21}/>

            </span>

            <span className="cl-upcoming-content">

              <strong>{event.title}</strong>

              <small>

                {event.date}
                {' / '}
                {event.start} - {event.end}

              </small>

              <span style={{color:c.color}}>

                {categoryLabel(event.category)}

              </span>

            </span>

            <ChevronRight size={16}/>

          </button>;

        })}

        {!upcoming.length&&

          <div className="cl-empty">

            <CalendarCheck size={32}/>

            {tr(
              'No upcoming events',
              'رویدادی در پیش نیست'
            )}

          </div>

        }

      </div>

    </section>

    {modal&&

      <div className="cl-overlay"
        onClick={()=>setModal('')}>

        <section className="cl-modal"
          role="dialog"
          aria-modal="true"
          aria-label={modal}
          onClick={e=>e.stopPropagation()}>

          <button className="cl-icon cl-close"
            aria-label="Close"
            onClick={()=>setModal('')}>

            <X size={19}/>

          </button>

          {modal==='form'&&

            <form onSubmit={e=>{

              e.preventDefault();
              saveEvent();

            }}>

              <span className="cl-modal-symbol">

                <CalendarDays size={27}/>

              </span>

              <h2>

                {events.some(e=>e.id===draft.id)
                  ?tr('Edit event','ویرایش رویداد')
                  :tr('Create event','ایجاد رویداد')}

              </h2>

              <p>

                {tr(
                  'Plan your next important activity.',
                  'فعالیت بعدی خود را برنامه ریزی کنید.'
                )}

              </p>

              <div className="cl-form">

                <label className="cl-full">

                  {tr('Event title','عنوان رویداد')}

                  <input
                    autoFocus
                    required
                    value={draft.title}
                    placeholder={tr(
                      'Meeting, booking or task...',
                      'جلسه، رزرو یا وظیفه...'
                    )}
                    onChange={e=>setDraft({
                      ...draft,title:e.target.value
                    })}/>

                </label>

                <label className="cl-full">

                  <span><Calendar size={15}/>
                    {tr('Date','تاریخ')}
                  </span>

                  <input
                    required
                    type="date"
                    value={draft.date}
                    onChange={e=>setDraft({
                      ...draft,date:e.target.value
                    })}/>

                </label>

                <label>

                  <span><Clock size={15}/>
                    {tr('Start time','ساعت شروع')}
                  </span>

                  <input
                    required
                    type="time"
                    value={draft.start}
                    onChange={e=>setDraft({
                      ...draft,start:e.target.value
                    })}/>

                </label>

                <label>

                  <span><Clock size={15}/>
                    {tr('End time','ساعت پایان')}
                  </span>

                  <input
                    required
                    type="time"
                    value={draft.end}
                    onChange={e=>setDraft({
                      ...draft,end:e.target.value
                    })}/>

                </label>

                <label className="cl-full">

                  <span><MapPin size={15}/>
                    {tr('Location','مکان')}
                  </span>

                  <input value={draft.location}
                    placeholder={tr(
                      'Office or lodge...',
                      'دفتر یا اقامتگاه...'
                    )}
                    onChange={e=>setDraft({
                      ...draft,location:e.target.value
                    })}/>

                </label>

                <div className="cl-full cl-form-category">

                  <span>{tr('Category','دسته بندی')}</span>

                  <div>

                    {categories.map(c=>

                      <button type="button"
                        key={c.id}
                        className={
                          draft.category===c.id
                            ?'active':''
                        }
                        style={{
                          background:c.color+'18',
                          borderColor:
                            draft.category===c.id
                              ?c.color:c.color+'30'
                        }}
                        onClick={()=>setDraft({
                          ...draft,category:c.id
                        })}>

                        <i style={{background:c.color}}/>

                        {fa?c.fa:c.en}

                      </button>

                    )}

                  </div>

                </div>

                <label className="cl-full">

                  <span><Users size={15}/>
                    {tr('Participants','اعضای جلسه')}
                  </span>

                  <input value={draft.members}
                    placeholder={tr(
                      'Names separated by commas',
                      'نام اعضا با کاما جدا شوند'
                    )}
                    onChange={e=>setDraft({
                      ...draft,members:e.target.value
                    })}/>

                </label>

                <label className="cl-full">

                  {tr('Description','توضیحات')}

                  <textarea
                    rows={3}
                    value={draft.description}
                    onChange={e=>setDraft({
                      ...draft,description:e.target.value
                    })}/>

                </label>

              </div>

              {error&&

                <div className="cl-error" role="alert">

                  <AlertTriangle size={16}/>
                  {error}

                </div>

              }

              <div className="cl-modal-actions">

                <button type="button"
                  className="cl-btn"
                  onClick={()=>setModal('')}>

                  {tr('Cancel','انصراف')}

                </button>

                <button type="submit"
                  className="cl-primary">

                  <Check size={17}/>
                  {tr('Save event','ذخیره رویداد')}

                </button>

              </div>

            </form>

          }

          {modal==='details'&&selected&&

            <div>

              <span className="cl-modal-symbol"
                style={{
                  color:getCategory(selected.category).color
                }}>

                <CalendarCheck size={28}/>

              </span>

              <h2>{selected.title}</h2>

              <span className="cl-detail-category"
                style={{
                  background:
                    getCategory(selected.category).color+'20',
                  borderColor:
                    getCategory(selected.category).color+'65'
                }}>

                {categoryLabel(selected.category)}

              </span>

              <div className="cl-detail-list">

                <div>

                  <Calendar size={19}/>

                  <span>

                    <small>{tr('Date','تاریخ')}</small>

                    <strong>{prettyDate(selected.date)}</strong>

                  </span>

                </div>

                <div>

                  <Clock size={19}/>

                  <span>

                    <small>{tr('Time','زمان')}</small>

                    <strong>

                      {selected.start} - {selected.end}

                    </strong>

                  </span>

                </div>

                <div>

                  <MapPin size={19}/>

                  <span>

                    <small>{tr('Location','مکان')}</small>

                    <strong>{selected.location||'-'}</strong>

                  </span>

                </div>

                <div>

                  <Users size={19}/>

                  <span>

                    <small>{tr('Participants','اعضا')}</small>

                    <strong>{selected.members||'-'}</strong>

                  </span>

                </div>

              </div>

              {selected.description&&

                <p className="cl-description">

                  {selected.description}

                </p>

              }

              <div className="cl-detail-actions">

                <button className="cl-btn"
                  onClick={()=>duplicateEvent(selected)}>

                  <Copy size={16}/>
                  {tr('Duplicate','تکثیر')}

                </button>

                <button className="cl-btn"
                  onClick={()=>exportCalendar([selected])}>

                  <Download size={16}/>
                  ICS

                </button>

                <button className="cl-btn cl-danger-text"
                  onClick={()=>setModal('delete')}>

                  <Trash2 size={16}/>
                  {tr('Delete','حذف')}

                </button>

                <button className="cl-primary"
                  onClick={()=>editEvent(selected)}>

                  <Edit3 size={16}/>
                  {tr('Edit event','ویرایش')}

                </button>

              </div>

            </div>

          }

          {modal==='delete'&&selected&&

            <div className="cl-delete-dialog">

              <span className="cl-warning">

                <AlertTriangle size={36}/>

              </span>

              <h2>{tr(
                'Delete event?',
                'حذف رویداد؟'
              )}</h2>

              <strong>{selected.title}</strong>

              <p>{tr(
                'This event will be removed from your local calendar.',
                'این رویداد از تقویم محلی شما حذف خواهد شد.'
              )}</p>

              <div className="cl-modal-actions">

                <button className="cl-btn"
                  autoFocus
                  onClick={()=>setModal('details')}>

                  {tr('Cancel','انصراف')}

                </button>

                <button className="cl-danger"
                  onClick={deleteEvent}>

                  <Trash2 size={16}/>
                  {tr('Delete event','حذف رویداد')}

                </button>

              </div>

            </div>

          }

        </section>

      </div>

    }

    {notice&&

      <div className="cl-toast" role="status">

        <CalendarCheck size={20}/>

        <span>{notice}</span>

        <button className="cl-icon"
          aria-label="Dismiss"
          onClick={()=>setNotice('')}>

          <X size={15}/>

        </button>

      </div>

    }

  </div>;
}
