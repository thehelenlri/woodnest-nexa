import { useState, useEffect } from 'react';
import {
  Megaphone, Eye, MousePointerClick, TrendingUp,
  Plus, Search, Download, SlidersHorizontal,
  ArrowUpRight, ArrowDownUp, Edit3, Trash2,
  Copy, Pause, Play, X, CalendarDays,
  Wallet, Target, Mail, Globe, Instagram,
  CheckCircle, AlertTriangle, ChevronLeft,
  ChevronRight, Activity, BarChart3
} from 'lucide-react';

import './admin-campaign.css';

type Props = {
  fa?: boolean;
  theme?: string;
};

type Status =
  'Active' | 'Completed' | 'Scheduled' | 'Paused' | 'Draft';

type Campaign = {
  id: string;
  name: string;
  channel: string;
  status: Status;
  start: string;
  end: string;
  impressions: number;
  clicks: number;
  conversions: number;
  budget: number;
  spent: number;
  description: string;
};

const channels = [
  'Google Ads',
  'Instagram Ads',
  'Email Campaign',
  'Facebook Ads',
  'Organic'
];

const statuses: Status[] = [
  'Active','Completed','Scheduled','Paused','Draft'
];

const colors = [
  '#65c9a3','#83a7e9','#d9ba7b','#a78bce','#e09991'
];

const initial: Campaign[] = [
  {
    id:'CP-1001',
    name:'Winter Escape',
    channel:'Google Ads',
    status:'Active',
    start:'2026-11-01',
    end:'2026-12-20',
    impressions:1200000,
    clicks:158400,
    conversions:1200,
    budget:12000,
    spent:7800,
    description:'Promote winter cabin reservations.'
  },
  {
    id:'CP-1002',
    name:'Nordic Retreat',
    channel:'Instagram Ads',
    status:'Active',
    start:'2026-11-04',
    end:'2026-12-15',
    impressions:980000,
    clicks:112700,
    conversions:820,
    budget:8000,
    spent:4200,
    description:'Discover Nordic retreats.'
  },
  {
    id:'CP-1003',
    name:'WoodNest Offers',
    channel:'Email Campaign',
    status:'Completed',
    start:'2026-11-02',
    end:'2026-11-18',
    impressions:620000,
    clicks:97960,
    conversions:930,
    budget:2500,
    spent:2200,
    description:'Special offers for existing customers.'
  },
  {
    id:'CP-1004',
    name:'Alpine Adventure',
    channel:'Facebook Ads',
    status:'Scheduled',
    start:'2026-12-01',
    end:'2026-12-31',
    impressions:0,
    clicks:0,
    conversions:0,
    budget:6500,
    spent:0,
    description:'Mountain destination promotion.'
  },
  {
    id:'CP-1005',
    name:'Summer Escape',
    channel:'Google Ads',
    status:'Paused',
    start:'2026-10-01',
    end:'2026-11-30',
    impressions:355000,
    clicks:29820,
    conversions:240,
    budget:5000,
    spent:3200,
    description:'Seasonal travel promotion.'
  },
  {
    id:'CP-1006',
    name:'Lakeside Moments',
    channel:'Instagram Ads',
    status:'Active',
    start:'2026-11-10',
    end:'2026-12-12',
    impressions:540000,
    clicks:77760,
    conversions:670,
    budget:4500,
    spent:2900,
    description:'Explore peaceful lakeside lodges.'
  },
  {
    id:'CP-1007',
    name:'Forest Collection',
    channel:'Organic',
    status:'Active',
    start:'2026-11-12',
    end:'2026-12-24',
    impressions:286000,
    clicks:35360,
    conversions:310,
    budget:1500,
    spent:640,
    description:'Organic content for forest cabins.'
  }
];

function readCampaigns(): Campaign[] {
  try {
    const value=localStorage.getItem('nexa-campaigns-v1');

    if(value===null)return initial;

    const data=JSON.parse(value);

    return Array.isArray(data)?data:initial;
  } catch {
    return initial;
  }
}

function dateNow(){
  const d=new Date();

  return [
    d.getFullYear(),
    String(d.getMonth()+1).padStart(2,'0'),
    String(d.getDate()).padStart(2,'0')
  ].join('-');
}

function uid(){
  return 'CP-'+Date.now().toString(36).toUpperCase()
    +Math.random().toString(36).slice(2,5).toUpperCase();
}

function ctr(c:Campaign){
  return c.impressions
    ?c.clicks/c.impressions*100:0;
}

function cpc(c:Campaign){
  return c.clicks?c.spent/c.clicks:0;
}

function ChannelIcon({channel}:{channel:string}){
  if(channel==='Instagram Ads')
    return <Instagram size={17}/>;

  if(channel==='Email Campaign')
    return <Mail size={17}/>;

  if(channel==='Google Ads')
    return <MousePointerClick size={17}/>;

  if(channel==='Facebook Ads')
    return <Megaphone size={17}/>;

  return <Globe size={17}/>;
}

export default function AdminCampaign({
  fa=false,theme='dark'
}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  const [campaigns,setCampaigns]=useState<Campaign[]>(
    readCampaigns
  );

  const [query,setQuery]=useState('');
  const [channel,setChannel]=useState('all');
  const [status,setStatus]=useState('all');
  const [sort,setSort]=useState('newest');
  const [period,setPeriod]=useState('all');
  const [page,setPage]=useState(1);

  const [modal,setModal]=useState('');
  const [draft,setDraft]=useState<Campaign|null>(null);
  const [selectedId,setSelectedId]=useState('');
  const [message,setMessage]=useState('');
  const [formError,setFormError]=useState('');
  const [metric,setMetric]=useState('impressions');

  useEffect(()=>{
    try {
      localStorage.setItem(
        'nexa-campaigns-v1',
        JSON.stringify(campaigns)
      );
    }catch{
      setMessage(tr(
        'Local storage is unavailable.',
        'ذخیره اطلاعات در مرورگر امکان پذیر نیست.'
      ));
    }
  },[campaigns]);

  useEffect(()=>{
    if(!message)return;

    const timer=window.setTimeout(
      ()=>setMessage(''),3500
    );

    return ()=>window.clearTimeout(timer);
  },[message]);

  useEffect(()=>{
    setPage(1);
  },[query,status,channel,sort,period]);

  useEffect(()=>{
    const handler=(e:KeyboardEvent)=>{
      if(e.key==='Escape')setModal('');
    };

    window.addEventListener('keydown',handler);

    return ()=>window.removeEventListener('keydown',handler);
  },[]);

  const number=(value:number)=>
    new Intl.NumberFormat(
      fa?'fa-IR':'en-US'
    ).format(value);

  const money=(value:number)=>
    new Intl.NumberFormat(
      fa?'fa-IR':'en-US',
      {
        style:'currency',
        currency:'USD',
        maximumFractionDigits:2
      }
    ).format(value);

  const compact=(value:number)=>
    new Intl.NumberFormat(
      fa?'fa-IR':'en-US',
      {notation:'compact',maximumFractionDigits:2}
    ).format(value);

  const statusLabel=(value:string)=>{
    const labels:Record<string,string>={
      Active:'فعال',
      Completed:'تکمیل شده',
      Scheduled:'زمان بندی شده',
      Paused:'متوقف شده',
      Draft:'پیش نویس'
    };

    return fa?labels[value]||value:value;
  };

  function statusBadge(value:Status){
    return <span
      className={'cm-status cm-'+value.toLowerCase()}>
      <i/>
      {statusLabel(value)}
    </span>;
  }

  const scoped=campaigns.filter(c=>{
    if(period==='all')return true;

    const cutoff=new Date();
    cutoff.setDate(
      cutoff.getDate()-Number(period)
    );

    return c.start>=cutoff.toISOString().slice(0,10)
      &&c.start<=dateNow();
  });

  const totals=scoped.reduce((acc,c)=>({
    impressions:acc.impressions+c.impressions,
    clicks:acc.clicks+c.clicks,
    conversions:acc.conversions+c.conversions,
    budget:acc.budget+c.budget,
    spent:acc.spent+c.spent
  }),{
    impressions:0,clicks:0,
    conversions:0,budget:0,spent:0
  });

  const averageCTR=totals.impressions
    ?totals.clicks/totals.impressions*100:0;

  const active=scoped.filter(
    c=>c.status==='Active'
  ).length;

  const budgetProgress=totals.budget
    ?totals.spent/totals.budget*100:0;

  const filtered=scoped.filter(c=>
    (status==='all'||c.status===status)
    &&
    (channel==='all'||c.channel===channel)
    &&
    (
      c.name+' '+c.channel+' '+c.id+' '+c.description
    ).toLowerCase().includes(query.toLowerCase().trim())
  ).sort((a,b)=>{
    if(sort==='impressions')
      return b.impressions-a.impressions;

    if(sort==='clicks')
      return b.clicks-a.clicks;

    if(sort==='ctr')
      return ctr(b)-ctr(a);

    if(sort==='budget')
      return b.budget-a.budget;

    if(sort==='name')
      return a.name.localeCompare(b.name);

    return b.start.localeCompare(a.start);
  });

  const pageSize=6;
  const pages=Math.max(
    1,Math.ceil(filtered.length/pageSize)
  );

  const currentPage=Math.min(page,pages);

  const rows=filtered.slice(
    (currentPage-1)*pageSize,
    currentPage*pageSize
  );

  const selected=campaigns.find(
    c=>c.id===selectedId
  );

  const channelData=channels.map((name,i)=>{
    const records=scoped.filter(c=>c.channel===name);

    const value=records.reduce(
      (sum,c)=>sum+c.impressions,0
    );

    return {
      name,
      value,
      count:records.length,
      color:colors[i],
      percentage:totals.impressions
        ?value/totals.impressions*100:0
    };
  });

  let offset=0;

  const donutSegments=channelData.map(item=>{
    const result={...item,offset};

    offset+=item.percentage;

    return result;
  });

  // Aggregate lifetime metrics by campaign launch week.
  const grouped:Record<
    string,{impressions:number;clicks:number}
  >={};

  scoped.forEach(c=>{
    const day=new Date(c.start+'T12:00:00');

    if(Number.isNaN(day.getTime()))return;

    day.setDate(
      day.getDate()-((day.getDay()+6)%7)
    );

    const key=[
      day.getFullYear(),
      String(day.getMonth()+1).padStart(2,'0'),
      String(day.getDate()).padStart(2,'0')
    ].join('-');

    if(!grouped[key]){
      grouped[key]={impressions:0,clicks:0};
    }

    grouped[key].impressions+=c.impressions;
    grouped[key].clicks+=c.clicks;
  });

  const chartData=Object.entries(grouped)
    .sort(([a],[b])=>a.localeCompare(b))
    .slice(-12)
    .map(([date,value])=>({
      date,
      value:metric==='clicks'
        ?value.clicks:value.impressions
    }));

  const maxChart=Math.max(
    1,...chartData.map(d=>d.value)
  );

  const chartPoints=chartData.map((item,i)=>({
    x:55+i*(
      565/Math.max(1,chartData.length-1)
    ),
    y:175-item.value/maxChart*145,
    ...item
  }));

  const chartLine=chartPoints.map(
    (p,i)=>`${i===0?'M':'L'}${p.x} ${p.y}`
  ).join(' ');

  const chartArea=chartPoints.length
    ?chartLine+
      ` L${chartPoints[chartPoints.length-1].x} 175 L55 175Z`
    :'';

  const metrics=[
    {
      title:tr('Active campaigns','کمپین های فعال'),
      value:number(active),
      note:tr('Currently running','در حال اجرا'),
      icon:Megaphone,color:'#65c9a3'
    },
    {
      title:tr('Total impressions','کل نمایش ها'),
      value:compact(totals.impressions),
      note:tr('Campaign impressions','نمایش کمپین ها'),
      icon:Eye,color:'#83a7e9'
    },
    {
      title:tr('Total clicks','کل کلیک ها'),
      value:compact(totals.clicks),
      note:tr('Recorded engagement','تعامل ثبت شده'),
      icon:MousePointerClick,color:'#d9ba7b'
    },
    {
      title:tr('Average CTR','میانگین نرخ کلیک'),
      value:averageCTR.toFixed(2)+'%',
      note:tr('Clicks / impressions','کلیک نسبت به نمایش'),
      icon:TrendingUp,color:'#65c9a3'
    }
  ];

  function addCampaign(){
    setDraft({
      id:uid(),
      name:'',
      channel:channels[0],
      status:'Draft',
      start:dateNow(),
      end:dateNow(),
      impressions:0,
      clicks:0,
      conversions:0,
      budget:0,
      spent:0,
      description:''
    });

    setFormError('');
    setModal('form');
  }

  function editCampaign(item:Campaign){
    setDraft({...item});
    setFormError('');
    setModal('form');
  }

  function saveCampaign(){
    if(!draft)return;

    const numeric=[
      draft.impressions,draft.clicks,
      draft.conversions,draft.budget,draft.spent
    ];

    if(
      !draft.name.trim()||
      !draft.start||
      !draft.end||
      draft.end<draft.start||
      numeric.some(v=>!Number.isFinite(v)||v<0)||
      draft.clicks>draft.impressions||
      draft.conversions>draft.clicks
    ){
      setFormError(tr(
        'Check the name, dates and metric values.',
        'نام، تاریخ ها و مقادیر آماری را بررسی کنید.'
      ));

      return;
    }

    const record={
      ...draft,name:draft.name.trim()
    };

    setCampaigns(old=>
      old.some(c=>c.id===record.id)
        ?old.map(c=>c.id===record.id?record:c)
        :[record,...old]
    );

    setModal('');
    setMessage(tr(
      'Campaign saved successfully',
      'کمپین با موفقیت ذخیره شد'
    ));
  }

  function duplicate(item:Campaign){
    setDraft({
      ...item,
      id:uid(),
      name:item.name+tr(' (Copy)',' (کپی)'),
      status:'Draft',
      impressions:0,
      clicks:0,
      conversions:0,
      spent:0
    });

    setFormError('');
    setModal('form');
  }

  function toggleCampaign(item:Campaign){

    const next:Status=
      item.status==='Active'?'Paused':'Active';

    setCampaigns(old=>old.map(c=>
      c.id===item.id
        ?{...c,status:next}:c
    ));

    setMessage(
      next==='Active'
        ?tr('Campaign activated','کمپین فعال شد')
        :tr('Campaign paused','کمپین متوقف شد')
    );
  }

  function exportCSV(){

    const quote=(value:unknown)=>{
      let text=String(value??'');

      if(/^[=+\-@\t\r]/.test(text)){
        text="'"+text;
      }

      return '"'+text.replace(/"/g,'""')+'"';
    };

    const data=[
      [
        'ID','Name','Channel','Status',
        'Impressions','Clicks','CTR',
        'Conversions','Budget','Spent','CPC',
        'Start','End'
      ],
      ...filtered.map(c=>[
        c.id,c.name,c.channel,c.status,
        c.impressions,c.clicks,ctr(c).toFixed(2),
        c.conversions,c.budget,c.spent,
        cpc(c).toFixed(2),c.start,c.end
      ])
    ].map(row=>row.map(quote).join(',')).join('\r\n');

    const url=URL.createObjectURL(
      new Blob(['\uFEFF'+data],{
        type:'text/csv;charset=utf-8'
      })
    );

    const a=document.createElement('a');
    a.href=url;
    a.download='nexa-campaigns.csv';
    a.click();

    window.setTimeout(
      ()=>URL.revokeObjectURL(url),1000
    );

    setMessage(tr(
      'CSV exported','فایل CSV آماده شد'
    ));
  }

  return <div
    className={'cm-page cm-theme-'+theme}
    dir={fa?'rtl':'ltr'}>

    <section className="cm-heading">

      <div>

        <span className="cm-eyebrow">
          <Megaphone size={15}/>
          NEXA / MARKETING STUDIO
        </span>

        <h1>
          {tr('Campaigns overview','نمای کلی کمپین ها')}
        </h1>

        <p>{tr(
          'Track, manage and optimize your marketing campaigns.',
          'مدیریت، بررسی و بهینه سازی کمپین های تبلیغاتی.'
        )}</p>

        <small className="cm-demo">
          {tr('Demo marketing workspace','محیط آزمایشی بازاریابی')}
        </small>

      </div>

      <div className="cm-heading-actions">

        <select value={period}
          aria-label={tr('Launch period','بازه شروع')}
          onChange={e=>setPeriod(e.target.value)}>

          <option value="all">{tr('All time','تمام دوره ها')}</option>
          <option value="30">{tr('Last 30 days','۳۰ روز اخیر')}</option>
          <option value="90">{tr('Last 90 days','۹۰ روز اخیر')}</option>
          <option value="365">{tr('Last year','یک سال اخیر')}</option>

        </select>

        <button className="cm-btn"
          onClick={exportCSV}>
          <Download size={16}/>
          {tr('Export','خروجی')}
        </button>

        <button className="cm-primary"
          onClick={addCampaign}>
          <Plus size={17}/>
          {tr('New campaign','کمپین جدید')}
        </button>

      </div>

    </section>

    <div className="cm-overview">

      <div className="cm-metrics">

        {metrics.map(item=>{

          const Icon=item.icon;

          return <article className="cm-card cm-metric"
            key={item.title}>

            <div className="cm-metric-top">

              <span className="cm-metric-icon"
                style={{color:item.color}}>
                <Icon size={18}/>
              </span>

              <span>{item.title}</span>

              <ArrowUpRight size={14}/>

            </div>

            <strong>{item.value}</strong>

            <small>{item.note}</small>

          </article>;

        })}

      </div>

      <section className="cm-card cm-performance">

        <div className="cm-card-head">

          <div>
            <h3>{tr('Campaign performance','عملکرد کمپین ها')}</h3>
            <p>{tr(
              'Lifetime metrics grouped by launch week',
              'آمار تجمعی کمپین ها براساس هفته شروع'
            )}</p>
          </div>

          <select value={metric}
            aria-label="Chart metric"
            onChange={e=>setMetric(e.target.value)}>

            <option value="impressions">
              {tr('Impressions','نمایش ها')}
            </option>

            <option value="clicks">
              {tr('Clicks','کلیک ها')}
            </option>

          </select>

        </div>

        <div className="cm-chart">

          <svg viewBox="0 0 660 220"
            role="img"
            aria-label="Campaign metrics by launch week">

            <defs>
              <linearGradient id="cm-fill"
                x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#65c9a3" stopOpacity=".28"/>
                <stop offset="1" stopColor="#65c9a3" stopOpacity="0"/>
              </linearGradient>
            </defs>

            {[0,1,2,3,4].map(i=>
              <g key={i}>

                <path
                  d={`M55 ${30+i*36.25}H630`}
                  stroke="var(--cm-border)"
                  strokeDasharray="4 5"/>

                <text x="45" y={34+i*36.25}
                  textAnchor="end"
                  fontSize="10"
                  fill="var(--cm-muted)">
                  {compact(maxChart*(1-i/4))}
                </text>

              </g>
            )}

            <path d={chartArea} fill="url(#cm-fill)"/>

            <path d={chartLine}
              fill="none"
              stroke="#65c9a3"
              strokeWidth="2.7"
              strokeLinejoin="round"
              strokeLinecap="round"/>

            {chartPoints.map((p,i)=>
              <g key={p.date}>

                <circle cx={p.x} cy={p.y}
                  r="5"
                  fill="#65c9a3"
                  stroke="var(--cm-panel)"
                  strokeWidth="2">

                  <title>{p.date}: {number(p.value)}</title>

                </circle>

                {(chartPoints.length<7||
                  i%2===0||
                  i===chartPoints.length-1)&&

                  <text x={p.x} y="200"
                    textAnchor="middle"
                    fontSize="9"
                    fill="var(--cm-muted)">
                    {p.date.slice(5)}
                  </text>

                }

              </g>
            )}

          </svg>

          {!chartData.length&&
            <div className="cm-chart-empty">
              {tr('No campaign data','داده ای وجود ندارد')}
            </div>
          }

        </div>

        <div className="cm-chart-footer">

          <span><i/>
            {metric==='clicks'
              ?tr('Clicks','کلیک ها')
              :tr('Impressions','نمایش ها')}
          </span>

          <strong>
            {number(
              metric==='clicks'
                ?totals.clicks:totals.impressions
            )}
          </strong>

        </div>

      </section>

    </div>

    <div className="cm-insights">

      <section className="cm-card">

        <div className="cm-card-head">

          <div>
            <h3>{tr('Channel performance','عملکرد کانال ها')}</h3>
            <p>{tr('Impression distribution','توزیع نمایش تبلیغات')}</p>
          </div>

          <BarChart3 size={18}/>

        </div>

        <div className="cm-channel-layout">

          <svg viewBox="0 0 150 150"
            className="cm-donut">

            <circle cx="75" cy="75" r="55"
              stroke="var(--cm-soft)"
              strokeWidth="16" fill="none"/>

            {donutSegments.map(item=>
              <circle key={item.name}
                cx="75" cy="75" r="55"
                fill="none"
                stroke={item.color}
                strokeWidth="16"
                pathLength="100"
                strokeDasharray={
                  `${Math.max(0,item.percentage-1.5)} 100`
                }
                strokeDashoffset={-item.offset}
                transform="rotate(-90 75 75)">

                <title>
                  {item.name}: {item.percentage.toFixed(1)}%
                </title>

              </circle>
            )}

            <text x="75" y="73"
              textAnchor="middle"
              fontSize="23"
              fill="currentColor">
              {channelData.filter(c=>c.count>0).length}
            </text>

            <text x="75" y="90"
              textAnchor="middle"
              fontSize="10"
              fill="var(--cm-muted)">
              {tr('Channels','کانال')}
            </text>

          </svg>

          <div className="cm-channel-list">

            {channelData.map(item=>
              <button key={item.name}
                onClick={()=>setChannel(
                  channel===item.name?'all':item.name
                )}
                className={
                  channel===item.name?'active':''
                }>

                <i style={{background:item.color}}/>

                <span>{item.name}</span>

                <strong>
                  {item.percentage.toFixed(1)}%
                </strong>

              </button>
            )}

          </div>

        </div>

      </section>

      <section className="cm-card cm-budget-card">

        <div className="cm-card-head">

          <div>
            <h3>{tr('Campaign budget','بودجه کمپین ها')}</h3>
            <p>{tr('Spending overview','نمای کلی هزینه ها')}</p>
          </div>

          <Wallet size={19}/>

        </div>

        <strong className="cm-large">
          {money(totals.spent)}
        </strong>

        <div className="cm-budget-label">
          <span>{tr('Budget used','بودجه مصرف شده')}</span>
          <strong>{budgetProgress.toFixed(1)}%</strong>
        </div>

        <div className="cm-progress">

          <span style={{
            width:Math.min(100,budgetProgress)+'%',
            background:budgetProgress>100
              ?'#e47f86':undefined
          }}/>

        </div>

        <div className="cm-budget-details">

          <div>
            <small>{tr('Total budget','کل بودجه')}</small>
            <strong>{money(totals.budget)}</strong>
          </div>

          <div>
            <small>{tr('Remaining','باقی مانده')}</small>
            <strong>{money(totals.budget-totals.spent)}</strong>
          </div>

        </div>

      </section>

      <section className="cm-card cm-conversion-card">

        <div className="cm-card-head">

          <div>
            <h3>{tr('Conversion overview','نمای تبدیل')}</h3>
            <p>{tr('Marketing efficiency','بازده بازاریابی')}</p>
          </div>

          <Target size={19}/>

        </div>

        <div className="cm-conversion-number">

          <strong>{number(totals.conversions)}</strong>

          <span>{tr('Conversions','تبدیل')}</span>

        </div>

        <div className="cm-conversion-row">

          <span>{tr('Conversion rate','نرخ تبدیل')}</span>

          <strong>{
            totals.clicks
              ?(totals.conversions/totals.clicks*100).toFixed(2)
              :'0.00'
          }%</strong>

        </div>

        <div className="cm-conversion-row">

          <span>{tr('Cost per click','هزینه هر کلیک')}</span>

          <strong>{money(
            totals.clicks
              ?totals.spent/totals.clicks:0
          )}</strong>

        </div>

        <div className="cm-conversion-row">

          <span>{tr('Cost per conversion','هزینه هر تبدیل')}</span>

          <strong>{money(
            totals.conversions
              ?totals.spent/totals.conversions:0
          )}</strong>

        </div>

      </section>

    </div>

    <section className="cm-card cm-table-card">

      <div className="cm-card-head">

        <div>
          <h3>{tr('All campaigns','تمام کمپین ها')}</h3>
          <p>
            {number(filtered.length)}
            {' '}
            {tr('campaigns found','کمپین یافت شد')}
          </p>
        </div>

        <button className="cm-primary"
          onClick={addCampaign}>
          <Plus size={15}/>
          {tr('Add campaign','افزودن کمپین')}
        </button>

      </div>

      <div className="cm-status-tabs">

        {['all',...statuses].map(value=>

          <button key={value}
            className={status===value?'active':''}
            onClick={()=>setStatus(value)}>

            {value==='all'
              ?tr('All campaigns','همه کمپین ها')
              :statusLabel(value)}

            <span>{
              value==='all'
                ?scoped.length
                :scoped.filter(c=>c.status===value).length
            }</span>

          </button>

        )}

      </div>

      <div className="cm-filters">

        <div className="cm-search">

          <Search size={16}/>

          <input value={query}
            aria-label="Search campaigns"
            placeholder={tr(
              'Search campaigns...',
              'جستجوی کمپین ها...'
            )}
            onChange={e=>setQuery(e.target.value)}/>

          {query&&
            <button className="cm-icon"
              onClick={()=>setQuery('')}
              aria-label="Clear search">
              <X size={14}/>
            </button>
          }

        </div>

        <div className="cm-select-wrap">

          <SlidersHorizontal size={15}/>

          <select value={channel}
            aria-label="Channel filter"
            onChange={e=>setChannel(e.target.value)}>

            <option value="all">
              {tr('All channels','تمام کانال ها')}
            </option>

            {channels.map(c=>
              <option key={c}>{c}</option>
            )}

          </select>

        </div>

        <div className="cm-select-wrap">

          <ArrowDownUp size={15}/>

          <select value={sort}
            aria-label="Sort campaigns"
            onChange={e=>setSort(e.target.value)}>

            <option value="newest">{tr('Newest','جدیدترین')}</option>
            <option value="impressions">{tr('Impressions','نمایش ها')}</option>
            <option value="clicks">{tr('Clicks','کلیک ها')}</option>
            <option value="ctr">CTR</option>
            <option value="budget">{tr('Budget','بودجه')}</option>
            <option value="name">{tr('Name','نام')}</option>

          </select>

        </div>

        <button className="cm-btn"
          onClick={exportCSV}>
          <Download size={15}/>
          Export CSV
        </button>

      </div>

      <div className="cm-table-scroll">

        <table>

          <thead>
            <tr>

              {[
                '#',
                tr('Campaign name','نام کمپین'),
                tr('Channel','کانال'),
                tr('Impressions','نمایش ها'),
                tr('Clicks','کلیک ها'),
                'CTR',
                tr('Budget','بودجه'),
                tr('Status','وضعیت'),
                tr('Launch date','تاریخ شروع'),
                tr('Actions','عملیات')
              ].map(title=>
                <th key={title}>{title}</th>
              )}

            </tr>
          </thead>

          <tbody>

            {rows.map((c,i)=>

              <tr key={c.id}>

                <td>{(currentPage-1)*pageSize+i+1}</td>

                <td>

                  <button className="cm-name"
                    onClick={()=>{
                      setSelectedId(c.id);
                      setModal('details');
                    }}>

                    <span className="cm-channel-icon"
                      style={{
                        color:colors[
                          Math.max(0,channels.indexOf(c.channel))
                        ]
                      }}>

                      <ChannelIcon channel={c.channel}/>

                    </span>

                    <div>
                      <strong>{c.name}</strong>
                      <small>{c.id}</small>
                    </div>

                  </button>

                </td>

                <td>{c.channel}</td>
                <td>{compact(c.impressions)}</td>
                <td>{compact(c.clicks)}</td>

                <td>

                  <span className="cm-ctr">
                    {ctr(c).toFixed(2)}%
                  </span>

                </td>

                <td>

                  <div className="cm-table-budget">

                    <span>{money(c.spent)}</span>

                    <div className="cm-progress">
                      <span style={{
                        width:Math.min(
                          100,
                          c.budget?c.spent/c.budget*100:0
                        )+'%'
                      }}/>
                    </div>

                    <small>{money(c.budget)}</small>

                  </div>

                </td>

                <td>{statusBadge(c.status)}</td>

                <td>{c.start}</td>

                <td>

                  <div className="cm-row-actions">

                    <button className="cm-icon"
                      title={tr('Details','جزئیات')}
                      aria-label="View campaign"
                      onClick={()=>{
                        setSelectedId(c.id);
                        setModal('details');
                      }}>
                      <Eye size={15}/>
                    </button>

                    <button className="cm-icon"
                      title={tr('Edit','ویرایش')}
                      aria-label="Edit campaign"
                      onClick={()=>editCampaign(c)}>
                      <Edit3 size={15}/>
                    </button>

                    <button className="cm-icon"
                      title={tr('Duplicate','تکثیر')}
                      aria-label="Duplicate campaign"
                      onClick={()=>duplicate(c)}>
                      <Copy size={15}/>
                    </button>

                    {(c.status==='Active'||c.status==='Paused')&&

                      <button className="cm-icon"
                        title={c.status==='Active'
                          ?tr('Pause','توقف')
                          :tr('Activate','فعال سازی')}
                        aria-label="Toggle campaign"
                        onClick={()=>toggleCampaign(c)}>

                        {c.status==='Active'
                          ?<Pause size={15}/>
                          :<Play size={15}/>}

                      </button>

                    }

                    <button className="cm-icon cm-delete"
                      title={tr('Delete','حذف')}
                      aria-label="Delete campaign"
                      onClick={()=>{
                        setSelectedId(c.id);
                        setModal('delete');
                      }}>
                      <Trash2 size={15}/>
                    </button>

                  </div>

                </td>

              </tr>

            )}

            {!rows.length&&

              <tr>
                <td colSpan={10}>
                  <div className="cm-empty">

                    <Megaphone size={35}/>

                    <h3>{tr(
                      'No campaigns found',
                      'کمپینی یافت نشد'
                    )}</h3>

                    <button className="cm-btn"
                      onClick={()=>{
                        setQuery('');
                        setStatus('all');
                        setChannel('all');
                        setPeriod('all');
                      }}>

                      {tr('Reset filters','پاک کردن فیلترها')}

                    </button>

                  </div>
                </td>
              </tr>

            }

          </tbody>

        </table>

      </div>

      <div className="cm-pagination">

        <span>
          {tr('Page','صفحه')} {currentPage} / {pages}
        </span>

        <div>

          <button className="cm-icon"
            disabled={currentPage<=1}
            onClick={()=>setPage(currentPage-1)}
            aria-label="Previous page">
            <ChevronLeft size={17}/>
          </button>

          <button className="cm-icon"
            disabled={currentPage>=pages}
            onClick={()=>setPage(currentPage+1)}
            aria-label="Next page">
            <ChevronRight size={17}/>
          </button>

        </div>

      </div>

    </section>

    {modal&&

      <div className="cm-overlay"
        onClick={()=>setModal('')}>

        <section className="cm-modal"
          role="dialog"
          aria-modal="true"
          aria-label={modal}
          onClick={e=>e.stopPropagation()}>

          <button className="cm-icon cm-close"
            aria-label="Close"
            onClick={()=>setModal('')}>
            <X size={19}/>
          </button>

          {modal==='form'&&draft&&

            <form onSubmit={e=>{
              e.preventDefault();
              saveCampaign();
            }}>

              <span className="cm-modal-symbol">
                <Megaphone size={26}/>
              </span>

              <h2>{
                campaigns.some(c=>c.id===draft.id)
                  ?tr('Edit campaign','ویرایش کمپین')
                  :tr('Create campaign','ایجاد کمپین')
              }</h2>

              <p>{tr(
                'Manage campaign details and metrics.',
                'اطلاعات و آمار کمپین را مدیریت کنید.'
              )}</p>

              <div className="cm-form">

                <label className="cm-full">

                  {tr('Campaign name','نام کمپین')}

                  <input autoFocus required
                    value={draft.name}
                    onChange={e=>setDraft({
                      ...draft,name:e.target.value
                    })}/>

                </label>

                <label>

                  {tr('Channel','کانال')}

                  <select value={draft.channel}
                    onChange={e=>setDraft({
                      ...draft,channel:e.target.value
                    })}>

                    {channels.map(c=>
                      <option key={c}>{c}</option>
                    )}

                  </select>

                </label>

                <label>

                  {tr('Status','وضعیت')}

                  <select value={draft.status}
                    onChange={e=>setDraft({
                      ...draft,status:e.target.value as Status
                    })}>

                    {statuses.map(s=>
                      <option key={s} value={s}>
                        {statusLabel(s)}
                      </option>
                    )}

                  </select>

                </label>

                <label>
                  {tr('Launch date','تاریخ شروع')}
                  <input type="date" required
                    value={draft.start}
                    onChange={e=>setDraft({
                      ...draft,start:e.target.value
                    })}/>
                </label>

                <label>
                  {tr('End date','تاریخ پایان')}
                  <input type="date" required
                    min={draft.start}
                    value={draft.end}
                    onChange={e=>setDraft({
                      ...draft,end:e.target.value
                    })}/>
                </label>

                {([
                  ['budget','Budget (USD)','بودجه'],
                  ['spent','Spent (USD)','هزینه مصرف شده'],
                  ['impressions','Impressions','تعداد نمایش'],
                  ['clicks','Clicks','تعداد کلیک'],
                  ['conversions','Conversions','تعداد تبدیل']
                ] as const).map(([key,en,per])=>

                  <label key={key}>

                    {tr(en,per)}

                    <input type="number" required
                      min="0"
                      step={
                        key==='budget'||key==='spent'
                          ?'0.01':'1'
                      }
                      value={draft[key]}
                      onChange={e=>setDraft({
                        ...draft,
                        [key]:Number(e.target.value)
                      })}/>

                  </label>

                )}

                <label className="cm-full">

                  {tr('Description','توضیحات')}

                  <textarea
                    rows={3}
                    value={draft.description}
                    onChange={e=>setDraft({
                      ...draft,description:e.target.value
                    })}/>

                </label>

              </div>

              {formError&&
                <div className="cm-form-error" role="alert">
                  <AlertTriangle size={16}/>
                  {formError}
                </div>
              }

              <div className="cm-modal-actions">

                <button className="cm-btn" type="button"
                  onClick={()=>setModal('')}>
                  {tr('Cancel','انصراف')}
                </button>

                <button className="cm-primary" type="submit">
                  <CheckCircle size={16}/>
                  {tr('Save campaign','ذخیره کمپین')}
                </button>

              </div>

            </form>

          }

          {modal==='details'&&selected&&

            <div>

              <span className="cm-modal-symbol">
                <Activity size={26}/>
              </span>

              <h2>{selected.name}</h2>

              <p>{selected.id} / {selected.channel}</p>

              {statusBadge(selected.status)}

              <p>{selected.description||'-'}</p>

              <div className="cm-detail-grid">

                {[
                  [tr('Impressions','نمایش ها'),number(selected.impressions)],
                  [tr('Clicks','کلیک ها'),number(selected.clicks)],
                  ['CTR',ctr(selected).toFixed(2)+'%'],
                  ['CPC',money(cpc(selected))],
                  [tr('Conversions','تبدیل ها'),number(selected.conversions)],
                  [tr('Budget','بودجه'),money(selected.budget)],
                  [tr('Spent','هزینه شده'),money(selected.spent)],
                  [tr('Remaining','باقی مانده'),money(selected.budget-selected.spent)]
                ].map(([label,value])=>

                  <article key={label}>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </article>

                )}

              </div>

              <div className="cm-detail-date">
                <CalendarDays size={17}/>
                {selected.start} - {selected.end}
              </div>

              <div className="cm-modal-actions">

                <button className="cm-btn"
                  onClick={()=>duplicate(selected)}>
                  <Copy size={15}/>
                  {tr('Duplicate','تکثیر')}
                </button>

                <button className="cm-primary"
                  onClick={()=>editCampaign(selected)}>
                  <Edit3 size={15}/>
                  {tr('Edit campaign','ویرایش کمپین')}
                </button>

              </div>

            </div>

          }

          {modal==='delete'&&selected&&

            <div className="cm-delete-dialog">

              <div className="cm-warning">
                <AlertTriangle size={35}/>
              </div>

              <h2>{tr(
                'Delete campaign?',
                'حذف کمپین؟'
              )}</h2>

              <strong>{selected.name}</strong>

              <p>{tr(
                'This campaign will be permanently removed from the local workspace.',
                'این کمپین برای همیشه از محیط محلی حذف خواهد شد.'
              )}</p>

              <div className="cm-modal-actions">

                <button className="cm-btn"
                  autoFocus
                  onClick={()=>setModal('')}>
                  {tr('Cancel','انصراف')}
                </button>

                <button className="cm-danger"
                  onClick={()=>{

                    setCampaigns(old=>
                      old.filter(c=>c.id!==selected.id)
                    );

                    setModal('');

                    setMessage(tr(
                      'Campaign deleted',
                      'کمپین حذف شد'
                    ));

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

      <div className="cm-toast" role="status">

        <CheckCircle size={19}/>

        <span>{message}</span>

        <button className="cm-icon"
          aria-label="Dismiss"
          onClick={()=>setMessage('')}>
          <X size={15}/>
        </button>

      </div>

    }

  </div>;
}
