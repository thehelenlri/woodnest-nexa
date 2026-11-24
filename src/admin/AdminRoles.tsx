import { useState, useEffect } from 'react';
import {
  Shield, ShieldCheck, Users, User,
  UserPlus, KeyRound, Plus, Search,
  Check, X, Copy, Edit3, Trash2,
  Download, Lock, Briefcase, Megaphone,
  Headphones, TrendingUp, Wallet, Truck,
  CalendarDays, Mail, MessageCircle,
  CreditCard, PieChart, Settings,
  History, ArrowUpRight, AlertTriangle,
  RefreshCw, MoreHorizontal, CheckCircle
} from 'lucide-react';

import './admin-roles.css';

type Props = {
  fa?: boolean;
  theme?: string;
};

type Action = 'view' | 'create' | 'edit' | 'delete';

type RoleItem = {
  id:string;
  name:string;
  nameFa:string;
  description:string;
  color:string;
  system:boolean;
  permissions:string[];
};

type UserItem = {
  id:string;
  name:string;
  email:string;
  role:string;
  status:string;
  avatar?:string;
  access?:boolean;
  [key:string]:unknown;
};

type AuditItem = {
  id:string;
  title:string;
  detail:string;
  date:string;
};

const actions:Action[]=[
  'view','create','edit','delete'
];

const modules=[
  {
    id:'sales',
    en:'Sales',
    fa:'فروش',
    icon:TrendingUp,
    group:'Business'
  },
  {
    id:'finance',
    en:'Finance',
    fa:'امور مالی',
    icon:Wallet,
    group:'Business'
  },
  {
    id:'logistics',
    en:'Logistics',
    fa:'حمل و نقل',
    icon:Truck,
    group:'Business'
  },
  {
    id:'productivity',
    en:'Productivity',
    fa:'بهره وری',
    icon:Briefcase,
    group:'Business'
  },
  {
    id:'campaign',
    en:'Campaign',
    fa:'کمپین ها',
    icon:Megaphone,
    group:'Business'
  },
  {
    id:'analytics',
    en:'Analytics',
    fa:'تحلیل داده',
    icon:PieChart,
    group:'Business'
  },
  {
    id:'payments',
    en:'Payments',
    fa:'پرداخت ها',
    icon:CreditCard,
    group:'Business'
  },
  {
    id:'mail',
    en:'Mail',
    fa:'ایمیل',
    icon:Mail,
    group:'Communication'
  },
  {
    id:'chat',
    en:'Chat',
    fa:'گفتگو',
    icon:MessageCircle,
    group:'Communication'
  },
  {
    id:'calendar',
    en:'Calendar',
    fa:'تقویم',
    icon:CalendarDays,
    group:'Communication'
  },
  {
    id:'users',
    en:'Users',
    fa:'کاربران',
    icon:Users,
    group:'Administration'
  },
  {
    id:'roles',
    en:'Roles & Permissions',
    fa:'نقش ها و دسترسی ها',
    icon:Shield,
    group:'Administration'
  }
];

const permissionKeys=modules.flatMap(
  m=>actions.map(a=>m.id+':'+a)
);

const palette=[
  '#65c9a3',
  '#83a7e9',
  '#b49add',
  '#d9ba7b',
  '#e099aa',
  '#83c9c5',
  '#a3ada7'
];

function uid(){
  return Date.now().toString(36)+
    Math.random().toString(36).slice(2,8);
}

function permissions(
  names:string[],
  allowed:Action[]
){

  return names.flatMap(
    name=>allowed.map(a=>name+':'+a)
  );

}

function initialRoles():RoleItem[]{

  return [
    {
      id:'administrator',
      name:'Administrator',
      nameFa:'مدیر سیستم',
      description:'Full control of the workspace.',
      color:'#b49add',
      system:true,
      permissions:[...permissionKeys]
    },
    {
      id:'manager',
      name:'Manager',
      nameFa:'مدیر بخش',
      description:'Manage daily business operations.',
      color:'#83a7e9',
      system:true,
      permissions:[
        ...permissions(
          [
            'sales','finance','logistics',
            'productivity','campaign','calendar'
          ],
          ['view','create','edit']
        ),
        ...permissions(
          ['analytics','payments','users','mail','chat'],
          ['view']
        )
      ]
    },
    {
      id:'staff',
      name:'Staff',
      nameFa:'کارمند',
      description:'Access essential daily operations.',
      color:'#65c9a3',
      system:true,
      permissions:[
        ...permissions(
          ['logistics','productivity','calendar','mail','chat'],
          ['view','create','edit']
        ),
        'sales:view'
      ]
    },
    {
      id:'marketing',
      name:'Marketing',
      nameFa:'بازاریابی',
      description:'Manage campaigns and audience insights.',
      color:'#d9ba7b',
      system:true,
      permissions:[
        ...permissions(
          ['campaign','calendar','mail','chat'],
          ['view','create','edit']
        ),
        'analytics:view',
        'sales:view'
      ]
    },
    {
      id:'support',
      name:'Support',
      nameFa:'پشتیبانی',
      description:'Manage guest and team communication.',
      color:'#83c9c5',
      system:true,
      permissions:[
        ...permissions(
          ['mail','chat','calendar'],
          ['view','create','edit']
        ),
        'users:view'
      ]
    },
    {
      id:'guest',
      name:'Guest',
      nameFa:'مهمان',
      description:'Limited read-only workspace access.',
      color:'#a3ada7',
      system:true,
      permissions:[
        'calendar:view',
        'productivity:view'
      ]
    }
  ];

}

function loadRoles():RoleItem[]{

  const defaults=initialRoles();

  try{

    const data=JSON.parse(
      localStorage.getItem('nexa-roles-v1')||'null'
    );

    if(!Array.isArray(data))return defaults;

    const saved=data.filter(r=>
      r&&
      typeof r.id==='string'&&
      typeof r.name==='string'&&
      Array.isArray(r.permissions)
    ) as RoleItem[];

    return [
      ...defaults.map(base=>{

        const item=saved.find(r=>r.id===base.id);

        if(!item||base.id==='administrator'){
          return base;
        }

        return {
          ...base,
          permissions:item.permissions.filter(
            p=>permissionKeys.includes(p)
          )
        };

      }),
      ...saved.filter(r=>
        !defaults.some(b=>b.id===r.id)
      ).map(r=>({
        ...r,
        system:false,
        permissions:r.permissions.filter(
          p=>permissionKeys.includes(p)
        )
      }))
    ];

  }catch{

    return defaults;

  }

}

function loadUsers():UserItem[]{

  try{

    const data=JSON.parse(
      localStorage.getItem('nexa-users-v1')||'null'
    );

    return Array.isArray(data)?data:[];

  }catch{

    return [];

  }

}

function loadAudit():AuditItem[]{

  try{

    const data=JSON.parse(
      localStorage.getItem('nexa-roles-audit-v1')||'[]'
    );

    return Array.isArray(data)?data:[];

  }catch{

    return [];

  }

}

function roleIcon(id:string){

  switch(id){

    case 'administrator':return ShieldCheck;
    case 'manager':return Briefcase;
    case 'staff':return Users;
    case 'marketing':return Megaphone;
    case 'support':return Headphones;
    case 'guest':return User;
    default:return Shield;

  }

}

export default function AdminRoles({
  fa=false,theme='dark'
}:Props){

  const tr=(en:string,per:string)=>fa?per:en;

  const [roles,setRoles]=useState<RoleItem[]>(loadRoles);

  const [users,setUsers]=useState<UserItem[]>(loadUsers);

  const [audit,setAudit]=useState<AuditItem[]>(loadAudit);

  const [selectedId,setSelectedId]=useState('manager');

  const [working,setWorking]=useState<string[]>(()=>{

    return loadRoles().find(
      r=>r.id==='manager'
    )?.permissions||[];

  });

  const [tab,setTab]=useState('permissions');
  const [query,setQuery]=useState('');
  const [userQuery,setUserQuery]=useState('');
  const [modal,setModal]=useState('');
  const [menu,setMenu]=useState('');
  const [notice,setNotice]=useState('');
  const [error,setError]=useState('');

  const [roleName,setRoleName]=useState('');
  const [roleNameFa,setRoleNameFa]=useState('');
  const [description,setDescription]=useState('');
  const [color,setColor]=useState(palette[0]);
  const [editingId,setEditingId]=useState('');
  const [copyFrom,setCopyFrom]=useState('');

  const [targetId,setTargetId]=useState('');
  const [assignIds,setAssignIds]=useState<string[]>([]);

  const selected=roles.find(
    r=>r.id===selectedId
  )||roles[0];

  const locked=selected.id==='administrator';

  const dirty=
    [...working].sort().join('|')!==
    [...selected.permissions].sort().join('|');

  const assignedUsers=users.filter(
    u=>u.role===selected.name
  );

  const targetRole=roles.find(
    r=>r.id===targetId
  );

  const roleTitle=(role:RoleItem)=>
    fa?role.nameFa||role.name:role.name;

  const actionLabel=(a:Action)=>{

    const labels:Record<Action,string>={
      view:'مشاهده',
      create:'ایجاد',
      edit:'ویرایش',
      delete:'حذف'
    };

    return fa?labels[a]:
      a.charAt(0).toUpperCase()+a.slice(1);

  };

  const visibleModules=modules.filter(m=>

    [m.en,m.fa,m.group].join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase())

  );

  useEffect(()=>{

    if(!notice)return;

    const timer=window.setTimeout(
      ()=>setNotice(''),4000
    );

    return ()=>window.clearTimeout(timer);

  },[notice]);

  useEffect(()=>{

    const handler=(e:KeyboardEvent)=>{

      if(e.key==='Escape'){
        setModal('');
        setMenu('');
      }

    };

    window.addEventListener('keydown',handler);

    return ()=>window.removeEventListener(
      'keydown',handler
    );

  },[]);

  function recordAudit(
    title:string,
    detail:string
  ){

    const next=[
      {
        id:uid(),
        title,detail,
        date:new Date().toISOString()
      },
      ...audit
    ].slice(0,150);

    setAudit(next);

    try{

      localStorage.setItem(
        'nexa-roles-audit-v1',
        JSON.stringify(next)
      );

    }catch{

      setNotice(tr(
        'Audit history could not be saved.',
        'ذخیره تاریخچه تغییرات ناموفق بود.'
      ));

    }

  }

  function persistRoles(next:RoleItem[]){

    try{

      localStorage.setItem(
        'nexa-roles-v1',
        JSON.stringify(next)
      );

      setRoles(next);

      return true;

    }catch{

      setNotice(tr(
        'Unable to save roles.',
        'ذخیره نقش ها ناموفق بود.'
      ));

      return false;

    }

  }

  function persistUsers(next:UserItem[]){

    try{

      localStorage.setItem(
        'nexa-users-v1',
        JSON.stringify(next)
      );

      setUsers(next);

      return true;

    }catch{

      setNotice(tr(
        'Unable to save user assignments.',
        'ذخیره نقش کاربران ناموفق بود.'
      ));

      return false;

    }

  }

  function selectRole(role:RoleItem){

    if(dirty&&!window.confirm(tr(
      'Discard unsaved permission changes?',
      'تغییرات ذخیره نشده کنار گذاشته شوند؟'
    )))return;

    setSelectedId(role.id);
    setWorking([...role.permissions]);
    setTab('permissions');
    setQuery('');
    setMenu('');

  }

  function togglePermission(
    moduleId:string,
    action:Action
  ){

    if(locked)return;

    const key=moduleId+':'+action;

    setWorking(old=>{

      if(old.includes(key)){

        if(action==='view'){

          return old.filter(
            p=>!p.startsWith(moduleId+':')
          );

        }

        return old.filter(p=>p!==key);

      }

      return Array.from(new Set([
        ...old,key,moduleId+':view'
      ]));

    });

  }

  function toggleModule(moduleId:string){

    if(locked)return;

    const keys=actions.map(
      a=>moduleId+':'+a
    );

    setWorking(old=>

      keys.every(k=>old.includes(k))
        ?old.filter(p=>!keys.includes(p))
        :Array.from(new Set([...old,...keys]))

    );

  }

  function toggleColumn(action:Action){

    if(locked)return;

    const keys=visibleModules.map(
      m=>m.id+':'+action
    );

    setWorking(old=>{

      if(keys.every(k=>old.includes(k))){

        if(action==='view'){

          return old.filter(p=>
            !visibleModules.some(
              m=>p.startsWith(m.id+':')
            )
          );

        }

        return old.filter(p=>!keys.includes(p));

      }

      return Array.from(new Set([
        ...old,
        ...keys,
        ...visibleModules.map(m=>m.id+':view')
      ]));

    });

  }

  function savePermissions(){

    if(locked||!dirty)return;

    const next=roles.map(r=>
      r.id===selected.id
        ?{
          ...r,
          permissions:[
            ...new Set(working)
          ]
        }
        :r
    );

    if(!persistRoles(next))return;

    recordAudit(
      'Permissions updated',
      selected.name+' / '+working.length+' permissions'
    );

    setNotice(tr(
      'Permissions saved successfully',
      'مجوزها با موفقیت ذخیره شدند'
    ));

  }

  function newRole(){

    setRoleName('');
    setRoleNameFa('');
    setDescription('');
    setColor(palette[0]);
    setEditingId('');
    setCopyFrom('');
    setError('');
    setMenu('');
    setModal('role-form');

  }

  function editRole(role:RoleItem){

    if(role.system)return;

    setRoleName(role.name);
    setRoleNameFa(role.nameFa);
    setDescription(role.description);
    setColor(role.color);
    setEditingId(role.id);
    setCopyFrom('');
    setError('');
    setMenu('');
    setModal('role-form');

  }

  function duplicateRole(role:RoleItem){

    newRole();

    setRoleName(role.name+' Copy');
    setRoleNameFa(
      (role.nameFa||role.name)+' - کپی'
    );

    setDescription(role.description);
    setColor(role.color);
    setCopyFrom(role.id);

  }

  function saveRole(){

    const name=roleName.trim();

    if(!name){

      setError(tr(
        'Enter a role name.',
        'نام نقش را وارد کنید.'
      ));

      return;

    }

    if(roles.some(r=>
      r.id!==editingId&&
      r.name.toLowerCase()===name.toLowerCase()
    )){

      setError(tr(
        'This role name already exists.',
        'این نام از قبل وجود دارد.'
      ));

      return;

    }

    const existing=roles.find(
      r=>r.id===editingId
    );

    if(existing?.system)return;

    if(existing&&
      existing.name!==name&&
      users.some(u=>u.role===existing.name)
    ){

      setError(tr(
        'Move assigned users to another role before renaming.',
        'پیش از تغییر نام، کاربران این نقش را به نقش دیگری منتقل کنید.'
      ));

      return;

    }

    const source=roles.find(
      r=>r.id===copyFrom
    );

    const record:RoleItem={

      id:existing?.id||uid(),

      name,

      nameFa:roleNameFa.trim(),

      description:description.trim(),

      color,

      system:false,

      permissions:[
        ...(existing?.permissions||
          source?.permissions||[])
      ]

    };

    const next=existing
      ?roles.map(r=>
        r.id===record.id?record:r
      )
      :[...roles,record];

    if(!persistRoles(next))return;

    recordAudit(
      existing?'Role updated':'Role created',
      record.name
    );

    setSelectedId(record.id);
    setWorking([...record.permissions]);
    setModal('');
    setTab('permissions');

    setNotice(tr(
      'Role saved successfully',
      'نقش با موفقیت ذخیره شد'
    ));

  }

  function requestDelete(role:RoleItem){

    if(role.system)return;

    if(users.some(u=>u.role===role.name)){

      setNotice(tr(
        'Reassign all users before deleting this role.',
        'قبل از حذف، نقش کاربران این گروه را تغییر دهید.'
      ));

      return;

    }

    setTargetId(role.id);
    setMenu('');
    setModal('delete');

  }

  function deleteRole(){

    if(!targetRole||targetRole.system)return;

    if(users.some(u=>u.role===targetRole.name))return;

    const next=roles.filter(
      r=>r.id!==targetRole.id
    );

    if(!persistRoles(next))return;

    recordAudit(
      'Role deleted',
      targetRole.name
    );

    if(selectedId===targetRole.id){

      const fallback=next.find(
        r=>r.id==='manager'
      )||next[0];

      setSelectedId(fallback.id);
      setWorking([...fallback.permissions]);

    }

    setModal('');

    setNotice(tr(
      'Role deleted',
      'نقش حذف شد'
    ));

  }

  function openAssign(){

    setAssignIds([]);
    setUserQuery('');
    setError('');
    setModal('assign');

  }

  function assignUsers(){

    if(!assignIds.length)return;

    const latest=loadUsers();

    const next=latest.map(u=>

      assignIds.includes(u.id)
        ?{...u,role:selected.name}
        :u

    );

    const administrators=next.filter(
      u=>u.role==='Administrator'
    );

    const hadAdmin=latest.some(
      u=>u.role==='Administrator'
    );

    if(hadAdmin&&!administrators.length){

      setError(tr(
        'Keep at least one administrator in the directory.',
        'حداقل یک مدیر سیستم باید باقی بماند.'
      ));

      return;

    }

    if(!persistUsers(next))return;

    recordAudit(
      'Users assigned',
      assignIds.length+' users / '+selected.name
    );

    setModal('');
    setAssignIds([]);

    setNotice(tr(
      'User roles updated',
      'نقش کاربران تغییر کرد'
    ));

  }

  function exportRoles(){

    const content=JSON.stringify({
      workspace:'Nexa / WoodNest',
      exportedAt:new Date().toISOString(),
      environment:'Local demo',
      roles
    },null,2);

    const url=URL.createObjectURL(
      new Blob([content],{
        type:'application/json;charset=utf-8'
      })
    );

    const a=document.createElement('a');

    a.href=url;
    a.download='nexa-roles-permissions.json';
    a.click();

    window.setTimeout(
      ()=>URL.revokeObjectURL(url),1000
    );

  }

  const stats=[
    {
      title:tr('Total roles','کل نقش ها'),
      value:roles.length,
      icon:Shield,
      color:'#83a7e9'
    },
    {
      title:tr('Assigned users','کاربران دارای نقش'),
      value:users.filter(u=>
        roles.some(r=>r.name===u.role)
      ).length,
      icon:Users,
      color:'#65c9a3'
    },
    {
      title:tr('Permission types','انواع مجوز'),
      value:permissionKeys.length,
      icon:KeyRound,
      color:'#d9ba7b'
    },
    {
      title:tr('Administrators','مدیران سیستم'),
      value:users.filter(
        u=>u.role==='Administrator'
      ).length,
      icon:ShieldCheck,
      color:'#b49add'
    }
  ];

  function renderUser(user:UserItem){

    return <div className="nr-member" key={user.id}>

      <span className="nr-avatar">

        {user.avatar

          ?<img src={user.avatar} alt={user.name}/>

          :user.name.split(' ')
            .slice(0,2)
            .map(s=>s[0])
            .join('')

        }

      </span>

      <div>

        <strong>{user.name}</strong>
        <small>{user.email}</small>

      </div>

      <span className="nr-member-role">

        {user.role}

      </span>

    </div>;

  }

  return <div
    className={'nr-page nr-theme-'+theme}
    dir={fa?'rtl':'ltr'}>

    <header className="nr-heading">

      <div>

        <span className="nr-eyebrow">

          <ShieldCheck size={16}/>
          NEXA / SECURITY STUDIO

        </span>

        <h1>{tr(
          'Roles & Permissions',
          'نقش ها و دسترسی ها'
        )}</h1>

        <p>{tr(
          'Manage roles and configure workspace permissions.',
          'مدیریت نقش ها و تنظیم مجوزهای محیط کاری.'
        )}</p>

      </div>

      <div className="nr-actions">

        <button className="nr-btn"
          onClick={exportRoles}>

          <Download size={16}/>
          {tr('Export roles','خروجی نقش ها')}

        </button>

        <button className="nr-primary"
          onClick={newRole}>

          <Plus size={17}/>
          {tr('Create role','ایجاد نقش')}

        </button>

      </div>

    </header>

    <div className="nr-stats">

      {stats.map(s=>{

        const Icon=s.icon;

        return <article
          className="nr-card nr-stat"
          key={s.title}>

          <div>

            <span>{s.title}</span>

            <span className="nr-stat-icon"
              style={{color:s.color}}>

              <Icon size={22}/>

            </span>

          </div>

          <strong>{s.value}</strong>

          <i style={{background:s.color}}/>

        </article>;

      })}

    </div>

    <section className="nr-card nr-security-banner">

      <div>

        <span className="nr-security-label">

          <ShieldCheck size={15}/>
          NEXA ACCESS CONTROL

        </span>

        <h2>{tr(
          'The right access for every role.',
          'دسترسی مناسب برای هر نقش'
        )}</h2>

        <p>{tr(
          'Configure least-privilege permissions for your workspace members.',
          'مجوزهای هر عضو را متناسب با مسئولیت او تنظیم کنید.'
        )}</p>

        <span className="nr-demo">

          <i/>

          {tr(
            'Local simulation - backend enforcement not connected',
            'محیط آزمایشی - بدون اعمال امنیت در بک اند'
          )}

        </span>

      </div>

      <div className="nr-security-art">

        <i/><i/><i/>

        <span>

          <ShieldCheck
            size={73}
            strokeWidth={1.15}/>

          <b><Lock size={21}/></b>

        </span>

      </div>

    </section>

    <section>

      <div className="nr-section-heading">

        <div>

          <h2>{tr('Workspace roles','نقش های محیط کاری')}</h2>

          <small>{tr(
            'Choose a role to manage its permissions.',
            'برای مدیریت مجوزها یک نقش انتخاب کنید.'
          )}</small>

        </div>

        <button className="nr-btn"
          onClick={newRole}>

          <Plus size={16}/>
          {tr('New role','نقش جدید')}

        </button>

      </div>

      <div className="nr-role-grid">

        {roles.map(role=>{

          const Icon=roleIcon(role.id);

          const members=users.filter(
            u=>u.role===role.name
          );

          return <article
            key={role.id}
            className={
              'nr-card nr-role-card '+
              (selected.id===role.id?'selected':'')
            }
            style={{
              borderColor:
                selected.id===role.id
                  ?role.color:undefined
            }}>

            <div className="nr-role-top">

              <span className="nr-role-icon"
                style={{
                  background:role.color+'19',
                  color:role.color
                }}>

                <Icon size={25}/>

              </span>

              <span className="nr-role-type">

                {role.system
                  ?tr('System','سیستمی')
                  :tr('Custom','اختصاصی')}

              </span>

              <div className="nr-menu-wrap">

                <button className="nr-icon"
                  aria-label="Role actions"
                  onClick={()=>setMenu(
                    menu===role.id?'':role.id
                  )}>

                  <MoreHorizontal size={19}/>

                </button>

                {menu===role.id&&

                  <div className="nr-dropdown">

                    <button
                      onClick={()=>selectRole(role)}>

                      <Settings size={15}/>
                      {tr('Manage','مدیریت')}

                    </button>

                    <button
                      onClick={()=>duplicateRole(role)}>

                      <Copy size={15}/>
                      {tr('Duplicate','تکثیر')}

                    </button>

                    {!role.system&&

                      <>

                        <button
                          onClick={()=>editRole(role)}>

                          <Edit3 size={15}/>
                          {tr('Edit role','ویرایش نقش')}

                        </button>

                        <button
                          className="nr-danger-text"
                          onClick={()=>requestDelete(role)}>

                          <Trash2 size={15}/>
                          {tr('Delete role','حذف نقش')}

                        </button>

                      </>

                    }

                  </div>

                }

              </div>

            </div>

            <h3>{roleTitle(role)}</h3>

            <p>{role.description||
              tr('Custom workspace role','نقش اختصاصی')}</p>

            <div className="nr-role-details">

              <div className="nr-avatar-stack">

                {members.slice(0,3).map(u=>

                  <span key={u.id}>

                    {u.avatar
                      ?<img src={u.avatar} alt={u.name}/>
                      :u.name.charAt(0)}

                  </span>

                )}

                {!members.length&&<Users size={19}/>}

              </div>

              <small>
                {members.length}
                {' '}
                {tr('members','عضو')}
              </small>

            </div>

            <div className="nr-role-meter">

              <i style={{
                background:role.color,
                width:
                  role.permissions.length/
                  permissionKeys.length*100+'%'
              }}/>

            </div>

            <div className="nr-role-count">

              {role.permissions.length}
              {' / '}
              {permissionKeys.length}
              {' '}
              {tr('permissions','مجوز')}

            </div>

            <button className="nr-role-link"
              onClick={()=>selectRole(role)}>

              {tr('Manage permissions','مدیریت دسترسی ها')}

              <ArrowUpRight size={15}/>

            </button>

          </article>;

        })}

        <button className="nr-add-card"
          onClick={newRole}>

          <span><Plus size={29}/></span>

          <strong>{tr(
            'Create custom role',
            'ایجاد نقش اختصاصی'
          )}</strong>

          <small>{tr(
            'Configure a new permission set.',
            'تعریف مجموعه دسترسی جدید.'
          )}</small>

        </button>

      </div>

    </section>

    <section className="nr-card nr-editor">

      <div className="nr-editor-header">

        <span className="nr-role-icon"
          style={{
            color:selected.color,
            background:selected.color+'19'
          }}>

          <Shield size={26}/>

        </span>

        <div>

          <h2>{roleTitle(selected)}</h2>

          <small>{selected.description}</small>

        </div>

        {locked&&

          <span className="nr-protected">

            <Lock size={14}/>
            {tr('Protected role','نقش محافظت شده')}

          </span>

        }

      </div>

      <div className="nr-tabs">

        {[
          ['permissions',tr('Permissions','دسترسی ها')],
          ['members',tr('Assigned users','کاربران')],
          ['activity',tr('Activity log','تاریخچه')]
        ].map(([id,title])=>

          <button
            key={id}
            className={tab===id?'active':''}
            onClick={()=>setTab(id)}>

            {title}

            {id==='members'&&

              <span>{assignedUsers.length}</span>

            }

          </button>

        )}

      </div>

      {tab==='permissions'&&

        <>

          <div className="nr-toolbar">

            <div className="nr-search">

              <Search size={17}/>

              <input
                value={query}
                placeholder={tr(
                  'Search modules...',
                  'جستجوی ماژول ها...'
                )}
                onChange={e=>setQuery(e.target.value)}/>

            </div>

            <button className="nr-btn"
              disabled={locked}
              onClick={()=>setWorking([
                ...permissionKeys
              ])}>

              <CheckCircle size={15}/>
              {tr('Allow all','انتخاب همه')}

            </button>

            <button className="nr-btn"
              disabled={locked}
              onClick={()=>setWorking([])}>

              <X size={15}/>
              {tr('Clear all','حذف همه مجوزها')}

            </button>

          </div>

          {locked&&

            <div className="nr-info-note">

              <ShieldCheck size={19}/>

              {tr(
                'The Administrator role has full access and cannot be modified here.',
                'نقش مدیر سیستم دارای دسترسی کامل است و از این بخش قابل تغییر نیست.'
              )}

            </div>

          }

          <div className="nr-table-scroll">

            <table>

              <thead>

                <tr>

                  <th>{tr('Module','ماژول')}</th>

                  {actions.map(a=>

                    <th key={a}>

                      <label className="nr-column-check">

                        <input
                          type="checkbox"
                          disabled={
                            locked||
                            !visibleModules.length
                          }
                          checked={
                            visibleModules.length>0&&
                            visibleModules.every(m=>
                              working.includes(
                                m.id+':'+a
                              )
                            )
                          }
                          onChange={()=>toggleColumn(a)}/>

                        {actionLabel(a)}

                      </label>

                    </th>

                  )}

                  <th>{tr('All access','همه مجوزها')}</th>

                </tr>

              </thead>

              <tbody>

                {[
                  'Business',
                  'Communication',
                  'Administration'
                ].map(group=>{

                  const list=visibleModules.filter(
                    m=>m.group===group
                  );

                  if(!list.length)return null;

                  return <GroupRows
                    key={group}
                    title={fa
                      ?({
                        Business:'مدیریت کسب و کار',
                        Communication:'ارتباطات',
                        Administration:'مدیریت سیستم'
                      }[group]||group)
                      :group}
                    items={list}
                    fa={fa}
                    working={working}
                    locked={locked}
                    togglePermission={togglePermission}
                    toggleModule={toggleModule}/>;

                })}

                {!visibleModules.length&&

                  <tr>

                    <td colSpan={6}>

                      <div className="nr-empty">

                        <Search size={30}/>

                        {tr(
                          'No matching modules',
                          'ماژولی یافت نشد'
                        )}

                      </div>

                    </td>

                  </tr>

                }

              </tbody>

            </table>

          </div>

          <div className="nr-editor-footer">

            <div>

              <span className={
                'nr-save-state '+(dirty?'dirty':'')
              }>

                <i/>

                {dirty
                  ?tr('Unsaved changes','تغییرات ذخیره نشده')
                  :tr('All changes saved','تغییرات ذخیره شده')}

              </span>

              <small>

                {working.length}
                {' '}
                {tr('permissions enabled','مجوز فعال')}

              </small>

            </div>

            <div className="nr-actions">

              <button className="nr-btn"
                disabled={!dirty||locked}
                onClick={()=>setWorking([
                  ...selected.permissions
                ])}>

                <RefreshCw size={15}/>
                {tr('Reset changes','بازنشانی')}

              </button>

              <button className="nr-primary"
                disabled={!dirty||locked}
                onClick={savePermissions}>

                <Check size={17}/>
                {tr('Save permissions','ذخیره دسترسی ها')}

              </button>

            </div>

          </div>

        </>

      }

      {tab==='members'&&

        <div className="nr-members-panel">

          <div className="nr-section-heading">

            <div>

              <h2>{tr(
                'Assigned users',
                'کاربران این نقش'
              )}</h2>

              <small>

                {assignedUsers.length}
                {' '}
                {tr('workspace members','عضو محیط کاری')}

              </small>

            </div>

            <button className="nr-primary"
              onClick={openAssign}>

              <UserPlus size={17}/>
              {tr('Assign users','اختصاص نقش به کاربران')}

            </button>

          </div>

          {assignedUsers.map(renderUser)}

          {!assignedUsers.length&&

            <div className="nr-empty">

              <Users size={39}/>

              <strong>{tr(
                'No assigned users',
                'کاربری به این نقش اختصاص داده نشده'
              )}</strong>

              <small>{tr(
                'Assign existing users from your user directory.',
                'کاربران موجود در صفحه Users را انتخاب کنید.'
              )}</small>

            </div>

          }

        </div>

      }

      {tab==='activity'&&

        <div className="nr-audit">

          {audit.map(item=>

            <div key={item.id}>

              <span className="nr-audit-icon">

                <History size={19}/>

              </span>

              <div>

                <strong>{item.title}</strong>

                <p>{item.detail}</p>

                <small>{

                  new Date(item.date)
                    .toLocaleString(
                      fa?'fa-IR':'en-US'
                    )

                }</small>

              </div>

            </div>

          )}

          {!audit.length&&

            <div className="nr-empty">

              <History size={40}/>

              {tr(
                'No changes recorded yet.',
                'هنوز تغییری ثبت نشده است.'
              )}

            </div>

          }

        </div>

      }

    </section>

    <div className="nr-bottom-grid">

      <section className="nr-card">

        <h3>{tr(
          'Permission coverage',
          'پوشش دسترسی نقش ها'
        )}</h3>

        <p>{tr(
          'Enabled permissions by role.',
          'مجوزهای فعال هر نقش.'
        )}</p>

        <div className="nr-coverage">

          {roles.map(role=>

            <div key={role.id}>

              <div>

                <span>{roleTitle(role)}</span>

                <strong>

                  {Math.round(
                    role.permissions.length/
                    permissionKeys.length*100
                  )}%

                </strong>

              </div>

              <div className="nr-role-meter">

                <i style={{
                  background:role.color,
                  width:role.permissions.length/
                    permissionKeys.length*100+'%'
                }}/>

              </div>

            </div>

          )}

        </div>

      </section>

      <section className="nr-card">

        <div className="nr-section-heading">

          <h3>{tr(
            'Recent changes',
            'آخرین تغییرات'
          )}</h3>

          <History size={18}/>

        </div>

        {audit.slice(0,4).map(item=>

          <div className="nr-recent"
            key={item.id}>

            <span className="nr-audit-icon">

              <CheckCircle size={18}/>

            </span>

            <div>

              <strong>{item.title}</strong>
              <small>{item.detail}</small>

            </div>

          </div>

        )}

        {!audit.length&&

          <div className="nr-empty">

            <ShieldCheck size={38}/>

            {tr(
              'Your access changes will appear here.',
              'تغییرات دسترسی در این بخش نمایش داده می شوند.'
            )}

          </div>

        }

        <button className="nr-btn nr-full"
          onClick={()=>{

            setTab('activity');

            document.querySelector('.nr-editor')
              ?.scrollIntoView({
                behavior:'smooth'
              });

          }}>

          {tr('View activity log','مشاهده تاریخچه')}
          <ArrowUpRight size={15}/>

        </button>

      </section>

    </div>

    {modal&&

      <div className="nr-overlay"
        onClick={()=>setModal('')}>

        <section className="nr-modal"
          role="dialog"
          aria-modal="true"
          aria-label={modal}
          onClick={e=>e.stopPropagation()}>

          <button className="nr-icon nr-close"
            aria-label="Close"
            onClick={()=>setModal('')}>

            <X size={20}/>

          </button>

          {modal==='role-form'&&

            <form onSubmit={e=>{

              e.preventDefault();
              saveRole();

            }}>

              <span className="nr-modal-symbol">

                <Shield size={29}/>

              </span>

              <h2>{editingId
                ?tr('Edit role','ویرایش نقش')
                :tr('Create role','ایجاد نقش')}</h2>

              <label className="nr-label">

                {tr('Role name','نام نقش')}

                <input
                  autoFocus
                  required
                  value={roleName}
                  placeholder="Operations Supervisor"
                  onChange={e=>setRoleName(
                    e.target.value
                  )}/>

              </label>

              <label className="nr-label">

                {tr('Persian name','نام فارسی')}

                <input
                  value={roleNameFa}
                  onChange={e=>setRoleNameFa(
                    e.target.value
                  )}/>

              </label>

              <label className="nr-label">

                {tr('Description','توضیحات')}

                <textarea rows={3}
                  value={description}
                  onChange={e=>setDescription(
                    e.target.value
                  )}/>

              </label>

              {!editingId&&

                <label className="nr-label">

                  {tr(
                    'Copy permissions from',
                    'کپی دسترسی از نقش'
                  )}

                  <select value={copyFrom}
                    onChange={e=>setCopyFrom(
                      e.target.value
                    )}>

                    <option value="">

                      {tr(
                        'Empty permissions',
                        'بدون مجوز اولیه'
                      )}

                    </option>

                    {roles.map(r=>

                      <option
                        key={r.id}
                        value={r.id}>

                        {roleTitle(r)}

                      </option>

                    )}

                  </select>

                </label>

              }

              <div className="nr-label">

                {tr('Role color','رنگ نقش')}

                <div className="nr-colors">

                  {palette.map(c=>

                    <button
                      key={c}
                      type="button"
                      aria-label={'Color '+c}
                      aria-pressed={color===c}
                      style={{background:c}}
                      onClick={()=>setColor(c)}>

                      {color===c&&<Check size={18}/>}

                    </button>

                  )}

                </div>

              </div>

              {error&&

                <div className="nr-error">

                  <AlertTriangle size={16}/>
                  {error}

                </div>

              }

              <div className="nr-modal-actions">

                <button
                  type="button"
                  className="nr-btn"
                  onClick={()=>setModal('')}>

                  {tr('Cancel','انصراف')}

                </button>

                <button
                  type="submit"
                  className="nr-primary">

                  <Check size={17}/>
                  {tr('Save role','ذخیره نقش')}

                </button>

              </div>

            </form>

          }

          {modal==='assign'&&

            <div>

              <span className="nr-modal-symbol">

                <UserPlus size={28}/>

              </span>

              <h2>{tr(
                'Assign users',
                'اختصاص نقش به کاربران'
              )}</h2>

              <p>

                {tr('Target role','نقش مقصد')}:
                {' '}
                <strong>{roleTitle(selected)}</strong>

              </p>

              <div className="nr-search">

                <Search size={17}/>

                <input
                  value={userQuery}
                  placeholder={tr(
                    'Search users...',
                    'جستجوی کاربران...'
                  )}
                  onChange={e=>setUserQuery(
                    e.target.value
                  )}/>

              </div>

              <div className="nr-assign-list">

                {users.filter(u=>

                  u.role!==selected.name&&
                  (u.name+' '+u.email)
                    .toLowerCase()
                    .includes(
                      userQuery.toLowerCase()
                    )

                ).map(u=>

                  <label key={u.id}>

                    <input
                      type="checkbox"
                      checked={assignIds.includes(u.id)}
                      onChange={()=>setAssignIds(old=>

                        old.includes(u.id)
                          ?old.filter(id=>id!==u.id)
                          :[...old,u.id]

                      )}/>

                    {renderUser(u)}

                  </label>

                )}

                {!users.length&&

                  <div className="nr-empty">

                    {tr(
                      'Open Users first to initialize your user directory.',
                      'ابتدا وارد صفحه Users شوید تا فهرست کاربران ایجاد شود.'
                    )}

                  </div>

                }

              </div>

              {error&&

                <div className="nr-error">

                  <AlertTriangle size={16}/>
                  {error}

                </div>

              }

              <div className="nr-modal-actions">

                <button className="nr-btn"
                  onClick={()=>setModal('')}>

                  {tr('Cancel','انصراف')}

                </button>

                <button className="nr-primary"
                  disabled={!assignIds.length}
                  onClick={assignUsers}>

                  <UserPlus size={17}/>

                  {tr('Assign','اختصاص نقش')}
                  {' '}
                  ({assignIds.length})

                </button>

              </div>

            </div>

          }

          {modal==='delete'&&targetRole&&

            <div className="nr-delete-dialog">

              <span className="nr-warning">

                <AlertTriangle size={35}/>

              </span>

              <h2>{tr(
                'Delete this role?',
                'این نقش حذف شود؟'
              )}</h2>

              <strong>{roleTitle(targetRole)}</strong>

              <p>{tr(
                'This custom role and its permissions will be removed.',
                'این نقش اختصاصی و مجوزهای آن حذف خواهند شد.'
              )}</p>

              <div className="nr-modal-actions">

                <button className="nr-btn"
                  onClick={()=>setModal('')}>

                  {tr('Cancel','انصراف')}

                </button>

                <button className="nr-danger"
                  onClick={deleteRole}>

                  <Trash2 size={16}/>
                  {tr('Delete role','حذف نقش')}

                </button>

              </div>

            </div>

          }

        </section>

      </div>

    }

    {notice&&

      <div className="nr-toast" role="status">

        <ShieldCheck size={19}/>

        <span>{notice}</span>

        <button className="nr-icon"
          aria-label="Dismiss"
          onClick={()=>setNotice('')}>

          <X size={15}/>

        </button>

      </div>

    }

  </div>;

}

function GroupRows({
  title,items,fa,working,locked,
  togglePermission,toggleModule
}:{
  title:string;
  items:typeof modules;
  fa:boolean;
  working:string[];
  locked:boolean;
  togglePermission:(id:string,a:Action)=>void;
  toggleModule:(id:string)=>void;
}){

  return <>

    <tr className="nr-group-row">

      <td colSpan={6}>{title}</td>

    </tr>

    {items.map(m=>{

      const Icon=m.icon;

      const all=actions.every(
        a=>working.includes(m.id+':'+a)
      );

      return <tr key={m.id}>

        <td>

          <div className="nr-module">

            <span><Icon size={18}/></span>

            <strong>{fa?m.fa:m.en}</strong>

          </div>

        </td>

        {actions.map(a=>

          <td key={a}>

            <input
              type="checkbox"
              aria-label={m.en+' '+a}
              disabled={locked}
              checked={working.includes(
                m.id+':'+a
              )}
              onChange={()=>togglePermission(m.id,a)}/>

          </td>

        )}

        <td>

          <button
            className={'nr-switch '+(all?'on':'')}
            role="switch"
            aria-label={m.en+' all permissions'}
            aria-checked={all}
            disabled={locked}
            onClick={()=>toggleModule(m.id)}>

            <i/>

          </button>

        </td>

      </tr>;

    })}

  </>;

}
