import { useState, useEffect } from 'react';
import {
  Users, UserPlus, UserCheck, UserMinus,
  ShieldCheck, Search, Download, Plus,
  MoreVertical, Eye, Edit3, Trash2,
  X, Check, ChevronLeft, ChevronRight,
  Mail, Calendar, Clock, Camera,
  AlertTriangle, RefreshCw, User,
  Shield, Briefcase, SlidersHorizontal,
  CheckCircle, Lock, Unlock
} from 'lucide-react';

import './admin-users.css';

type Props = {
  fa?: boolean;
  theme?: string;
};

type Role = string;

type Status = 'Active' | 'Inactive' | 'Suspended';

type UserItem = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  status: Status;
  access: boolean;
  joined: string;
  lastActive: string;
  department: string;
  avatar: string;
  notes: string;
};

const baseRoles:Role[] = [
  'Administrator',
  'Manager',
  'Staff',
  'Marketing',
  'Support',
  'Guest'
];

const statuses:Status[] = [
  'Active','Inactive','Suspended'
];

const roleFa:Record<Role,string> = {
  Administrator:'مدیر سیستم',
  Manager:'مدیر',
  Staff:'کارمند',
  Marketing:'بازاریابی',
  Support:'پشتیبانی',
  Guest:'مهمان'
};

const statusFa:Record<Status,string> = {
  Active:'فعال',
  Inactive:'غیرفعال',
  Suspended:'تعلیق شده'
};

const roleColors:Record<Role,string> = {
  Administrator:'#b49add',
  Manager:'#83a7e9',
  Staff:'#65c9a3',
  Marketing:'#d9ba7b',
  Support:'#65c9a3',
  Guest:'#a3ada7'
};

function uid(){
  return Date.now().toString(36)+
    Math.random().toString(36).slice(2,9);
}

function dateAgo(days:number){
  const d=new Date();

  d.setDate(d.getDate()-days);

  return [
    d.getFullYear(),
    String(d.getMonth()+1).padStart(2,'0'),
    String(d.getDate()).padStart(2,'0')
  ].join('-');
}

function makeUser(
  name:string,
  role:Role,
  department:string,
  status:Status,
  index:number
):UserItem{

  return {
    id:'NX-USR-'+String(1001+index),
    name,
    email:name.toLowerCase()
      .replace(/ +/g,'.')+'@example.com',
    phone:'',
    role,
    department,
    status,
    access:status==='Active',
    joined:dateAgo(20+index*13),
    lastActive:dateAgo(index%7),
    avatar:'',
    notes:'WoodNest workspace member'
  };
}

function initialUsers():UserItem[]{

  return [
    makeUser('Emma Wilson','Administrator',
      'Administration','Active',0),

    makeUser('Alex Morgan','Manager',
      'Operations','Active',1),

    makeUser('Sarah Miller','Marketing',
      'Marketing','Active',2),

    makeUser('Oliver James','Staff',
      'Logistics','Inactive',3),

    makeUser('Lucas Brown','Support',
      'Guest services','Active',4),

    makeUser('Noah Bennett','Guest',
      'Guest services','Suspended',5),

    makeUser('Sophie Turner','Administrator',
      'Finance','Active',6),

    makeUser('Isabella Clark','Manager',
      'Reservations','Active',7),

    makeUser('James Taylor','Staff',
      'Maintenance','Active',8),

    makeUser('Amelia Scott','Marketing',
      'Campaigns','Active',9),

    makeUser('Henry Lewis','Support',
      'Guest services','Inactive',10),

    makeUser('Mia Walker','Staff',
      'Operations','Active',11),

    makeUser('Charlotte Green','Guest',
      'Reservations','Active',12),

    makeUser('William Hall','Manager',
      'Finance','Active',13),

    makeUser('Grace Allen','Staff',
      'Maintenance','Inactive',14),

    makeUser('Leo Martin','Support',
      'Guest services','Active',15)
  ];
}

function loadUsers():UserItem[]{

  try{

    const data=JSON.parse(
      localStorage.getItem('nexa-users-v1')||'null'
    );

    return Array.isArray(data)
      ?data:initialUsers();

  }catch{

    return initialUsers();

  }
}

function blankUser():UserItem{

  return {
    id:'NX-USR-'+uid().toUpperCase(),
    name:'',
    email:'',
    phone:'',
    role:'Staff',
    status:'Active',
    access:true,
    department:'',
    joined:dateAgo(0),
    lastActive:'',
    avatar:'',
    notes:''
  };
}

function initials(name:string){

  return name.trim().split(/ +/)
    .slice(0,2)
    .map(n=>n[0]||'')
    .join('')
    .toUpperCase();
}

function Avatar({
  user,large=false
}:{
  user:UserItem;
  large?:boolean;
}){

  const color=roleColors[user.role]||'#65c9a3';

  return <span
    className={'nu-avatar '+(large?'large':'')}
    style={{
      color,
      background:color+'20',
      borderColor:color+'45'
    }}>

    {user.avatar
      ?<img src={user.avatar} alt={user.name}/>
      :initials(user.name)||<User size={22}/>}

  </span>;
}

export default function AdminUsers({
  fa=false,theme='dark'
}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  // NEXA_DYNAMIC_ROLES_V1

  let customRoles:{
    name:string;
    nameFa:string;
    color:string;
  }[]=[];

  try{

    const stored=JSON.parse(
      localStorage.getItem('nexa-roles-v1')||'[]'
    );

    if(Array.isArray(stored)){

      customRoles=stored.filter(r=>
        r&&
        typeof r.name==='string'&&
        !baseRoles.includes(r.name)
      );

    }

  }catch{}

  const roles=Array.from(new Set([
    ...baseRoles,
    ...customRoles.map(r=>r.name)
  ]));

  for(const item of customRoles){

    roleFa[item.name]=item.nameFa||item.name;

    roleColors[item.name]=
      item.color||'#65c9a3';

  }


  const [users,setUsers]=useState<UserItem[]>(loadUsers);

  const [query,setQuery]=useState('');
  const [status,setStatus]=useState('all');
  const [role,setRole]=useState('all');
  const [access,setAccess]=useState('all');
  const [sort,setSort]=useState('newest');

  const [page,setPage]=useState(1);
  const [pageSize,setPageSize]=useState(8);

  const [checked,setChecked]=useState<string[]>([]);

  const [modal,setModal]=useState('');
  const [activeId,setActiveId]=useState('');
  const [menu,setMenu]=useState('');

  const [draft,setDraft]=useState<UserItem>(
    ()=>blankUser()
  );

  const [notice,setNotice]=useState('');
  const [error,setError]=useState('');
  const [uploading,setUploading]=useState(false);
  const [deleteIds,setDeleteIds]=useState<string[]>([]);

  useEffect(()=>{

    try{

      localStorage.setItem(
        'nexa-users-v1',
        JSON.stringify(users)
      );

    }catch{

      setNotice(tr(
        'Storage is full. Changes may not persist.',
        'فضای ذخیره سازی پر است. تغییرات ممکن است ذخیره نشوند.'
      ));

    }

  },[users]);

  useEffect(()=>{

    setPage(1);
    setChecked([]);

  },[query,status,role,access,sort,pageSize]);

  useEffect(()=>{

    if(!notice)return;

    const timer=window.setTimeout(
      ()=>setNotice(''),3500
    );

    return ()=>window.clearTimeout(timer);

  },[notice]);

  useEffect(()=>{

    const handler=(e:KeyboardEvent)=>{

      if(e.key==='Escape'&&!uploading){

        setModal('');
        setMenu('');

      }

    };

    window.addEventListener('keydown',handler);

    return ()=>window.removeEventListener(
      'keydown',handler
    );

  },[uploading]);

  const roleLabel=(r:Role)=>fa?(roleFa[r]||r):r;

  const statusLabel=(s:Status)=>fa?statusFa[s]:s;

  function formatDate(value:string){

    if(!value)return '-';

    const date=new Date(value+'T12:00:00');

    if(!Number.isFinite(date.getTime())){
      return value;
    }

    return new Intl.DateTimeFormat(
      fa?'fa-IR-u-ca-gregory':'en-US',
      {
        month:'short',
        day:'numeric',
        year:'numeric'
      }
    ).format(date);

  }

  const activeUser=users.find(
    u=>u.id===activeId
  );

  const activeCount=users.filter(
    u=>u.status==='Active'
  ).length;

  const inactiveCount=users.filter(
    u=>u.status==='Inactive'
  ).length;

  const suspendedCount=users.filter(
    u=>u.status==='Suspended'
  ).length;

  const adminCount=users.filter(
    u=>u.role==='Administrator'
  ).length;

  const accessCount=users.filter(
    u=>u.access
  ).length;

  const filtered=users.filter(u=>

    (status==='all'||u.status===status)
    &&
    (role==='all'||u.role===role)
    &&
    (
      access==='all'||
      (access==='allowed'&&u.access)||
      (access==='blocked'&&!u.access)
    )
    &&
    [
      u.name,u.email,u.role,u.department,
      u.phone,u.id,roleLabel(u.role)
    ].join(' ').toLowerCase()
      .includes(query.toLowerCase().trim())

  ).sort((a,b)=>{

    if(sort==='name'){
      return a.name.localeCompare(b.name);
    }

    if(sort==='oldest'){
      return a.joined.localeCompare(b.joined);
    }

    if(sort==='active'){
      return b.lastActive.localeCompare(a.lastActive);
    }

    return b.joined.localeCompare(a.joined);

  });

  const pages=Math.max(
    1,Math.ceil(filtered.length/pageSize)
  );

  const currentPage=Math.min(page,pages);

  const rows=filtered.slice(
    (currentPage-1)*pageSize,
    currentPage*pageSize
  );

  const allChecked=rows.length>0&&
    rows.every(u=>checked.includes(u.id));

  function updateUser(
    id:string,
    patch:Partial<UserItem>
  ){

    setUsers(old=>old.map(u=>
      u.id===id?{...u,...patch}:u
    ));

  }

  function toggleAccess(user:UserItem){

    if(user.status==='Suspended'){

      setNotice(tr(
        'Reactivate the suspended account first.',
        'ابتدا حساب تعلیق شده را فعال کنید.'
      ));

      return;

    }

    updateUser(user.id,{
      access:!user.access
    });

    setNotice(
      user.access
        ?tr('Demo access disabled','دسترسی آزمایشی غیرفعال شد')
        :tr('Demo access enabled','دسترسی آزمایشی فعال شد')
    );

  }

  function changeStatus(
    user:UserItem,
    next:Status
  ){

    updateUser(user.id,{
      status:next,
      access:next==='Active'
    });

    setMenu('');

    setNotice(tr(
      'User status updated',
      'وضعیت کاربر تغییر کرد'
    ));

  }

  function toggleChecked(id:string){

    setChecked(old=>
      old.includes(id)
        ?old.filter(v=>v!==id)
        :[...old,id]
    );

  }

  function selectPage(){

    setChecked(old=>
      allChecked
        ?old.filter(id=>!rows.some(u=>u.id===id))
        :Array.from(new Set([
          ...old,...rows.map(u=>u.id)
        ]))
    );

  }

  function bulkStatus(next:Status){

    setUsers(old=>old.map(u=>

      checked.includes(u.id)
        ?{
          ...u,
          status:next,
          access:next==='Active'
        }
        :u

    ));

    setChecked([]);

    setNotice(tr(
      'Selected users updated',
      'کاربران انتخاب شده به روز شدند'
    ));

  }

  function resetFilters(){

    setQuery('');
    setStatus('all');
    setRole('all');
    setAccess('all');
    setSort('newest');
    setChecked([]);
    setPage(1);

  }

  function newUser(){

    setDraft(blankUser());
    setError('');
    setMenu('');
    setModal('form');

  }

  function editUser(user:UserItem){

    setDraft({...user});
    setError('');
    setMenu('');
    setModal('form');

  }

  function viewUser(user:UserItem){

    setActiveId(user.id);
    setMenu('');
    setModal('profile');

  }

  function saveUser(){

    if(uploading)return;

    const email=draft.email.trim().toLowerCase();

    if(
      !draft.name.trim()||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
    ){

      setError(tr(
        'Enter a name and a valid email address.',
        'نام و آدرس ایمیل معتبر وارد کنید.'
      ));

      return;

    }

    if(users.some(u=>
      u.id!==draft.id&&
      u.email.toLowerCase()===email
    )){

      setError(tr(
        'This email address already exists.',
        'این آدرس ایمیل قبلا ثبت شده است.'
      ));

      return;

    }

    const record:UserItem={
      ...draft,
      name:draft.name.trim(),
      email,
      access:draft.status==='Suspended'
        ?false:draft.access
    };

    setUsers(old=>
      old.some(u=>u.id===record.id)
        ?old.map(u=>u.id===record.id?record:u)
        :[record,...old]
    );

    setModal('');
    setError('');
    resetFilters();

    setNotice(tr(
      'User saved successfully',
      'کاربر با موفقیت ذخیره شد'
    ));

  }

  async function uploadAvatar(file:File|null){

    if(!file||uploading)return;

    if(
      !['image/jpeg','image/png','image/webp']
        .includes(file.type)
      ||file.size>5*1024*1024
    ){

      setError(tr(
        'Choose a JPG, PNG or WebP image under 5 MB.',
        'تصویر JPG، PNG یا WebP کمتر از ۵ مگابایت انتخاب کنید.'
      ));

      return;

    }

    setUploading(true);
    setError('');

    const url=URL.createObjectURL(file);

    try{

      const image=new window.Image();

      image.src=url;

      await image.decode();

      const size=240;

      const canvas=document.createElement('canvas');

      canvas.width=size;
      canvas.height=size;

      const ctx=canvas.getContext('2d');

      if(!ctx)throw new Error('Canvas unavailable');

      const crop=Math.min(
        image.width,image.height
      );

      ctx.drawImage(
        image,
        (image.width-crop)/2,
        (image.height-crop)/2,
        crop,crop,
        0,0,size,size
      );

      const avatar=canvas.toDataURL(
        'image/jpeg',.85
      );

      setDraft(old=>({...old,avatar}));

    }catch{

      setError(tr(
        'Unable to read image.',
        'خواندن تصویر ناموفق بود.'
      ));

    }finally{

      URL.revokeObjectURL(url);
      setUploading(false);

    }

  }

  function requestDelete(ids:string[]){

    setDeleteIds(ids);
    setMenu('');
    setModal('delete');

  }

  function deleteUsers(){

    setUsers(old=>old.filter(
      u=>!deleteIds.includes(u.id)
    ));

    setChecked(old=>old.filter(
      id=>!deleteIds.includes(id)
    ));

    setDeleteIds([]);
    setModal('');

    setNotice(tr(
      'Selected users deleted',
      'کاربران انتخاب شده حذف شدند'
    ));

  }

  function exportCSV(){

    const data=checked.length
      ?users.filter(u=>checked.includes(u.id))
      :filtered;

    const quote=(v:unknown)=>{

      let text=String(v??'');

      if(/^[\s]*[=+@-]/.test(text)){
        text="'"+text;
      }

      return '"'+text.replace(/"/g,'""')+'"';

    };

    const content=[
      [
        'ID','Name','Email','Phone','Role',
        'Department','Status','Access',
        'Joined','Last Active'
      ],
      ...data.map(u=>[
        u.id,u.name,u.email,u.phone,
        u.role,u.department,u.status,
        u.access?'Allowed':'Blocked',
        u.joined,u.lastActive
      ])
    ].map(row=>row.map(quote).join(','))
      .join('\r\n');

    const url=URL.createObjectURL(
      new Blob(
        ['\uFEFF'+content],
        {type:'text/csv;charset=utf-8'}
      )
    );

    const link=document.createElement('a');

    link.href=url;
    link.download='nexa-users.csv';
    link.click();

    window.setTimeout(
      ()=>URL.revokeObjectURL(url),1000
    );

    setNotice(tr(
      'User report exported',
      'گزارش کاربران آماده شد'
    ));

  }

  const stats=[
    {
      title:tr('Total users','کل کاربران'),
      value:users.length,
      icon:Users,
      color:'#83a7e9',
      note:tr('Workspace members','اعضای محیط کاری')
    },
    {
      title:tr('Active users','کاربران فعال'),
      value:activeCount,
      icon:UserCheck,
      color:'#65c9a3',
      note:tr('Active accounts','حساب های فعال')
    },
    {
      title:tr('Inactive users','کاربران غیرفعال'),
      value:inactiveCount+suspendedCount,
      icon:UserMinus,
      color:'#d9ba7b',
      note:tr('Inactive and suspended','غیرفعال و تعلیق شده')
    },
    {
      title:tr('Administrators','مدیران سیستم'),
      value:adminCount,
      icon:ShieldCheck,
      color:'#b49add',
      note:tr('Administrator role','نقش مدیریت سیستم')
    }
  ];

  return <div
    className={'nu-page nu-theme-'+theme}
    dir={fa?'rtl':'ltr'}>

    <header className="nu-heading">

      <div>

        <span className="nu-eyebrow">
          <Users size={16}/>
          NEXA / USER MANAGEMENT
        </span>

        <h1>{tr(
          'Users overview',
          'مدیریت کاربران'
        )}</h1>

        <p>{tr(
          'Manage your team, members and workspace access.',
          'مدیریت تیم، کاربران و دسترسی های محیط کاری.'
        )}</p>

        <small className="nu-demo">
          <i/>
          {tr('Local demo directory','مدیریت آزمایشی و محلی')}
        </small>

      </div>

      <div className="nu-actions">

        <button className="nu-btn"
          onClick={exportCSV}>
          <Download size={16}/>
          {tr('Export users','خروجی کاربران')}
        </button>

        <button className="nu-primary"
          onClick={newUser}>
          <UserPlus size={17}/>
          {tr('Add user','افزودن کاربر')}
        </button>

      </div>

    </header>

    <div className="nu-stats">

      {stats.map(item=>{

        const Icon=item.icon;

        return <article
          key={item.title}
          className="nu-card nu-stat">

          <div className="nu-stat-top">

            <span>{item.title}</span>

            <span
              className="nu-stat-icon"
              style={{color:item.color}}>

              <Icon size={21}/>

            </span>

          </div>

          <strong>{item.value}</strong>

          <small>{item.note}</small>

          <div className="nu-stat-line"
            style={{background:item.color}}/>

        </article>;

      })}

    </div>

    <div className="nu-summary-grid">

      <section className="nu-card nu-access-card">

        <div>

          <span className="nu-summary-icon">
            <ShieldCheck size={23}/>
          </span>

          <h3>{tr(
            'Workspace access',
            'دسترسی محیط کاری'
          )}</h3>

          <p>{tr(
            'Manage access across your team.',
            'مدیریت دسترسی اعضای تیم.'
          )}</p>

          <strong>
            {accessCount}
            <small> / {users.length}</small>
          </strong>

          <div className="nu-progress">

            <i style={{
              width:accessCount/
                Math.max(1,users.length)*100+'%'
            }}/>

          </div>

          <small>{tr(
            'Users with access enabled',
            'کاربران دارای دسترسی فعال'
          )}</small>

        </div>

        <div className="nu-shield-art">

          <i/><i/><i/>

          <span><ShieldCheck
            size={62}
            strokeWidth={1.2}/></span>

        </div>

      </section>

      <section className="nu-card">

        <div className="nu-card-head">

          <div>

            <h3>{tr(
              'Role distribution',
              'توزیع نقش کاربران'
            )}</h3>

            <small>{tr(
              'Team members by role',
              'اعضای تیم بر اساس نقش'
            )}</small>

          </div>

          <Shield size={20}/>

        </div>

        <div className="nu-role-meter">

          {roles.map(r=>

            <i key={r}
              title={roleLabel(r)}
              style={{
                background:roleColors[r],
                flex:users.filter(
                  u=>u.role===r
                ).length
              }}/>

          )}

        </div>

        <div className="nu-role-legend">

          {roles.map(r=>

            <button key={r}
              className={role===r?'active':''}
              onClick={()=>setRole(
                role===r?'all':r
              )}>

              <i style={{
                background:roleColors[r]
              }}/>

              <span>{roleLabel(r)}</span>

              <strong>
                {users.filter(u=>u.role===r).length}
              </strong>

            </button>

          )}

        </div>

      </section>

    </div>

    <section className="nu-card nu-directory">

      <div className="nu-card-head">

        <div>

          <h3>
            {tr('User directory','فهرست کاربران')}
            <span className="nu-count">
              {users.length}
            </span>
          </h3>

          <small>{tr(
            'View and manage all workspace members.',
            'مشاهده و مدیریت اعضای محیط کاری.'
          )}</small>

        </div>

        <button className="nu-primary"
          onClick={newUser}>

          <Plus size={16}/>
          {tr('Add user','کاربر جدید')}

        </button>

      </div>

      <div className="nu-tabs">

        {['all',...statuses].map(s=>

          <button key={s}
            className={status===s?'active':''}
            onClick={()=>setStatus(s)}>

            {s==='all'
              ?tr('All users','همه کاربران')
              :statusLabel(s as Status)}

            <span>
              {s==='all'
                ?users.length
                :users.filter(
                  u=>u.status===s
                ).length}
            </span>

          </button>

        )}

      </div>

      <div className="nu-filters">

        <div className="nu-search">

          <Search size={17}/>

          <input
            value={query}
            placeholder={tr(
              'Search name, email or department...',
              'جستجوی نام، ایمیل یا بخش...'
            )}
            onChange={e=>setQuery(e.target.value)}/>

          {query&&

            <button className="nu-icon"
              aria-label="Clear search"
              onClick={()=>setQuery('')}>
              <X size={14}/>
            </button>

          }

        </div>

        <select value={role}
          aria-label="Role"
          onChange={e=>setRole(e.target.value)}>

          <option value="all">
            {tr('All roles','همه نقش ها')}
          </option>

          {roles.map(r=>

            <option value={r} key={r}>
              {roleLabel(r)}
            </option>

          )}

        </select>

        <select value={access}
          aria-label="Access"
          onChange={e=>setAccess(e.target.value)}>

          <option value="all">
            {tr('All access','همه دسترسی ها')}
          </option>

          <option value="allowed">
            {tr('Allowed','مجاز')}
          </option>

          <option value="blocked">
            {tr('Blocked','مسدود')}
          </option>

        </select>

        <select value={sort}
          aria-label="Sort"
          onChange={e=>setSort(e.target.value)}>

          <option value="newest">
            {tr('Newest','جدیدترین')}
          </option>

          <option value="oldest">
            {tr('Oldest','قدیمی ترین')}
          </option>

          <option value="name">
            {tr('Name A-Z','نام')}
          </option>

          <option value="active">
            {tr('Last active','آخرین فعالیت')}
          </option>

        </select>

        <button className="nu-btn"
          onClick={resetFilters}>

          <RefreshCw size={15}/>
          {tr('Reset','بازنشانی')}

        </button>

      </div>

      {checked.length>0&&

        <div className="nu-bulk">

          <span>
            <CheckCircle size={17}/>
            {checked.length}
            {' '}
            {tr('users selected','کاربر انتخاب شده')}
          </span>

          <div className="nu-actions">

            <button className="nu-btn"
              onClick={()=>bulkStatus('Active')}>

              <UserCheck size={15}/>
              {tr('Activate','فعال سازی')}

            </button>

            <button className="nu-btn"
              onClick={()=>bulkStatus('Inactive')}>

              <UserMinus size={15}/>
              {tr('Deactivate','غیرفعال سازی')}

            </button>

            <button className="nu-btn nu-danger-text"
              onClick={()=>requestDelete(checked)}>

              <Trash2 size={15}/>
              {tr('Delete','حذف')}

            </button>

            <button className="nu-icon"
              aria-label="Clear selection"
              onClick={()=>setChecked([])}>

              <X size={16}/>

            </button>

          </div>

        </div>

      }

      <div className="nu-table-scroll">

        <table>

          <thead>

            <tr>

              <th>

                <input type="checkbox"
                  aria-label="Select all users on page"
                  checked={allChecked}
                  onChange={selectPage}/>

              </th>

              {[
                tr('User name','نام کاربر'),
                tr('Email address','آدرس ایمیل'),
                tr('User role','نقش کاربر'),
                tr('Status','وضعیت'),
                tr('Added date','تاریخ عضویت'),
                tr('Last active','آخرین فعالیت'),
                tr('Access','دسترسی'),
                tr('Actions','عملیات')
              ].map(h=><th key={h}>{h}</th>)}

            </tr>

          </thead>

          <tbody>

            {rows.map(u=>

              <tr key={u.id}
                className={
                  checked.includes(u.id)
                    ?'nu-selected-row':''
                }>

                <td>

                  <input type="checkbox"
                    aria-label={'Select '+u.name}
                    checked={checked.includes(u.id)}
                    onChange={()=>toggleChecked(u.id)}/>

                </td>

                <td>

                  <button className="nu-user-cell"
                    onClick={()=>viewUser(u)}>

                    <Avatar user={u}/>

                    <span>

                      <strong>{u.name}</strong>

                      <small>{u.department||u.id}</small>

                    </span>

                  </button>

                </td>

                <td className="nu-muted">
                  {u.email}
                </td>

                <td>

                  <span className="nu-role-label">

                    <i style={{
                      background:roleColors[u.role]
                    }}/>

                    {roleLabel(u.role)}

                  </span>

                </td>

                <td>

                  <span className={
                    'nu-status nu-'+u.status.toLowerCase()
                  }>

                    <i/>
                    {statusLabel(u.status)}

                  </span>

                </td>

                <td className="nu-muted">
                  {formatDate(u.joined)}
                </td>

                <td>
                  {formatDate(u.lastActive)}
                </td>

                <td>

                  <button
                    role="switch"
                    aria-label={'Access for '+u.name}
                    aria-checked={u.access}
                    className={
                      'nu-switch '+(u.access?'on':'')
                    }
                    disabled={u.status==='Suspended'}
                    onClick={()=>toggleAccess(u)}>

                    <i/>

                  </button>

                </td>

                <td>

                  <button className="nu-icon"
                    title={tr('User actions','عملیات کاربر')}
                    aria-label={'Actions for '+u.name}
                    onClick={()=>{

                      setActiveId(u.id);
                      setMenu(u.id);
                      setModal('actions');

                    }}>

                    <MoreVertical size={17}/>

                  </button>

                </td>

              </tr>

            )}

            {!rows.length&&

              <tr>

                <td colSpan={9}>

                  <div className="nu-empty">

                    <Users size={42}/>

                    <h3>{tr(
                      'No users found',
                      'کاربری یافت نشد'
                    )}</h3>

                    <p>{tr(
                      'Try changing your filters.',
                      'فیلترهای جستجو را تغییر دهید.'
                    )}</p>

                    <button className="nu-btn"
                      onClick={resetFilters}>

                      {tr('Reset filters','بازنشانی فیلترها')}

                    </button>

                  </div>

                </td>

              </tr>

            }

          </tbody>

        </table>

      </div>

      <footer className="nu-pagination">

        <div>

          {tr('Showing','نمایش')}
          {' '}
          {filtered.length
            ?(currentPage-1)*pageSize+1:0}
          {' - '}
          {Math.min(
            currentPage*pageSize,filtered.length
          )}
          {' / '}
          {filtered.length}

        </div>

        <div className="nu-actions">

          <select value={pageSize}
            aria-label="Rows per page"
            onChange={e=>setPageSize(
              Number(e.target.value)
            )}>

            {[8,15,25].map(n=>

              <option key={n} value={n}>
                {n} {tr('rows','ردیف')}
              </option>

            )}

          </select>

          <button className="nu-icon"
            aria-label="Previous page"
            disabled={currentPage<=1}
            onClick={()=>setPage(currentPage-1)}>

            <ChevronLeft size={17}/>

          </button>

          <span className="nu-page-number">
            {currentPage} / {pages}
          </span>

          <button className="nu-icon"
            aria-label="Next page"
            disabled={currentPage>=pages}
            onClick={()=>setPage(currentPage+1)}>

            <ChevronRight size={17}/>

          </button>

        </div>

      </footer>

    </section>

    {modal&&

      <div className="nu-overlay"
        onClick={()=>{

          if(!uploading){
            setModal('');
            setMenu('');
          }

        }}>

        <section className={
          'nu-modal '+(
            modal==='actions'?'nu-action-modal':''
          )
        }
          role="dialog"
          aria-modal="true"
          aria-label={modal}
          onClick={e=>e.stopPropagation()}>

          <button className="nu-icon nu-close"
            disabled={uploading}
            aria-label="Close"
            onClick={()=>{

              setModal('');
              setMenu('');

            }}>

            <X size={20}/>

          </button>

          {modal==='actions'&&activeUser&&menu&&

            <div>

              <div className="nu-action-user">

                <Avatar user={activeUser}/>

                <div>

                  <strong>{activeUser.name}</strong>

                  <small>{activeUser.email}</small>

                </div>

              </div>

              <div className="nu-action-list">

                <button onClick={()=>viewUser(activeUser)}>

                  <Eye size={17}/>
                  {tr('View profile','مشاهده پروفایل')}

                </button>

                <button onClick={()=>editUser(activeUser)}>

                  <Edit3 size={17}/>
                  {tr('Edit details','ویرایش اطلاعات')}

                </button>

                <button
                  disabled={activeUser.status==='Suspended'}
                  onClick={()=>toggleAccess(activeUser)}>

                  {activeUser.access
                    ?<Lock size={17}/>
                    :<Unlock size={17}/>}

                  {activeUser.access
                    ?tr('Disable access','قطع دسترسی')
                    :tr('Enable access','فعال سازی دسترسی')}

                </button>

                <button onClick={()=>{

                  changeStatus(
                    activeUser,
                    activeUser.status==='Active'
                      ?'Inactive':'Active'
                  );

                  setModal('');

                }}>

                  <UserCheck size={17}/>

                  {activeUser.status==='Active'
                    ?tr('Deactivate user','غیرفعال کردن کاربر')
                    :tr('Activate user','فعال کردن کاربر')}

                </button>

                <button
                  disabled={activeUser.status==='Suspended'}
                  onClick={()=>{

                    changeStatus(activeUser,'Suspended');
                    setModal('');

                  }}>

                  <Shield size={17}/>
                  {tr('Suspend user','تعلیق کاربر')}

                </button>

                <button className="nu-danger-text"
                  onClick={()=>requestDelete(
                    [activeUser.id]
                  )}>

                  <Trash2 size={17}/>
                  {tr('Delete user','حذف کاربر')}

                </button>

              </div>

            </div>

          }

          {modal==='form'&&

            <form onSubmit={e=>{

              e.preventDefault();
              saveUser();

            }}>

              <span className="nu-modal-symbol">
                <UserPlus size={27}/>
              </span>

              <h2>

                {users.some(u=>u.id===draft.id)
                  ?tr('Edit user','ویرایش کاربر')
                  :tr('Add new user','افزودن کاربر جدید')}

              </h2>

              <p>{tr(
                'Manage profile information and access.',
                'اطلاعات پروفایل و دسترسی کاربر را مشخص کنید.'
              )}</p>

              <div className="nu-avatar-editor">

                <Avatar user={draft} large/>

                <div>

                  <label className="nu-upload">

                    <Camera size={16}/>

                    {uploading
                      ?tr('Reading image...','خواندن تصویر...')
                      :tr('Upload photo','افزودن تصویر')}

                    <input type="file"
                      accept="image/jpeg,image/png,image/webp"
                      disabled={uploading}
                      onChange={e=>{

                        uploadAvatar(
                          e.target.files?.[0]||null
                        );

                        e.target.value='';

                      }}/>

                  </label>

                  <small>JPG, PNG, WebP / Max 5 MB</small>

                  {draft.avatar&&

                    <button type="button"
                      className="nu-text-btn"
                      disabled={uploading}
                      onClick={()=>setDraft(old=>({
                        ...old,avatar:''
                      }))}>

                      {tr('Remove photo','حذف تصویر')}

                    </button>

                  }

                </div>

              </div>

              <div className="nu-form">

                <label>

                  {tr('Full name','نام و نام خانوادگی')}

                  <input required
                    autoFocus
                    value={draft.name}
                    onChange={e=>setDraft(old=>({
                      ...old,name:e.target.value
                    }))}/>

                </label>

                <label>

                  {tr('Email address','آدرس ایمیل')}

                  <input required
                    type="email"
                    value={draft.email}
                    onChange={e=>setDraft(old=>({
                      ...old,email:e.target.value
                    }))}/>

                </label>

                <label>

                  {tr('Phone number','شماره تماس')}

                  <input type="tel"
                    value={draft.phone}
                    onChange={e=>setDraft(old=>({
                      ...old,phone:e.target.value
                    }))}/>

                </label>

                <label>

                  {tr('Department','بخش سازمانی')}

                  <input
                    value={draft.department}
                    onChange={e=>setDraft(old=>({
                      ...old,department:e.target.value
                    }))}/>

                </label>

                <label>

                  {tr('User role','نقش کاربر')}

                  <select value={draft.role}
                    onChange={e=>setDraft(old=>({
                      ...old,role:e.target.value as Role
                    }))}>

                    {roles.map(r=>

                      <option key={r} value={r}>
                        {roleLabel(r)}
                      </option>

                    )}

                  </select>

                </label>

                <label>

                  {tr('Account status','وضعیت حساب')}

                  <select value={draft.status}
                    onChange={e=>{

                      const value=e.target.value as Status;

                      setDraft(old=>({
                        ...old,
                        status:value,
                        access:value==='Active'
                      }));

                    }}>

                    {statuses.map(s=>

                      <option key={s} value={s}>
                        {statusLabel(s)}
                      </option>

                    )}

                  </select>

                </label>

                <label className="nu-full">

                  {tr('Notes','توضیحات')}

                  <textarea rows={3}
                    value={draft.notes}
                    onChange={e=>setDraft(old=>({
                      ...old,notes:e.target.value
                    }))}/>

                </label>

              </div>

              <div className="nu-form-access">

                <span className="nu-summary-icon">
                  <ShieldCheck size={21}/>
                </span>

                <div>

                  <strong>{tr(
                    'Workspace access',
                    'دسترسی محیط کاری'
                  )}</strong>

                  <small>{tr(
                    'Enable simulated account access.',
                    'فعال کردن دسترسی آزمایشی حساب.'
                  )}</small>

                </div>

                <button type="button"
                  role="switch"
                  aria-label="Workspace access"
                  aria-checked={draft.access}
                  disabled={draft.status==='Suspended'}
                  className={
                    'nu-switch '+(draft.access?'on':'')
                  }
                  onClick={()=>setDraft(old=>({
                    ...old,access:!old.access
                  }))}>

                  <i/>

                </button>

              </div>

              {error&&

                <div className="nu-error" role="alert">

                  <AlertTriangle size={16}/>
                  {error}

                </div>

              }

              <div className="nu-modal-actions">

                <button type="button"
                  className="nu-btn"
                  disabled={uploading}
                  onClick={()=>setModal('')}>

                  {tr('Cancel','انصراف')}

                </button>

                <button type="submit"
                  className="nu-primary"
                  disabled={uploading}>

                  <Check size={17}/>
                  {tr('Save user','ذخیره کاربر')}

                </button>

              </div>

            </form>

          }

          {modal==='profile'&&activeUser&&

            <div>

              <div className="nu-profile-cover">

                <div className="nu-cover-orbit">
                  <i/><i/><i/>
                </div>

                <span>NEXA / WOODNEST</span>

              </div>

              <div className="nu-profile-head">

                <Avatar user={activeUser} large/>

                <h2>{activeUser.name}</h2>

                <p>{activeUser.email}</p>

                <div className="nu-actions">

                  <span className={
                    'nu-status nu-'+
                    activeUser.status.toLowerCase()
                  }>

                    <i/>
                    {statusLabel(activeUser.status)}

                  </span>

                  <span className="nu-profile-role">

                    <Shield size={14}/>
                    {roleLabel(activeUser.role)}

                  </span>

                </div>

              </div>

              <div className="nu-profile-details">

                {[
                  {
                    label:tr('Email','ایمیل'),
                    value:activeUser.email,
                    icon:Mail
                  },
                  {
                    label:tr('Phone','شماره تماس'),
                    value:activeUser.phone||'-',
                    icon:User
                  },
                  {
                    label:tr('Department','بخش'),
                    value:activeUser.department||'-',
                    icon:Briefcase
                  },
                  {
                    label:tr('Joined','تاریخ عضویت'),
                    value:formatDate(activeUser.joined),
                    icon:Calendar
                  },
                  {
                    label:tr('Last active','آخرین فعالیت'),
                    value:formatDate(activeUser.lastActive),
                    icon:Clock
                  },
                  {
                    label:tr('Access','دسترسی'),
                    value:activeUser.access
                      ?tr('Enabled','فعال')
                      :tr('Disabled','غیرفعال'),
                    icon:ShieldCheck
                  }
                ].map(item=>{

                  const Icon=item.icon;

                  return <div key={item.label}>

                    <Icon size={19}/>

                    <span>
                      <small>{item.label}</small>
                      <strong>{item.value}</strong>
                    </span>

                  </div>;

                })}

              </div>

              {activeUser.notes&&

                <div className="nu-profile-notes">

                  <small>{tr('Notes','توضیحات')}</small>

                  <p>{activeUser.notes}</p>

                </div>

              }

              <div className="nu-modal-actions">

                <button className="nu-btn nu-danger-text"
                  onClick={()=>requestDelete(
                    [activeUser.id]
                  )}>

                  <Trash2 size={16}/>
                  {tr('Delete','حذف')}

                </button>

                <button className="nu-primary"
                  onClick={()=>editUser(activeUser)}>

                  <Edit3 size={17}/>
                  {tr('Edit profile','ویرایش پروفایل')}

                </button>

              </div>

            </div>

          }

          {modal==='delete'&&

            <div className="nu-delete-dialog">

              <span className="nu-warning">
                <AlertTriangle size={37}/>
              </span>

              <h2>{tr(
                'Delete selected users?',
                'حذف کاربران انتخاب شده؟'
              )}</h2>

              <p>
                {deleteIds.length}
                {' '}
                {tr(
                  'user records will be permanently removed from this local directory.',
                  'رکورد کاربر از فهرست محلی حذف خواهد شد.'
                )}
              </p>

              <div className="nu-modal-actions">

                <button className="nu-btn"
                  autoFocus
                  onClick={()=>setModal('')}>

                  {tr('Cancel','انصراف')}

                </button>

                <button className="nu-danger"
                  onClick={deleteUsers}>

                  <Trash2 size={16}/>
                  {tr('Delete users','حذف کاربران')}

                </button>

              </div>

            </div>

          }

        </section>

      </div>

    }

    {notice&&

      <div className="nu-toast" role="status">

        <Users size={19}/>

        <span>{notice}</span>

        <button className="nu-icon"
          aria-label="Dismiss"
          onClick={()=>setNotice('')}>

          <X size={15}/>

        </button>

      </div>

    }

  </div>;
}
