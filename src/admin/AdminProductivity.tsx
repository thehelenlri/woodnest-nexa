import { useState, useEffect } from 'react';
import {
  Plus, X, Play, Pause, RotateCcw,
  CalendarDays, ChevronLeft, ChevronRight,
  Clock, Target, CheckCircle, Circle,
  Settings, LayoutGrid, ListTodo, Briefcase,
  TrendingUp, Trash2, Edit3, Search,
  Timer, Zap, ArrowUpRight, Activity
} from 'lucide-react';

import './admin-productivity.css';

type Props = {
  fa?: boolean;
  theme?: string;
};

type Task = {
  id: string;
  title: string;
  project: string;
  date: string;
  start: string;
  end: string;
  priority: 'low' | 'medium' | 'high';
  done: boolean;
};

type Project = {
  id: string;
  name: string;
  color: string;
};

type Goal = {
  id: string;
  title: string;
  target: number;
  current: number;
};

type Session = {
  date: string;
  minutes: number;
};

function localDate(d = new Date()) {
  return [
    d.getFullYear(),
    String(d.getMonth()+1).padStart(2,'0'),
    String(d.getDate()).padStart(2,'0')
  ].join('-');
}

function shiftDate(date:string, amount:number) {
  const d = new Date(date+'T12:00:00');
  d.setDate(d.getDate()+amount);
  return localDate(d);
}

function uid() {
  return Date.now().toString(36)+Math.random().toString(36).slice(2,8);
}

function readStorage<T>(key:string,fallback:T):T {
  try {
    const raw=localStorage.getItem(key);
    return raw===null?fallback:JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function useStored<T>(key:string,initial:T) {
  const [value,setValue]=useState<T>(
    ()=>readStorage<T>(key,initial)
  );

  useEffect(()=>{
    try {
      localStorage.setItem(key,JSON.stringify(value));
    } catch {
      // Keep current session data.
    }
  },[key,value]);

  return [value,setValue] as const;
}

const defaultProjects:Project[]=[
  {id:'web',name:'WoodNest Website',color:'#65c9a3'},
  {id:'admin',name:'Admin Development',color:'#83a7e9'},
  {id:'ops',name:'Operations',color:'#d9ba7b'}
];

const defaultTasks:Task[]=[
  {
    id:'t1',title:'Review reservations',project:'ops',
    date:localDate(),start:'08:30',end:'09:30',
    priority:'low',done:true
  },
  {
    id:'t2',title:'Update website content',project:'web',
    date:localDate(),start:'10:00',end:'11:30',
    priority:'medium',done:false
  },
  {
    id:'t3',title:'Review project materials',project:'admin',
    date:localDate(),start:'12:00',end:'14:00',
    priority:'high',done:false
  },
  {
    id:'t4',title:'Client meeting',project:'ops',
    date:localDate(),start:'16:00',end:'17:30',
    priority:'high',done:false
  },
  {
    id:'t5',title:'Weekly operations report',project:'ops',
    date:localDate(),start:'18:00',end:'19:00',
    priority:'medium',done:true
  }
];

const defaultGoals:Goal[]=[
  {id:'g1',title:'Complete weekly tasks',target:20,current:8},
  {id:'g2',title:'Deep work sessions',target:10,current:3},
  {id:'g3',title:'Improve website experience',target:5,current:2}
];

const defaultWidgets=[
  'focus','progress','activity','timeline','tasks','projects'
];

const taskNames:Record<string,string>={
  'Review reservations':'بررسی رزروها',
  'Update website content':'به روزرسانی محتوای سایت',
  'Review project materials':'بررسی مستندات پروژه',
  'Client meeting':'جلسه با مشتری',
  'Weekly operations report':'گزارش هفتگی عملیات'
};

function minutes(time:string) {
  const [h,m]=time.split(':').map(Number);
  return h*60+m;
}

export default function AdminProductivity({
  fa=false,theme='dark'
}:Props) {

  const tr=(en:string,per:string)=>fa?per:en;

  const [tasks,setTasks]=useStored<Task[]>(
    'nexa-productivity-tasks-v1',defaultTasks
  );

  const [projects,setProjects]=useStored<Project[]>(
    'nexa-productivity-projects-v1',defaultProjects
  );

  const [goals,setGoals]=useStored<Goal[]>(
    'nexa-productivity-goals-v1',defaultGoals
  );

  const [sessions,setSessions]=useStored<Session[]>(
    'nexa-productivity-sessions-v1',[]
  );

  const [widgets,setWidgets]=useStored<string[]>(
    'nexa-productivity-widgets-v1',defaultWidgets
  );

  const [tab,setTab]=useState('overview');
  const [date,setDate]=useState(localDate());
  const [query,setQuery]=useState('');
  const [filter,setFilter]=useState('all');

  const [modal,setModal]=useState('');
  const [draft,setDraft]=useState<Task|null>(null);
  const [deleteId,setDeleteId]=useState('');
  const [name,setName]=useState('');
  const [goalTarget,setGoalTarget]=useState(10);
  const [message,setMessage]=useState('');

  const [duration,setDuration]=useState(25);
  const [remaining,setRemaining]=useState(25*60);
  const [deadline,setDeadline]=useState<number|null>(null);

  const running=deadline!==null;

  useEffect(()=>{
    if(deadline===null)return;

    function tick(){
      const left=Math.max(
        0,Math.ceil((Number(deadline)-Date.now())/1000)
      );

      setRemaining(left);

      if(left===0){
        setDeadline(null);
      }
    }

    tick();

    const interval=window.setInterval(tick,250);

    return ()=>window.clearInterval(interval);
  },[deadline]);

  useEffect(()=>{
    if(remaining===0&&deadline===null){
      setSessions(old=>[
        ...old,{date:localDate(),minutes:duration}
      ]);
      setRemaining(duration*60);
      setMessage(tr(
        'Focus session completed!',
        'جلسه تمرکز تکمیل شد!'
      ));
    }
  },[remaining,deadline,duration]);

  useEffect(()=>{
    if(!message)return;
    const timer=window.setTimeout(()=>setMessage(''),3500);
    return ()=>window.clearTimeout(timer);
  },[message]);

  useEffect(()=>{
    const close=(e:KeyboardEvent)=>{
      if(e.key==='Escape')setModal('');
    };

    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[]);

  const dayTasks=tasks.filter(t=>t.date===date);

  const done=dayTasks.filter(t=>t.done).length;

  const progress=dayTasks.length
    ?Math.round(done/dayTasks.length*100):0;

  const todayFocus=sessions
    .filter(s=>s.date===date)
    .reduce((sum,s)=>sum+s.minutes,0);

  const filtered=tasks.filter(t=>
    t.date===date
    &&
    (
      t.title+' '+(taskNames[t.title]||'')
    ).toLowerCase().includes(query.toLowerCase())
    &&
    (
      filter==='all'||
      (filter==='done'&&t.done)||
      (filter==='open'&&!t.done)||
      (filter==='high'&&t.priority==='high')
    )
  ).sort((a,b)=>a.start.localeCompare(b.start));

  const history=Array.from({length:7},(_,i)=>{
    const d=shiftDate(date,i-6);
    return {
      date:d,
      value:sessions
        .filter(s=>s.date===d)
        .reduce((sum,s)=>sum+s.minutes,0)
    };
  });

  const maxFocus=Math.max(60,...history.map(h=>h.value));

  const timelineStart=Math.min(
    8*60,...dayTasks.map(t=>minutes(t.start))
  );

  const timelineEnd=Math.max(
    20*60,...dayTasks.map(t=>minutes(t.end))
  );

  const timelineLength=timelineEnd-timelineStart;

  const timelineHours=Array.from({
    length:Math.floor(timelineLength/60)+1
  },(_,i)=>timelineStart+i*60);

  const show=(key:string)=>widgets.includes(key);

  function toggleTimer(){
    if(running){
      setRemaining(Math.max(
        1,Math.ceil((Number(deadline)-Date.now())/1000)
      ));
      setDeadline(null);
    } else {
      setDeadline(Date.now()+remaining*1000);
    }
  }

  function resetTimer(){
    setDeadline(null);
    setRemaining(duration*60);
  }

  function addTask(){
    setDraft({
      id:uid(),title:'',
      project:projects[0]?.id||'',
      date,start:'09:00',end:'10:00',
      priority:'medium',done:false
    });
    setModal('task');
  }

  function editTask(task:Task){
    setDraft({...task});
    setModal('task');
  }

  function saveTask(){
    if(!draft)return;

    if(
      !draft.title.trim()||
      !draft.date||
      !draft.start||
      !draft.end||
      minutes(draft.end)<=minutes(draft.start)
    ){
      setMessage(tr(
        'Enter a title and a valid time range.',
        'عنوان و بازه زمانی معتبر وارد کنید.'
      ));
      return;
    }

    setTasks(old=>
      old.some(t=>t.id===draft.id)
        ?old.map(t=>t.id===draft.id?draft:t)
        :[...old,draft]
    );

    setDate(draft.date);
    setModal('');
    setMessage(tr('Task saved','وظیفه ذخیره شد'));
  }

  function toggleTask(id:string){
    setTasks(old=>old.map(t=>
      t.id===id?{...t,done:!t.done}:t
    ));
  }

  function projectStats(project:Project){
    const rows=tasks.filter(t=>t.project===project.id);
    const completed=rows.filter(t=>t.done).length;

    return {
      total:rows.length,
      completed,
      percent:rows.length
        ?Math.round(completed/rows.length*100):0
    };
  }

  function addProject(){
    if(!name.trim())return;

    const colors=['#65c9a3','#83a7e9','#d9ba7b','#b6a0e6'];

    setProjects(old=>[
      ...old,{
        id:uid(),
        name:name.trim(),
        color:colors[old.length%colors.length]
      }
    ]);

    setModal('');
    setName('');
  }

  function addGoal(){
    if(!name.trim()||goalTarget<1)return;

    setGoals(old=>[
      ...old,{
        id:uid(),
        title:name.trim(),
        target:goalTarget,
        current:0
      }
    ]);

    setModal('');
    setName('');
  }

  function updateGoal(id:string,amount:number){
    setGoals(old=>old.map(g=>
      g.id===id
        ?{
          ...g,
          current:Math.max(
            0,Math.min(g.target,g.current+amount)
          )
        }
        :g
    ));
  }

  function openNamedModal(type:string){
    setName('');
    setGoalTarget(10);
    setModal(type);
  }

  const dateObject=new Date(date+'T12:00:00');

  const formattedDate=dateObject.toLocaleDateString(
    fa?'fa-IR':'en-US',
    {weekday:'long',month:'long',day:'numeric'}
  );

  const priorityLabel=(priority:string)=>
    priority==='high'?tr('High','زیاد'):
    priority==='medium'?tr('Medium','متوسط'):
    tr('Low','کم');

  const displayTask=(title:string)=>
    fa?taskNames[title]||title:title;

  return <div
    className={'pd-page pd-theme-'+theme}
    dir={fa?'rtl':'ltr'}>

    <section className="pd-heading">

      <div>

        <span className="pd-eyebrow">
          <Zap size={15}/>
          NEXA / YOUR DAILY WORKSPACE
        </span>

        <p>{tr('Your daily plan','برنامه روزانه شما')}</p>

        <h1>
          {tr('Stay on track today.','امروز هدفمند پیش برو.')}
        </h1>

      </div>

      <div className="pd-heading-note">

        <span className="pd-orb">
          <CheckCircle size={24}/>
        </span>

        <div>
          <strong>
            {done===dayTasks.length&&done>0
              ?tr('All done!','همه کارها انجام شدند!')
              :tr('Keep it going!','به پیشرفت ادامه بده!')}
          </strong>

          <small>
            {done} / {dayTasks.length}
            {' '}
            {tr('tasks completed','وظیفه تکمیل شده')}
          </small>
        </div>

      </div>

      <div className="pd-heading-actions">

        <button className="pd-primary" onClick={addTask}>
          <Plus size={17}/>
          {tr('New task','وظیفه جدید')}
        </button>

        <button className="pd-btn"
          onClick={()=>setModal('customize')}>
          <Settings size={16}/>
          {tr('Customize','شخصی سازی')}
        </button>

      </div>

    </section>

    <nav className="pd-tabs">

      {[
        ['overview','Overview','نمای کلی',LayoutGrid],
        ['planner','Planner','برنامه ریزی',CalendarDays],
        ['projects','Projects','پروژه ها',Briefcase],
        ['goals','Goals','اهداف',Target]
      ].map(([id,en,per,Icon])=>{

        const TabIcon=Icon as typeof LayoutGrid;

        return <button
          key={String(id)}
          className={tab===id?'active':''}
          onClick={()=>setTab(String(id))}
          aria-pressed={tab===id}>

          <TabIcon size={16}/>
          {tr(String(en),String(per))}

        </button>;

      })}

    </nav>

    <section className="pd-daily">

      <div className="pd-date-tile">

        <strong>{dateObject.getDate()}</strong>

        <small>
          {dateObject.toLocaleDateString(
            fa?'fa-IR':'en-US',{month:'short',calendar:'gregory'}
          )}
        </small>

      </div>

      <div className="pd-day-summary">

        <strong>{formattedDate}</strong>

        <div className="pd-day-progress">

          <span>{tr('Daily goals','اهداف روزانه')}</span>

          <div className="pd-meter">
            <span style={{width:progress+'%'}}/>
          </div>

          <small>{done}/{dayTasks.length}</small>

        </div>

      </div>

      <div className="pd-date-controls">

        <button className="pd-icon"
          aria-label={tr('Previous day','روز قبل')}
          onClick={()=>setDate(shiftDate(date,-1))}>
          <ChevronLeft size={17}/>
        </button>

        <input type="date"
          aria-label={tr('Select date','انتخاب تاریخ')}
          value={date}
          onChange={e=>{
            if(e.target.value)setDate(e.target.value);
          }}/>

        <button className="pd-icon"
          aria-label={tr('Next day','روز بعد')}
          onClick={()=>setDate(shiftDate(date,1))}>
          <ChevronRight size={17}/>
        </button>

        <button className="pd-btn"
          onClick={()=>setDate(localDate())}>
          {tr('Today','امروز')}
        </button>

      </div>

    </section>

    {tab==='overview'&&

      <div className="pd-feature-grid">

        {show('focus')&&

          <article className="pd-feature pd-focus">

            <div className="pd-feature-head">
              <span>{tr('Deep work time','زمان تمرکز عمیق')}</span>
              <Timer size={19}/>
            </div>

            <div className="pd-focus-art">
              <i/><i/><i/>
              <span className="pd-focus-core"/>
            </div>

            <div className="pd-feature-content">

              <select value={duration}
                aria-label={tr('Focus duration','مدت تمرکز')}
                disabled={running}
                onChange={e=>{
                  const value=Number(e.target.value);
                  setDuration(value);
                  setRemaining(value*60);
                }}>

                <option value={25}>25 min</option>
                <option value={45}>45 min</option>
                <option value={60}>60 min</option>

              </select>

              <div className="pd-timer-number">

                {String(Math.floor(remaining/60)).padStart(2,'0')}
                :
                {String(remaining%60).padStart(2,'0')}

              </div>

              <div className="pd-timer-controls">

                <button className="pd-play"
                  aria-label={running?'Pause':'Start'}
                  onClick={toggleTimer}>

                  {running
                    ?<Pause size={18}/>
                    :<Play size={18}/>}

                </button>

                <button className="pd-icon"
                  aria-label="Reset timer"
                  onClick={resetTimer}>
                  <RotateCcw size={16}/>
                </button>

                <small>
                  {todayFocus} {tr('min logged','دقیقه ثبت شده')}
                </small>

              </div>

            </div>

          </article>
        }

        {show('progress')&&

          <article className="pd-feature pd-progress-card">

            <div className="pd-feature-head">
              <span>{tr('Daily progress','پیشرفت روزانه')}</span>
              <Target size={19}/>
            </div>

            <div className="pd-ring">

              <svg viewBox="0 0 120 120">

                <circle cx="60" cy="60" r="46"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity=".12"
                  strokeWidth="9"/>

                <circle cx="60" cy="60" r="46"
                  fill="none"
                  stroke="#d9bf85"
                  strokeWidth="9"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray={`${progress} 100`}
                  transform="rotate(-90 60 60)"/>

                <text x="60" y="68"
                  fontSize="25"
                  textAnchor="middle"
                  fill="currentColor">
                  {progress}%
                </text>

              </svg>

            </div>

            <div className="pd-feature-content">

              <strong className="pd-big-number">
                {done}/{dayTasks.length}
              </strong>

              <small>
                {tr('Daily tasks completed','وظایف تکمیل شده')}
              </small>

            </div>

          </article>
        }

        {show('activity')&&

          <article className="pd-feature pd-activity-card">

            <div className="pd-feature-head">

              <span>{tr('Focus activity','فعالیت تمرکز')}</span>

              <span className="pd-mini-pill">
                {tr('Last 7 days','۷ روز اخیر')}
              </span>

            </div>

            <div className="pd-activity-heading">

              <strong>
                {history.reduce((sum,h)=>sum+h.value,0)}
              </strong>

              <span>{tr('minutes','دقیقه')}</span>

            </div>

            <div className="pd-activity-bars">

              {history.map(h=>

                <div key={h.date} className="pd-bar-column">

                  <div className="pd-bar-track">

                    <div
                      className="pd-bar-fill"
                      style={{height:h.value/maxFocus*100+'%'}}
                      title={`${h.value} min`}
                    />

                  </div>

                  <span>
                    {new Date(
                      h.date+'T12:00:00'
                    ).toLocaleDateString(
                      fa?'fa-IR':'en-US',
                      {weekday:'short'}
                    )}
                  </span>

                </div>

              )}

            </div>

            <small className="pd-chart-caption">

              <Activity size={13}/>

              {tr(
                'Based on completed focus sessions',
                'براساس جلسات تمرکز تکمیل شده'
              )}

            </small>

          </article>
        }

      </div>
    }

    {(tab==='planner'||(tab==='overview'&&show('timeline')))&&

      <section className="pd-card pd-timeline-card">

        <div className="pd-card-head">

          <div>

            <h3>{tr('Daily timeline','تایم لاین روزانه')}</h3>

            <p>
              {dayTasks.length}
              {' '}
              {tr('tasks planned','وظیفه برنامه ریزی شده')}
            </p>

          </div>

          <button className="pd-text-btn" onClick={addTask}>
            <Plus size={15}/>
            {tr('Add an event','افزودن رویداد')}
          </button>

        </div>

        <div className="pd-timeline-scroll">

          <div className="pd-timeline">

            <div className="pd-time-axis">

              {timelineHours.map(h=>

                <span
                  key={h}
                  style={{
                    left:(h-timelineStart)/timelineLength*100+'%'
                  }}>

                  {String(Math.floor(h/60)).padStart(2,'0')}:00

                </span>

              )}

            </div>

            <div
              className="pd-time-body"
              style={{
                minHeight:Math.max(190,dayTasks.length*54)+'px'
              }}>

              {timelineHours.map(h=>

                <i key={h}
                  className="pd-time-line"
                  style={{
                    left:(h-timelineStart)/timelineLength*100+'%'
                  }}/>

              )}

              {[...dayTasks]
                .sort((a,b)=>a.start.localeCompare(b.start))
                .map((task,i)=>{

                  const color=task.priority==='high'
                    ?'#d4a57a'
                    :task.priority==='medium'
                      ?'#83a7e9':'#65c9a3';

                  return <button
                    key={task.id}
                    className={
                      'pd-event '+(task.done?'completed':'')
                    }
                    style={{
                      top:i*54+12,
                      left:
                        (minutes(task.start)-timelineStart)
                        /timelineLength*100+'%',
                      width:
                        (minutes(task.end)-minutes(task.start))
                        /timelineLength*100+'%',
                      borderColor:color
                    }}
                    title={
                      task.title+' '+task.start+' - '+task.end
                    }
                    onClick={()=>editTask(task)}>

                    <span
                      className="pd-event-dot"
                      style={{background:color}}
                    />

                    <span>{displayTask(task.title)}</span>

                    {task.done&&<CheckCircle size={13}/>}

                  </button>;

                })}

              {!dayTasks.length&&

                <div className="pd-empty">

                  <CalendarDays size={29}/>

                  <p>{tr(
                    'Your schedule is clear.',
                    'برنامه امروز خالی است.'
                  )}</p>

                </div>

              }

            </div>

          </div>

        </div>

        <div className="pd-timeline-legend">

          {[
            ['#65c9a3',tr('Low priority','اولویت کم')],
            ['#83a7e9',tr('Medium priority','اولویت متوسط')],
            ['#d4a57a',tr('High priority','اولویت زیاد')]
          ].map(([color,label])=>

            <span key={label}>
              <i style={{background:color}}/>
              {label}
            </span>

          )}

        </div>

      </section>
    }

    <div className="pd-lower-grid">

      {(tab==='planner'||(tab==='overview'&&show('tasks')))&&

        <section className="pd-card pd-tasks-card">

          <div className="pd-card-head">

            <div>
              <h3>{tr("Today's tasks",'وظایف روزانه')}</h3>
              <p>{done}/{dayTasks.length} {tr('completed','تکمیل شده')}</p>
            </div>

            <button className="pd-icon" onClick={addTask}
              aria-label="Add task">
              <Plus size={17}/>
            </button>

          </div>

          <div className="pd-filters">

            <div className="pd-search">

              <Search size={16}/>

              <input value={query}
                placeholder={tr('Search tasks...','جستجوی وظایف...')}
                onChange={e=>setQuery(e.target.value)}/>

            </div>

            <select value={filter}
              aria-label="Task filter"
              onChange={e=>setFilter(e.target.value)}>

              <option value="all">{tr('All','همه')}</option>
              <option value="open">{tr('Pending','در انتظار')}</option>
              <option value="done">{tr('Completed','تکمیل شده')}</option>
              <option value="high">{tr('High priority','اولویت زیاد')}</option>

            </select>

          </div>

          <div className="pd-task-list">

            {filtered.map(task=>

              <article className="pd-task" key={task.id}>

                <button
                  className={'pd-check '+(task.done?'checked':'')}
                  aria-label={tr('Toggle completion','تغییر وضعیت')}
                  aria-pressed={task.done}
                  onClick={()=>toggleTask(task.id)}>

                  {task.done
                    ?<CheckCircle size={20}/>
                    :<Circle size={20}/>}

                </button>

                <div className="pd-task-info">

                  <strong className={task.done?'pd-strike':''}>
                    {displayTask(task.title)}
                  </strong>

                  <small>
                    <Clock size={12}/>
                    {task.start} - {task.end}
                    {' / '}
                    {projects.find(p=>p.id===task.project)?.name||'-'}
                  </small>

                </div>

                <span className={'pd-priority pd-'+task.priority}>
                  {priorityLabel(task.priority)}
                </span>

                <button className="pd-icon"
                  aria-label="Edit task"
                  onClick={()=>editTask(task)}>
                  <Edit3 size={15}/>
                </button>

                <button className="pd-icon pd-delete"
                  aria-label="Delete task"
                  onClick={()=>{
                    setDeleteId(task.id);
                    setModal('delete-task');
                  }}>
                  <Trash2 size={15}/>
                </button>

              </article>

            )}

            {!filtered.length&&

              <div className="pd-empty">
                <ListTodo size={30}/>
                <p>{tr('No tasks found','وظیفه ای یافت نشد')}</p>
              </div>

            }

          </div>

        </section>
      }

      {(tab==='projects'||(tab==='overview'&&show('projects')))&&

        <section className="pd-card pd-projects-card">

          <div className="pd-card-head">

            <div>
              <h3>{tr('Active projects','پروژه های فعال')}</h3>
              <p>{projects.length} {tr('projects','پروژه')}</p>
            </div>

            <button className="pd-icon"
              aria-label="Add project"
              onClick={()=>openNamedModal('project')}>
              <Plus size={17}/>
            </button>

          </div>

          <div className="pd-project-list">

            {projects.map(project=>{

              const stats=projectStats(project);

              return <article
                className="pd-project"
                key={project.id}>

                <div className="pd-project-top">

                  <span className="pd-project-icon"
                    style={{color:project.color}}>

                    <Briefcase size={19}/>

                  </span>

                  <div>

                    <strong>{project.name}</strong>

                    <small>
                      {stats.completed}/{stats.total}
                      {' '}
                      {tr('tasks completed','وظیفه تکمیل شده')}
                    </small>

                  </div>

                  <strong style={{color:project.color}}>
                    {stats.percent}%
                  </strong>

                </div>

                <div className="pd-meter">

                  <span style={{
                    width:stats.percent+'%',
                    background:project.color
                  }}/>

                </div>

                <button className="pd-text-btn"
                  onClick={()=>{
                    setDraft({
                      id:uid(),title:'',
                      project:project.id,
                      date,start:'09:00',end:'10:00',
                      priority:'medium',done:false
                    });
                    setModal('task');
                  }}>

                  {tr('Add project task','افزودن وظیفه پروژه')}
                  <ArrowUpRight size={13}/>

                </button>

              </article>;

            })}

          </div>

        </section>
      }

      {tab==='goals'&&

        <section className="pd-card pd-goals-card">

          <div className="pd-card-head">

            <div>
              <h3>{tr('Personal goals','اهداف شخصی')}</h3>
              <p>{tr(
                'Track your progress',
                'پیشرفت خود را دنبال کنید'
              )}</p>
            </div>

            <button className="pd-primary"
              onClick={()=>openNamedModal('goal')}>
              <Plus size={17}/>
              {tr('New goal','هدف جدید')}
            </button>

          </div>

          <div className="pd-goals-grid">

            {goals.map(goal=>

              <article className="pd-project" key={goal.id}>

                <div className="pd-project-top">

                  <span className="pd-project-icon">
                    <Target size={21}/>
                  </span>

                  <div>
                    <strong>{goal.title}</strong>
                    <small>{goal.current}/{goal.target}</small>
                  </div>

                  <strong>
                    {Math.round(goal.current/goal.target*100)}%
                  </strong>

                </div>

                <div className="pd-meter">
                  <span style={{
                    width:goal.current/goal.target*100+'%'
                  }}/>
                </div>

                <div className="pd-goal-actions">

                  <button className="pd-btn"
                    disabled={goal.current<=0}
                    onClick={()=>updateGoal(goal.id,-1)}>
                    -1
                  </button>

                  <button className="pd-primary"
                    disabled={goal.current>=goal.target}
                    onClick={()=>updateGoal(goal.id,1)}>
                    +1 {tr('Progress','پیشرفت')}
                  </button>

                  <button className="pd-icon pd-delete"
                    aria-label="Delete goal"
                    onClick={()=>{
                      setDeleteId(goal.id);
                      setModal('delete-goal');
                    }}>
                    <Trash2 size={15}/>
                  </button>

                </div>

              </article>

            )}

          </div>

        </section>
      }

    </div>

    {modal&&

      <div className="pd-overlay"
        onClick={()=>setModal('')}>

        <section className="pd-modal"
          role="dialog"
          aria-modal="true"
          aria-label={modal}
          onClick={e=>e.stopPropagation()}>

          <button className="pd-modal-close pd-icon"
            aria-label="Close"
            onClick={()=>setModal('')}>
            <X size={19}/>
          </button>

          {modal==='task'&&draft&&

            <form onSubmit={e=>{
              e.preventDefault();
              saveTask();
            }}>

              <span className="pd-modal-symbol">
                <ListTodo size={24}/>
              </span>

              <h2>
                {tasks.some(t=>t.id===draft.id)
                  ?tr('Edit task','ویرایش وظیفه')
                  :tr('Create a task','ایجاد وظیفه')}
              </h2>

              <div className="pd-form">

                <label className="pd-full">
                  {tr('Task title','عنوان وظیفه')}

                  <input autoFocus required
                    value={draft.title}
                    onChange={e=>setDraft({
                      ...draft,title:e.target.value
                    })}/>

                </label>

                <label>
                  {tr('Project','پروژه')}

                  <select value={draft.project}
                    onChange={e=>setDraft({
                      ...draft,project:e.target.value
                    })}>

                    <option value="">
                      {tr('No project','بدون پروژه')}
                    </option>

                    {projects.map(p=>
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    )}

                  </select>

                </label>

                <label>
                  {tr('Date','تاریخ')}

                  <input type="date" required
                    value={draft.date}
                    onChange={e=>setDraft({
                      ...draft,date:e.target.value
                    })}/>

                </label>

                <label>
                  {tr('Start time','ساعت شروع')}

                  <input type="time" required
                    value={draft.start}
                    onChange={e=>setDraft({
                      ...draft,start:e.target.value
                    })}/>

                </label>

                <label>
                  {tr('End time','ساعت پایان')}

                  <input type="time" required
                    value={draft.end}
                    onChange={e=>setDraft({
                      ...draft,end:e.target.value
                    })}/>

                </label>

                <label className="pd-full">
                  {tr('Priority','اولویت')}

                  <select value={draft.priority}
                    onChange={e=>setDraft({
                      ...draft,
                      priority:e.target.value as Task['priority']
                    })}>

                    <option value="low">{tr('Low','کم')}</option>
                    <option value="medium">{tr('Medium','متوسط')}</option>
                    <option value="high">{tr('High','زیاد')}</option>

                  </select>

                </label>

              </div>

              <div className="pd-modal-actions">

                <button type="button" className="pd-btn"
                  onClick={()=>setModal('')}>
                  {tr('Cancel','انصراف')}
                </button>

                <button type="submit" className="pd-primary">
                  <CheckCircle size={16}/>
                  {tr('Save task','ذخیره وظیفه')}
                </button>

              </div>

            </form>
          }

          {(modal==='project'||modal==='goal')&&

            <form onSubmit={e=>{
              e.preventDefault();
              if(modal==='project')addProject();
              else addGoal();
            }}>

              <span className="pd-modal-symbol">
                {modal==='goal'
                  ?<Target size={25}/>
                  :<Briefcase size={25}/>}
              </span>

              <h2>
                {modal==='project'
                  ?tr('Create project','ایجاد پروژه')
                  :tr('Create goal','ایجاد هدف')}
              </h2>

              <div className="pd-form">

                <label className="pd-full">
                  {tr('Name','نام')}

                  <input autoFocus required
                    value={name}
                    onChange={e=>setName(e.target.value)}/>

                </label>

                {modal==='goal'&&

                  <label className="pd-full">
                    {tr('Target value','مقدار هدف')}

                    <input type="number" min="1"
                      required
                      value={goalTarget}
                      onChange={e=>setGoalTarget(
                        Number(e.target.value)
                      )}/>

                  </label>

                }

              </div>

              <div className="pd-modal-actions">

                <button type="button" className="pd-btn"
                  onClick={()=>setModal('')}>
                  {tr('Cancel','انصراف')}
                </button>

                <button type="submit" className="pd-primary">
                  {tr('Create','ایجاد')}
                </button>

              </div>

            </form>
          }

          {modal==='customize'&&

            <div>

              <span className="pd-modal-symbol">
                <Settings size={25}/>
              </span>

              <h2>{tr('Customize dashboard','شخصی سازی داشبورد')}</h2>

              <p>
                {tr(
                  'Choose which widgets appear on your overview.',
                  'ویجت های نمای کلی را انتخاب کنید.'
                )}
              </p>

              <div className="pd-widget-list">

                {[
                  ['focus','Focus timer','تایمر تمرکز'],
                  ['progress','Daily progress','پیشرفت روزانه'],
                  ['activity','Focus activity','فعالیت تمرکز'],
                  ['timeline','Timeline','تایم لاین'],
                  ['tasks','Tasks','وظایف'],
                  ['projects','Projects','پروژه ها']
                ].map(([id,en,per])=>

                  <label key={id}>

                    <span>{tr(en,per)}</span>

                    <input type="checkbox"
                      checked={widgets.includes(id)}
                      onChange={e=>setWidgets(old=>
                        e.target.checked
                          ?[...old,id]
                          :old.filter(v=>v!==id)
                      )}/>

                  </label>

                )}

              </div>

              <div className="pd-modal-actions">

                <button className="pd-btn"
                  onClick={()=>setWidgets(defaultWidgets)}>
                  {tr('Reset','بازنشانی')}
                </button>

                <button className="pd-primary"
                  onClick={()=>setModal('')}>
                  {tr('Done','تایید')}
                </button>

              </div>

            </div>
          }

          {(modal==='delete-task'||modal==='delete-goal')&&

            <div className="pd-delete-dialog">

              <span className="pd-modal-symbol pd-warning">
                <Trash2 size={29}/>
              </span>

              <h2>{tr('Are you sure?','آیا مطمئن هستید؟')}</h2>

              <p>
                {tr(
                  'This item will be permanently removed.',
                  'این مورد برای همیشه حذف خواهد شد.'
                )}
              </p>

              <div className="pd-modal-actions">

                <button autoFocus className="pd-btn"
                  onClick={()=>setModal('')}>
                  {tr('Cancel','انصراف')}
                </button>

                <button className="pd-danger"
                  onClick={()=>{

                    if(modal==='delete-task'){
                      setTasks(old=>old.filter(
                        t=>t.id!==deleteId
                      ));
                    }else{
                      setGoals(old=>old.filter(
                        g=>g.id!==deleteId
                      ));
                    }

                    setModal('');
                    setMessage(tr('Item deleted','مورد حذف شد'));

                  }}>

                  <Trash2 size={16}/>
                  {tr('Delete','حذف')}

                </button>

              </div>

            </div>
          }

        </section>

      </div>
    }

    {message&&

      <div className="pd-toast" role="status">

        <span>{message}</span>

        <button className="pd-icon"
          aria-label="Dismiss"
          onClick={()=>setMessage('')}>
          <X size={16}/>
        </button>

      </div>

    }

  </div>;
}
