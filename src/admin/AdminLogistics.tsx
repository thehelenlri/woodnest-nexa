import { useState, useEffect } from 'react';
import {
  Package, Truck, CheckCircle, Clock,
  Search, Plus, ArrowUpRight, Download,
  MapPin, Navigation, Users, Warehouse,
  MoreHorizontal, Edit3, Trash2, X,
  AlertTriangle, RefreshCw, Route,
  CalendarDays, ChevronLeft, ChevronRight,
  Eye, Fuel, TrendingUp, SlidersHorizontal
} from 'lucide-react';

import './admin-logistics.css';

type Props = {
  fa?: boolean;
  theme?: string;
};

type Status =
  | 'Delivered'
  | 'In transit'
  | 'Pending'
  | 'Delayed';

type Shipment = {
  id: string;
  customer: string;
  destination: string;
  driver: string;
  date: string;
  status: Status;
  weight: number;
};

type Driver = {
  id: number;
  name: string;
  vehicle: string;
  status: string;
  fuel: number;
};

const initialShipments: Shipment[] = [
  {id:'NX-10482',customer:'Spruce Hill Lodge',destination:'Vaasa, Finland',driver:'Oliver James',date:'2026-11-24',status:'Delivered',weight:120},
  {id:'NX-10483',customer:'Maple Cottage',destination:'Lapland, Finland',driver:'Emma Wilson',date:'2026-11-25',status:'In transit',weight:85},
  {id:'NX-10484',customer:'Evergreen Pine Lodge',destination:'Bergen, Norway',driver:'Noah Miller',date:'2026-11-26',status:'In transit',weight:240},
  {id:'NX-10485',customer:'Alpine Hideaway',destination:'Zermatt, Switzerland',driver:'Lucas Brown',date:'2026-11-27',status:'Delayed',weight:180},
  {id:'NX-10486',customer:'Golden Meadow Cabin',destination:'Tyrol, Austria',driver:'Oliver James',date:'2026-11-28',status:'Pending',weight:95},
  {id:'NX-10487',customer:'Silent Lake Retreat',destination:'Como, Italy',driver:'Emma Wilson',date:'2026-11-29',status:'Delivered',weight:150},
  {id:'NX-10488',customer:'WoodNest Supplies',destination:'Helsinki, Finland',driver:'Noah Miller',date:'2026-11-30',status:'In transit',weight:320},
  {id:'NX-10489',customer:'Nordic Warehouse',destination:'Oslo, Norway',driver:'Lucas Brown',date:'2026-12-01',status:'Pending',weight:210}
];

const initialDrivers: Driver[] = [
  {id:1,name:'Oliver James',vehicle:'Volvo FH / NX-021',status:'On route',fuel:76},
  {id:2,name:'Emma Wilson',vehicle:'Mercedes / NX-032',status:'On route',fuel:58},
  {id:3,name:'Noah Miller',vehicle:'Scania / NX-043',status:'Available',fuel:92},
  {id:4,name:'Lucas Brown',vehicle:'MAN / NX-054',status:'Maintenance',fuel:34}
];

const statuses: Status[] = [
  'Delivered','In transit','Pending','Delayed'
];

function load<T>(key:string,fallback:T[]):T[]{
  try{
    const value=localStorage.getItem(key);
    if(!value)return fallback;
    const data=JSON.parse(value);
    return Array.isArray(data)?data:fallback;
  }catch{
    return fallback;
  }
}

function StatusBadge({
  status,fa
}:{
  status:string;
  fa:boolean;
}){

  const labels:Record<string,string>={
    'Delivered':'تحویل شده',
    'In transit':'در مسیر',
    'Pending':'در انتظار',
    'Delayed':'دارای تاخیر',
    'On route':'در مسیر',
    'Available':'آماده',
    'Maintenance':'تعمیرات'
  };

  const color =
    status==='Delivered'||status==='Available'
      ?'green'
      :status==='In transit'||status==='On route'
        ?'blue'
        :status==='Delayed'||status==='Maintenance'
          ?'red':'orange';

  return <span className={'lg-status lg-'+color}>
    <i/>
    {fa?labels[status]||status:status}
  </span>;
}

function Network({
  selected,fa
}:{
  selected:Shipment|null;
  fa:boolean;
}){

  const progress =
    selected?.status==='Delivered'?5:
    selected?.status==='In transit'?3:
    selected?.status==='Delayed'?2:1;

  const points=[
    [65,85,'Warehouse'],
    [200,45,'Dispatch'],
    [350,155,'Transit'],
    [495,75,'Local hub'],
    [645,130,'Destination']
  ] as const;

  const colors=['#10b981','#5c91fa','#e8b66e'];

  return <svg
    viewBox="0 0 720 280"
    className="lg-network-svg"
    role="img"
    aria-label="Illustrative shipment route">

    <defs>
      <pattern id="lg-grid" width="24" height="24"
        patternUnits="userSpaceOnUse">
        <path d="M24 0H0V24"
          stroke="currentColor"
          strokeOpacity=".07"
          fill="none"/>
      </pattern>
      <radialGradient id="lg-map-glow">
        <stop stopColor="#10b981" stopOpacity=".12"/>
        <stop offset="1" stopColor="#10b981" stopOpacity="0"/>
      </radialGradient>
    </defs>

    <rect width="720" height="280"
      fill="url(#lg-grid)"/>

    <rect width="720" height="280"
      fill="url(#lg-map-glow)"/>

    {Array.from({length:18},(_,i)=>
      <path key={i}
        d={`M${i*65-200} 0l190 280`}
        stroke="currentColor"
        strokeOpacity=".07"
        strokeWidth={i%3===0?7:2}
        fill="none"/>
    )}

    {Array.from({length:12},(_,i)=>
      <path key={i}
        d={`M0 ${i*38-80}L720 ${i*38+65}`}
        stroke="currentColor"
        strokeOpacity=".06"
        strokeWidth="3"/>
    )}

    <path d="M0 210Q170 150 300 225T720 180"
      stroke="#357589"
      strokeWidth="35"
      strokeOpacity=".24"
      fill="none"/>

    <path d="M65 85L200 45L350 155L495 75L645 130"
      stroke="#7b8885"
      strokeOpacity=".4"
      strokeWidth="3"
      fill="none"
      strokeDasharray="7 7"/>

    {points.slice(0,progress-1).map((p,i)=>
      <path key={i}
        d={`M${p[0]} ${p[1]}L${points[i+1][0]} ${points[i+1][1]}`}
        stroke="#10b981"
        strokeWidth="3"
        strokeDasharray="8 5"
        fill="none"/>
    )}

    {points.map(([x,y,label],i)=>
      <g key={label}>
        <circle cx={x} cy={y} r="21"
          fill={colors[i<progress?0:1]}
          opacity=".10"/>

        <circle cx={x} cy={y} r="10"
          fill={i<progress?'#10b981':'#62716e'}
          stroke="#b6d9c9"
          strokeWidth="2"/>

        {i===progress-1&&
          <circle cx={x} cy={y} r="18"
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            className="lg-map-pulse"/>
        }

        <rect x={x-49} y={y+19}
          width="98" height="26" rx="7"
          className="lg-svg-label"/>

        <text x={x} y={y+36}
          textAnchor="middle"
          fontSize="10"
          fill="currentColor">
          {fa?['انبار','ارسال','مسیر','مرکز توزیع','مقصد'][i]:label}
        </text>
      </g>
    )}

    <text x="18" y="265" fill="currentColor"
      opacity=".6" fontSize="10">
      NEXA / LOGISTICS NETWORK
    </text>

    <text x="700" y="265" textAnchor="end"
      fill="currentColor" opacity=".6" fontSize="10">
      SIMULATED ROUTE
    </text>

  </svg>;
}

export default function AdminLogistics({
  fa=false,theme='dark'
}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  const [shipments,setShipments]=useState<Shipment[]>(
    ()=>load('nexa-logistics-shipments',initialShipments)
  );

  const [drivers,setDrivers]=useState<Driver[]>(
    ()=>load('nexa-logistics-drivers',initialDrivers)
  );

  const [query,setQuery]=useState('');
  const [filter,setFilter]=useState('all');
  const [range,setRange]=useState('7d');
  const [page,setPage]=useState(1);
  const [selectedId,setSelectedId]=useState('NX-10483');
  const [modal,setModal]=useState('');
  const [draft,setDraft]=useState<Shipment|null>(null);
  const [removeId,setRemoveId]=useState('');
  const [driverId,setDriverId]=useState(0);
  const [notice,setNotice]=useState('');

  useEffect(()=>{
    try{
      localStorage.setItem(
        'nexa-logistics-shipments',
        JSON.stringify(shipments)
      );
    }catch{
      setNotice(tr('Storage unavailable','ذخیره سازی ناموفق بود'));
    }
  },[shipments]);

  useEffect(()=>{
    try{
      localStorage.setItem(
        'nexa-logistics-drivers',
        JSON.stringify(drivers)
      );
    }catch{}
  },[drivers]);

  useEffect(()=>{
    if(!notice)return;
    const timer=window.setTimeout(()=>setNotice(''),3500);
    return ()=>window.clearTimeout(timer);
  },[notice]);

  useEffect(()=>{
    function escape(e:KeyboardEvent){
      if(e.key==='Escape')setModal('');
    }
    window.addEventListener('keydown',escape);
    return ()=>window.removeEventListener('keydown',escape);
  },[]);

  const selected=shipments.find(s=>s.id===selectedId)
    ||shipments[0]||null;

  const delivered=shipments.filter(
    s=>s.status==='Delivered'
  ).length;

  const transit=shipments.filter(
    s=>s.status==='In transit'
  ).length;

  const delayed=shipments.filter(
    s=>s.status==='Delayed'
  ).length;

  const pending=shipments.filter(
    s=>s.status==='Pending'
  ).length;

  const completion=shipments.length
    ?Math.round(delivered/shipments.length*100):0;

  const filtered=shipments.filter(s=>
    (filter==='all'||filter===s.status)
    &&
    Object.values(s).join(' ').toLowerCase()
      .includes(query.toLowerCase().trim())
  );

  const pageSize=5;
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize));
  const currentPage=Math.min(page,pages);

  const rows=filtered.slice(
    (currentPage-1)*pageSize,
    currentPage*pageSize
  );

  const stats=[
    {icon:Package,title:tr('Total shipments','کل ارسال ها'),value:shipments.length,color:'#a9b6ba'},
    {icon:Truck,title:tr('In transit','در مسیر'),value:transit,color:'#6492f4'},
    {icon:CheckCircle,title:tr('Delivered','تحویل شده'),value:delivered,color:'#10b981'},
    {icon:Clock,title:tr('Delayed','دارای تاخیر'),value:delayed,color:'#efa76b'}
  ];

  function newShipment(){
    setDraft({
      id:'NX-'+Date.now(),
      customer:'',
      destination:'',
      driver:drivers[0]?.name||'',
      date:new Date().toISOString().slice(0,10),
      status:'Pending',
      weight:1
    });
    setModal('new');
  }

  function editShipment(shipment:Shipment){
    setDraft({...shipment});
    setModal('edit');
  }

  function saveShipment(){
    if(!draft)return;

    if(!draft.customer.trim()||
      !draft.destination.trim()||
      !draft.driver||
      !draft.date||
      !Number.isFinite(draft.weight)||
      draft.weight<=0){

      setNotice(tr(
        'Please complete all fields correctly.',
        'تمام فیلدها را به درستی تکمیل کنید.'
      ));
      return;
    }

    setShipments(old=>
      old.some(s=>s.id===draft.id)
        ?old.map(s=>s.id===draft.id?draft:s)
        :[draft,...old]
    );

    setSelectedId(draft.id);
    setModal('');
    setNotice(tr('Shipment saved','ارسال ذخیره شد'));
  }

  function deleteShipment(){
    setShipments(old=>old.filter(s=>s.id!==removeId));
    setModal('');
    setNotice(tr('Shipment deleted','ارسال حذف شد'));
  }

  function exportCSV(){

    const quote=(v:unknown)=>{
      let text=String(v??'');
      if(/^[=+\-@\t\r]/.test(text))text="'"+text;
      return '"'+text.replaceAll('"','""')+'"';
    };

    const csv=[
      ['Tracking ID','Customer','Destination','Driver','Date','Status','Weight kg'],
      ...filtered.map(s=>[
        s.id,s.customer,s.destination,s.driver,
        s.date,s.status,s.weight
      ])
    ].map(row=>row.map(quote).join(',')).join('\n');

    const url=URL.createObjectURL(
      new Blob(['\uFEFF'+csv],{
        type:'text/csv;charset=utf-8'
      })
    );

    const a=document.createElement('a');
    a.href=url;
    a.download='nexa-shipments.csv';
    a.click();
    window.setTimeout(()=>URL.revokeObjectURL(url),1000);

    setNotice(tr('CSV exported','فایل خروجی آماده شد'));
  }

  const activity:Record<string,number[]>={
    '7d':[42,68,52,85,74,93,66],
    '30d':[62,85,76,98],
    '1y':[35,46,55,48,62,75,66,87,79,94,86,100]
  };

  const chartValues=activity[range];

  const chartLabels=range==='7d'
    ?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
    :range==='30d'
      ?['W1','W2','W3','W4']
      :['Jan','Feb','Mar','Apr','May','Jun',
        'Jul','Aug','Sep','Oct','Nov','Dec'];

  const activeDriver=drivers.find(d=>d.id===driverId);

  return <div
    className={'lg-page lg-theme-'+theme}
    dir={fa?'rtl':'ltr'}>

    <header className="lg-header">

      <div>
        <span className="lg-eyebrow">
          <Truck size={15}/>
          NEXA / OPERATIONS
        </span>

        <h1>{tr('Logistics overview','مدیریت لجستیک')}</h1>

        <p>{tr(
          'Manage shipments, fleet and delivery operations.',
          'مدیریت ارسال ها، ناوگان و عملیات تحویل.'
        )}</p>

        <small className="lg-demo">
          {tr('Demo workspace','محیط آزمایشی')}
        </small>
      </div>

      <div className="lg-header-actions">

        <button className="lg-btn"
          onClick={exportCSV}>
          <Download size={16}/>
          {tr('Export','خروجی')}
        </button>

        <button className="lg-primary"
          onClick={newShipment}>
          <Plus size={17}/>
          {tr('New shipment','ارسال جدید')}
        </button>

      </div>

    </header>

    <div className="lg-stats">

      {stats.map((s,i)=>{
        const Icon=s.icon;

        return <article className="lg-card lg-stat"
          key={s.title}>

          <div className="lg-stat-top">
            <span style={{color:s.color}}>
              <Icon size={21}/>
            </span>
            <ArrowUpRight size={15}/>
          </div>

          <p>{s.title}</p>

          <strong>{s.value.toLocaleString(
            fa?'fa-IR':'en-US'
          )}</strong>

          <svg viewBox="0 0 150 34"
            className="lg-sparkline">

            <path
              d={[
                'M0 30L20 22L40 27L60 13L80 19L100 7L120 15L150 2',
                'M0 25L20 29L40 15L60 18L80 7L100 13L120 3L150 10',
                'M0 32L20 25L40 27L60 17L80 21L100 7L120 11L150 2',
                'M0 9L20 13L40 7L60 19L80 14L100 25L120 19L150 28'
              ][i]}
              fill="none"
              stroke={s.color}
              strokeWidth="2"
            />

          </svg>

          <small>{tr('Current records','اطلاعات فعلی')}</small>

        </article>;
      })}

    </div>

    <div className="lg-grid">

      <section className="lg-card lg-activity">

        <div className="lg-card-head">
          <div>
            <h3>{tr('Shipment activity','فعالیت ارسال ها')}</h3>
            <p>{tr('Illustrative volume trend','نمودار نمونه ارسال ها')}</p>
          </div>

          <select value={range}
            aria-label="Chart period"
            onChange={e=>setRange(e.target.value)}>
            <option value="7d">7 days</option>
            <option value="30d">30 days</option>
            <option value="1y">12 months</option>
          </select>
        </div>

        <div className="lg-chart-summary">
          <strong>{shipments.length}</strong>
          <span><TrendingUp size={15}/>
            {tr('Current shipments','ارسال ثبت شده')}
          </span>
        </div>

        <div className="lg-chart">

          <div className="lg-axis">
            <span>100</span>
            <span>75</span>
            <span>50</span>
            <span>25</span>
            <span>0</span>
          </div>

          <div className="lg-bars">

            {chartValues.map((value,i)=>
              <div className="lg-bar-group"
                key={i}>

                <div className="lg-bar-pair">

                  <div
                    className="lg-bar lg-bar-green"
                    style={{height:value+'%'}}
                    title={'Demo delivered: '+value}
                  />

                  <div
                    className="lg-bar lg-bar-blue"
                    style={{height:value*.65+'%'}}
                    title={'Demo transit: '+Math.round(value*.65)}
                  />

                </div>

                <span>{chartLabels[i]}</span>

              </div>
            )}

          </div>

        </div>

        <div className="lg-legend">
          <span><i style={{background:'#10b981'}}/>
            {tr('Delivered','تحویل شده')}
          </span>
          <span><i style={{background:'#426ee5'}}/>
            {tr('In transit','در مسیر')}
          </span>
        </div>

      </section>

      <section className="lg-card lg-performance">

        <div className="lg-card-head">
          <div>
            <h3>{tr('Delivery performance','عملکرد تحویل')}</h3>
            <p>{tr('Completion rate','نرخ تکمیل ارسال')}</p>
          </div>
          <CheckCircle size={19}/>
        </div>

        <svg viewBox="0 0 240 165"
          className="lg-gauge">

          <path d="M35 140A85 85 0 0 1 205 140"
            stroke="var(--lg-soft)"
            strokeWidth="17"
            strokeLinecap="round"
            fill="none"/>

          <path d="M35 140A85 85 0 0 1 205 140"
            stroke="#10b981"
            strokeWidth="17"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray={`${completion} 100`}
            fill="none"/>

          <text x="120" y="116"
            fill="currentColor"
            textAnchor="middle"
            fontSize="37">
            {completion}%
          </text>

          <text x="120" y="140"
            fill="var(--lg-muted)"
            textAnchor="middle"
            fontSize="11">
            {tr('Completed','تکمیل شده')}
          </text>

        </svg>

        <div className="lg-performance-list">

          {[
            ['Delivered',delivered],
            ['In transit',transit],
            ['Pending',pending],
            ['Delayed',delayed]
          ].map(([status,value])=>
            <div key={status}>
              <StatusBadge status={String(status)} fa={fa}/>
              <strong>{value}</strong>
            </div>
          )}

        </div>

      </section>

      <section className="lg-card lg-map">

        <div className="lg-card-head">
          <div>
            <h3>{tr('Shipment network','شبکه ارسال')}</h3>
            <p>{tr('Interactive route illustration','نمای مفهومی مسیر ارسال')}</p>
          </div>

          <span className="lg-status lg-green">
            <i/>{tr('Simulation','شبیه سازی')}
          </span>
        </div>

        <div className="lg-map-select">
          <Navigation size={16}/>
          <select
            value={selected?.id||''}
            onChange={e=>setSelectedId(e.target.value)}>

            {!shipments.length&&<option value="">No shipments</option>}

            {shipments.map(s=>
              <option key={s.id} value={s.id}>
                {s.id} - {s.destination}
              </option>
            )}

          </select>
        </div>

        <Network selected={selected} fa={fa}/>

        {selected&&
          <div className="lg-map-bottom">
            <div>
              <MapPin size={18}/>
              <span>{selected.destination}</span>
            </div>
            <StatusBadge status={selected.status} fa={fa}/>
            <button className="lg-btn"
              onClick={()=>setModal('track')}>
              {tr('Details','جزئیات')}
              <ArrowUpRight size={15}/>
            </button>
          </div>
        }

      </section>

      <section className="lg-card lg-fleet">

        <div className="lg-card-head">
          <div>
            <h3>{tr('Fleet overview','مدیریت ناوگان')}</h3>
            <p>{tr('Drivers and vehicles','رانندگان و خودروها')}</p>
          </div>
          <Truck size={19}/>
        </div>

        <div className="lg-fleet-summary">
          <div>
            <strong>{drivers.length}</strong>
            <small>{tr('Vehicles','خودرو')}</small>
          </div>
          <div>
            <strong>{drivers.filter(d=>
              d.status==='Available'
            ).length}</strong>
            <small>{tr('Available','آماده')}</small>
          </div>
        </div>

        <div className="lg-driver-list">

          {drivers.map(d=>
            <button className="lg-driver"
              key={d.id}
              onClick={()=>{
                setDriverId(d.id);
                setModal('driver');
              }}>

              <span className="lg-avatar">
                {d.name.split(' ').map(n=>n[0]).join('')}
              </span>

              <div>
                <strong>{d.name}</strong>
                <small>{d.vehicle}</small>
                <StatusBadge status={d.status} fa={fa}/>
              </div>

              <ChevronRight size={16}/>

            </button>
          )}

        </div>

      </section>

      <section className="lg-card lg-table-card">

        <div className="lg-card-head">

          <div>
            <h3>{tr('Recent shipments','ارسال های اخیر')}</h3>
            <p>{filtered.length} {tr('records found','رکورد یافت شد')}</p>
          </div>

          <button className="lg-btn"
            onClick={()=>{
              setQuery('');
              setFilter('all');
              setPage(1);
              setNotice(tr('Filters cleared','فیلترها پاک شدند'));
            }}>
            <RefreshCw size={15}/>
            {tr('Reset','بازنشانی')}
          </button>

        </div>

        <div className="lg-table-filters">

          <div className="lg-search">
            <Search size={17}/>
            <input value={query}
              placeholder={tr('Search shipments...','جستجوی ارسال ها...')}
              onChange={e=>{
                setQuery(e.target.value);
                setPage(1);
              }}/>
          </div>

          <div className="lg-filter-select">
            <SlidersHorizontal size={16}/>
            <select value={filter}
              onChange={e=>{
                setFilter(e.target.value);
                setPage(1);
              }}>

              <option value="all">
                {tr('All statuses','همه وضعیت ها')}
              </option>

              {statuses.map(s=>
                <option key={s}>{s}</option>
              )}

            </select>
          </div>

          <button className="lg-primary"
            onClick={newShipment}>
            <Plus size={16}/>
            {tr('Add shipment','افزودن ارسال')}
          </button>

        </div>

        <div className="lg-table-scroll">

          <table>

            <thead>
              <tr>
                {[
                  tr('Tracking ID','کد رهگیری'),
                  tr('Customer','مشتری'),
                  tr('Destination','مقصد'),
                  tr('Driver','راننده'),
                  tr('Delivery date','تاریخ تحویل'),
                  tr('Status','وضعیت'),
                  tr('Actions','عملیات')
                ].map(h=><th key={h}>{h}</th>)}
              </tr>
            </thead>

            <tbody>

              {rows.map(s=>
                <tr key={s.id}>

                  <td>
                    <span className="lg-tracking-id">
                      <Package size={16}/>
                      {s.id}
                    </span>
                  </td>

                  <td>{s.customer}</td>
                  <td>{s.destination}</td>
                  <td>{s.driver}</td>
                  <td>{s.date}</td>

                  <td>
                    <StatusBadge status={s.status} fa={fa}/>
                  </td>

                  <td>
                    <div className="lg-row-actions">

                      <button
                        title={tr('Track','رهگیری')}
                        aria-label={tr('Track','رهگیری')}
                        onClick={()=>{
                          setSelectedId(s.id);
                          setModal('track');
                        }}>
                        <Eye size={16}/>
                      </button>

                      <button
                        title={tr('Edit','ویرایش')}
                        aria-label={tr('Edit','ویرایش')}
                        onClick={()=>editShipment(s)}>
                        <Edit3 size={16}/>
                      </button>

                      <button
                        className="lg-delete-icon"
                        title={tr('Delete','حذف')}
                        aria-label={tr('Delete','حذف')}
                        onClick={()=>{
                          setRemoveId(s.id);
                          setModal('delete');
                        }}>
                        <Trash2 size={16}/>
                      </button>

                    </div>
                  </td>

                </tr>
              )}

              {!rows.length&&
                <tr>
                  <td colSpan={7} className="lg-empty">
                    <Package size={30}/>
                    <p>{tr('No shipments found','ارسالی یافت نشد')}</p>
                  </td>
                </tr>
              }

            </tbody>

          </table>

        </div>

        <div className="lg-pagination">

          <span>
            {tr('Page','صفحه')} {currentPage} / {pages}
          </span>

          <div>
            <button className="lg-btn"
              disabled={currentPage<=1}
              onClick={()=>setPage(currentPage-1)}>
              <ChevronLeft size={16}/>
            </button>

            <button className="lg-btn"
              disabled={currentPage>=pages}
              onClick={()=>setPage(currentPage+1)}>
              <ChevronRight size={16}/>
            </button>
          </div>

        </div>

      </section>

      <section className="lg-card lg-bottom-card">

        <Warehouse size={24}/>

        <h3>{tr('Warehouse operations','عملیات انبار')}</h3>

        <strong>{pending}</strong>

        <p>{tr('Shipments awaiting dispatch','ارسال های منتظر خروج')}</p>

        <button className="lg-btn"
          onClick={()=>{
            setFilter('Pending');
            setQuery('');
            setPage(1);
            document.querySelector('.lg-table-card')
              ?.scrollIntoView({behavior:'smooth'});
          }}>
          {tr('View pending','مشاهده موارد منتظر')}
          <ArrowUpRight size={15}/>
        </button>

      </section>

      <section className="lg-card lg-bottom-card">

        <Route size={24}/>

        <h3>{tr('Active routes','مسیرهای فعال')}</h3>

        <strong>{transit}</strong>

        <p>{tr('Shipments currently in transit','ارسال های در حال انتقال')}</p>

        <button className="lg-btn"
          onClick={()=>{
            setFilter('In transit');
            setQuery('');
            setPage(1);
            document.querySelector('.lg-table-card')
              ?.scrollIntoView({behavior:'smooth'});
          }}>
          {tr('View routes','مشاهده مسیرها')}
          <ArrowUpRight size={15}/>
        </button>

      </section>

      <section className="lg-card lg-bottom-card">

        <AlertTriangle size={24}/>

        <h3>{tr('Delivery exceptions','مشکلات تحویل')}</h3>

        <strong>{delayed}</strong>

        <p>{tr('Shipments requiring attention','ارسال های نیازمند بررسی')}</p>

        <button className="lg-btn"
          onClick={()=>{
            setFilter('Delayed');
            setQuery('');
            setPage(1);
            document.querySelector('.lg-table-card')
              ?.scrollIntoView({behavior:'smooth'});
          }}>
          {tr('Review delays','بررسی تاخیرها')}
          <ArrowUpRight size={15}/>
        </button>

      </section>

    </div>

    {modal&&

      <div className="lg-overlay"
        onClick={()=>setModal('')}>

        <section className="lg-modal"
          role="dialog"
          aria-modal="true"
          aria-label={modal}
          onClick={e=>e.stopPropagation()}>

          <button className="lg-close"
            aria-label="Close"
            onClick={()=>setModal('')}>
            <X size={21}/>
          </button>

          {(modal==='new'||modal==='edit')&&draft&&
            <form onSubmit={e=>{
              e.preventDefault();
              saveShipment();
            }}>

              <div className="lg-modal-icon">
                <Package size={25}/>
              </div>

              <h2>{modal==='new'
                ?tr('New shipment','ارسال جدید')
                :tr('Edit shipment','ویرایش ارسال')}</h2>

              <p>{tr('Manage shipment information','مدیریت اطلاعات ارسال')}</p>

              <div className="lg-form-grid">

                <label>
                  {tr('Customer','مشتری')}
                  <input required autoFocus
                    value={draft.customer}
                    onChange={e=>setDraft({
                      ...draft,customer:e.target.value
                    })}/>
                </label>

                <label>
                  {tr('Destination','مقصد')}
                  <input required
                    value={draft.destination}
                    onChange={e=>setDraft({
                      ...draft,destination:e.target.value
                    })}/>
                </label>

                <label>
                  {tr('Driver','راننده')}
                  <select value={draft.driver}
                    onChange={e=>setDraft({
                      ...draft,driver:e.target.value
                    })}>

                    {drivers.map(d=>
                      <option key={d.id}>{d.name}</option>
                    )}

                  </select>
                </label>

                <label>
                  {tr('Delivery date','تاریخ تحویل')}
                  <input required type="date"
                    value={draft.date}
                    onChange={e=>setDraft({
                      ...draft,date:e.target.value
                    })}/>
                </label>

                <label>
                  {tr('Weight (kg)','وزن (کیلوگرم)')}
                  <input required type="number"
                    min="0.1" step="0.1"
                    value={draft.weight}
                    onChange={e=>setDraft({
                      ...draft,weight:Number(e.target.value)
                    })}/>
                </label>

                <label>
                  {tr('Status','وضعیت')}
                  <select value={draft.status}
                    onChange={e=>setDraft({
                      ...draft,status:e.target.value as Status
                    })}>
                    {statuses.map(s=>
                      <option key={s}>{s}</option>
                    )}
                  </select>
                </label>

              </div>

              <div className="lg-modal-actions">
                <button type="button" className="lg-btn"
                  onClick={()=>setModal('')}>
                  {tr('Cancel','انصراف')}
                </button>
                <button type="submit" className="lg-primary">
                  <CheckCircle size={16}/>
                  {tr('Save shipment','ذخیره ارسال')}
                </button>
              </div>

            </form>
          }

          {modal==='delete'&&
            <div className="lg-delete-dialog">

              <div className="lg-warning-icon">
                <AlertTriangle size={37}/>
              </div>

              <h2>{tr('Delete shipment?','حذف ارسال؟')}</h2>

              <p>{tr(
                'Are you sure you want to delete this shipment? This action cannot be undone.',
                'آیا از حذف این ارسال مطمئن هستید؟ این عملیات قابل بازگشت نیست.'
              )}</p>

              <strong>{removeId}</strong>

              <div className="lg-modal-actions">

                <button className="lg-btn" autoFocus
                  onClick={()=>setModal('')}>
                  {tr('Cancel','انصراف')}
                </button>

                <button className="lg-danger"
                  onClick={deleteShipment}>
                  <Trash2 size={16}/>
                  {tr('Delete','حذف')}
                </button>

              </div>

            </div>
          }

          {modal==='track'&&selected&&
            <div>

              <div className="lg-modal-icon">
                <Navigation size={24}/>
              </div>

              <h2>{tr('Track shipment','رهگیری ارسال')}</h2>
              <p>{selected.id} / {selected.customer}</p>

              <StatusBadge status={selected.status} fa={fa}/>

              <Network selected={selected} fa={fa}/>

              <div className="lg-detail-list">
                <span><MapPin size={17}/>{selected.destination}</span>
                <span><Users size={17}/>{selected.driver}</span>
                <span><CalendarDays size={17}/>{selected.date}</span>
                <span><Package size={17}/>{selected.weight} kg</span>
              </div>

              <p>{tr(
                'This route is simulated, not live GPS tracking.',
                'این مسیر آزمایشی است و رهگیری زنده GPS نیست.'
              )}</p>

              <div className="lg-modal-actions">

                <button className="lg-btn"
                  onClick={()=>setModal('')}>
                  {tr('Close','بستن')}
                </button>

                <button className="lg-primary"
                  onClick={()=>editShipment(selected)}>
                  <Edit3 size={16}/>
                  {tr('Update shipment','ویرایش ارسال')}
                </button>

              </div>

            </div>
          }

          {modal==='driver'&&activeDriver&&
            <div>

              <div className="lg-modal-icon">
                <Truck size={25}/>
              </div>

              <h2>{activeDriver.name}</h2>
              <p>{activeDriver.vehicle}</p>

              <StatusBadge
                status={activeDriver.status}
                fa={fa}/>

              <div className="lg-driver-form">

                <label>
                  {tr('Vehicle status','وضعیت خودرو')}

                  <select value={activeDriver.status}
                    onChange={e=>setDrivers(old=>
                      old.map(d=>d.id===driverId
                        ?{...d,status:e.target.value}:d)
                    )}>
                    <option>Available</option>
                    <option>On route</option>
                    <option>Maintenance</option>
                  </select>

                </label>

                <label>
                  <span>
                    <Fuel size={16}/>
                    {tr('Fuel level','میزان سوخت')}
                    {' '}{activeDriver.fuel}%
                  </span>

                  <input type="range"
                    min="0" max="100"
                    value={activeDriver.fuel}
                    onChange={e=>setDrivers(old=>
                      old.map(d=>d.id===driverId
                        ?{...d,fuel:Number(e.target.value)}:d)
                    )}/>

                </label>

              </div>

              <div className="lg-modal-actions">

                <button className="lg-primary"
                  onClick={()=>{
                    setModal('');
                    setNotice(tr(
                      'Vehicle updated','خودرو به روز شد'
                    ));
                  }}>
                  <CheckCircle size={16}/>
                  {tr('Done','تایید')}
                </button>

              </div>

            </div>
          }

        </section>

      </div>
    }

    {notice&&
      <div className="lg-toast" role="status">
        <span>{notice}</span>
        <button onClick={()=>setNotice('')}
          aria-label="Dismiss">
          <X size={17}/>
        </button>
      </div>
    }

  </div>;
}
