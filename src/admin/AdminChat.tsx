import { useState, useEffect, useRef } from 'react';
import {
  MessageCircle, Send, Search, Plus, X,
  Users, User, Paperclip, Smile, Pin,
  MoreHorizontal, ArrowLeft, Check,
  CheckCheck, FileText, Image, Video,
  Folder, Download, Trash2, Edit3,
  Reply, PanelRight, Menu, BellOff,
  Bell, AlertTriangle, UserPlus,
  Settings, CheckCircle, Clock
} from 'lucide-react';

import './admin-chat.css';

type Props = {
  fa?: boolean;
  theme?: string;
};

type Attachment = {
  id: string;
  name: string;
  size: number;
  type: string;
  data: string;
};

type Message = {
  id: string;
  sender: string;
  text: string;
  own: boolean;
  date: string;
  edited?: boolean;
  reaction?: string;
  reply?: string;
  files: Attachment[];
};

type Conversation = {
  id: string;
  name: string;
  group: boolean;
  pinned: boolean;
  muted: boolean;
  unread: number;
  members: string[];
  messages: Message[];
};

function uid(){
  return Date.now().toString(36)+
    Math.random().toString(36).slice(2,9);
}

function ago(minutes:number){
  return new Date(
    Date.now()-minutes*60000
  ).toISOString();
}

function sample(
  sender:string,
  text:string,
  own:boolean,
  time:number
):Message{
  return {
    id:uid(),
    sender,text,own,
    date:ago(time),
    files:[]
  };
}

const initial:Conversation[]=[
  {
    id:'team',
    name:'WoodNest Team',
    group:true,
    pinned:true,
    muted:false,
    unread:2,
    members:[
      'Nexa Workspace',
      'Emma Wilson',
      'Alex Morgan',
      'Sarah Miller'
    ],
    messages:[
      sample(
        'Emma Wilson',
        'Good morning team! The latest cabin reservations are ready for review.',
        false,45
      ),
      sample(
        'Alex Morgan',
        'Great! I have updated the availability for Alpine Hideaway and Maple Cottage.',
        false,42
      ),
      sample(
        'Nexa Workspace',
        'Perfect! I will check the latest updates in the dashboard.',
        true,40
      ),
      sample(
        'Sarah Miller',
        'The winter campaign is also ready. We can review it together today.',
        false,35
      ),
      sample(
        'Nexa Workspace',
        'Sounds good. Please share the final report here.',
        true,33
      ),
      sample(
        'Emma Wilson',
        'Absolutely! Everything is looking great.',
        false,30
      )
    ]
  },
  {
    id:'emma',
    name:'Emma Wilson',
    group:false,
    pinned:false,
    muted:false,
    unread:1,
    members:['Nexa Workspace','Emma Wilson'],
    messages:[
      sample(
        'Emma Wilson',
        'Hello! Could you confirm the latest reservation?',
        false,80
      ),
      sample(
        'Nexa Workspace',
        'Yes, the reservation is confirmed.',
        true,75
      ),
      sample(
        'Emma Wilson',
        'Thank you so much!',
        false,70
      )
    ]
  },
  {
    id:'warehouse',
    name:'Nordic Warehouse',
    group:true,
    pinned:false,
    muted:false,
    unread:0,
    members:[
      'Nexa Workspace',
      'Oliver James',
      'Noah Miller'
    ],
    messages:[
      sample(
        'Oliver James',
        'All maintenance supplies have been delivered.',
        false,120
      ),
      sample(
        'Nexa Workspace',
        'Excellent. Thank you for the update.',
        true,115
      )
    ]
  },
  {
    id:'alex',
    name:'Alex Morgan',
    group:false,
    pinned:false,
    muted:false,
    unread:0,
    members:['Nexa Workspace','Alex Morgan'],
    messages:[
      sample(
        'Alex Morgan',
        'See you tomorrow at the weekly meeting.',
        false,160
      )
    ]
  },
  {
    id:'support',
    name:'Support Team',
    group:true,
    pinned:false,
    muted:false,
    unread:0,
    members:[
      'Nexa Workspace',
      'Sarah Miller',
      'Lucas Brown'
    ],
    messages:[
      sample(
        'Lucas Brown',
        'Guest assistance requests have been reviewed.',
        false,240
      )
    ]
  },
  {
    id:'sarah',
    name:'Sarah Miller',
    group:false,
    pinned:false,
    muted:false,
    unread:0,
    members:['Nexa Workspace','Sarah Miller'],
    messages:[
      sample(
        'Sarah Miller',
        'The marketing report is ready.',
        false,300
      )
    ]
  }
];

const palette=[
  '#65c9a3',
  '#83a7e9',
  '#d9ba7b',
  '#b49add',
  '#e09991'
];

const emojis=[
  '😀','😊','😂','😍','👍','❤️',
  '🔥','🎉','✅','🙌','👋','🌿',
  '🏡','✨','💚','📌','🤝','🙏'
];

function loadChats():Conversation[]{
  try{
    const data=JSON.parse(
      localStorage.getItem('nexa-chat-v1')||'null'
    );

    return Array.isArray(data)?data:initial;
  }catch{
    return initial;
  }
}

function initials(name:string){
  return name.trim().split(/ +/)
    .slice(0,2)
    .map(n=>n[0]||'')
    .join('')
    .toUpperCase();
}

function colorFor(name:string){
  const index=Array.from(name).reduce(
    (sum,c)=>sum+c.charCodeAt(0),0
  );

  return palette[index%palette.length];
}

function fileCategory(file:Attachment){

  if(file.type.startsWith('image/')){
    return 'photos';
  }

  if(file.type.startsWith('video/')){
    return 'videos';
  }

  if(/\.(pdf|docx?|xlsx?|pptx?|txt|csv)$/i.test(file.name)){
    return 'documents';
  }

  return 'other';
}

function fileSize(size:number){
  return size>=1024*1024
    ?(size/1024/1024).toFixed(1)+' MB'
    :(size/1024).toFixed(1)+' KB';
}

function Avatar({
  name,group=false,large=false
}:{
  name:string;
  group?:boolean;
  large?:boolean;
}){

  const color=colorFor(name);

  return <span
    className={'nc-avatar '+(large?'large':'')}
    style={{
      color,
      background:color+'20',
      borderColor:color+'35'
    }}>

    {group?<Users size={large?28:19}/>:initials(name)}

  </span>;
}

export default function AdminChat({
  fa=false,theme='dark'
}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  const [chats,setChats]=useState<Conversation[]>(
    loadChats
  );

  const [activeId,setActiveId]=useState('team');
  const [query,setQuery]=useState('');
  const [filter,setFilter]=useState('all');

  const [text,setText]=useState('');
  const [files,setFiles]=useState<Attachment[]>([]);

  const [reply,setReply]=useState<Message|null>(null);
  const [editing,setEditing]=useState('');

  const [emojiOpen,setEmojiOpen]=useState(false);
  const [infoOpen,setInfoOpen]=useState(true);
  const [infoTab,setInfoTab]=useState('files');
  const [category,setCategory]=useState('all');

  const [messageSearch,setMessageSearch]=useState(false);
  const [messageQuery,setMessageQuery]=useState('');

  const [modal,setModal]=useState('');
  const [menu,setMenu]=useState('');
  const [messageMenu,setMessageMenu]=useState('');

  const [chatName,setChatName]=useState('');
  const [isGroup,setIsGroup]=useState(false);
  const [memberName,setMemberName]=useState('');

  const [deleteMessageId,setDeleteMessageId]=useState('');
  const [notice,setNotice]=useState('');
  const [error,setError]=useState('');

  const [uploading,setUploading]=useState(false);
  const [uploadProgress,setUploadProgress]=useState(0);
  const [dragging,setDragging]=useState(false);

  const [mobileChat,setMobileChat]=useState(false);

  const bottomRef=useRef<HTMLDivElement|null>(null);
  const inputRef=useRef<HTMLTextAreaElement|null>(null);
  const fileRef=useRef<HTMLInputElement|null>(null);

  const active=chats.find(c=>c.id===activeId)
    ||chats[0];

  const activeMessages=active?.messages||[];

  useEffect(()=>{
    try{
      localStorage.setItem(
        'nexa-chat-v1',
        JSON.stringify(chats)
      );
    }catch{
      setNotice(tr(
        'Storage is full. Export or remove old files.',
        'فضای ذخیره سازی پر است. فایل های قدیمی را حذف کنید.'
      ));
    }
  },[chats]);

  useEffect(()=>{
    if(!messageQuery){
      bottomRef.current?.scrollIntoView({
        behavior:'auto',
        block:'nearest'
      });
    }
  },[
    active?.id,
    activeMessages.length,
    messageQuery
  ]);

  useEffect(()=>{
    if(!notice)return;

    const timer=window.setTimeout(
      ()=>setNotice(''),3500
    );

    return ()=>window.clearTimeout(timer);
  },[notice]);

  useEffect(()=>{
    const handle=(e:KeyboardEvent)=>{
      if(e.key==='Escape'){
        setModal('');
        setMenu('');
        setMessageMenu('');
        setEmojiOpen(false);
      }
    };

    window.addEventListener('keydown',handle);

    return ()=>window.removeEventListener(
      'keydown',handle
    );
  },[]);

  function formatTime(date:string){

    return new Date(date).toLocaleTimeString(
      fa?'fa-IR':'en-US',
      {
        hour:'2-digit',
        minute:'2-digit'
      }
    );
  }

  function formatDate(date:string){

    return new Date(date).toLocaleDateString(
      fa?'fa-IR':'en-US',
      {
        month:'short',
        day:'numeric',
        year:'numeric'
      }
    );
  }

  function updateChat(
    id:string,
    patch:Partial<Conversation>
  ){
    setChats(old=>old.map(c=>
      c.id===id?{...c,...patch}:c
    ));
  }

  function resetComposer(){
    setText('');
    setFiles([]);
    setReply(null);
    setEditing('');
    setError('');
    setEmojiOpen(false);
  }

  function openChat(chat:Conversation){

    if(uploading)return;

    setActiveId(chat.id);

    updateChat(chat.id,{unread:0});

    resetComposer();

    setMessageQuery('');
    setMessageSearch(false);
    setCategory('all');
    setMenu('');
    setMessageMenu('');
    setMobileChat(true);
  }

  const unreadTotal=chats.reduce(
    (sum,c)=>sum+c.unread,0
  );

  const filteredChats=chats.filter(c=>

    (
      filter==='all'||
      (filter==='unread'&&c.unread>0)||
      (filter==='groups'&&c.group)||
      (filter==='pinned'&&c.pinned)
    )
    &&
    c.name.toLowerCase()
      .includes(query.toLowerCase().trim())

  ).sort((a,b)=>{

    if(a.pinned!==b.pinned){
      return Number(b.pinned)-Number(a.pinned);
    }

    const aDate=
      a.messages[a.messages.length-1]?.date||'';

    const bDate=
      b.messages[b.messages.length-1]?.date||'';

    return bDate.localeCompare(aDate);
  });

  const visibleMessages=activeMessages.filter(m=>
    (
      m.text+' '+m.sender+' '+
      m.files.map(f=>f.name).join(' ')
    ).toLowerCase()
      .includes(messageQuery.toLowerCase().trim())
  );

  const sharedFiles=activeMessages
    .flatMap(m=>m.files);

  const fileTypes=[
    {
      id:'documents',
      title:tr('Documents','مستندات'),
      icon:FileText,
      color:'#b49add'
    },
    {
      id:'photos',
      title:tr('Photos','تصاویر'),
      icon:Image,
      color:'#d9ba7b'
    },
    {
      id:'videos',
      title:tr('Videos','ویدیوها'),
      icon:Video,
      color:'#83a7e9'
    },
    {
      id:'other',
      title:tr('Other files','سایر فایل ها'),
      icon:Folder,
      color:'#65c9a3'
    }
  ];

  const visibleFiles=sharedFiles.filter(f=>
    category==='all'||
    fileCategory(f)===category
  );

  const totalSize=sharedFiles.reduce(
    (sum,f)=>sum+f.size,0
  );

  function newChat(){

    setChatName('');
    setIsGroup(false);
    setError('');
    setModal('new-chat');
  }

  function createChat(){

    const name=chatName.trim();

    if(!name||uploading)return;

    const conversation:Conversation={
      id:uid(),
      name,
      group:isGroup,
      pinned:false,
      muted:false,
      unread:0,
      members:isGroup
        ?['Nexa Workspace']
        :['Nexa Workspace',name],
      messages:[]
    };

    setChats(old=>[conversation,...old]);

    setActiveId(conversation.id);
    setFilter('all');
    setQuery('');
    setMessageQuery('');
    setMessageSearch(false);
    setCategory('all');
    setModal('');
    setMobileChat(true);

    resetComposer();

    setNotice(tr(
      'Conversation created',
      'گفتگوی جدید ایجاد شد'
    ));
  }

  function sendMessage(){

    if(!active||uploading)return;

    if(!text.trim()&&!files.length)return;

    const message:Message={
      id:uid(),
      sender:'Nexa Workspace',
      own:true,
      text:text.trim(),
      date:new Date().toISOString(),
      reply:reply
        ?reply.text||reply.files[0]?.name
        :undefined,
      files:[...files]
    };

    setChats(old=>old.map(c=>{

      if(c.id!==active.id)return c;

      const messages=editing
        ?c.messages.map(m=>
          m.id===editing
            ?{
              ...m,
              text:text.trim(),
              files:[...files],
              edited:true
            }
            :m
        )
        :[...c.messages,message];

      return {...c,messages,unread:0};
    }));

    resetComposer();

    setMessageQuery('');

    setNotice(
      editing
        ?tr('Message updated','پیام ویرایش شد')
        :tr('Message saved locally','پیام به صورت محلی ثبت شد')
    );
  }

  function editMessage(message:Message){

    if(uploading||!message.own)return;

    setEditing(message.id);
    setText(message.text);
    setFiles([...message.files]);
    setReply(null);
    setMessageMenu('');

    inputRef.current?.focus();
  }

  function replyMessage(message:Message){

    if(uploading)return;

    resetComposer();

    setReply(message);
    setMessageMenu('');

    inputRef.current?.focus();
  }

  function reactMessage(
    message:Message,
    emoji:string
  ){

    if(!active)return;

    setChats(old=>old.map(c=>
      c.id===active.id
        ?{
          ...c,
          messages:c.messages.map(m=>
            m.id===message.id
              ?{
                ...m,
                reaction:m.reaction===emoji
                  ?undefined:emoji
              }
              :m
          )
        }
        :c
    ));

    setMessageMenu('');
  }

  function deleteMessage(){

    if(!active)return;

    setChats(old=>old.map(c=>
      c.id===active.id
        ?{
          ...c,
          messages:c.messages.filter(
            m=>m.id!==deleteMessageId
          )
        }
        :c
    ));

    if(editing===deleteMessageId){
      resetComposer();
    }

    setDeleteMessageId('');
    setModal('');

    setNotice(tr(
      'Message deleted',
      'پیام حذف شد'
    ));
  }

  function deleteConversation(){

    if(!active||uploading)return;

    const remaining=chats.filter(
      c=>c.id!==active.id
    );

    setChats(remaining);

    setActiveId(remaining[0]?.id||'');
    setMobileChat(false);
    setModal('');
    setMenu('');

    resetComposer();

    setNotice(tr(
      'Conversation deleted',
      'گفتگو حذف شد'
    ));
  }

  function addMember(){

    if(!active?.group)return;

    const name=memberName.trim();

    if(!name)return;

    if(active.members.some(
      n=>n.toLowerCase()===name.toLowerCase()
    )){

      setError(tr(
        'This member already exists.',
        'این عضو از قبل وجود دارد.'
      ));

      return;
    }

    updateChat(active.id,{
      members:[...active.members,name]
    });

    setMemberName('');
    setModal('');
    setInfoTab('members');
  }

  function removeMember(name:string){

    if(!active?.group||name==='Nexa Workspace'){
      return;
    }

    updateChat(active.id,{
      members:active.members.filter(n=>n!==name)
    });
  }

  async function addFiles(
    incoming:FileList|File[]|null
  ){

    if(!incoming||uploading||!active)return;

    const list=Array.from(incoming);

    if(!list.length)return;

    const existingBytes=files.reduce(
      (sum,f)=>sum+f.size,0
    );

    const incomingBytes=list.reduce(
      (sum,f)=>sum+f.size,0
    );

    if(existingBytes+incomingBytes>2*1024*1024){

      setNotice(tr(
        'Maximum attachment size is 2 MB per message.',
        'حداکثر حجم پیوست هر پیام ۲ مگابایت است.'
      ));

      return;
    }

    setUploading(true);
    setUploadProgress(0);
    setDragging(false);

    let completedBytes=0;

    try{

      const result:Attachment[]=[];

      for(const file of list){

        const attachment=
          await new Promise<Attachment>(
            (resolve,reject)=>{

              const reader=new FileReader();

              reader.onprogress=e=>{

                const progress=
                  (completedBytes+e.loaded)/
                  Math.max(1,incomingBytes)*100;

                setUploadProgress(
                  Math.min(99,Math.round(progress))
                );
              };

              reader.onerror=reject;

              reader.onload=()=>resolve({
                id:uid(),
                name:file.name,
                size:file.size,
                type:file.type,
                data:String(reader.result)
              });

              reader.readAsDataURL(file);
            }
          );

        result.push(attachment);

        completedBytes+=file.size;
      }

      setFiles(old=>[...old,...result]);

      setUploadProgress(100);

      setNotice(tr(
        'Files attached',
        'فایل ها پیوست شدند'
      ));

    }catch{

      setNotice(tr(
        'Unable to read file',
        'خواندن فایل ناموفق بود'
      ));

    }finally{

      setUploading(false);
    }
  }

  function downloadFile(file:Attachment){

    if(!file.data.startsWith('data:'))return;

    const a=document.createElement('a');

    a.href=file.data;
    a.download=file.name;
    a.click();
  }

  function exportConversation(){

    if(!active)return;

    const lines=[
      'NEXA / CHAT EXPORT',
      active.name,
      'Local demonstration conversation',
      '',
      ...active.messages.map(m=>
        '['+m.date+'] '+m.sender+': '+m.text+
        (
          m.files.length
            ?' [Files: '+m.files.map(
              f=>f.name
            ).join(', ')+']'
            :''
        )
      )
    ].join(String.fromCharCode(13,10));

    const url=URL.createObjectURL(
      new Blob([lines],{
        type:'text/plain;charset=utf-8'
      })
    );

    const a=document.createElement('a');

    a.href=url;
    a.download='nexa-chat-'+active.id+'.txt';
    a.click();

    window.setTimeout(
      ()=>URL.revokeObjectURL(url),1000
    );
  }

  function renderFile(file:Attachment){

    const item=fileTypes.find(
      f=>f.id===fileCategory(file)
    )||fileTypes[3];

    const Icon=item.icon;

    return <div className="nc-file"
      key={file.id}>

      <span className="nc-file-icon"
        style={{
          color:item.color,
          background:item.color+'18'
        }}>

        <Icon size={23}/>

      </span>

      <div className="nc-file-name">

        <strong>{file.name}</strong>

        <small>{fileSize(file.size)}</small>

      </div>

      <button
        className="nc-icon"
        aria-label={tr('Download file','دانلود فایل')}
        onClick={()=>downloadFile(file)}>

        <Download size={16}/>

      </button>

    </div>;
  }

  return <div
    className={'nc-page nc-theme-'+theme}
    dir={fa?'rtl':'ltr'}>

    <header className="nc-heading">

      <div>

        <span className="nc-eyebrow">

          <MessageCircle size={16}/>

          NEXA / COMMUNICATION STUDIO

        </span>

        <h1>{tr('Messages','گفتگوها')}</h1>

        <p>{tr(
          'Connect, collaborate and stay in touch.',
          'مدیریت گفتگوها، همکاری تیمی و ارتباطات.'
        )}</p>

      </div>

      <div className="nc-heading-actions">

        <span className="nc-demo">
          <i/>
          {tr('Local demo workspace','محیط آزمایشی محلی')}
        </span>

        <button
          className="nc-primary"
          onClick={newChat}
          disabled={uploading}>

          <Plus size={18}/>

          {tr('New chat','گفتگوی جدید')}

        </button>

      </div>

    </header>

    <div className="nc-stats">

      {[
        {
          title:tr('Conversations','گفتگوها'),
          value:chats.length,
          icon:MessageCircle,
          color:'#65c9a3'
        },
        {
          title:tr('Unread messages','خوانده نشده'),
          value:unreadTotal,
          icon:Clock,
          color:'#83a7e9'
        },
        {
          title:tr('Group chats','گفتگوهای گروهی'),
          value:chats.filter(c=>c.group).length,
          icon:Users,
          color:'#b49add'
        },
        {
          title:tr('Shared files','فایل های اشتراکی'),
          value:chats.reduce(
            (sum,c)=>sum+c.messages.reduce(
              (n,m)=>n+m.files.length,0
            ),0
          ),
          icon:Folder,
          color:'#d9ba7b'
        }
      ].map(item=>{

        const Icon=item.icon;

        return <article className="nc-stat"
          key={item.title}>

          <span className="nc-stat-icon"
            style={{color:item.color}}>

            <Icon size={21}/>

          </span>

          <div>

            <small>{item.title}</small>

            <strong>{item.value}</strong>

          </div>

        </article>;
      })}

    </div>

    <div className={
      'nc-workspace '+
      (infoOpen?'':'nc-no-info ')+
      (mobileChat?'nc-mobile-chat':'')
    }>

      <aside className="nc-sidebar">

        <div className="nc-profile">

          <div className="nc-profile-orb">

            <Avatar
              name="Nexa Workspace"
              large
            />

            <i/>

          </div>

          <h3>Nexa Workspace</h3>

          <small>WoodNest Administration</small>

          <span className="nc-availability">
            <i/>
            {tr('Local workspace','محیط محلی')}
          </span>

        </div>

        <div className="nc-sidebar-search">

          <Search size={17}/>

          <input value={query}
            placeholder={tr(
              'Search conversations...',
              'جستجوی گفتگوها...'
            )}
            onChange={e=>setQuery(e.target.value)}/>

        </div>

        <div className="nc-filters">

          {[
            ['all',tr('All','همه')],
            ['unread',tr('Unread','خوانده نشده')],
            ['groups',tr('Groups','گروه ها')],
            ['pinned',tr('Pinned','سنجاق شده')]
          ].map(([id,title])=>

            <button key={id}
              className={filter===id?'active':''}
              onClick={()=>setFilter(id)}>

              {title}

            </button>

          )}

        </div>

        <div className="nc-list-heading">

          <strong>
            {tr('Recent chats','گفتگوهای اخیر')}
          </strong>

          <button className="nc-icon"
            aria-label={tr('New chat','گفتگوی جدید')}
            disabled={uploading}
            onClick={newChat}>

            <Plus size={17}/>

          </button>

        </div>

        <div className="nc-chat-list">

          {filteredChats.map(chat=>{

            const last=
              chat.messages[chat.messages.length-1];

            return <button
              key={chat.id}
              disabled={uploading}
              className={
                'nc-chat-item '+
                (active?.id===chat.id?'active':'')
              }
              onClick={()=>openChat(chat)}>

              <Avatar
                name={chat.name}
                group={chat.group}
              />

              <span className="nc-chat-item-content">

                <strong>

                  {chat.name}

                  {chat.pinned&&
                    <Pin size={11}/>
                  }

                  {chat.muted&&
                    <BellOff size={11}/>
                  }

                </strong>

                <small>

                  {last
                    ?last.text||
                      last.files[0]?.name||
                      tr('Attachment','پیوست')
                    :tr(
                      'New conversation',
                      'گفتگوی جدید'
                    )}

                </small>

              </span>

              <span className="nc-chat-meta">

                {last&&
                  <small>{formatTime(last.date)}</small>
                }

                {chat.unread>0&&
                  <b>{chat.unread}</b>
                }

              </span>

            </button>;

          })}

          {!filteredChats.length&&

            <div className="nc-empty">

              <MessageCircle size={30}/>

              <p>{tr(
                'No conversations found',
                'گفتگویی یافت نشد'
              )}</p>

            </div>

          }

        </div>

        <div className="nc-sidebar-bottom">

          <MessageCircle size={16}/>

          <span>NEXA CHAT STUDIO</span>

        </div>

      </aside>

      <section className="nc-center">

        {active?

          <>

            <header className="nc-chat-header">

              <button
                className="nc-icon nc-back"
                aria-label="Back"
                disabled={uploading}
                onClick={()=>setMobileChat(false)}>

                <ArrowLeft size={19}/>

              </button>

              <Avatar
                name={active.name}
                group={active.group}
              />

              <div className="nc-active-name">

                <h3>{active.name}</h3>

                <small>

                  {active.group
                    ?active.members.length+' '+
                      tr('members','عضو')
                    :tr(
                      'Direct conversation',
                      'گفتگوی خصوصی'
                    )}

                </small>

              </div>

              <button
                className="nc-icon"
                aria-label={tr('Search messages','جستجوی پیام')}
                onClick={()=>{

                  setMessageSearch(v=>!v);
                  setMessageQuery('');

                }}>

                <Search size={18}/>

              </button>

              <button
                className="nc-icon"
                aria-label={tr('Chat information','اطلاعات گفتگو')}
                onClick={()=>setInfoOpen(v=>!v)}>

                <PanelRight size={18}/>

              </button>

              <div className="nc-menu-wrap">

                <button className="nc-icon"
                  aria-label="Chat menu"
                  onClick={()=>setMenu(
                    menu==='chat'?'':'chat'
                  )}>

                  <MoreHorizontal size={21}/>

                </button>

                {menu==='chat'&&

                  <div className="nc-dropdown">

                    <button onClick={()=>{

                      updateChat(active.id,{
                        pinned:!active.pinned
                      });

                      setMenu('');

                    }}>

                      <Pin size={15}/>

                      {active.pinned
                        ?tr('Unpin chat','برداشتن سنجاق')
                        :tr('Pin chat','سنجاق گفتگو')}

                    </button>

                    <button onClick={()=>{

                      updateChat(active.id,{
                        muted:!active.muted
                      });

                      setMenu('');

                    }}>

                      {active.muted
                        ?<Bell size={15}/>
                        :<BellOff size={15}/>}

                      {active.muted
                        ?tr('Unmute','رفع بی صدا')
                        :tr('Mute','بی صدا کردن')}

                    </button>

                    <button onClick={()=>{

                      setChatName(active.name);
                      setModal('rename');
                      setMenu('');

                    }}>

                      <Edit3 size={15}/>

                      {tr('Rename chat','تغییر نام گفتگو')}

                    </button>

                    <button onClick={()=>{

                      exportConversation();
                      setMenu('');

                    }}>

                      <Download size={15}/>

                      {tr('Export chat','خروجی گفتگو')}

                    </button>

                    <button className="nc-danger-text"
                      disabled={uploading}
                      onClick={()=>{

                        setModal('delete-chat');
                        setMenu('');

                      }}>

                      <Trash2 size={15}/>

                      {tr('Delete conversation','حذف گفتگو')}

                    </button>

                  </div>

                }

              </div>

            </header>

            {messageSearch&&

              <div className="nc-message-search">

                <Search size={17}/>

                <input autoFocus
                  value={messageQuery}
                  placeholder={tr(
                    'Find a message...',
                    'جستجو در پیام ها...'
                  )}
                  onChange={e=>setMessageQuery(
                    e.target.value
                  )}/>

                <button className="nc-icon"
                  onClick={()=>{

                    setMessageSearch(false);
                    setMessageQuery('');

                  }}>

                  <X size={16}/>

                </button>

              </div>

            }

            <div
              className={
                'nc-message-area '+
                (dragging?'nc-dragging':'')
              }
              onDragOver={e=>{

                e.preventDefault();

                if(!uploading)setDragging(true);

              }}
              onDragLeave={e=>{

                if(!e.currentTarget.contains(
                  e.relatedTarget as Node
                )){
                  setDragging(false);
                }

              }}
              onDrop={e=>{

                e.preventDefault();
                setDragging(false);
                addFiles(e.dataTransfer.files);

              }}>

              <div className="nc-conversation-intro">

                <Avatar
                  name={active.name}
                  group={active.group}
                  large
                />

                <strong>{active.name}</strong>

                <small>{tr(
                  'Start something great together.',
                  'شروع یک گفتگوی سازنده.'
                )}</small>

              </div>

              {visibleMessages.map((message,index)=>{

                const previous=visibleMessages[index-1];

                const newDay=!previous||
                  formatDate(previous.date)!==
                  formatDate(message.date);

                return <div key={message.id}>

                  {newDay&&

                    <div className="nc-date-divider">

                      <i/>

                      <span>{formatDate(message.date)}</span>

                      <i/>

                    </div>

                  }

                  <div className={
                    'nc-message-row '+
                    (message.own?'own':'')
                  }>

                    {!message.own&&

                      <Avatar name={message.sender}/>

                    }

                    <div className="nc-message-content">

                      <div className="nc-message-caption">

                        {!message.own&&
                          <strong>{message.sender}</strong>
                        }

                        <small>
                          {formatTime(message.date)}
                        </small>

                      </div>

                      <div className="nc-bubble-wrap">

                        <div className="nc-bubble">

                          {message.reply&&

                            <div className="nc-quoted">

                              <Reply size={12}/>

                              <span>{message.reply}</span>

                            </div>

                          }

                          {message.text&&

                            <div className="nc-message-text">

                              {message.text}

                            </div>

                          }

                          {message.files.map(file=>

                            <div
                              className="nc-message-file"
                              key={file.id}>

                              {fileCategory(file)==='photos'&&
                                file.data.startsWith('data:image/')&&

                                <img
                                  src={file.data}
                                  alt={file.name}
                                  loading="lazy"
                                  className="nc-image-preview"/>

                              }

                              {renderFile(file)}

                            </div>

                          )}

                          <div className="nc-bubble-footer">

                            {message.edited&&

                              <small>

                                {tr('Edited','ویرایش شده')}

                              </small>

                            }

                            {message.own&&
                              <Check size={13}/>
                            }

                          </div>

                        </div>

                        <div className="nc-message-tools">

                          <button
                            className="nc-icon"
                            aria-label="Reply"
                            disabled={uploading}
                            onClick={()=>replyMessage(
                              message
                            )}>

                            <Reply size={15}/>

                          </button>

                          <button
                            className="nc-icon"
                            aria-label="Message actions"
                            onClick={()=>setMessageMenu(
                              messageMenu===message.id
                                ?'':message.id
                            )}>

                            <MoreHorizontal size={16}/>

                          </button>

                          {messageMenu===message.id&&

                            <div className="nc-dropdown nc-msg-dropdown">

                              <div className="nc-reactions">

                                {['👍','❤️','😂','🔥','✅'].map(e=>

                                  <button key={e}
                                    onClick={()=>reactMessage(
                                      message,e
                                    )}>

                                    {e}

                                  </button>

                                )}

                              </div>

                              {message.own&&

                                <button
                                  disabled={uploading}
                                  onClick={()=>editMessage(
                                    message
                                  )}>

                                  <Edit3 size={15}/>

                                  {tr('Edit message','ویرایش پیام')}

                                </button>

                              }

                              <button
                                onClick={async()=>{

                                  try{

                                    await navigator.clipboard
                                      .writeText(message.text);

                                    setNotice(tr(
                                      'Message copied',
                                      'پیام کپی شد'
                                    ));

                                  }catch{

                                    setNotice(tr(
                                      'Clipboard unavailable',
                                      'امکان کپی وجود ندارد'
                                    ));

                                  }

                                  setMessageMenu('');

                                }}>

                                <FileText size={15}/>

                                {tr('Copy text','کپی متن')}

                              </button>

                              <button
                                className="nc-danger-text"
                                disabled={uploading}
                                onClick={()=>{

                                  setDeleteMessageId(message.id);
                                  setModal('delete-message');
                                  setMessageMenu('');

                                }}>

                                <Trash2 size={15}/>

                                {tr('Delete locally','حذف محلی')}

                              </button>

                            </div>

                          }

                        </div>

                      </div>

                      {message.reaction&&

                        <button className="nc-reaction-pill"
                          onClick={()=>reactMessage(
                            message,
                            message.reaction||''
                          )}>

                          {message.reaction}

                        </button>

                      }

                    </div>

                  </div>

                </div>;

              })}

              {!visibleMessages.length&&

                <div className="nc-empty">

                  <MessageCircle size={35}/>

                  <p>{messageQuery
                    ?tr(
                      'No matching messages',
                      'پیامی یافت نشد'
                    )
                    :tr(
                      'Send your first message',
                      'اولین پیام را ارسال کنید'
                    )}</p>

                </div>

              }

              <div ref={bottomRef}/>

              {dragging&&

                <div className="nc-drop-overlay">

                  <div className="nc-upload-orb">
                    <Folder size={40}/>
                  </div>

                  <h2>{tr(
                    'Drop your files here',
                    'فایل ها را اینجا رها کنید'
                  )}</h2>

                  <p>{tr(
                    'Attach files to your conversation',
                    'افزودن فایل به گفتگو'
                  )}</p>

                </div>

              }

            </div>

            <div className="nc-composer">

              {(reply||editing)&&

                <div className="nc-reply-preview">

                  {editing
                    ?<Edit3 size={17}/>
                    :<Reply size={17}/>}

                  <div>

                    <strong>

                      {editing
                        ?tr('Editing message','ویرایش پیام')
                        :tr('Reply to','پاسخ به')+
                          ' '+reply?.sender}

                    </strong>

                    {reply&&

                      <small>

                        {reply.text||reply.files[0]?.name}

                      </small>

                    }

                  </div>

                  <button className="nc-icon"
                    disabled={uploading}
                    onClick={resetComposer}>

                    <X size={16}/>

                  </button>

                </div>

              }

              {uploading&&

                <div className="nc-upload-progress">

                  <div>

                    <span>

                      <Paperclip size={15}/>

                      {tr(
                        'Reading attachments...',
                        'در حال خواندن فایل ها...'
                      )}

                    </span>

                    <strong>{uploadProgress}%</strong>

                  </div>

                  <div className="nc-progress-track">

                    <i style={{
                      width:uploadProgress+'%'
                    }}/>

                  </div>

                </div>

              }

              {files.length>0&&

                <div className="nc-pending-files">

                  {files.map(file=>

                    <div key={file.id}>

                      <Paperclip size={15}/>

                      <span>

                        <strong>{file.name}</strong>

                        <small>{fileSize(file.size)}</small>

                      </span>

                      <button
                        className="nc-icon"
                        disabled={uploading}
                        onClick={()=>setFiles(old=>
                          old.filter(f=>f.id!==file.id)
                        )}>

                        <X size={14}/>

                      </button>

                    </div>

                  )}

                </div>

              }

              <form className="nc-compose-row"
                onSubmit={e=>{

                  e.preventDefault();
                  sendMessage();

                }}>

                <input
                  type="file"
                  multiple
                  ref={fileRef}
                  style={{display:'none'}}
                  onChange={e=>{

                    addFiles(e.target.files);
                    e.target.value='';

                  }}/>

                <button
                  type="button"
                  className="nc-icon"
                  aria-label={tr('Attach file','افزودن فایل')}
                  disabled={uploading}
                  onClick={()=>fileRef.current?.click()}>

                  <Paperclip size={20}/>

                </button>

                <textarea
                  ref={inputRef}
                  rows={2}
                  value={text}
                  placeholder={tr(
                    'Write your message...',
                    'پیام خود را بنویسید...'
                  )}
                  onChange={e=>setText(e.target.value)}
                  onKeyDown={e=>{

                    if(
                      e.key==='Enter'&&
                      !e.shiftKey&&
                      !e.nativeEvent.isComposing
                    ){

                      e.preventDefault();
                      sendMessage();

                    }

                  }}/>

                <div className="nc-emoji-wrap">

                  <button type="button"
                    className="nc-icon"
                    aria-label="Emoji"
                    onClick={()=>setEmojiOpen(v=>!v)}>

                    <Smile size={20}/>

                  </button>

                  {emojiOpen&&

                    <div className="nc-emoji-picker">

                      {emojis.map(emoji=>

                        <button type="button"
                          key={emoji}
                          onClick={()=>{

                            setText(old=>old+emoji);
                            setEmojiOpen(false);
                            inputRef.current?.focus();

                          }}>

                          {emoji}

                        </button>

                      )}

                    </div>

                  }

                </div>

                <button
                  type="submit"
                  className="nc-send"
                  aria-label={editing?'Save edit':'Send'}
                  disabled={
                    uploading||
                    (!text.trim()&&!files.length)
                  }>

                  {editing
                    ?<Check size={21}/>
                    :<Send size={20}/>}

                </button>

              </form>

              <small className="nc-composer-hint">

                {tr(
                  'Enter to send - Shift + Enter for new line',
                  'Enter برای ارسال و Shift + Enter برای خط جدید'
                )}

                <span>

                  {tr('Local demo','آزمایشی')}

                </span>

              </small>

            </div>

          </>

          :

          <div className="nc-empty nc-center-empty">

            <div className="nc-upload-orb">

              <MessageCircle size={43}/>

            </div>

            <h2>{tr(
              'Start a conversation',
              'شروع گفتگو'
            )}</h2>

            <button className="nc-primary"
              onClick={newChat}>

              <Plus size={17}/>

              {tr('New chat','گفتگوی جدید')}

            </button>

          </div>

        }

      </section>

      {infoOpen&&active&&

        <aside className="nc-info">

          <div className="nc-info-heading">

            <strong>{tr(
              'Conversation details',
              'جزئیات گفتگو'
            )}</strong>

            <button className="nc-icon"
              aria-label="Close details"
              onClick={()=>setInfoOpen(false)}>

              <X size={17}/>

            </button>

          </div>

          <div className="nc-info-profile">

            <Avatar
              name={active.name}
              group={active.group}
              large
            />

            <h3>{active.name}</h3>

            <small>

              {active.group
                ?tr('Group conversation','گفتگوی گروهی')
                :tr('Private conversation','گفتگوی خصوصی')}

            </small>

          </div>

          <div className="nc-info-stats">

            <div>

              <Folder size={20}/>

              <strong>{sharedFiles.length}</strong>

              <small>{tr('Files','فایل ها')}</small>

            </div>

            <div>

              <MessageCircle size={20}/>

              <strong>{activeMessages.length}</strong>

              <small>{tr('Messages','پیام ها')}</small>

            </div>

          </div>

          <div className="nc-info-tabs">

            <button
              className={infoTab==='files'?'active':''}
              onClick={()=>setInfoTab('files')}>

              <Folder size={14}/>

              {tr('Shared files','فایل ها')}

            </button>

            <button
              className={infoTab==='members'?'active':''}
              onClick={()=>setInfoTab('members')}>

              <Users size={14}/>

              {tr('Members','اعضا')}

            </button>

          </div>

          <div className="nc-info-scroll">

            {infoTab==='files'?

              <>

                <div className="nc-section-heading">

                  <strong>{tr('File types','نوع فایل ها')}</strong>

                  <button
                    className="nc-icon"
                    aria-label="Show all files"
                    onClick={()=>setCategory('all')}>

                    <Folder size={16}/>

                  </button>

                </div>

                <div className="nc-file-types">

                  {fileTypes.map(type=>{

                    const Icon=type.icon;

                    const items=sharedFiles.filter(
                      f=>fileCategory(f)===type.id
                    );

                    return <button
                      key={type.id}
                      className={
                        'nc-type '+
                        (category===type.id?'active':'')
                      }
                      onClick={()=>setCategory(
                        category===type.id
                          ?'all':type.id
                      )}>

                      <span
                        style={{
                          color:type.color,
                          background:type.color+'18'
                        }}>

                        <Icon size={21}/>

                      </span>

                      <div>

                        <strong>{type.title}</strong>

                        <small>

                          {items.length}
                          {' '}
                          {tr('files','فایل')}
                          {' / '}
                          {fileSize(items.reduce(
                            (sum,f)=>sum+f.size,0
                          ))}

                        </small>

                      </div>

                      <b>{items.length}</b>

                    </button>;

                  })}

                </div>

                <div className="nc-section-heading">

                  <strong>{tr('Recent files','فایل های اخیر')}</strong>

                  <small>{visibleFiles.length}</small>

                </div>

                <div className="nc-shared-list">

                  {[...visibleFiles].reverse().map(
                    renderFile
                  )}

                  {!visibleFiles.length&&

                    <div className="nc-empty">

                      <Folder size={28}/>

                      <small>{tr(
                        'No shared files yet',
                        'هنوز فایلی ارسال نشده'
                      )}</small>

                    </div>

                  }

                </div>

              </>

              :

              <>

                <div className="nc-section-heading">

                  <strong>{tr('Participants','اعضای گفتگو')}</strong>

                  {active.group&&

                    <button
                      className="nc-icon"
                      aria-label="Add member"
                      onClick={()=>{

                        setMemberName('');
                        setError('');
                        setModal('add-member');

                      }}>

                      <UserPlus size={17}/>

                    </button>

                  }

                </div>

                <div className="nc-members">

                  {active.members.map(name=>

                    <div key={name}>

                      <Avatar name={name}/>

                      <span>

                        <strong>{name}</strong>

                        <small>

                          {name==='Nexa Workspace'
                            ?tr('You','شما')
                            :tr('Member','عضو')}

                        </small>

                      </span>

                      {active.group&&
                        name!=='Nexa Workspace'&&

                        <button
                          className="nc-icon"
                          aria-label="Remove member"
                          onClick={()=>removeMember(name)}>

                          <X size={15}/>

                        </button>

                      }

                    </div>

                  )}

                </div>

              </>

            }

          </div>

          <div className="nc-storage">

            <span>

              <Folder size={15}/>

              {tr('Shared storage','فضای فایل ها')}

            </span>

            <strong>{fileSize(totalSize)}</strong>

          </div>

        </aside>

      }

    </div>

    {modal&&

      <div className="nc-overlay"
        onClick={()=>setModal('')}>

        <section className="nc-modal"
          role="dialog"
          aria-modal="true"
          aria-label={modal}
          onClick={e=>e.stopPropagation()}>

          <button className="nc-icon nc-close"
            aria-label="Close"
            onClick={()=>setModal('')}>

            <X size={19}/>

          </button>

          {(modal==='new-chat'||modal==='rename')&&

            <form onSubmit={e=>{

              e.preventDefault();

              if(modal==='new-chat'){

                createChat();

              }else if(active&&chatName.trim()){

                updateChat(active.id,{
                  name:chatName.trim()
                });

                setModal('');

              }

            }}>

              <span className="nc-modal-symbol">

                <MessageCircle size={27}/>

              </span>

              <h2>

                {modal==='rename'
                  ?tr('Rename conversation','تغییر نام گفتگو')
                  :tr('Create conversation','ایجاد گفتگو')}

              </h2>

              {modal==='new-chat'&&

                <div className="nc-chat-types">

                  <button type="button"
                    className={!isGroup?'active':''}
                    onClick={()=>setIsGroup(false)}>

                    <User size={23}/>

                    {tr('Direct chat','گفتگوی خصوصی')}

                  </button>

                  <button type="button"
                    className={isGroup?'active':''}
                    onClick={()=>setIsGroup(true)}>

                    <Users size={23}/>

                    {tr('Group chat','گفتگوی گروهی')}

                  </button>

                </div>

              }

              <label className="nc-label">

                {tr('Conversation name','نام گفتگو')}

                <input
                  required
                  autoFocus
                  value={chatName}
                  onChange={e=>setChatName(
                    e.target.value
                  )}/>

              </label>

              <div className="nc-modal-actions">

                <button
                  className="nc-btn"
                  type="button"
                  onClick={()=>setModal('')}>

                  {tr('Cancel','انصراف')}

                </button>

                <button
                  className="nc-primary"
                  type="submit">

                  <Check size={17}/>

                  {modal==='rename'
                    ?tr('Save','ذخیره')
                    :tr('Create chat','ایجاد گفتگو')}

                </button>

              </div>

            </form>

          }

          {modal==='add-member'&&

            <form onSubmit={e=>{

              e.preventDefault();
              addMember();

            }}>

              <span className="nc-modal-symbol">

                <UserPlus size={27}/>

              </span>

              <h2>{tr('Add member','افزودن عضو')}</h2>

              <label className="nc-label">

                {tr('Member name','نام عضو')}

                <input
                  required
                  autoFocus
                  value={memberName}
                  onChange={e=>setMemberName(
                    e.target.value
                  )}/>

              </label>

              {error&&
                <p className="nc-danger-text">{error}</p>
              }

              <div className="nc-modal-actions">

                <button type="button"
                  className="nc-btn"
                  onClick={()=>setModal('')}>

                  {tr('Cancel','انصراف')}

                </button>

                <button type="submit"
                  className="nc-primary">

                  <UserPlus size={16}/>

                  {tr('Add member','افزودن عضو')}

                </button>

              </div>

            </form>

          }

          {(modal==='delete-chat'||
            modal==='delete-message')&&

            <div className="nc-delete-dialog">

              <span className="nc-warning">

                <AlertTriangle size={36}/>

              </span>

              <h2>

                {modal==='delete-chat'
                  ?tr('Delete conversation?','حذف گفتگو؟')
                  :tr('Delete message?','حذف پیام؟')}

              </h2>

              <p>{tr(
                'This item will be permanently removed from your local workspace.',
                'این مورد برای همیشه از محیط محلی شما حذف خواهد شد.'
              )}</p>

              <div className="nc-modal-actions">

                <button className="nc-btn"
                  autoFocus
                  onClick={()=>setModal('')}>

                  {tr('Cancel','انصراف')}

                </button>

                <button className="nc-danger"
                  onClick={()=>{

                    if(modal==='delete-chat'){
                      deleteConversation();
                    }else{
                      deleteMessage();
                    }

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

    {notice&&

      <div className="nc-toast" role="status">

        <MessageCircle size={19}/>

        <span>{notice}</span>

        <button className="nc-icon"
          aria-label="Dismiss"
          onClick={()=>setNotice('')}>

          <X size={15}/>

        </button>

      </div>

    }

  </div>;
}
