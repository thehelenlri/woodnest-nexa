
import { useState, useEffect } from 'react';
import {
  Wallet, CreditCard, Landmark, Bitcoin,
  ArrowUpRight, ArrowDownLeft, Plus,
  Download, Search, Check, CheckCircle,
  ShieldCheck, Clock, X, Receipt,
  RefreshCw, Eye, ChevronRight,
  ChevronLeft, ArrowRight, ArrowDown,
  AlertTriangle, Printer, Copy,
  SlidersHorizontal, CircleDollarSign,
  History, TrendingUp
} from 'lucide-react';

import './admin-payments.css';

type Props = {
  fa?: boolean;
  theme?: string;
};

type Method = 'PayPal' | 'Card' | 'Bank Transfer' | 'Crypto';

type Status = 'Completed' | 'Pending' | 'Failed' | 'Refunded';

type Direction = 'send' | 'receive';

type Payment = {
  id: string;
  name: string;
  reference: string;
  method: Method;
  direction: Direction;
  amount: number;
  fee: number;
  date: string;
  status: Status;
  note: string;
};

const methods = [
  {
    id:'PayPal',
    title:'PayPal',
    fa:'پی پال',
    description:'Digital wallet',
    descriptionFa:'کیف پول دیجیتال',
    color:'#83a7e9',
    icon:Wallet
  },
  {
    id:'Card',
    title:'Credit / Debit card',
    fa:'کارت بانکی',
    description:'Card payment',
    descriptionFa:'پرداخت با کارت',
    color:'#65c9a3',
    icon:CreditCard
  },
  {
    id:'Bank Transfer',
    title:'Bank transfer',
    fa:'انتقال بانکی',
    description:'Bank payment',
    descriptionFa:'پرداخت بانکی',
    color:'#b9a5e7',
    icon:Landmark
  },
  {
    id:'Crypto',
    title:'Crypto wallet',
    fa:'کیف پول رمزارز',
    description:'Digital assets',
    descriptionFa:'دارایی دیجیتال',
    color:'#d9ba7b',
    icon:Bitcoin
  }
] as const;

const statuses:Status[]=[
  'Completed','Pending','Failed','Refunded'
];

function localDate(d=new Date()){
  return [
    d.getFullYear(),
    String(d.getMonth()+1).padStart(2,'0'),
    String(d.getDate()).padStart(2,'0')
  ].join('-');
}

function dateAgo(n:number){
  const d=new Date();
  d.setDate(d.getDate()-n);
  return localDate(d);
}

function uid(){
  return 'NX-PAY-'+Date.now()
    .toString(36).toUpperCase()
    +Math.random().toString(36).slice(2,6).toUpperCase();
}

function roundMoney(n:number){
  return Math.round(n*100)/100;
}

const initial:Payment[]=[
  {
    id:'NX-PAY-1048',
    name:'Spruce Hill Lodge',
    reference:'Booking / WN-2048',
    method:'Card',
    direction:'receive',
    amount:900,fee:0,
    date:dateAgo(0),
    status:'Completed',
    note:'Two-night reservation'
  },
  {
    id:'NX-PAY-1047',
    name:'WoodNest Supplies',
    reference:'Invoice / INV-301',
    method:'Bank Transfer',
    direction:'send',
    amount:850,fee:0,
    date:dateAgo(1),
    status:'Completed',
    note:'Cabin maintenance supplies'
  },
  {
    id:'NX-PAY-1046',
    name:'Alpine Hideaway',
    reference:'Booking / WN-2046',
    method:'PayPal',
    direction:'receive',
    amount:1560,fee:0,
    date:dateAgo(2),
    status:'Pending',
    note:'Three-night reservation'
  },
  {
    id:'NX-PAY-1045',
    name:'Maple Cottage',
    reference:'Booking / WN-2045',
    method:'Card',
    direction:'receive',
    amount:580,fee:0,
    date:dateAgo(3),
    status:'Refunded',
    note:'Cancelled reservation'
  },
  {
    id:'NX-PAY-1044',
    name:'Nordic Transport',
    reference:'Invoice / INV-299',
    method:'Bank Transfer',
    direction:'send',
    amount:420,fee:0,
    date:dateAgo(4),
    status:'Completed',
    note:'Transportation services'
  },
  {
    id:'NX-PAY-1043',
    name:'Silent Lake Retreat',
    reference:'Booking / WN-2043',
    method:'PayPal',
    direction:'receive',
    amount:1260,fee:0,
    date:dateAgo(5),
    status:'Completed',
    note:'Guest reservation'
  },
  {
    id:'NX-PAY-1042',
    name:'Golden Meadow Cabin',
    reference:'Booking / WN-2042',
    method:'Crypto',
    direction:'receive',
    amount:760,fee:0,
    date:dateAgo(6),
    status:'Failed',
    note:'Sample failed transaction'
  },
  {
    id:'NX-PAY-1041',
    name:'Evergreen Pine Lodge',
    reference:'Booking / WN-2041',
    method:'Card',
    direction:'receive',
    amount:1077,fee:0,
    date:dateAgo(8),
    status:'Completed',
    note:'Guest reservation'
  }
];

function readPayments():Payment[]{
  try{
    const data=JSON.parse(
      localStorage.getItem('nexa-payments-v1')||'null'
    );

    return Array.isArray(data)?data:initial;
  }catch{
    return initial;
  }
}

function newDraft(direction:Direction='send'):Payment{
  return {
    id:uid(),
    name:'',
    reference:'',
    method:'PayPal',
    direction,
    amount:0,
    fee:0,
    date:localDate(),
    status:'Pending',
    note:''
  };
}

export default function AdminPayments({
  fa=false,theme='dark'
}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  const [payments,setPayments]=useState<Payment[]>(
    readPayments
  );

  const [draft,setDraft]=useState<Payment>(
    ()=>newDraft()
  );

  const [query,setQuery]=useState('');
  const [status,setStatus]=useState('all');
  const [method,setMethod]=useState('all');
  const [direction,setDirection]=useState('all');
  const [period,setPeriod]=useState('all');
  const [sort,setSort]=useState('newest');

  const [page,setPage]=useState(1);
  const [modal,setModal]=useState('');
  const [selectedId,setSelectedId]=useState('');
  const [completed,setCompleted]=useState<Payment|null>(null);

  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');

  useEffect(()=>{
    try{
      localStorage.setItem(
        'nexa-payments-v1',
        JSON.stringify(payments)
      );
    }catch{
      setNotice(tr(
        'Local storage is unavailable.',
        'ذخیره اطلاعات در مرورگر ناموفق بود.'
      ));
    }
  },[payments]);

  useEffect(()=>{
    setPage(1);
  },[query,status,method,direction,period,sort]);

  useEffect(()=>{
    if(!notice)return;

    const timer=window.setTimeout(
      ()=>setNotice(''),3500
    );

    return ()=>window.clearTimeout(timer);
  },[notice]);

  useEffect(()=>{
    const handler=(e:KeyboardEvent)=>{
      if(e.key==='Escape')setModal('');
    };

    window.addEventListener('keydown',handler);

    return ()=>window.removeEventListener(
      'keydown',handler
    );
  },[]);

  const money=(n:number)=>
    new Intl.NumberFormat(
      fa?'fa-IR':'en-US',
      {
        style:'currency',
        currency:'USD',
        minimumFractionDigits:2,
        maximumFractionDigits:2
      }
    ).format(n);

  const statusLabel=(s:Status)=>{
    const labels:Record<Status,string>={
      Completed:'تکمیل شده',
      Pending:'در انتظار',
      Failed:'ناموفق',
      Refunded:'بازپرداخت شده'
    };

    return fa?labels[s]:s;
  };

  const statusBadge=(s:Status)=>
    <span className={'py-status py-'+s.toLowerCase()}>
      <i/>
      {statusLabel(s)}
    </span>;

  const methodLabel=(m:Method)=>{
    const item=methods.find(v=>v.id===m);
    return fa?item?.fa||m:item?.title||m;
  };

  const directionLabel=(d:Direction)=>
    d==='send'
      ?tr('Outgoing','ارسال وجه')
      :tr('Incoming','دریافت وجه');

  const selectedMethod=methods.find(
    m=>m.id===draft.method
  )||methods[0];

  const completedPayments=payments.filter(
    p=>p.status==='Completed'
  );

  const received=completedPayments
    .filter(p=>p.direction==='receive')
    .reduce((sum,p)=>sum+p.amount-p.fee,0);

  const sent=completedPayments
    .filter(p=>p.direction==='send')
    .reduce((sum,p)=>sum+p.amount+p.fee,0);

  const pending=payments
    .filter(p=>p.status==='Pending')
    .reduce((sum,p)=>sum+p.amount,0);

  const refunded=payments
    .filter(p=>p.status==='Refunded')
    .reduce((sum,p)=>sum+p.amount,0);

  const finalized=payments.filter(
    p=>p.status!=='Pending'
  );

  const successRate=finalized.length
    ?Math.round(
      finalized.filter(p=>
        p.status==='Completed'||
        p.status==='Refunded'
      ).length/finalized.length*100
    ):0;

  const filtered=payments.filter(p=>

    (status==='all'||p.status===status)
    &&
    (method==='all'||p.method===method)
    &&
    (direction==='all'||p.direction===direction)
    &&
    (
      period==='all'||
      (
        p.date>=dateAgo(Number(period)-1)&&
        p.date<=localDate()
      )
    )
    &&
    (
      p.id+' '+p.name+' '+p.reference+' '+p.note
    ).toLowerCase().includes(query.toLowerCase().trim())

  ).sort((a,b)=>{

    if(sort==='amount')return b.amount-a.amount;
    if(sort==='oldest')return a.date.localeCompare(b.date);

    return b.date.localeCompare(a.date);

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

  const selected=payments.find(
    p=>p.id===selectedId
  );

  const draftTotal=roundMoney(
    draft.direction==='send'
      ?draft.amount+draft.fee
      :draft.amount-draft.fee
  );

  const stats=[
    {
      title:tr('Total received','کل دریافتی'),
      value:money(received),
      icon:ArrowDownLeft,
      color:'#65c9a3',
      note:tr('Completed incoming payments','دریافت های تکمیل شده')
    },
    {
      title:tr('Total sent','کل پرداختی'),
      value:money(sent),
      icon:ArrowUpRight,
      color:'#83a7e9',
      note:tr('Completed outgoing payments','پرداخت های تکمیل شده')
    },
    {
      title:tr('Pending amount','مبلغ در انتظار'),
      value:money(pending),
      icon:Clock,
      color:'#d9ba7b',
      note:tr('Awaiting confirmation','در انتظار تایید')
    },
    {
      title:tr('Success rate','نرخ موفقیت'),
      value:successRate+'%',
      icon:ShieldCheck,
      color:'#65c9a3',
      note:tr('Finalized transactions','تراکنش های نهایی شده')
    }
  ];

  function reviewPayment(){

    if(
      !draft.name.trim()||
      !Number.isFinite(draft.amount)||
      draft.amount<=0||
      draft.amount>100000000
    ){

      setError(tr(
        'Enter a recipient and a valid amount.',
        'نام طرف حساب و مبلغ معتبر وارد کنید.'
      ));

      return;
    }

    setDraft(old=>({
      ...old,
      amount:roundMoney(old.amount),
      fee:0
    }));

    setError('');
    setModal('confirm');
  }

  function confirmPayment(){

    if(modal!=='confirm')return;

    const record:Payment={
      ...draft,
      name:draft.name.trim(),
      reference:draft.reference.trim()||draft.id,
      date:localDate(),
      status:'Completed'
    };

    setPayments(old=>
      old.some(p=>p.id===record.id)
        ?old
        :[record,...old]
    );

    setCompleted(record);
    setDraft(newDraft(draft.direction));
    setModal('success');
  }

  function savePending(){

    if(
      !draft.name.trim()||
      !Number.isFinite(draft.amount)||
      draft.amount<=0||
      draft.amount>100000000
    ){
      setError(tr(
        'Enter a valid name and amount.',
        'نام و مبلغ معتبر وارد کنید.'
      ));
      return;
    }

    const item:Payment={
      ...draft,
      amount:roundMoney(draft.amount),
      name:draft.name.trim(),
      reference:draft.reference.trim()||draft.id,
      date:localDate(),
      status:'Pending'
    };

    setPayments(old=>[item,...old]);

    setDraft(newDraft(draft.direction));
    setError('');

    setNotice(tr(
      'Pending payment recorded',
      'تراکنش در انتظار ثبت شد'
    ));
  }

  function settlePayment(id:string){

    setPayments(old=>old.map(p=>
      p.id===id&&p.status==='Pending'
        ?{...p,status:'Completed'}
        :p
    ));

    setModal('details');

    setNotice(tr(
      'Demo payment marked as completed',
      'پرداخت آزمایشی تکمیل شد'
    ));
  }

  function refundPayment(){

    if(
      !selected||
      selected.status!=='Completed'||
      selected.direction!=='receive'
    )return;

    setPayments(old=>old.map(p=>
      p.id===selected.id
        ?{...p,status:'Refunded'}
        :p
    ));

    setModal('details');

    setNotice(tr(
      'Demo refund recorded',
      'بازپرداخت آزمایشی ثبت شد'
    ));
  }

  async function copyReference(id:string){

    try{
      await navigator.clipboard.writeText(id);

      setNotice(tr(
        'Reference copied',
        'کد تراکنش کپی شد'
      ));
    }catch{
      setNotice(tr(
        'Clipboard is unavailable',
        'امکان کپی وجود ندارد'
      ));
    }
  }

  function downloadReceipt(p:Payment){

    const content=[
      'NEXA / DEMO PAYMENT RECEIPT',
      '--------------------------------',
      'Transaction: '+p.id,
      'Account: '+p.name,
      'Reference: '+p.reference,
      'Date: '+p.date,
      'Direction: '+p.direction,
      'Method: '+p.method,
      'Amount: USD '+p.amount.toFixed(2),
      'Fee: USD '+p.fee.toFixed(2),
      'Status: '+p.status,
      'Note: '+p.note,
      '--------------------------------',
      'Simulation only. No real funds transferred.'
    ].join(String.fromCharCode(13,10));

    const url=URL.createObjectURL(
      new Blob([content],{
        type:'text/plain;charset=utf-8'
      })
    );

    const a=document.createElement('a');

    a.href=url;
    a.download=p.id+'-receipt.txt';
    a.click();

    window.setTimeout(
      ()=>URL.revokeObjectURL(url),1000
    );
  }

  function exportCSV(){

    const quote=(value:unknown)=>{
      let text=String(value??'');

      if(/^[=+@-]/.test(text)){
        text="'"+text;
      }

      return '"'+text.replace(/"/g,'""')+'"';
    };

    const data=[
      [
        'ID','Account','Reference',
        'Method','Direction','Amount USD',
        'Fee USD','Date','Status','Note'
      ],
      ...filtered.map(p=>[
        p.id,p.name,p.reference,
        p.method,p.direction,p.amount,
        p.fee,p.date,p.status,p.note
      ])
    ].map(row=>row.map(quote).join(','))
      .join(String.fromCharCode(13,10));

    const url=URL.createObjectURL(
      new Blob([
        String.fromCharCode(65279)+data
      ],{
        type:'text/csv;charset=utf-8'
      })
    );

    const a=document.createElement('a');

    a.href=url;
    a.download='nexa-payments-demo.csv';
    a.click();

    window.setTimeout(
      ()=>URL.revokeObjectURL(url),1000
    );

    setNotice(tr(
      'CSV report exported',
      'گزارش CSV آماده شد'
    ));
  }

  function resetFilters(){

    setQuery('');
    setStatus('all');
    setMethod('all');
    setDirection('all');
    setPeriod('all');
    setSort('newest');
    setPage(1);
  }

  function startNew(){

    setDraft(newDraft());
    setError('');

    document.getElementById('py-payment-form')
      ?.scrollIntoView({behavior:'smooth'});
  }

  const volume=methods.map(m=>({

    ...m,

    value:completedPayments
      .filter(p=>p.method===m.id)
      .reduce((sum,p)=>sum+p.amount,0)

  }));

  const totalVolume=volume.reduce(
    (sum,m)=>sum+m.value,0
  );

  let offset=0;

  const segments=volume.map(m=>{

    const percent=totalVolume
      ?m.value/totalVolume*100:0;

    const result={
      ...m,percent,offset
    };

    offset+=percent;

    return result;
  });

  const flow=Array.from({length:7},(_,i)=>{

    const date=dateAgo(6-i);

    const day=completedPayments.filter(
      p=>p.date===date
    );

    return {
      date,
      incoming:day.filter(p=>p.direction==='receive')
        .reduce((sum,p)=>sum+p.amount,0),
      outgoing:day.filter(p=>p.direction==='send')
        .reduce((sum,p)=>sum+p.amount,0)
    };
  });

  const chartMax=Math.max(
    1,...flow.flatMap(d=>[d.incoming,d.outgoing])
  );

  return <div
    className={'py-page py-theme-'+theme}
    dir={fa?'rtl':'ltr'}>

    <header className="py-heading">

      <div>

        <span className="py-eyebrow">
          <Wallet size={16}/>
          NEXA / PAYMENT STUDIO
        </span>

        <h1>{tr('Payments overview','مدیریت پرداخت ها')}</h1>

        <p>
          {tr(
            'Manage payments, transactions and refunds.',
            'مدیریت پرداخت ها، تراکنش ها و بازپرداخت ها.'
          )}
        </p>

        <span className="py-demo">
          <ShieldCheck size={13}/>
          {tr('Demo payment environment','محیط پرداخت آزمایشی')}
        </span>

      </div>

      <div className="py-actions">

        <button className="py-btn" onClick={exportCSV}>
          <Download size={16}/>
          {tr('Export report','خروجی گزارش')}
        </button>

        <button className="py-primary" onClick={startNew}>
          <Plus size={17}/>
          {tr('New payment','پرداخت جدید')}
        </button>

      </div>

    </header>

    <div className="py-stats">

      {stats.map(item=>{

        const Icon=item.icon;

        return <article className="py-card py-stat"
          key={item.title}>

          <div className="py-stat-top">

            <span>{item.title}</span>

            <span className="py-stat-icon"
              style={{color:item.color}}>
              <Icon size={20}/>
            </span>

          </div>

          <strong>{item.value}</strong>

          <small>{item.note}</small>

          <div className="py-stat-line"
            style={{background:item.color}}/>

        </article>;

      })}

    </div>

    <div className="py-main-grid" id="py-payment-form">

      <section className="py-card py-method-card">

        <div className="py-card-head">

          <div>
            <h3>{tr('Select method','انتخاب روش پرداخت')}</h3>
            <p>{tr(
              'Choose your preferred payment method.',
              'روش پرداخت مورد نظر خود را انتخاب کنید.'
            )}</p>
          </div>

          <span className="py-step">01</span>

        </div>

        <div className="py-direction">

          <button
            className={draft.direction==='send'?'active':''}
            aria-pressed={draft.direction==='send'}
            onClick={()=>setDraft(old=>({
              ...old,direction:'send'
            }))}>

            <ArrowUpRight size={17}/>
            {tr('Send money','ارسال وجه')}

          </button>

          <button
            className={draft.direction==='receive'?'active':''}
            aria-pressed={draft.direction==='receive'}
            onClick={()=>setDraft(old=>({
              ...old,direction:'receive'
            }))}>

            <ArrowDownLeft size={17}/>
            {tr('Receive money','دریافت وجه')}

          </button>

        </div>

        <div className="py-method-list">

          {methods.map(m=>{

            const Icon=m.icon;

            return <button
              key={m.id}
              className={
                'py-method '+
                (draft.method===m.id?'active':'')
              }
              aria-pressed={draft.method===m.id}
              onClick={()=>setDraft(old=>({
                ...old,method:m.id
              }))}>

              <span className="py-method-icon"
                style={{
                  color:m.color,
                  background:m.color+'18'
                }}>

                <Icon size={23}/>

              </span>

              <span className="py-method-text">

                <strong>{fa?m.fa:m.title}</strong>

                <small>
                  {fa?m.descriptionFa:m.description}
                </small>

              </span>

              <span className="py-radio">

                {draft.method===m.id&&
                  <Check size={12}/>
                }

              </span>

            </button>;

          })}

        </div>

        <div className="py-secure-note">

          <ShieldCheck size={19}/>

          <span>
            {tr(
              'Simulation only. No card numbers, bank credentials or wallet keys required.',
              'پرداخت آزمایشی؛ نیازی به شماره کارت، اطلاعات بانکی یا کلید کیف پول نیست.'
            )}
          </span>

        </div>

      </section>

      <section className="py-card py-form-card">

        <div className="py-card-head">

          <div>

            <h3>{tr('Payment details','اطلاعات پرداخت')}</h3>

            <p>{tr(
              'Enter your transaction information.',
              'اطلاعات تراکنش را وارد کنید.'
            )}</p>

          </div>

          <span className="py-step">02</span>

        </div>

        <form onSubmit={e=>{
          e.preventDefault();
          reviewPayment();
        }}>

          <label className="py-label">

            {draft.direction==='send'
              ?tr('Recipient name','نام دریافت کننده')
              :tr('Payer name','نام پرداخت کننده')}

            <input required
              value={draft.name}
              placeholder={tr(
                'Enter name...',
                'نام طرف حساب...'
              )}
              onChange={e=>setDraft(old=>({
                ...old,name:e.target.value
              }))}/>

          </label>

          <label className="py-label">

            {tr('Amount','مبلغ')}

            <div className="py-amount-input">

              <span>$</span>

              <input
                type="number"
                min="0.01"
                max="100000000"
                step="0.01"
                required
                value={draft.amount||''}
                placeholder="0.00"
                onChange={e=>setDraft(old=>({
                  ...old,
                  amount:Number(e.target.value)
                }))}/>

              <strong>USD</strong>

            </div>

          </label>

          <label className="py-label">

            {tr('Reference / Invoice','شماره مرجع یا فاکتور')}

            <input
              value={draft.reference}
              placeholder="INV-0001"
              onChange={e=>setDraft(old=>({
                ...old,reference:e.target.value
              }))}/>

          </label>

          <label className="py-label">

            {tr('Payment note','توضیحات پرداخت')}

            <textarea rows={3}
              value={draft.note}
              placeholder={tr(
                'Optional description...',
                'توضیحات اختیاری...'
              )}
              onChange={e=>setDraft(old=>({
                ...old,note:e.target.value
              }))}/>

          </label>

          {error&&

            <div className="py-error" role="alert">
              <AlertTriangle size={16}/>
              {error}
            </div>

          }

          <button type="submit"
            className="py-primary py-full-button">

            {tr('Review payment','بررسی پرداخت')}
            <ArrowRight size={17}/>

          </button>

          <button type="button"
            className="py-btn py-full-button"
            onClick={savePending}>

            <Clock size={16}/>
            {tr('Save as pending','ثبت در انتظار')}

          </button>

        </form>

      </section>

      <aside className="py-card py-summary-card">

        <div className="py-card-head">

          <div>
            <h3>{tr('Payment summary','خلاصه پرداخت')}</h3>
            <p>{tr('Transaction preview','پیش نمایش تراکنش')}</p>
          </div>

          <span className="py-step">03</span>

        </div>

        <div className="py-virtual-card">

          <div className="py-virtual-top">

            <span>NEXA</span>

            <ShieldCheck size={20}/>

          </div>

          <div className="py-orbit">
            <i/><i/><i/>
          </div>

          <div className="py-virtual-center">

            {draft.direction==='send'
              ?<ArrowUpRight size={26}/>
              :<ArrowDownLeft size={26}/>}

            <small>{tr('Payment amount','مبلغ پرداخت')}</small>

            <strong>{money(draft.amount||0)}</strong>

          </div>

          <div className="py-virtual-bottom">

            <span>{selectedMethod.title}</span>

            <span>USD / DEMO</span>

          </div>

        </div>

        <div className="py-summary-lines">

          {[
            [
              tr('Account','طرف حساب'),
              draft.name||'-'
            ],
            [
              tr('Method','روش پرداخت'),
              methodLabel(draft.method)
            ],
            [
              tr('Type','نوع تراکنش'),
              directionLabel(draft.direction)
            ],
            [
              tr('Transaction fee','کارمزد'),
              money(draft.fee)+' / Demo'
            ],
            [
              tr('Currency','واحد پول'),
              'USD'
            ]
          ].map(([label,value])=>

            <div key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>

          )}

        </div>

        <div className="py-total">

          <span>
            {draft.direction==='send'
              ?tr('Total to pay','مبلغ نهایی پرداخت')
              :tr('Total to receive','مبلغ نهایی دریافت')}
          </span>

          <strong>{money(draftTotal||0)}</strong>

        </div>

        <button className="py-primary py-full-button"
          onClick={reviewPayment}>

          <ShieldCheck size={17}/>
          {tr('Continue to confirmation','ادامه و تایید')}

        </button>

      </aside>

    </div>

    <div className="py-insights-grid">

      <section className="py-card">

        <div className="py-card-head">

          <div>
            <h3>{tr('Payment activity','فعالیت پرداخت ها')}</h3>
            <p>{tr('Last 7 days','۷ روز اخیر')}</p>
          </div>

          <TrendingUp size={20}/>

        </div>

        <div className="py-flow-chart">

          <div className="py-chart-axis">

            {[1,.75,.5,.25,0].map(n=>
              <span key={n}>
                {new Intl.NumberFormat('en-US',{
                  notation:'compact',
                  maximumFractionDigits:1
                }).format(chartMax*n)}
              </span>
            )}

          </div>

          <div className="py-bars">

            {flow.map(d=>

              <div className="py-bar-group"
                key={d.date}>

                <div className="py-bar-pair">

                  <i
                    className="py-bar-in"
                    style={{
                      height:d.incoming/chartMax*100+'%'
                    }}
                    title={money(d.incoming)}
                  />

                  <i
                    className="py-bar-out"
                    style={{
                      height:d.outgoing/chartMax*100+'%'
                    }}
                    title={money(d.outgoing)}
                  />

                </div>

                <small>{d.date.slice(5)}</small>

              </div>

            )}

          </div>

        </div>

        <div className="py-chart-legend">

          <span><i style={{background:'#65c9a3'}}/>
            {tr('Incoming','دریافتی')}
          </span>

          <span><i style={{background:'#83a7e9'}}/>
            {tr('Outgoing','پرداختی')}
          </span>

        </div>

      </section>

      <section className="py-card">

        <div className="py-card-head">

          <div>
            <h3>{tr('Payment distribution','توزیع پرداخت ها')}</h3>
            <p>{tr('By payment method','براساس روش پرداخت')}</p>
          </div>

          <CircleDollarSign size={19}/>

        </div>

        <div className="py-distribution">

          <svg viewBox="0 0 170 170"
            className="py-donut">

            <circle
              cx="85" cy="85" r="61"
              stroke="var(--py-soft)"
              strokeWidth="17"
              fill="none"/>

            {segments.map(m=>

              <circle key={m.id}
                cx="85" cy="85" r="61"
                stroke={m.color}
                strokeWidth="17"
                fill="none"
                pathLength="100"
                strokeDasharray={
                  Math.max(0,m.percent-1.5)+' 100'
                }
                strokeDashoffset={-m.offset}
                transform="rotate(-90 85 85)">

                <title>
                  {m.title}: {money(m.value)}
                </title>

              </circle>

            )}

            <text x="85" y="83"
              fill="currentColor"
              textAnchor="middle"
              fontSize="24">

              {completedPayments.length}

            </text>

            <text x="85" y="101"
              textAnchor="middle"
              fontSize="10"
              fill="var(--py-muted)">

              {tr('Payments','پرداخت ها')}

            </text>

          </svg>

          <div className="py-method-breakdown">

            {segments.map(m=>

              <button key={m.id}
                className={
                  method===m.id?'active':''
                }
                onClick={()=>setMethod(
                  method===m.id?'all':m.id
                )}>

                <i style={{background:m.color}}/>

                <span>{fa?m.fa:m.title}</span>

                <strong>{m.percent.toFixed(1)}%</strong>

              </button>

            )}

          </div>

        </div>

      </section>

      <section className="py-card py-refunds">

        <div className="py-card-head">

          <div>
            <h3>{tr('Refund overview','نمای بازپرداخت')}</h3>
            <p>{tr('Recorded refunds','بازپرداخت های ثبت شده')}</p>
          </div>

          <RefreshCw size={19}/>

        </div>

        <div className="py-refund-icon">
          <RefreshCw size={30}/>
        </div>

        <strong>{money(refunded)}</strong>

        <small>
          {payments.filter(p=>p.status==='Refunded').length}
          {' '}
          {tr('refunded transactions','تراکنش بازپرداخت شده')}
        </small>

        <button className="py-btn py-full-button"
          onClick={()=>{

            resetFilters();
            setStatus('Refunded');

            document.getElementById('py-history')
              ?.scrollIntoView({behavior:'smooth'});

          }}>

          {tr('View refunds','مشاهده بازپرداخت ها')}
          <ArrowUpRight size={15}/>

        </button>

      </section>

    </div>

    <section className="py-card py-history-card"
      id="py-history">

      <div className="py-card-head">

        <div>

          <h3>{tr('Transaction history','تاریخچه تراکنش ها')}</h3>

          <p>
            {filtered.length}
            {' '}
            {tr('transactions found','تراکنش یافت شد')}
          </p>

        </div>

        <button className="py-btn"
          onClick={exportCSV}>

          <Download size={16}/>
          CSV

        </button>

      </div>

      <div className="py-history-tabs">

        {['all',...statuses].map(s=>

          <button key={s}
            className={status===s?'active':''}
            onClick={()=>setStatus(s)}>

            {s==='all'
              ?tr('All transactions','همه تراکنش ها')
              :statusLabel(s as Status)}

            <span>{
              s==='all'
                ?payments.length
                :payments.filter(p=>p.status===s).length
            }</span>

          </button>

        )}

      </div>

      <div className="py-filters">

        <div className="py-search">

          <Search size={16}/>

          <input
            value={query}
            aria-label={tr('Search','جستجو')}
            placeholder={tr(
              'Search transactions...',
              'جستجوی تراکنش...'
            )}
            onChange={e=>setQuery(e.target.value)}/>

        </div>

        <select value={method}
          aria-label={tr('Payment method','روش پرداخت')}
          onChange={e=>setMethod(e.target.value)}>

          <option value="all">
            {tr('All methods','همه روش ها')}
          </option>

          {methods.map(m=>
            <option key={m.id} value={m.id}>
              {fa?m.fa:m.title}
            </option>
          )}

        </select>

        <select value={direction}
          aria-label={tr('Payment direction','نوع پرداخت')}
          onChange={e=>setDirection(e.target.value)}>

          <option value="all">
            {tr('All types','همه انواع')}
          </option>

          <option value="send">
            {tr('Outgoing','ارسال وجه')}
          </option>

          <option value="receive">
            {tr('Incoming','دریافت وجه')}
          </option>

        </select>

        <select value={period}
          aria-label={tr('Period','بازه زمانی')}
          onChange={e=>setPeriod(e.target.value)}>

          <option value="all">{tr('All time','همه دوره ها')}</option>
          <option value="7">{tr('Last 7 days','۷ روز اخیر')}</option>
          <option value="30">{tr('Last 30 days','۳۰ روز اخیر')}</option>
          <option value="90">{tr('Last 90 days','۹۰ روز اخیر')}</option>

        </select>

        <select value={sort}
          aria-label={tr('Sort','مرتب سازی')}
          onChange={e=>setSort(e.target.value)}>

          <option value="newest">{tr('Newest','جدیدترین')}</option>
          <option value="oldest">{tr('Oldest','قدیمی ترین')}</option>
          <option value="amount">{tr('Highest amount','بیشترین مبلغ')}</option>

        </select>

        <button className="py-btn" onClick={resetFilters}>
          <SlidersHorizontal size={15}/>
          {tr('Reset','بازنشانی')}
        </button>

      </div>

      <div className="py-table-scroll">

        <table>

          <thead>

            <tr>

              {[
                tr('Transaction','تراکنش'),
                tr('Account','طرف حساب'),
                tr('Method','روش پرداخت'),
                tr('Amount','مبلغ'),
                tr('Date','تاریخ'),
                tr('Status','وضعیت'),
                tr('Actions','عملیات')
              ].map(label=>
                <th key={label}>{label}</th>
              )}

            </tr>

          </thead>

          <tbody>

            {rows.map(p=>{

              const MethodIcon=(
                methods.find(m=>m.id===p.method)||
                methods[0]
              ).icon;

              return <tr key={p.id}>

                <td>

                  <div className="py-transaction-id">

                    <span className={
                      'py-transaction-icon '+
                      (p.direction==='receive'
                        ?'incoming':'outgoing')
                    }>

                      {p.direction==='receive'
                        ?<ArrowDownLeft size={18}/>
                        :<ArrowUpRight size={18}/>}

                    </span>

                    <div>

                      <strong>{p.id}</strong>

                      <small>
                        {directionLabel(p.direction)}
                      </small>

                    </div>

                  </div>

                </td>

                <td>

                  <strong>{p.name}</strong>

                  <small className="py-reference">
                    {p.reference}
                  </small>

                </td>

                <td>

                  <span className="py-table-method">

                    <MethodIcon size={16}/>

                    {methodLabel(p.method)}

                  </span>

                </td>

                <td>

                  <strong className={
                    p.direction==='receive'
                      ?'py-positive':'py-outgoing'
                  }>

                    {p.direction==='receive'?'+':'-'}
                    {money(p.amount)}

                  </strong>

                </td>

                <td>{p.date}</td>

                <td>{statusBadge(p.status)}</td>

                <td>

                  <div className="py-row-actions">

                    <button className="py-icon"
                      aria-label={tr('Details','جزئیات')}
                      title={tr('Details','جزئیات')}
                      onClick={()=>{

                        setSelectedId(p.id);
                        setModal('details');

                      }}>

                      <Eye size={16}/>

                    </button>

                    <button className="py-icon"
                      aria-label={tr('Receipt','رسید')}
                      title={tr('Download receipt','دانلود رسید')}
                      onClick={()=>downloadReceipt(p)}>

                      <Receipt size={16}/>

                    </button>

                    <button className="py-icon"
                      aria-label={tr('Copy ID','کپی کد')}
                      onClick={()=>copyReference(p.id)}>

                      <Copy size={15}/>

                    </button>

                  </div>

                </td>

              </tr>;

            })}

            {!rows.length&&

              <tr>

                <td colSpan={7}>

                  <div className="py-empty">

                    <History size={35}/>

                    <h3>{tr(
                      'No transactions found',
                      'تراکنشی یافت نشد'
                    )}</h3>

                    <button className="py-btn"
                      onClick={resetFilters}>

                      {tr('Reset filters','پاک کردن فیلترها')}

                    </button>

                  </div>

                </td>

              </tr>

            }

          </tbody>

        </table>

      </div>

      <div className="py-pagination">

        <span>
          {tr('Page','صفحه')} {currentPage} / {pages}
        </span>

        <div>

          <button className="py-icon"
            aria-label={tr('Previous page','صفحه قبل')}
            disabled={currentPage<=1}
            onClick={()=>setPage(currentPage-1)}>
            <ChevronLeft size={17}/>
          </button>

          <button className="py-icon"
            aria-label={tr('Next page','صفحه بعد')}
            disabled={currentPage>=pages}
            onClick={()=>setPage(currentPage+1)}>
            <ChevronRight size={17}/>
          </button>

        </div>

      </div>

    </section>

    {modal&&

      <div className="py-overlay"
        onClick={()=>setModal('')}>

        <section
          className={
            'py-modal '+
            (modal==='success'?'py-success-modal':'')
          }
          role="dialog"
          aria-modal="true"
          aria-label={modal}
          onClick={e=>e.stopPropagation()}>

          <button className="py-icon py-close"
            aria-label={tr('Close','بستن')}
            onClick={()=>setModal('')}>

            <X size={20}/>

          </button>

          {modal==='confirm'&&

            <div>

              <div className="py-confirm-art">

                <div className="py-art-ring"/>
                <div className="py-art-ring second"/>

                <div className="py-art-card">

                  <CreditCard size={65} strokeWidth={1.2}/>

                  <span>
                    <ShieldCheck size={26}/>
                  </span>

                </div>

              </div>

              <h2 className="py-centered">

                {draft.direction==='send'
                  ?tr('Confirm send','تایید ارسال وجه')
                  :tr('Confirm receipt','تایید دریافت وجه')}

              </h2>

              <p className="py-centered">

                {tr(
                  'Review your demo transaction before confirming.',
                  'قبل از تایید، اطلاعات تراکنش آزمایشی را بررسی کنید.'
                )}

              </p>

              <div className="py-transfer-party">

                <span className="py-party-icon">
                  <Wallet size={23}/>
                </span>

                <div>

                  <strong>{tr('Send','فرستنده')}</strong>

                  <small>
                    {draft.direction==='send'
                      ?'Nexa Workspace':draft.name}
                  </small>

                </div>

                <strong>{money(draft.amount)}</strong>

              </div>

              <div className="py-transfer-arrow">
                <ArrowDown size={17}/>
              </div>

              <div className="py-transfer-party">

                <span className="py-party-icon">
                  <ArrowDownLeft size={23}/>
                </span>

                <div>

                  <strong>{tr('Receive','دریافت کننده')}</strong>

                  <small>
                    {draft.direction==='receive'
                      ?'Nexa Workspace':draft.name}
                  </small>

                </div>

                <strong>{money(draftTotal)}</strong>

              </div>

              <div className="py-confirm-details">

                {[
                  [
                    tr('Payment method','روش پرداخت'),
                    methodLabel(draft.method)
                  ],
                  [
                    tr('Transaction fee','کارمزد تراکنش'),
                    money(draft.fee)
                  ],
                  [
                    tr('Reference','کد مرجع'),
                    draft.reference||draft.id
                  ],
                  [
                    tr('Environment','محیط'),
                    tr('Simulation','آزمایشی')
                  ]
                ].map(([label,value])=>

                  <div key={label}>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </div>

                )}

              </div>

              <div className="py-modal-actions">

                <button className="py-btn" autoFocus
                  onClick={()=>setModal('')}>

                  {tr('Cancel','انصراف')}

                </button>

                <button className="py-primary"
                  onClick={confirmPayment}>

                  <ShieldCheck size={17}/>

                  {tr('Confirm demo payment','تایید پرداخت آزمایشی')}

                </button>

              </div>

            </div>

          }

          {modal==='success'&&completed&&

            <div className="py-success-content">

              <div className="py-success-animation">

                {Array.from({length:16},(_,i)=>

                  <i key={i}
                    style={{
                      transform:'rotate('+(i*22.5)+'deg) translateY(-62px)',
                      animationDelay:i*.04+'s',
                      background:[
                        '#65c9a3','#83a7e9','#d9ba7b'
                      ][i%3]
                    }}/>

                )}

                <span className="py-success-check">
                  <Check size={46} strokeWidth={2.5}/>
                </span>

              </div>

              <h2>{tr(
                'Payment successful',
                'پرداخت موفق بود'
              )}</h2>

              <p>{tr(
                'Your simulated transaction has been recorded successfully.',
                'تراکنش آزمایشی شما با موفقیت ثبت شد.'
              )}</p>

              <strong className="py-success-amount">
                {money(completed.amount)}
              </strong>

              <span className="py-success-id">
                {completed.id}
              </span>

              <div className="py-success-actions">

                <button className="py-btn"
                  onClick={()=>downloadReceipt(completed)}>

                  <Receipt size={17}/>
                  {tr('Receipt','رسید پرداخت')}

                </button>

                <button className="py-primary"
                  autoFocus
                  onClick={()=>setModal('')}>

                  <CheckCircle size={18}/>
                  {tr('Done','تمام')}

                </button>

              </div>

              <small>{tr(
                'No real funds were transferred.',
                'هیچ وجه واقعی منتقل نشده است.'
              )}</small>

            </div>

          }

          {modal==='details'&&selected&&

            <div className="py-receipt">

              <span className="py-modal-symbol">
                <Receipt size={27}/>
              </span>

              <h2>{tr('Transaction details','جزئیات تراکنش')}</h2>

              <p>{selected.id}</p>

              {statusBadge(selected.status)}

              <strong className="py-receipt-amount">

                {money(selected.amount)}

              </strong>

              <div className="py-confirm-details">

                {[
                  [tr('Account','طرف حساب'),selected.name],
                  [tr('Method','روش پرداخت'),methodLabel(selected.method)],
                  [tr('Type','نوع تراکنش'),directionLabel(selected.direction)],
                  [tr('Reference','شماره مرجع'),selected.reference],
                  [tr('Date','تاریخ'),selected.date],
                  [tr('Fee','کارمزد'),money(selected.fee)],
                  [tr('Note','توضیحات'),selected.note||'-']
                ].map(([label,value])=>

                  <div key={label}>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </div>

                )}

              </div>

              <div className="py-modal-actions">

                <button className="py-btn"
                  onClick={()=>downloadReceipt(selected)}>

                  <Download size={16}/>
                  {tr('Receipt','رسید')}

                </button>

                <button className="py-btn"
                  onClick={()=>window.print()}>

                  <Printer size={16}/>
                  {tr('Print','چاپ')}

                </button>

                {selected.status==='Pending'&&

                  <button className="py-primary"
                    onClick={()=>setModal('settle')}>

                    <Check size={16}/>
                    {tr('Complete','تکمیل')}

                  </button>

                }

                {selected.status==='Completed'&&
                  selected.direction==='receive'&&

                  <button className="py-btn"
                    onClick={()=>setModal('refund')}>

                    <RefreshCw size={16}/>
                    {tr('Refund','بازپرداخت')}

                  </button>

                }

              </div>

            </div>

          }

          {(modal==='refund'||modal==='settle')&&selected&&

            <div className="py-confirm-action">

              <div className="py-warning">
                <AlertTriangle size={35}/>
              </div>

              <h2>

                {modal==='refund'
                  ?tr('Confirm refund','تایید بازپرداخت')
                  :tr('Complete payment?','تکمیل پرداخت؟')}

              </h2>

              <p>

                {tr(
                  'Confirm this simulated transaction update.',
                  'تغییر وضعیت این تراکنش آزمایشی را تایید کنید.'
                )}

              </p>

              <strong>{money(selected.amount)}</strong>

              <p>{selected.id}</p>

              <div className="py-modal-actions">

                <button className="py-btn" autoFocus
                  onClick={()=>setModal('details')}>

                  {tr('Cancel','انصراف')}

                </button>

                <button className="py-primary"
                  onClick={()=>{

                    if(modal==='refund'){
                      refundPayment();
                    }else{
                      settlePayment(selected.id);
                    }

                  }}>

                  <CheckCircle size={17}/>
                  {tr('Confirm','تایید')}

                </button>

              </div>

            </div>

          }

        </section>

      </div>

    }

    {notice&&

      <div className="py-toast" role="status">

        <CheckCircle size={19}/>

        <span>{notice}</span>

        <button className="py-icon"
          aria-label={tr('Dismiss','بستن')}
          onClick={()=>setNotice('')}>

          <X size={15}/>

        </button>

      </div>

    }

  </div>;
}
