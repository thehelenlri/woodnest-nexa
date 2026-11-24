
import { useState, useEffect } from 'react';
import {
  Mail, Inbox, Send, Star, Archive, Trash2,
  FileText, Plus, Search, X, Reply, Forward,
  ChevronLeft, ChevronRight, Paperclip,
  Download, Check, MailOpen, RefreshCw,
  AlertTriangle, Clock, ArrowLeft, Menu,
  CheckCircle, Edit3, Folder, Sparkles
} from 'lucide-react';

import './admin-mail.css';

type Props = {
  fa?: boolean;
  theme?: string;
};

type MailFolder =
  'inbox' | 'sent' | 'drafts' | 'archive' | 'trash';

type Attachment = {
  name: string;
  size: number;
  data: string;
};

type Message = {
  id: string;
  sender: string;
  email: string;
  to: string;
  cc: string;
  subject: string;
  body: string;
  date: string;
  folder: MailFolder;
  previousFolder?: MailFolder;
  unread: boolean;
  starred: boolean;
  label: string;
  attachments: Attachment[];
};

const labels = [
  {id:'Reservations',fa:'رزروها',color:'#65c9a3'},
  {id:'Finance',fa:'امور مالی',color:'#d9ba7b'},
  {id:'Operations',fa:'عملیات',color:'#83a7e9'},
  {id:'Support',fa:'پشتیبانی',color:'#b49add'}
];

const account = 'admin@woodnest.example';

function uid(){
  return Date.now().toString(36)+
    Math.random().toString(36).slice(2,9);
}

function ago(hours:number){
  return new Date(
    Date.now()-hours*3600000
  ).toISOString();
}

function seed(
  id:string,
  sender:string,
  email:string,
  subject:string,
  body:string,
  label:string,
  hours:number,
  unread:boolean,
  starred=false
):Message{
  return {
    id,sender,email,subject,body,label,
    to:account,
    cc:'',
    date:ago(hours),
    folder:'inbox',
    unread,starred,
    attachments:[]
  };
}

const initial:Message[] = [
  seed(
    'mail-1',
    'Emma Wilson',
    'emma@example.com',
    'New reservation request',
    [
      'Hello WoodNest Team,',
      '',
      'I would like to confirm the availability of Spruce Hill Lodge for our upcoming weekend retreat.',
      '',
      'We are planning a two-night stay and would appreciate more information about the available amenities, check-in times and reservation policies.',
      '',
      'Please send me the reservation details.',
      '',
      'Best regards,',
      'Emma Wilson'
    ].join(String.fromCharCode(10)),
    'Reservations',0.1,true,true
  ),
  seed(
    'mail-2',
    'Nordic Warehouse',
    'warehouse@example.com',
    'Invoice confirmation',
    'Hello, your latest invoice is ready. Please review the maintenance supplies and confirm your records. Thank you.',
    'Finance',0.5,true
  ),
  seed(
    'mail-3',
    'WoodNest Support',
    'support@example.com',
    'New guest feedback',
    'A new guest review has been received for Maple Cottage. The guest was very happy with the accommodation and surrounding nature.',
    'Support',1,true
  ),
  seed(
    'mail-4',
    'Alex Morgan',
    'alex@example.com',
    'Upcoming business meeting',
    'Hello team, please review the weekly operations report before our upcoming meeting.',
    'Operations',2,true
  ),
  seed(
    'mail-5',
    'Oliver James',
    'oliver@example.com',
    'Logistics delivery update',
    'The maintenance supplies for Evergreen Pine Lodge have arrived. All packages have been checked.',
    'Operations',4,false
  ),
  seed(
    'mail-6',
    'Sarah Miller',
    'sarah@example.com',
    'Winter escape campaign',
    'The seasonal marketing campaign is ready for your review. Please confirm the final content.',
    'Operations',6,false,true
  ),
  seed(
    'mail-7',
    'Lucas Brown',
    'lucas@example.com',
    'Alpine Hideaway availability',
    'I am interested in booking Alpine Hideaway. Could you provide the latest availability?',
    'Reservations',12,false
  ),
  seed(
    'mail-8',
    'Finance Team',
    'finance@example.com',
    'Monthly payment overview',
    'Please review the monthly payment records and outstanding transactions in the admin workspace.',
    'Finance',24,false
  )
];

function loadMail():Message[]{
  try{
    const value=JSON.parse(
      localStorage.getItem('nexa-mail-v1')||'null'
    );

    return Array.isArray(value)?value:initial;

  }catch{
    return initial;
  }
}

function blankMail():Message{
  return {
    id:uid(),
    sender:'Nexa Workspace',
    email:account,
    to:'',
    cc:'',
    subject:'',
    body:'',
    date:new Date().toISOString(),
    folder:'drafts',
    unread:false,
    starred:false,
    label:'',
    attachments:[]
  };
}

function initials(name:string){
  return name.trim().split(/ +/)
    .slice(0,2)
    .map(v=>v[0]||'')
    .join('')
    .toUpperCase();
}

const avatarColors=[
  '#65c9a3',
  '#83a7e9',
  '#d9ba7b',
  '#b49add',
  '#dd9298'
];

function avatarColor(name:string){
  const n=Array.from(name).reduce(
    (sum,c)=>sum+c.charCodeAt(0),0
  );

  return avatarColors[n%avatarColors.length];
}

export default function AdminMail({
  fa=false,theme='dark'
}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  const [messages,setMessages]=useState<Message[]>(
    loadMail
  );

  const [folder,setFolder]=useState('inbox');
  const [selectedId,setSelectedId]=useState('mail-1');
  const [query,setQuery]=useState('');
  const [filter,setFilter]=useState('all');

  const [compose,setCompose]=useState(false);

  const [draft,setDraft]=useState<Message>(
    ()=>blankMail()
  );

  const [showCC,setShowCC]=useState(false);
  const [notice,setNotice]=useState('');
  const [error,setError]=useState('');
  const [deleteId,setDeleteId]=useState('');
  const [mobileReader,setMobileReader]=useState(false);
  const [showFolders,setShowFolders]=useState(false);
  const [attaching,setAttaching]=useState(false);

  useEffect(()=>{
    try{
      localStorage.setItem(
        'nexa-mail-v1',
        JSON.stringify(messages)
      );
    }catch{
      setNotice(tr(
        'Storage is full. Changes may not persist.',
        'فضای ذخیره سازی پر است. ممکن است تغییرات ذخیره نشوند.'
      ));
    }
  },[messages]);

  useEffect(()=>{
    if(!notice)return;

    const timer=window.setTimeout(
      ()=>setNotice(''),4000
    );

    return ()=>window.clearTimeout(timer);
  },[notice]);

  const folderItems=[
    {
      id:'inbox',
      title:tr('Inbox','صندوق ورودی'),
      icon:Inbox
    },
    {
      id:'sent',
      title:tr('Sent','ارسال شده'),
      icon:Send
    },
    {
      id:'drafts',
      title:tr('Drafts','پیش نویس ها'),
      icon:FileText
    },
    {
      id:'starred',
      title:tr('Starred','ستاره دار'),
      icon:Star
    },
    {
      id:'archive',
      title:tr('Archive','بایگانی'),
      icon:Archive
    },
    {
      id:'trash',
      title:tr('Trash','سطل زباله'),
      icon:Trash2
    }
  ];

  const unreadCount=messages.filter(
    m=>m.folder==='inbox'&&m.unread
  ).length;

  const draftCount=messages.filter(
    m=>m.folder==='drafts'
  ).length;

  function belongs(m:Message){

    if(folder==='starred'){
      return m.starred&&m.folder!=='trash';
    }

    if(folder.startsWith('label:')){
      return m.label===folder.slice(6)
        &&m.folder!=='trash';
    }

    return m.folder===folder;
  }

  const scoped=messages.filter(belongs);

  const filtered=scoped.filter(m=>

    (
      filter==='all'||
      (filter==='unread'&&m.unread)||
      (filter==='starred'&&m.starred)
    )
    &&
    [
      m.sender,m.email,m.subject,
      m.body,m.to,m.label
    ].join(' ').toLowerCase()
      .includes(query.toLowerCase().trim())

  ).sort(
    (a,b)=>b.date.localeCompare(a.date)
  );

  const selected=filtered.find(
    m=>m.id===selectedId
  )||filtered[0];

  const selectedIndex=selected
    ?filtered.findIndex(m=>m.id===selected.id)
    :-1;

  function updateMessage(
    id:string,
    patch:Partial<Message>
  ){
    setMessages(old=>old.map(m=>
      m.id===id?{...m,...patch}:m
    ));
  }

  function openMessage(m:Message){

    setSelectedId(m.id);

    updateMessage(m.id,{unread:false});

    setMobileReader(true);
  }

  function changeFolder(value:string){

    setFolder(value);
    setFilter('all');
    setQuery('');
    setSelectedId('');
    setMobileReader(false);
    setShowFolders(false);
  }

  function toggleStar(m:Message){
    updateMessage(
      m.id,{starred:!m.starred}
    );
  }

  function moveMail(m:Message,target:MailFolder){

    updateMessage(m.id,{
      folder:target,
      previousFolder:m.folder
    });

    setNotice(
      target==='trash'
        ?tr('Moved to trash','به سطل زباله منتقل شد')
        :tr('Message archived','ایمیل بایگانی شد')
    );

    setMobileReader(false);
  }

  function restoreMail(m:Message){

    const target=m.previousFolder&&
      m.previousFolder!=='trash'
      ?m.previousFolder:'inbox';

    updateMessage(m.id,{
      folder:target
    });

    setNotice(tr(
      'Message restored',
      'ایمیل بازیابی شد'
    ));

    setMobileReader(false);
  }

  function permanentDelete(){

    setMessages(old=>old.filter(
      m=>m.id!==deleteId
    ));

    setDeleteId('');
    setMobileReader(false);

    setNotice(tr(
      'Message permanently deleted',
      'ایمیل برای همیشه حذف شد'
    ));
  }

  function openCompose(){

    setDraft(blankMail());
    setError('');
    setShowCC(false);
    setCompose(true);
  }

  function editDraft(m:Message){

    setDraft({...m});
    setError('');
    setShowCC(Boolean(m.cc));
    setCompose(true);
  }

  function replyTo(m:Message){

    setDraft({
      ...blankMail(),
      to:m.folder==='sent'?m.to:m.email,
      subject:m.subject.startsWith('Re:')
        ?m.subject:'Re: '+m.subject,
      label:m.label
    });

    setError('');
    setShowCC(false);
    setCompose(true);
  }

  function forwardMail(m:Message){

    setDraft({
      ...blankMail(),
      subject:'Fwd: '+m.subject,
      body:[
        '',
        '',
        '---------- Forwarded message ----------',
        'From: '+m.sender+' <'+m.email+'>',
        'Subject: '+m.subject,
        '',
        m.body
      ].join(String.fromCharCode(10)),
      attachments:[...m.attachments],
      label:m.label
    });

    setError('');
    setShowCC(false);
    setCompose(true);
  }

  function saveDraft(){

    if(attaching)return;

    const record:Message={
      ...draft,
      folder:'drafts',
      date:new Date().toISOString()
    };

    setMessages(old=>
      old.some(m=>m.id===record.id)
        ?old.map(m=>m.id===record.id?record:m)
        :[record,...old]
    );

    setCompose(false);

    setNotice(tr(
      'Draft saved',
      'پیش نویس ذخیره شد'
    ));
  }

  function sendMail(){

    if(attaching)return;

    const validEmail=(value:string)=>{
      const parts=value.trim().split('@');

      return parts.length===2
        &&Boolean(parts[0])
        &&parts[1].includes('.')
        &&!value.includes(' ');
    };

    if(
      !validEmail(draft.to)||
      (draft.cc.trim()&&!validEmail(draft.cc))||
      !draft.subject.trim()||
      !draft.body.trim()
    ){

      setError(tr(
        'Enter a valid email address, subject and message.',
        'آدرس ایمیل معتبر، موضوع و متن پیام را وارد کنید.'
      ));

      return;
    }

    const record:Message={
      ...draft,
      to:draft.to.trim(),
      cc:draft.cc.trim(),
      folder:'sent',
      unread:false,
      date:new Date().toISOString()
    };

    setMessages(old=>[
      record,
      ...old.filter(m=>m.id!==record.id)
    ]);

    setCompose(false);
    setFolder('sent');
    setFilter('all');
    setQuery('');
    setSelectedId(record.id);

    setNotice(tr(
      'Demo email saved to Sent. No email was transmitted.',
      'ایمیل آزمایشی ثبت شد. ایمیل واقعی ارسال نشده است.'
    ));
  }

  async function addAttachments(files:FileList|null){

    if(!files||attaching)return;

    const list=Array.from(files);

    const bytes=list.reduce(
      (sum,f)=>sum+f.size,0
    )+draft.attachments.reduce(
      (sum,f)=>sum+f.size,0
    );

    if(bytes>1024*1024){

      setError(tr(
        'Total attachments must be under 1 MB.',
        'حجم کل پیوست ها باید کمتر از یک مگابایت باشد.'
      ));

      return;
    }

    setAttaching(true);
    setError('');

    try{

      const attachments=await Promise.all(
        list.map(file=>
          new Promise<Attachment>((resolve,reject)=>{

            const reader=new FileReader();

            reader.onload=()=>resolve({
              name:file.name,
              size:file.size,
              data:String(reader.result)
            });

            reader.onerror=reject;

            reader.readAsDataURL(file);
          })
        )
      );

      setDraft(old=>({
        ...old,
        attachments:[
          ...old.attachments,...attachments
        ]
      }));

    }catch{

      setError(tr(
        'Unable to read attachment.',
        'خواندن فایل پیوست ناموفق بود.'
      ));

    }finally{
      setAttaching(false);
    }
  }

  function downloadAttachment(a:Attachment){

    if(!a.data.startsWith('data:'))return;

    const link=document.createElement('a');

    link.href=a.data;
    link.download=a.name;
    link.click();
  }

  function labelName(value:string){

    const label=labels.find(l=>l.id===value);

    return fa?label?.fa||value:value;
  }

  function formatDate(value:string){

    return new Date(value).toLocaleString(
      fa?'fa-IR':'en-US',
      {
        month:'short',
        day:'numeric',
        hour:'2-digit',
        minute:'2-digit'
      }
    );
  }

  function navigateMail(offset:number){

    const next=filtered[selectedIndex+offset];

    if(next)openMessage(next);
  }

  const currentTitle=folder.startsWith('label:')
    ?labelName(folder.slice(6))
    :folderItems.find(f=>f.id===folder)?.title
      ||'Mail';

  const storageSize=new Blob([
    JSON.stringify(messages)
  ]).size;

  const storagePercent=Math.min(
    100,storageSize/(4*1024*1024)*100
  );

  return <div
    className={'nm-page nm-theme-'+theme}
    dir={fa?'rtl':'ltr'}>

    <header className="nm-heading">

      <div>

        <span className="nm-eyebrow">
          <Mail size={16}/>
          NEXA / COMMUNICATION STUDIO
        </span>

        <h1>{tr('Your inbox','صندوق پیام های شما')}</h1>

        <p>
          {tr(
            'A better way to manage your conversations.',
            'مدیریت بهتر پیام ها و ارتباطات شما.'
          )}
        </p>

      </div>

      <div className="nm-heading-right">

        <span className="nm-demo">
          <i/>
          {tr('Local demo mailbox','صندوق ایمیل آزمایشی')}
        </span>

        <button className="nm-primary"
          onClick={openCompose}>
          <Plus size={17}/>
          {tr('Compose email','نوشتن ایمیل')}
        </button>

      </div>

    </header>

    <div className="nm-stats">

      {[
        {
          title:tr('Unread messages','پیام های خوانده نشده'),
          value:unreadCount,
          icon:Mail
        },
        {
          title:tr('Sent emails','ایمیل های ارسالی'),
          value:messages.filter(m=>m.folder==='sent').length,
          icon:Send
        },
        {
          title:tr('Drafts','پیش نویس ها'),
          value:draftCount,
          icon:FileText
        },
        {
          title:tr('Starred messages','پیام های ستاره دار'),
          value:messages.filter(m=>
            m.starred&&m.folder!=='trash'
          ).length,
          icon:Star
        }
      ].map(item=>{

        const Icon=item.icon;

        return <article className="nm-stat"
          key={item.title}>

          <span className="nm-stat-icon">
            <Icon size={19}/>
          </span>

          <div>
            <small>{item.title}</small>
            <strong>{item.value}</strong>
          </div>

        </article>;

      })}

    </div>

    <div className={
      'nm-workspace '+
      (mobileReader?'nm-reading':'')
    }>

      <aside className={
        'nm-sidebar '+
        (showFolders?'nm-sidebar-visible':'')
      }>

        <div className="nm-account">

          <span className="nm-account-avatar">N</span>

          <div>
            <strong>Nexa Workspace</strong>
            <small>WoodNest Mail</small>
          </div>

        </div>

        <button className="nm-primary nm-compose-btn"
          onClick={openCompose}>

          <Plus size={17}/>
          {tr('Compose email','نوشتن ایمیل')}

        </button>

        <small className="nm-section-label">
          {tr('MAILBOX','صندوق پیام')}
        </small>

        <nav className="nm-folder-list">

          {folderItems.map(item=>{

            const Icon=item.icon;

            return <button
              key={item.id}
              className={
                folder===item.id?'active':''
              }
              onClick={()=>changeFolder(item.id)}>

              <Icon size={17}/>

              <span>{item.title}</span>

              {item.id==='inbox'&&unreadCount>0&&
                <b>{unreadCount}</b>
              }

              {item.id==='drafts'&&draftCount>0&&
                <b>{draftCount}</b>
              }

            </button>;

          })}

        </nav>

        <small className="nm-section-label">
          {tr('LABELS','دسته بندی ها')}
        </small>

        <nav className="nm-folder-list">

          {labels.map(label=>

            <button key={label.id}
              className={
                folder==='label:'+label.id
                  ?'active':''
              }
              onClick={()=>changeFolder(
                'label:'+label.id
              )}>

              <i className="nm-label-dot"
                style={{background:label.color}}/>

              <span>
                {fa?label.fa:label.id}
              </span>

            </button>

          )}

        </nav>

        <div className="nm-storage">

          <Folder size={18}/>

          <strong>
            {tr('Local storage','فضای ذخیره محلی')}
          </strong>

          <div className="nm-storage-track">

            <i style={{
              width:storagePercent+'%'
            }}/>

          </div>

          <small>
            {(storageSize/1024).toFixed(1)} KB
            {' / '}
            4 MB
          </small>

          <small>
            {tr(
              'Approximate workspace usage',
              'مصرف تقریبی فضای برنامه'
            )}
          </small>

        </div>

      </aside>

      <section className="nm-message-list">

        <div className="nm-list-heading">

          <button className="nm-icon nm-mobile-menu"
            aria-label="Folders"
            onClick={()=>setShowFolders(v=>!v)}>
            <Menu size={19}/>
          </button>

          <div>
            <h2>{currentTitle}</h2>
            <small>
              {scoped.length} {tr('emails','ایمیل')}
            </small>
          </div>

          <button className="nm-icon"
            title={tr('Reset filters','بازنشانی')}
            onClick={()=>{
              setQuery('');
              setFilter('all');
            }}>
            <RefreshCw size={16}/>
          </button>

        </div>

        <div className="nm-search">

          <Search size={16}/>

          <input value={query}
            placeholder={tr(
              'Search emails...',
              'جستجوی ایمیل...'
            )}
            onChange={e=>setQuery(e.target.value)}/>

          {query&&
            <button className="nm-icon"
              onClick={()=>setQuery('')}
              aria-label="Clear search">
              <X size={14}/>
            </button>
          }

        </div>

        <div className="nm-tabs">

          {[
            ['all',tr('All mail','همه')],
            ['unread',tr('Unread','خوانده نشده')],
            ['starred',tr('Starred','ستاره دار')]
          ].map(([id,title])=>

            <button key={id}
              className={filter===id?'active':''}
              onClick={()=>setFilter(id)}>
              {title}
            </button>

          )}

        </div>

        <div className="nm-list-scroll">

          {filtered.map(m=>

            <div key={m.id}
              className={
                'nm-message '+
                (selected?.id===m.id?'selected ':'')+
                (m.unread?'unread':'')
              }>

              <button className="nm-message-main"
                onClick={()=>openMessage(m)}>

                <span className="nm-avatar"
                  style={{
                    color:avatarColor(m.sender),
                    background:avatarColor(m.sender)+'20'
                  }}>

                  {initials(
                    m.folder==='sent'?m.to:m.sender
                  )}

                </span>

                <span className="nm-message-text">

                  <span className="nm-message-top">

                    <strong>
                      {m.folder==='sent'
                        ?m.to:m.sender}
                    </strong>

                    {m.unread&&
                      <i className="nm-unread-dot"/>
                    }

                  </span>

                  <span className="nm-subject">
                    {m.subject||tr(
                      '(No subject)','(بدون موضوع)'
                    )}
                  </span>

                  <span className="nm-snippet">
                    {m.body}
                  </span>

                  {m.attachments.length>0&&

                    <span className="nm-attachment-mini">
                      <Paperclip size={12}/>
                      {m.attachments.length}
                      {' '}
                      {tr('attachments','پیوست')}
                    </span>

                  }

                </span>

              </button>

              <div className="nm-message-end">

                <small>{formatDate(m.date)}</small>

                <button
                  className={
                    'nm-star '+(m.starred?'active':'')
                  }
                  aria-label="Toggle star"
                  onClick={()=>toggleStar(m)}>

                  <Star size={15}
                    fill={m.starred?'currentColor':'none'}/>

                </button>

              </div>

            </div>

          )}

          {!filtered.length&&

            <div className="nm-empty">

              <Inbox size={35}/>

              <strong>{tr(
                'No messages',
                'پیامی وجود ندارد'
              )}</strong>

              <small>{tr(
                'Your mailbox is clear.',
                'صندوق پیام شما خالی است.'
              )}</small>

            </div>

          }

        </div>

      </section>

      <section className="nm-reader">

        {selected?

          <>

            <div className="nm-reader-toolbar">

              <button className="nm-icon nm-back"
                aria-label="Back"
                onClick={()=>setMobileReader(false)}>
                <ArrowLeft size={18}/>
              </button>

              {selected.folder!=='trash'&&

                <>

                  <button className="nm-icon"
                    title={tr('Archive','بایگانی')}
                    onClick={()=>moveMail(
                      selected,'archive'
                    )}>
                    <Archive size={17}/>
                  </button>

                  <button className="nm-icon"
                    title={tr('Move to trash','انتقال به سطل زباله')}
                    onClick={()=>moveMail(
                      selected,'trash'
                    )}>
                    <Trash2 size={17}/>
                  </button>

                </>

              }

              {(selected.folder==='trash'||
                selected.folder==='archive')&&

                <button className="nm-icon"
                  title={tr('Restore','بازیابی')}
                  onClick={()=>restoreMail(selected)}>

                  <RefreshCw size={17}/>

                </button>

              }

              {selected.folder==='trash'&&

                <button className="nm-icon nm-danger-icon"
                  title={tr('Delete permanently','حذف دائمی')}
                  onClick={()=>setDeleteId(selected.id)}>
                  <Trash2 size={17}/>
                </button>

              }

              <button className="nm-icon"
                title={tr(
                  'Toggle unread',
                  'تغییر وضعیت خوانده شده'
                )}
                onClick={()=>updateMessage(
                  selected.id,
                  {unread:!selected.unread}
                )}>

                {selected.unread
                  ?<MailOpen size={17}/>
                  :<Mail size={17}/>}

              </button>

              <div className="nm-toolbar-spacer"/>

              <small>
                {selectedIndex+1} / {filtered.length}
              </small>

              <button className="nm-icon"
                aria-label="Previous email"
                disabled={selectedIndex<=0}
                onClick={()=>navigateMail(-1)}>
                <ChevronLeft size={17}/>
              </button>

              <button className="nm-icon"
                aria-label="Next email"
                disabled={selectedIndex>=filtered.length-1}
                onClick={()=>navigateMail(1)}>
                <ChevronRight size={17}/>
              </button>

            </div>

            <div className="nm-reader-scroll">

              <div className="nm-reader-title">

                <h2>
                  {selected.subject||tr(
                    'No subject','بدون موضوع'
                  )}
                </h2>

                <small>
                  {formatDate(selected.date)}
                </small>

              </div>

              <div className="nm-sender">

                <span className="nm-avatar nm-avatar-large"
                  style={{
                    color:avatarColor(selected.sender),
                    background:avatarColor(selected.sender)+'20'
                  }}>

                  {initials(selected.sender)}

                </span>

                <div className="nm-sender-info">

                  <strong>{selected.sender}</strong>

                  <small>{selected.email}</small>

                  <small>
                    {tr('To','به')}:
                    {' '}{selected.to}
                  </small>

                  {selected.cc&&
                    <small>CC: {selected.cc}</small>
                  }

                </div>

                <button
                  className={
                    'nm-star '+(
                      selected.starred?'active':''
                    )
                  }
                  onClick={()=>toggleStar(selected)}
                  aria-label="Star email">

                  <Star size={19}
                    fill={
                      selected.starred
                        ?'currentColor':'none'
                    }/>

                </button>

                {selected.folder!=='trash'&&

                  <button className="nm-icon"
                    aria-label="Reply"
                    onClick={()=>replyTo(selected)}>
                    <Reply size={19}/>
                  </button>

                }

              </div>

              {selected.label&&

                <div className="nm-label-banner">

                  <Sparkles size={16}/>

                  <span>
                    {labelName(selected.label)}
                  </span>

                  {selected.starred&&
                    <span>
                      {' / '}
                      {tr('Starred message','پیام ستاره دار')}
                    </span>
                  }

                </div>

              }

              <div className="nm-body">
                {selected.body}
              </div>

              <div className="nm-reader-label">

                <Folder size={16}/>

                <select value={selected.label}
                  aria-label="Message label"
                  onChange={e=>updateMessage(
                    selected.id,
                    {label:e.target.value}
                  )}>

                  <option value="">
                    {tr('No label','بدون دسته بندی')}
                  </option>

                  {labels.map(l=>
                    <option key={l.id} value={l.id}>
                      {fa?l.fa:l.id}
                    </option>
                  )}

                </select>

              </div>

              {selected.attachments.length>0&&

                <div className="nm-attachments">

                  <h3>
                    <Paperclip size={17}/>
                    {tr('Attachments','فایل های پیوست')}
                  </h3>

                  <div className="nm-attachment-grid">

                    {selected.attachments.map((a,i)=>

                      <button key={i}
                        className="nm-file"
                        onClick={()=>downloadAttachment(a)}>

                        <FileText size={23}/>

                        <span>

                          <strong>{a.name}</strong>

                          <small>
                            {(a.size/1024).toFixed(1)} KB
                          </small>

                        </span>

                        <Download size={16}/>

                      </button>

                    )}

                  </div>

                </div>

              }

              {selected.folder!=='trash'&&

                <div className="nm-reader-actions">

                  {selected.folder==='drafts'?

                    <button className="nm-primary"
                      onClick={()=>editDraft(selected)}>

                      <Edit3 size={17}/>
                      {tr('Continue writing','ادامه نوشتن')}

                    </button>

                    :

                    <>

                      <button className="nm-btn"
                        onClick={()=>replyTo(selected)}>
                        <Reply size={17}/>
                        {tr('Reply','پاسخ')}
                      </button>

                      <button className="nm-btn"
                        onClick={()=>forwardMail(selected)}>
                        <Forward size={17}/>
                        {tr('Forward','ارسال مجدد')}
                      </button>

                    </>

                  }

                </div>

              }

            </div>

          </>

          :

          <div className="nm-empty nm-reader-empty">

            <div className="nm-empty-orb">
              <MailOpen size={45}/>
            </div>

            <h2>{tr(
              'Your conversations',
              'گفتگوهای شما'
            )}</h2>

            <p>{tr(
              'Select an email to read its contents.',
              'برای مطالعه، یک ایمیل انتخاب کنید.'
            )}</p>

            <button className="nm-primary"
              onClick={openCompose}>

              <Plus size={16}/>
              {tr('Compose email','نوشتن ایمیل')}

            </button>

          </div>

        }

      </section>

    </div>

    {compose&&

      <div className="nm-compose-overlay">

        <section className="nm-compose"
          role="dialog"
          aria-modal="true"
          aria-label="Compose email">

          <div className="nm-compose-header">

            <div>

              <span className="nm-compose-symbol">
                <Mail size={22}/>
              </span>

              <div>
                <h3>{tr('New message','پیام جدید')}</h3>
                <small>Nexa Mail Studio</small>
              </div>

            </div>

            <button className="nm-icon"
              disabled={attaching}
              title={tr(
                'Save draft and close',
                'ذخیره پیش نویس و بستن'
              )}
              onClick={saveDraft}>

              <X size={19}/>

            </button>

          </div>

          <form onSubmit={e=>{
            e.preventDefault();
            sendMail();
          }}>

            <div className="nm-compose-field">

              <label htmlFor="nm-to">
                {tr('To','گیرنده')}
              </label>

              <input id="nm-to"
                type="email"
                required
                autoFocus
                value={draft.to}
                placeholder="recipient@example.com"
                onChange={e=>setDraft(old=>({
                  ...old,to:e.target.value
                }))}/>

              <button type="button"
                className="nm-text-btn"
                onClick={()=>setShowCC(v=>!v)}>
                CC
              </button>

            </div>

            {showCC&&

              <div className="nm-compose-field">

                <label htmlFor="nm-cc">CC</label>

                <input id="nm-cc"
                  type="email"
                  value={draft.cc}
                  onChange={e=>setDraft(old=>({
                    ...old,cc:e.target.value
                  }))}/>

              </div>

            }

            <div className="nm-compose-field">

              <label htmlFor="nm-subject">
                {tr('Subject','موضوع')}
              </label>

              <input id="nm-subject"
                required
                value={draft.subject}
                placeholder={tr(
                  'Enter subject...',
                  'موضوع پیام...'
                )}
                onChange={e=>setDraft(old=>({
                  ...old,subject:e.target.value
                }))}/>

            </div>

            <div className="nm-compose-field">

              <label htmlFor="nm-compose-label">
                {tr('Label','دسته')}
              </label>

              <select id="nm-compose-label"
                value={draft.label}
                onChange={e=>setDraft(old=>({
                  ...old,label:e.target.value
                }))}>

                <option value="">
                  {tr('No label','بدون دسته بندی')}
                </option>

                {labels.map(l=>
                  <option key={l.id} value={l.id}>
                    {fa?l.fa:l.id}
                  </option>
                )}

              </select>

            </div>

            <textarea
              className="nm-compose-body"
              required
              value={draft.body}
              placeholder={tr(
                'Write your message here...',
                'متن پیام خود را بنویسید...'
              )}
              onChange={e=>setDraft(old=>({
                ...old,body:e.target.value
              }))}/>

            {draft.attachments.length>0&&

              <div className="nm-compose-files">

                {draft.attachments.map((a,i)=>

                  <div key={i}>

                    <Paperclip size={14}/>

                    <span>{a.name}</span>

                    <button type="button"
                      className="nm-icon"
                      aria-label="Remove attachment"
                      onClick={()=>setDraft(old=>({
                        ...old,
                        attachments:old.attachments.filter(
                          (_,index)=>index!==i
                        )
                      }))}>

                      <X size={14}/>

                    </button>

                  </div>

                )}

              </div>

            }

            {error&&

              <div className="nm-error" role="alert">

                <AlertTriangle size={16}/>
                {error}

              </div>

            }

            <div className="nm-compose-footer">

              <button className="nm-primary"
                type="submit"
                disabled={attaching}>
                <Send size={17}/>
                {tr('Send demo email','ارسال آزمایشی')}
              </button>

              <label className="nm-upload">

                <Paperclip size={19}/>

                <input type="file"
                  multiple
                  disabled={attaching}
                  onChange={e=>{
                    addAttachments(e.target.files);
                    e.target.value='';
                  }}/>

              </label>

              <small>
                {attaching
                  ?tr('Reading files...','در حال خواندن فایل...')
                  :'Max 1 MB'}
              </small>

              <div className="nm-toolbar-spacer"/>

              <button type="button"
                disabled={attaching}
                className="nm-btn"
                onClick={saveDraft}>
                {tr('Save draft','ذخیره پیش نویس')}
              </button>

            </div>

            <div className="nm-compose-demo">

              <i/>

              {tr(
                'Local simulation. No real email will be sent.',
                'محیط آزمایشی؛ ایمیل واقعی ارسال نخواهد شد.'
              )}

            </div>

          </form>

        </section>

      </div>

    }

    {deleteId&&

      <div className="nm-dialog-overlay">

        <section className="nm-dialog"
          role="dialog"
          aria-modal="true">

          <div className="nm-warning">
            <AlertTriangle size={36}/>
          </div>

          <h2>{tr(
            'Delete permanently?',
            'حذف دائمی ایمیل؟'
          )}</h2>

          <p>{tr(
            'This message and its attachments will be permanently removed.',
            'این پیام و پیوست های آن برای همیشه حذف خواهند شد.'
          )}</p>

          <div className="nm-dialog-actions">

            <button className="nm-btn"
              autoFocus
              onClick={()=>setDeleteId('')}>
              {tr('Cancel','انصراف')}
            </button>

            <button className="nm-danger"
              onClick={permanentDelete}>

              <Trash2 size={16}/>
              {tr('Delete','حذف')}

            </button>

          </div>

        </section>

      </div>

    }

    {notice&&

      <div className="nm-toast" role="status">

        <CheckCircle size={19}/>

        <span>{notice}</span>

        <button className="nm-icon"
          aria-label="Dismiss"
          onClick={()=>setNotice('')}>
          <X size={15}/>
        </button>

      </div>

    }

  </div>;
}
