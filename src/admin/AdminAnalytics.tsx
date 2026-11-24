
import {useState,useEffect} from 'react';
import {
  Eye, Users, MousePointerClick, CalendarDays,
  Plus, Download, X, Monitor, Smartphone,
  Tablet, Sparkles, Search, Check, Settings,
  BarChart3, ArrowUpRight, Globe
} from 'lucide-react';

import './admin-analytics.css';

type Props = {
  fa?: boolean;
  theme?: string;
};

type Day = {
  date: string;
  views: number;
  visitors: number;
  clicks: number;
  bookings: number;
  revenue: number;
  returning: number;
  desktop: number;
  mobile: number;
  tablet: number;
  direct: number;
  organic: number;
  social: number;
  referral: number;
};

type NumericKey = Exclude<keyof Day,'date'>;

const widgetKeys = [
  'revenue',
  'activity',
  'retention',
  'lodges',
  'devices',
  'sources',
  'insights'
] as const;

type Widget = typeof widgetKeys[number];

const lodgeNames = [
  'Spruce Hill Lodge',
  'Maple Cottage',
  'Evergreen Pine Lodge',
  'Alpine Hideaway',
  'Golden Meadow Cabin',
  'Silent Lake Retreat'
];

const photos = [
  'spruce','maple','evergreen',
  'alpine','meadow','lake'
];

const prices = [450,290,359,520,380,420];

function dateKey(d:Date){
  return [
    d.getFullYear(),
    String(d.getMonth()+1).padStart(2,'0'),
    String(d.getDate()).padStart(2,'0')
  ].join('-');
}

function dateAgo(n:number){
  const d=new Date();
  d.setDate(d.getDate()-n);
  return dateKey(d);
}

function makeDays():Day[]{
  return Array.from({length:180},(_,i)=>{
    const visitors=140+(i*37%160)+Math.round(i*.7);
    const views=visitors*2+i%80;
    const clicks=Math.round(visitors*.43);
    const bookings=Math.round(clicks*.24);
    const returning=Math.round(visitors*(.48+(i%9)*.025));

    const desktop=Math.round(visitors*.56);
    const mobile=Math.round(visitors*.32);

    const direct=Math.round(visitors*.31);
    const organic=Math.round(visitors*.39);
    const social=Math.round(visitors*.21);

    return {
      date:dateAgo(179-i),
      views,
      visitors,
      clicks,
      bookings,
      revenue:bookings*prices[i%6],
      returning,
      desktop,
      mobile,
      tablet:visitors-desktop-mobile,
      direct,
      organic,
      social,
      referral:visitors-direct-organic-social
    };
  });
}

function loadWidgets():Widget[]{
  try{
    const data=JSON.parse(
      localStorage.getItem('nexa-analytics-widgets-v1')||'null'
    );

    return Array.isArray(data)
      ?widgetKeys.filter(k=>data.includes(k))
      :[...widgetKeys];

  }catch{
    return [...widgetKeys];
  }
}

export default function AdminAnalytics({
  fa=false,theme='dark'
}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  const [days]=useState(makeDays);
  const [range,setRange]=useState(30);
  const [end,setEnd]=useState(dateAgo(0));

  const [widgets,setWidgets]=useState(loadWidgets);
  const [custom,setCustom]=useState(false);

  const [metric,setMetric]=useState<
    'revenue'|'visitors'|'bookings'
  >('revenue');

  const [query,setQuery]=useState('');
  const [sort,setSort]=useState('revenue');
  const [hover,setHover]=useState<number|null>(null);
  const [insight,setInsight]=useState('revenue');

  useEffect(()=>{
    try{
      localStorage.setItem(
        'nexa-analytics-widgets-v1',
        JSON.stringify(widgets)
      );
    }catch{}
  },[widgets]);

  useEffect(()=>{
    if(!custom)return;

    const close=(e:KeyboardEvent)=>{
      if(e.key==='Escape')setCustom(false);
    };

    window.addEventListener('keydown',close);

    return ()=>{
      window.removeEventListener('keydown',close);
    };
  },[custom]);

  const endIndex=days.findIndex(d=>d.date===end);

  const current=days.slice(
    Math.max(0,endIndex-range+1),
    endIndex+1
  );

  const previous=days.slice(
    Math.max(0,endIndex-range*2+1),
    Math.max(0,endIndex-range+1)
  );

  const sum=(rows:Day[],key:NumericKey)=>
    rows.reduce((s,d)=>s+d[key],0);

  const total=(key:NumericKey)=>sum(current,key);

  const number=(v:number)=>
    new Intl.NumberFormat(
      fa?'fa-IR':'en-US'
    ).format(v);

  const money=(v:number)=>
    new Intl.NumberFormat(
      fa?'fa-IR':'en-US',
      {
        style:'currency',
        currency:'USD',
        maximumFractionDigits:0
      }
    ).format(v);

  const change=(key:NumericKey)=>{
    const p=sum(previous,key);

    return previous.length===current.length&&p
      ?(total(key)-p)/p*100
      :null;
  };

  const visitors=total('visitors');

  const returning=visitors
    ?Math.round(total('returning')/visitors*100)
    :0;

  const conversion=visitors
    ?total('bookings')/visitors*100
    :0;

  const weekdays=Array.from({length:7},(_,i)=>{

    const rows=current.filter(d=>
      new Date(d.date+'T12:00:00').getDay()===i
    );

    return {
      name:new Intl.DateTimeFormat(
        fa?'fa-IR':'en-US',
        {weekday:'short'}
      ).format(new Date(2026,0,4+i)),

      value:rows.length
        ?Math.round(sum(rows,'visitors')/rows.length)
        :0
    };
  });

  const peak=Math.max(1,...weekdays.map(d=>d.value));

  const allLodges=lodgeNames.map((name,i)=>{

    const rows=current.filter(d=>
      days.indexOf(d)%6===i
    );

    return {
      name,
      image:'/images/woodnest/real/'+photos[i]+'.jpg',
      bookings:sum(rows,'bookings'),
      revenue:sum(rows,'revenue'),
      views:sum(rows,'views')
    };
  });

  const lodges=allLodges.filter(l=>
    l.name.toLowerCase().includes(query.toLowerCase())
  ).sort((a,b)=>
    sort==='bookings'
      ?b.bookings-a.bookings
      :b.revenue-a.revenue
  );

  const deviceData=[
    {
      label:tr('Desktop','دسکتاپ'),
      value:total('desktop'),
      color:'#65c9a3',
      icon:Monitor
    },
    {
      label:tr('Mobile','موبایل'),
      value:total('mobile'),
      color:'#83a7e9',
      icon:Smartphone
    },
    {
      label:tr('Tablet','تبلت'),
      value:total('tablet'),
      color:'#d9ba7b',
      icon:Tablet
    }
  ];

  const sources=[
    {
      label:tr('Organic search','جستجوی طبیعی'),
      value:total('organic'),
      color:'#65c9a3'
    },
    {
      label:tr('Direct','ورود مستقیم'),
      value:total('direct'),
      color:'#83a7e9'
    },
    {
      label:tr('Social media','شبکه های اجتماعی'),
      value:total('social'),
      color:'#d9ba7b'
    },
    {
      label:tr('Referral','ارجاعی'),
      value:total('referral'),
      color:'#a78bce'
    }
  ];

  const max=Math.max(
    1,
    ...current.map(d=>d[metric]),
    ...previous.map(d=>d[metric])
  );

  function points(rows:Day[]){
    return rows.map((d,i)=>({
      x:58+i*582/Math.max(1,rows.length-1),
      y:178-d[metric]/max*150
    }));
  }

  const pts=points(current);

  function line(p:{x:number;y:number}[]){
    return p.map((v,i)=>
      (i?'L':'M')+v.x+' '+v.y
    ).join(' ');
  }

  const area=pts.length
    ?line(pts)+' L'+pts[pts.length-1].x+' 178 L58 178 Z'
    :'';

  const metricName=metric==='revenue'
    ?tr('Revenue','درآمد')
    :metric==='visitors'
      ?tr('Visitors','بازدیدکنندگان')
      :tr('Bookings','رزروها');

  const formatMetric=(v:number)=>
    metric==='revenue'?money(v):number(v);

  const labels:Record<Widget,string>={
    revenue:tr('Revenue performance','عملکرد درآمد'),
    activity:tr('Most active day','فعال ترین روز'),
    retention:tr('Returning visitor rate','نرخ بازدید مجدد'),
    lodges:tr('Top performing lodges','اقامتگاه های برتر'),
    devices:tr('Visitors by device','دستگاه بازدیدکنندگان'),
    sources:tr('Traffic sources','منابع ورودی'),
    insights:tr('Nexa Insights','تحلیل نکسا')
  };

  function exportCSV(){

    const cols=[
      'date','views','visitors',
      'clicks','bookings','revenue'
    ] as const;

    const csv=[
      cols.join(','),
      ...current.map(d=>
        cols.map(k=>d[k]).join(',')
      )
    ].join(String.fromCharCode(13,10));

    const url=URL.createObjectURL(
      new Blob(
        [String.fromCharCode(65279)+csv],
        {type:'text/csv;charset=utf-8'}
      )
    );

    const a=document.createElement('a');
    a.href=url;
    a.download='nexa-analytics-demo.csv';
    a.click();

    window.setTimeout(()=>{
      URL.revokeObjectURL(url);
    },1000);
  }

  const topSource=[...sources].sort(
    (a,b)=>b.value-a.value
  )[0];

  const topLodge=[...allLodges].sort(
    (a,b)=>b.revenue-a.revenue
  )[0];

  const insights=insight==='revenue'
    ?tr(
      'Demo revenue is '+money(total('revenue'))+
      '. '+topLodge.name+' leads revenue in this period.',
      'درآمد نمونه '+money(total('revenue'))+
      ' است. '+topLodge.name+' بیشترین درآمد را دارد.'
    )
    :insight==='traffic'
      ?tr(
        topSource.label+' is the largest traffic source with '+
        number(topSource.value)+' visits.',
        topSource.label+' با '+number(topSource.value)+
        ' بازدید بزرگترین منبع ورودی است.'
      )
      :tr(
        returning+'% of recorded visitors are returning. Booking rate is '+
        conversion.toFixed(2)+'%.',
        returning+' درصد بازدیدکنندگان بازگشتی هستند. نرخ رزرو '+
        conversion.toFixed(2)+' درصد است.'
      );

  const kpis=[
    {
      key:'views',
      label:tr('Page views','بازدید صفحات'),
      icon:Eye,
      color:'#83a7e9'
    },
    {
      key:'visitors',
      label:tr('Visitors','بازدیدکنندگان'),
      icon:Users,
      color:'#65c9a3'
    },
    {
      key:'clicks',
      label:tr('Total clicks','کل کلیک ها'),
      icon:MousePointerClick,
      color:'#d9ba7b'
    },
    {
      key:'bookings',
      label:tr('Bookings','رزروها'),
      icon:CalendarDays,
      color:'#65c9a3'
    }
  ] as const;

  let deviceOffset=0;

  const deviceSegments=deviceData.map(d=>{
    const percent=d.value/Math.max(1,visitors)*100;

    const item={
      ...d,
      percent,
      offset:deviceOffset
    };

    deviceOffset+=percent;

    return item;
  });

  return <div
    className={'na-page na-'+theme}
    dir={fa?'rtl':'ltr'}>

    <section className="na-heading">

      <div>

        <small className="na-brand">
          <BarChart3 size={15}/>
          NEXA / ANALYTICS STUDIO
        </small>

        <h1>
          {tr('Analytics overview','نمای کلی تحلیل داده')}
        </h1>

        <p>
          {tr(
            'Understand your business performance.',
            'عملکرد کسب و کار خود را بررسی کنید.'
          )}
          {' / '}
          {tr('Demo data','داده آزمایشی')}
        </p>

      </div>

      <div className="na-actions">

        <input
          aria-label={tr('End date','تاریخ پایان')}
          type="date"
          min={dateAgo(90)}
          max={dateAgo(0)}
          value={end}
          onChange={e=>{
            if(days.some(d=>d.date===e.target.value)){
              setEnd(e.target.value);
              setHover(null);
            }
          }}/>

        <select
          value={range}
          aria-label={tr('Date range','بازه زمانی')}
          onChange={e=>{
            setRange(Number(e.target.value));
            setHover(null);
          }}>

          {[7,30,90].map(n=>
            <option key={n} value={n}>
              {tr('Last '+n+' days',n+' روز اخیر')}
            </option>
          )}

        </select>

        <button onClick={exportCSV}>
          <Download size={16}/>
          {tr('Export','خروجی')}
        </button>

        <button
          className="na-primary"
          onClick={()=>setCustom(true)}>
          <Plus size={16}/>
          {tr('Add widget','افزودن ویجت')}
        </button>

      </div>

    </section>

    <div className="na-kpis">

      {kpis.map(item=>{

        const Icon=item.icon;
        const delta=change(item.key);

        const values=current.slice(-10).map(
          d=>d[item.key]
        );

        const top=Math.max(1,...values);

        const spark=values.map((v,i)=>
          (i?'L':'M')+
          (i*100/Math.max(1,values.length-1))+
          ' '+(26-v/top*23)
        ).join(' ');

        return <article
          className="na-card na-kpi"
          key={item.key}>

          <div className="na-kpi-head">

            <span>{item.label}</span>

            <span className="na-kpi-icon"
              style={{color:item.color}}>
              <Icon size={19}/>
            </span>

          </div>

          <strong>{number(total(item.key))}</strong>

          <small className={
            delta!==null&&delta<0
              ?'na-negative':'na-positive'
          }>

            {delta===null
              ?'-'
              :(delta>=0?'+':'')+delta.toFixed(1)+'%'}

            {' '}

            <span>
              {tr(
                'vs. previous period',
                'نسبت به دوره قبل'
              )}
            </span>

          </small>

          <svg className="na-sparkline"
            viewBox="0 0 100 30"
            aria-hidden="true">

            <path
              d={spark}
              fill="none"
              stroke={item.color}
              strokeWidth="1.7"
              strokeLinejoin="round"/>

          </svg>

        </article>;

      })}

    </div>

    <div className="na-grid">

      {widgets.includes('revenue')&&

        <section className="na-card na-wide">

          <div className="na-card-head">

            <div>

              <h3>{labels.revenue}</h3>

              <small>
                {tr(
                  'Current and previous period',
                  'مقایسه دوره فعلی و قبلی'
                )}
              </small>

            </div>

            <select
              value={metric}
              aria-label={tr('Chart metric','نوع نمودار')}
              onChange={e=>{
                setMetric(e.target.value as typeof metric);
                setHover(null);
              }}>

              <option value="revenue">
                {tr('Revenue','درآمد')}
              </option>

              <option value="visitors">
                {tr('Visitors','بازدیدکنندگان')}
              </option>

              <option value="bookings">
                {tr('Bookings','رزروها')}
              </option>

            </select>

          </div>

          <div className="na-hero-number">

            {formatMetric(total(metric))}

            {change(metric)!==null&&
              <small className={
                Number(change(metric))>=0
                  ?'na-positive':'na-negative'
              }>
                {Number(change(metric))>=0?'+':''}
                {Number(change(metric)).toFixed(1)}%
              </small>
            }

          </div>

          <div className="na-chart">

            <svg viewBox="0 0 660 215"
              role="img"
              aria-label={metricName}>

              <defs>

                <linearGradient id="na-area-fill"
                  x1="0" y1="0" x2="0" y2="1">

                  <stop stopColor="#65c9a3"
                    stopOpacity=".32"/>

                  <stop offset="1"
                    stopColor="#65c9a3"
                    stopOpacity=".01"/>

                </linearGradient>

              </defs>

              {[0,1,2,3,4].map(i=>

                <g key={i}>

                  <path
                    d={'M58 '+(28+i*37.5)+'H640'}
                    stroke="var(--na-border)"
                    strokeDasharray="3 5"/>

                  <text x="50"
                    y={32+i*37.5}
                    textAnchor="end"
                    fontSize="9"
                    fill="var(--na-muted)">

                    {new Intl.NumberFormat('en-US',{
                      notation:'compact',
                      maximumFractionDigits:1
                    }).format(max*(1-i/4))}

                  </text>

                </g>

              )}

              <path d={area} fill="url(#na-area-fill)"/>

              {previous.length===current.length&&

                <path
                  d={line(points(previous))}
                  fill="none"
                  stroke="#83a7e9"
                  strokeWidth="1.6"
                  strokeDasharray="5 4"
                  strokeOpacity=".85"/>

              }

              <path d={line(pts)}
                fill="none"
                stroke="#65c9a3"
                strokeWidth="2.5"
                strokeLinejoin="round"/>

              {pts.map((p,i)=>

                <g key={i}>

                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={hover===i?5:2}
                    fill="#65c9a3"/>

                  <rect
                    x={p.x-3}
                    y="12"
                    width={Math.max(6,582/pts.length)}
                    height="170"
                    fill="transparent"
                    onMouseEnter={()=>setHover(i)}
                    onMouseLeave={()=>setHover(null)}>

                    <title>
                      {current[i].date}:
                      {' '}
                      {formatMetric(current[i][metric])}
                    </title>

                  </rect>

                  {(i===0||
                    i===pts.length-1||
                    i%Math.ceil(pts.length/5)===0)&&

                    <text x={p.x}
                      y="200"
                      fontSize="9"
                      textAnchor="middle"
                      fill="var(--na-muted)">

                      {current[i].date.slice(5)}

                    </text>

                  }

                </g>

              )}

              {hover!==null&&pts[hover]&&

                <line
                  x1={pts[hover].x}
                  x2={pts[hover].x}
                  y1="20"
                  y2="178"
                  stroke="var(--na-muted)"
                  strokeDasharray="3 4"
                  pointerEvents="none"/>

              }

            </svg>

          </div>

          <div className="na-chart-note">

            {hover!==null&&current[hover]
              ?current[hover].date+' / '+
                formatMetric(current[hover][metric])
              :tr(
                'Move your cursor over the chart.',
                'نشانگر را روی نمودار حرکت دهید.'
              )}

          </div>

          <div className="na-legend">

            <span>
              <i style={{background:'#65c9a3'}}/>
              {tr('Current period','دوره فعلی')}
            </span>

            <span>
              <i style={{background:'#83a7e9'}}/>
              {tr('Previous period','دوره قبلی')}
            </span>

          </div>

          <div className="na-three">

            {[
              [
                tr('New visitors','بازدیدکنندگان جدید'),
                number(visitors-total('returning')),
                '#83a7e9'
              ],
              [
                tr('Returning visitors','بازدیدکنندگان بازگشتی'),
                number(total('returning')),
                '#65c9a3'
              ],
              [
                tr('Booking rate','نرخ رزرو'),
                conversion.toFixed(2)+'%',
                '#d9ba7b'
              ]
            ].map(([label,value,color])=>

              <div key={label}
                style={{borderBottomColor:color}}>

                <small>{label}</small>
                <strong>{value}</strong>

              </div>

            )}

          </div>

        </section>

      }

      {(widgets.includes('activity')||
        widgets.includes('retention'))&&

        <div className="na-side">

          {widgets.includes('activity')&&

            <section className="na-card">

              <div className="na-card-head">

                <div>
                  <h3>{labels.activity}</h3>
                  <small>
                    {tr(
                      'Average daily visitors',
                      'میانگین بازدید روزانه'
                    )}
                  </small>
                </div>

                <BarChart3 size={18}/>

              </div>

              <div className="na-bars">

                {weekdays.map((d,i)=>

                  <div key={i}>

                    <strong>
                      {d.value===peak?number(d.value):' '}
                    </strong>

                    <div className="na-bar-track">

                      <i style={{
                        height:d.value/peak*100+'%',
                        background:d.value===peak
                          ?'#65c9a3':undefined
                      }}
                        title={d.name+': '+d.value}
                      />

                    </div>

                    <small>{d.name}</small>

                  </div>

                )}

              </div>

            </section>

          }

          {widgets.includes('retention')&&

            <section className="na-card">

              <h3>{labels.retention}</h3>

              <small>
                {tr(
                  'Visitor retention overview',
                  'نمای کلی بازگشت بازدیدکنندگان'
                )}
              </small>

              <svg className="na-gauge"
                viewBox="0 0 220 150">

                {Array.from({length:42},(_,i)=>

                  <line key={i}
                    x1="110" y1="15"
                    x2="110" y2="31"
                    transform={
                      'rotate('+(-120+i*240/41)+' 110 105)'
                    }
                    stroke={
                      i<Math.round(returning/100*42)
                        ?'#65c9a3':'var(--na-border)'
                    }
                    strokeWidth="4"
                    strokeLinecap="round"/>

                )}

                <text x="110"
                  y="108"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="38">

                  {returning}%

                </text>

                <text x="110"
                  y="128"
                  textAnchor="middle"
                  fill="var(--na-muted)"
                  fontSize="10">

                  {tr('Returning visitors','بازدید مجدد')}

                </text>

              </svg>

            </section>

          }

        </div>

      }

      {widgets.includes('lodges')&&

        <section className="na-card na-wide">

          <div className="na-card-head">

            <div>

              <h3>{labels.lodges}</h3>

              <small>
                {tr(
                  'Analyze your WoodNest collection',
                  'تحلیل عملکرد اقامتگاه های وودنست'
                )}
              </small>

            </div>

            <select value={sort}
              aria-label={tr('Sort lodges','مرتب سازی')}
              onChange={e=>setSort(e.target.value)}>

              <option value="revenue">
                {tr('Revenue','درآمد')}
              </option>

              <option value="bookings">
                {tr('Bookings','رزروها')}
              </option>

            </select>

          </div>

          <div className="na-search">

            <Search size={16}/>

            <input value={query}
              placeholder={tr(
                'Search lodges...',
                'جستجوی اقامتگاه...'
              )}
              onChange={e=>setQuery(e.target.value)}/>

          </div>

          <div className="na-table">

            <table>

              <thead>
                <tr>
                  <th>#</th>
                  <th>{tr('Lodge','اقامتگاه')}</th>
                  <th>{tr('Views','بازدید')}</th>
                  <th>{tr('Bookings','رزروها')}</th>
                  <th>{tr('Revenue','درآمد')}</th>
                </tr>
              </thead>

              <tbody>

                {lodges.map((l,i)=>

                  <tr key={l.name}>

                    <td>{i+1}</td>

                    <td>

                      <div className="na-lodge">

                        <img src={l.image}
                          alt={l.name}
                          loading="lazy"
                          onError={e=>{
                            e.currentTarget.style.display='none';
                          }}/>

                        <strong>{l.name}</strong>

                      </div>

                    </td>

                    <td>{number(l.views)}</td>
                    <td>{number(l.bookings)}</td>

                    <td className="na-positive">
                      {money(l.revenue)}
                    </td>

                  </tr>

                )}

                {!lodges.length&&

                  <tr>

                    <td colSpan={5}>
                      {tr(
                        'No lodges found',
                        'اقامتگاهی یافت نشد'
                      )}
                    </td>

                  </tr>

                }

              </tbody>

            </table>

          </div>

        </section>

      }

      {widgets.includes('devices')&&

        <section className="na-card">

          <h3>{labels.devices}</h3>

          <small>
            {tr('Device distribution','توزیع دستگاه ها')}
          </small>

          <svg className="na-donut"
            viewBox="0 0 160 160">

            <circle
              cx="80" cy="80" r="59"
              fill="none"
              stroke="var(--na-soft)"
              strokeWidth="17"/>

            {deviceSegments.map(d=>

              <circle
                key={d.label}
                cx="80" cy="80" r="59"
                stroke={d.color}
                strokeWidth="17"
                fill="none"
                pathLength="100"
                strokeDasharray={
                  Math.max(0,d.percent-2)+' 100'
                }
                strokeDashoffset={-d.offset}
                transform="rotate(-90 80 80)">

                <title>
                  {d.label}: {d.percent.toFixed(1)}%
                </title>

              </circle>

            )}

            <text x="80" y="78"
              fill="currentColor"
              textAnchor="middle"
              fontSize="24">

              {number(visitors)}

            </text>

            <text x="80" y="96"
              fill="var(--na-muted)"
              textAnchor="middle"
              fontSize="11">

              {tr('Visitors','بازدیدکنندگان')}

            </text>

          </svg>

          {deviceData.map(d=>{

            const Icon=d.icon;

            return <div key={d.label}
              className="na-device">

              <Icon size={16} color={d.color}/>

              <span>{d.label}</span>

              <strong>
                {(d.value/Math.max(1,visitors)*100).toFixed(1)}%
              </strong>

            </div>;

          })}

        </section>

      }

      {widgets.includes('sources')&&

        <section className="na-card na-wide">

          <div className="na-card-head">

            <div>
              <h3>{labels.sources}</h3>
              <small>
                {tr(
                  'Where visitors come from',
                  'کاربران از کجا وارد می شوند'
                )}
              </small>
            </div>

            <Globe size={19}/>

          </div>

          {sources.map(s=>

            <div className="na-source" key={s.label}>

              <div>

                <span>{s.label}</span>

                <strong>
                  {number(s.value)}
                  {' / '}
                  {(s.value/Math.max(1,visitors)*100).toFixed(1)}%
                </strong>

              </div>

              <div className="na-meter">

                <i style={{
                  width:s.value/Math.max(1,visitors)*100+'%',
                  background:s.color
                }}/>

              </div>

            </div>

          )}

        </section>

      }

      {widgets.includes('insights')&&

        <section className="na-card na-insights">

          <div className="na-orb">
            <Sparkles size={29}/>
          </div>

          <h3>{labels.insights}</h3>

          <small>
            {tr(
              'Local rule-based analysis',
              'تحلیل محاسباتی محلی'
            )}
          </small>

          <div className="na-insight-options">

            {[
              ['revenue',tr('Revenue','درآمد')],
              ['traffic',tr('Traffic','ترافیک')],
              ['retention',tr('Retention','بازگشت')]
            ].map(([id,label])=>

              <button key={id}
                className={id===insight?'na-primary':''}
                onClick={()=>setInsight(id)}>

                {label}

              </button>

            )}

          </div>

          <p aria-live="polite">{insights}</p>

          <ArrowUpRight size={16}/>

        </section>

      }

    </div>

    {!widgets.length&&

      <section className="na-card na-empty">

        <BarChart3 size={36}/>

        <h3>
          {tr(
            'Customize your workspace',
            'داشبورد خود را شخصی سازی کنید'
          )}
        </h3>

        <button className="na-primary"
          onClick={()=>setCustom(true)}>

          <Plus size={16}/>
          {tr('Add widget','افزودن ویجت')}

        </button>

      </section>

    }

    {custom&&

      <div className="na-overlay"
        onClick={()=>setCustom(false)}>

        <aside className="na-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={tr(
            'Customize widgets',
            'شخصی سازی ویجت ها'
          )}
          onClick={e=>e.stopPropagation()}>

          <div className="na-card-head">

            <h2>
              {tr('Add widget','افزودن ویجت')}
            </h2>

            <button autoFocus
              aria-label={tr('Close','بستن')}
              onClick={()=>setCustom(false)}>

              <X size={19}/>

            </button>

          </div>

          <p>
            {tr(
              'Choose your dashboard widgets.',
              'ویجت های داشبورد را انتخاب کنید.'
            )}
          </p>

          {widgetKeys.map(k=>

            <button className="na-widget"
              key={k}
              aria-pressed={widgets.includes(k)}
              onClick={()=>setWidgets(old=>
                old.includes(k)
                  ?old.filter(v=>v!==k)
                  :[...old,k]
              )}>

              <span className="na-widget-icon">
                <Settings size={19}/>
              </span>

              <span>

                <strong>{labels[k]}</strong>

                <small>
                  {widgets.includes(k)
                    ?tr('Added to dashboard','اضافه شده')
                    :tr('Available widget','قابل افزودن')}
                </small>

              </span>

              {widgets.includes(k)
                ?<Check size={18}/>
                :<Plus size={18}/>}

            </button>

          )}

          <div className="na-drawer-count">

            {widgets.length} / {widgetKeys.length}

            {' '}

            {tr('widgets enabled','ویجت فعال')}

          </div>

          <button className="na-primary"
            onClick={()=>setCustom(false)}>

            {tr('Done','تایید')}

          </button>

          <button
            onClick={()=>setWidgets([...widgetKeys])}>

            {tr('Restore defaults','بازنشانی')}

          </button>

        </aside>

      </div>

    }

  </div>;
}
