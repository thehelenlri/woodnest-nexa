import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck, Users, UserPlus, User,
  Search, Plus, Pencil, Trash2,
  Check, X, ArrowLeft, Save,
  LayoutDashboard, Wallet, Truck,
  Briefcase, Megaphone, BarChart3,
  CreditCard, ShoppingCart, Package,
  Mail, MessageSquare, CalendarDays,
  Settings, Lock, Globe, Info,
  ChevronRight, KeyRound, FolderKanban
} from 'lucide-react';

import './modern-roles.css';

type Action = 'create' | 'read' | 'update' | 'delete';
type Permissions = Record<string, Record<Action, boolean>>;
type Role = 'administrator' | 'manager' | 'editor' | 'viewer' | 'custom';

type Member = {
  id: string;
  name: string;
  email: string;
  role: Role;
  permissions: Permissions;
};

const actions: Action[] = [
  'create', 'read', 'update', 'delete'
];

const modules = [
  {id:'sales',en:'Sales Dashboard',fa:'داشبورد فروش',icon:LayoutDashboard},
  {id:'finance',en:'Finance',fa:'امور مالی',icon:Wallet},
  {id:'logistics',en:'Logistics',fa:'حمل و نقل',icon:Truck},
  {id:'productivity',en:'Productivity',fa:'بهره‌وری',icon:Briefcase},
  {id:'campaign',en:'Campaign',fa:'کمپین‌ها',icon:Megaphone},
  {id:'analytics',en:'Analytics',fa:'تحلیل داده',icon:BarChart3},
  {id:'payments',en:'Payments',fa:'پرداخت‌ها',icon:CreditCard},
  {id:'ecommerce',en:'eCommerce',fa:'فروشگاه',icon:ShoppingCart},
  {id:'orders',en:'Orders',fa:'سفارش‌ها',icon:Package},
  {id:'mail',en:'Mail',fa:'ایمیل',icon:Mail},
  {id:'chat',en:'Chat',fa:'گفتگوها',icon:MessageSquare},
  {id:'kanban',en:'Kanban',fa:'برد وظایف',icon:FolderKanban},
  {id:'calendar',en:'Calendar',fa:'تقویم',icon:CalendarDays},
  {id:'contact',en:'Contact',fa:'مخاطبین',icon:User},
  {id:'users',en:'Users',fa:'کاربران',icon:Users},
  {id:'roles',en:'Roles & Permissions',fa:'نقش‌ها و دسترسی‌ها',icon:ShieldCheck},
  {id:'property',en:'PropXYZ',fa:'املاک',icon:Globe},
  {id:'landing',en:'Landing Page',fa:'صفحه معرفی',icon:Globe},
  {id:'settings',en:'User Settings',fa:'تنظیمات کاربری',icon:Settings},
  {id:'profile',en:'User Profile',fa:'پروفایل کاربری',icon:User},
  {id:'pricing',en:'Pricing',fa:'تعرفه‌ها',icon:CreditCard},
  {id:'faq',en:'FAQ',fa:'سوالات متداول',icon:Info}
];

const roleNames:Record<Role,[string,string]> = {
  administrator:['Administrator','مدیر سیستم'],
  manager:['Manager','مدیر'],
  editor:['Editor','ویرایشگر'],
  viewer:['Viewer','مشاهده‌کننده'],
  custom:['Custom role','دسترسی اختصاصی']
};

const actionNames:Record<Action,[string,string]> = {
  create:['Create','ایجاد'],
  read:['Read','مشاهده'],
  update:['Update','ویرایش'],
  delete:['Delete','حذف']
};

function createPermissions(role:Role):Permissions {
  return Object.fromEntries(
    modules.map(module=>{

      const sensitive = [
        'roles','users','settings'
      ].includes(module.id);

      const admin=role==='administrator';
      const manager=role==='manager'&&!sensitive;
      const editor=role==='editor'&&!sensitive;

      return [
        module.id,
        {
          create:admin||manager||editor,
          read:role!=='custom',
          update:admin||manager||editor,
          delete:admin||manager
        }
      ];
    })
  );
}

const initialMembers:Member[] = [
  {
    id:'demo-1',
    name:'Alex Morgan',
    email:'admin@nexa.local',
    role:'administrator',
    permissions:createPermissions('administrator')
  },
  {
    id:'demo-2',
    name:'Sarah Johnson',
    email:'sarah@example.com',
    role:'manager',
    permissions:createPermissions('manager')
  },
  {
    id:'demo-3',
    name:'Emma Wilson',
    email:'emma@example.com',
    role:'editor',
    permissions:createPermissions('editor')
  },
  {
    id:'demo-4',
    name:'Daniel Miller',
    email:'daniel@example.com',
    role:'viewer',
    permissions:createPermissions('viewer')
  }
];

function readMembers():Member[] {
  try {
    const stored=localStorage.getItem(
      'nexa-modern-roles'
    );

    const parsed=stored?JSON.parse(stored):null;

    return Array.isArray(parsed)
      ?parsed
      :initialMembers;
  } catch {
    return initialMembers;
  }
}

function Checkbox({
  checked,
  mixed=false,
  disabled=false,
  label,
  onChange
}:{
  checked:boolean;
  mixed?:boolean;
  disabled?:boolean;
  label:string;
  onChange:()=>void;
}) {

  const ref=useRef<HTMLInputElement>(null);

  useEffect(()=>{
    if(ref.current){
      ref.current.indeterminate=mixed;
    }
  },[mixed]);

  return (
    <label className="rp-checkbox"
      title={label}>
      <input
        ref={ref}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={label}
        onChange={onChange}
      />
    </label>
  );
}

export default function ModernRoles({
  fa
}:{
  fa:boolean
}) {

  const [members,setMembers]=useState<Member[]>(readMembers);
  const [draft,setDraft]=useState<Member|null>(null);
  const [search,setSearch]=useState('');
  const [moduleSearch,setModuleSearch]=useState('');
  const [filter,setFilter]=useState('');
  const [notice,setNotice]=useState('');
  const [error,setError]=useState('');
  const [deleting,setDeleting]=useState<Member|null>(null);
  const [discard,setDiscard]=useState(false);

  const tr=(en:string,per:string)=>fa?per:en;

  useEffect(()=>{
    if(!notice)return;

    const timer=setTimeout(()=>setNotice(''),3500);

    return ()=>clearTimeout(timer);
  },[notice]);

  useEffect(()=>{
    function handleKey(e:KeyboardEvent){
      if(e.key==='Escape'){
        setDeleting(null);
        setDiscard(false);
      }
    }

    window.addEventListener('keydown',handleKey);

    return ()=>window.removeEventListener(
      'keydown',handleKey
    );
  },[]);

  function persist(next:Member[]){
    try{
      localStorage.setItem(
        'nexa-modern-roles',
        JSON.stringify(next)
      );

      setMembers(next);
      return true;
    }catch{
      setError(tr(
        'Unable to save data.',
        'ذخیره اطلاعات ناموفق بود.'
      ));
      return false;
    }
  }

  function newMember(){

    setError('');
    setModuleSearch('');

    setDraft({
      id:crypto.randomUUID(),
      name:'',
      email:'',
      role:'viewer',
      permissions:createPermissions('viewer')
    });
  }

  function editMember(member:Member){

    setError('');
    setModuleSearch('');

    setDraft(
      JSON.parse(JSON.stringify(member)) as Member
    );
  }

  function selectRole(role:Role){

    setDraft(old=>old?{
      ...old,
      role,
      permissions:role==='custom'
        ?old.permissions
        :createPermissions(role)
    }:null);
  }

  function setPermission(
    moduleId:string,
    action:Action
  ){

    setDraft(old=>{
      if(!old)return old;

      const current=old.permissions[moduleId]
        ||createPermissions('custom')[moduleId];

      const next={
        ...current,
        [action]:!current[action]
      };

      if(action==='read'&&!next.read){
        next.create=false;
        next.update=false;
        next.delete=false;
      }

      if(action!=='read'&&next[action]){
        next.read=true;
      }

      return {
        ...old,
        role:'custom',
        permissions:{
          ...old.permissions,
          [moduleId]:next
        }
      };
    });
  }

  function setModule(moduleId:string){

    setDraft(old=>{
      if(!old)return old;

      const current=old.permissions[moduleId];
      const enabled=actions.every(a=>current?.[a]);

      return {
        ...old,
        role:'custom',
        permissions:{
          ...old.permissions,
          [moduleId]:{
            create:!enabled,
            read:!enabled,
            update:!enabled,
            delete:!enabled
          }
        }
      };
    });
  }

  const visibleModules=modules.filter(module=>
    (module.en+' '+module.fa)
      .toLowerCase()
      .includes(moduleSearch.toLowerCase())
  );

  function setColumn(action:Action){

    setDraft(old=>{
      if(!old)return old;

      const allEnabled=visibleModules.every(
        m=>old.permissions[m.id]?.[action]
      );

      const permissions=JSON.parse(
        JSON.stringify(old.permissions)
      ) as Permissions;

      visibleModules.forEach(m=>{

        const next=permissions[m.id];

        next[action]=!allEnabled;

        if(action==='read'&&!next.read){
          next.create=false;
          next.update=false;
          next.delete=false;
        }

        if(action!=='read'&&next[action]){
          next.read=true;
        }
      });

      return {
        ...old,
        role:'custom',
        permissions
      };
    });
  }

  function selectAll(){

    setDraft(old=>{
      if(!old)return old;

      const allEnabled=visibleModules.every(
        m=>actions.every(
          a=>old.permissions[m.id]?.[a]
        )
      );

      const permissions={...old.permissions};

      visibleModules.forEach(m=>{
        permissions[m.id]={
          create:!allEnabled,
          read:!allEnabled,
          update:!allEnabled,
          delete:!allEnabled
        };
      });

      return {
        ...old,
        role:'custom',
        permissions
      };
    });
  }

  function saveMember(){

    if(!draft)return;

    setError('');

    if(!draft.name.trim()){
      setError(tr(
        'Full name is required.',
        'نام کامل الزامی است.'
      ));
      return;
    }

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      draft.email.trim()
    )){
      setError(tr(
        'Enter a valid email address.',
        'آدرس ایمیل معتبر وارد کنید.'
      ));
      return;
    }

    if(members.some(m=>
      m.id!==draft.id &&
      m.email.toLowerCase()===draft.email.trim().toLowerCase()
    )){
      setError(tr(
        'This email already exists.',
        'این ایمیل قبلاً ثبت شده است.'
      ));
      return;
    }

    const saved={
      ...draft,
      name:draft.name.trim(),
      email:draft.email.trim()
    };

    const next=members.some(m=>m.id===draft.id)
      ?members.map(m=>m.id===draft.id?saved:m)
      :[...members,saved];

    if(persist(next)){
      setDraft(null);

      setNotice(tr(
        'User and permissions saved.',
        'کاربر و دسترسی‌ها ذخیره شدند.'
      ));
    }
  }

  const visibleMembers=members.filter(m=>
    (!filter||m.role===filter)&&
    (m.name+' '+m.email)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function permissionCount(member:Member){
    return modules.reduce(
      (total,m)=>total+actions.filter(
        a=>member.permissions[m.id]?.[a]
      ).length,0
    );
  }

  const enabledCount=draft
    ?permissionCount(draft)
    :0;

  return (
    <div className="rp-page" dir={fa?'rtl':'ltr'}>

      <div className="rp-breadcrumb">
        <Settings size={15}/>
        {tr('Settings','تنظیمات')}
        <ChevronRight size={13}/>
        <strong>
          {tr('Roles & Permissions','نقش‌ها و دسترسی‌ها')}
        </strong>
        {draft&&<>
          <ChevronRight size={13}/>
          {tr('User access','دسترسی کاربر')}
        </>}
      </div>

      <header className="rp-header">
        <div>
          <h1>
            {draft
              ?members.some(m=>m.id===draft.id)
                ?tr('Edit user','ویرایش کاربر')
                :tr('Add user','افزودن کاربر')
              :tr('Roles & Permissions','نقش‌ها و دسترسی‌ها')}
          </h1>

          <p>{tr(
            'Manage team members and their workspace access.',
            'کاربران تیم و سطح دسترسی آن‌ها را مدیریت کنید.'
          )}</p>
        </div>

        {!draft&&
          <button
            className="rp-btn rp-primary"
            onClick={newMember}>
            <UserPlus size={17}/>
            {tr('Add user','افزودن کاربر')}
          </button>
        }
      </header>

      <div className="rp-info-banner">
        <Info size={17}/>
        {tr(
          'Demo access management. Permissions are stored locally and are not enforced by the server.',
          'مدیریت آزمایشی دسترسی‌ها؛ اطلاعات در مرورگر ذخیره می‌شوند و هنوز در سمت سرور اعمال نمی‌شوند.'
        )}
      </div>

      {!draft&&<>

        <div className="rp-stats">

          {[
            [members.length,'Total users','کل کاربران',Users],
            [members.filter(m=>m.role==='administrator').length,'Administrators','مدیران سیستم',ShieldCheck],
            [members.filter(m=>m.role==='custom').length,'Custom access','دسترسی اختصاصی',KeyRound],
            [modules.length,'Modules','ماژول‌ها',LayoutDashboard]
          ].map(([value,en,per,Icon],i)=>{

            const StatIcon=Icon as typeof Users;

            return (
              <div className="rp-card rp-stat" key={i}>
                <div className="rp-stat-icon">
                  <StatIcon size={19}/>
                </div>
                <span>{tr(String(en),String(per))}</span>
                <strong>{String(value)}</strong>
              </div>
            );
          })}

        </div>

        <section className="rp-card rp-users-card">

          <div className="rp-section-heading">
            <div>
              <h2>{tr('Team members','اعضای تیم')}</h2>
              <p>{tr(
                'Manage user roles and module permissions.',
                'مدیریت نقش کاربران و دسترسی ماژول‌ها.'
              )}</p>
            </div>

            <span className="rp-count">
              {members.length} {tr('users','کاربر')}
            </span>
          </div>

          <div className="rp-toolbar">

            <label className="rp-search">
              <Search size={16}/>
              <input
                value={search}
                onChange={e=>setSearch(e.target.value)}
                placeholder={tr('Search users...','جستجوی کاربران...')}
              />
            </label>

            <select value={filter}
              onChange={e=>setFilter(e.target.value)}>
              <option value="">
                {tr('All roles','تمام نقش‌ها')}
              </option>
              {Object.entries(roleNames).map(([key,name])=>
                <option key={key} value={key}>
                  {name[fa?1:0]}
                </option>
              )}
            </select>

          </div>

          <div className="rp-table-wrap">

            <table className="rp-users-table">

              <thead>
                <tr>
                  <th>{tr('User','کاربر')}</th>
                  <th>{tr('Role','نقش')}</th>
                  <th>{tr('Permissions','دسترسی‌ها')}</th>
                  <th>{tr('Actions','عملیات')}</th>
                </tr>
              </thead>

              <tbody>

                {visibleMembers.map(member=>(
                  <tr key={member.id}>

                    <td>
                      <div className="rp-person">

                        <div className={
                          'rp-avatar '+member.role
                        }>
                          {member.name.slice(0,1).toUpperCase()}
                        </div>

                        <div>
                          <strong>{member.name}</strong>
                          <small>{member.email}</small>
                        </div>

                      </div>
                    </td>

                    <td>
                      <span className={
                        'rp-role '+member.role
                      }>
                        {roleNames[member.role][fa?1:0]}
                      </span>
                    </td>

                    <td>
                      <div className="rp-permission-count">
                        <span>
                          {permissionCount(member)}/{modules.length*4}
                        </span>
                        <div className="rp-progress">
                          <i style={{
                            width:(
                              permissionCount(member)/
                              (modules.length*4)*100
                            )+'%'
                          }}/>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="rp-actions">

                        <button className="rp-icon-btn"
                          aria-label={tr('Edit user','ویرایش کاربر')}
                          onClick={()=>editMember(member)}>
                          <Pencil size={15}/>
                        </button>

                        <button className="rp-icon-btn danger"
                          aria-label={tr('Delete user','حذف کاربر')}
                          onClick={()=>setDeleting(member)}>
                          <Trash2 size={15}/>
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>

            {!visibleMembers.length&&
              <div className="rp-empty">
                <Users size={30}/>
                <p>{tr('No users found','کاربری یافت نشد')}</p>
              </div>
            }

          </div>

        </section>

      </>}

      {draft&&

        <form className="rp-card rp-form"
          onSubmit={e=>{
            e.preventDefault();
            saveMember();
          }}>

          <div className="rp-section-heading">
            <div>
              <h2>{tr('General information','اطلاعات عمومی')}</h2>
              <p>{tr(
                'Enter the member account details.',
                'اطلاعات حساب کاربر را وارد کنید.'
              )}</p>
            </div>
            <User size={20}/>
          </div>

          <div className="rp-fields">

            <label>
              {tr('Full name','نام کامل')} <b>*</b>
              <input
                required
                value={draft.name}
                placeholder={tr('Enter full name','نام کامل را وارد کنید')}
                onChange={e=>setDraft(old=>old?{
                  ...old,name:e.target.value
                }:null)}
              />
            </label>

            <label>
              {tr('Email address','آدرس ایمیل')} <b>*</b>
              <input
                required
                type="email"
                dir="ltr"
                value={draft.email}
                placeholder="name@example.com"
                onChange={e=>setDraft(old=>old?{
                  ...old,email:e.target.value
                }:null)}
              />
            </label>

          </div>

          <div className="rp-divider"/>

          <div className="rp-section-heading">

            <div>
              <h2>{tr('Role & access','نقش و سطح دسترسی')}</h2>
              <p>{tr(
                'Choose a preset role or customize module permissions.',
                'یک نقش پیش‌فرض انتخاب کنید یا دسترسی‌ها را شخصی‌سازی کنید.'
              )}</p>
            </div>

            <ShieldCheck size={21}/>

          </div>

          <div className="rp-role-tabs">

            <button type="button"
              className={draft.role!=='custom'?'active':''}
              onClick={()=>selectRole('viewer')}>
              {tr('Default role','نقش پیش‌فرض')}
            </button>

            <button type="button"
              className={draft.role==='custom'?'active':''}
              onClick={()=>selectRole('custom')}>
              {tr('Custom role','نقش اختصاصی')}
            </button>

          </div>

          {draft.role!=='custom'&&

            <div className="rp-role-options">

              {(['administrator','manager','editor','viewer'] as Role[])
                .map(role=>

                  <button
                    type="button"
                    key={role}
                    className={
                      'rp-role-option '+
                      (draft.role===role?'selected':'')
                    }
                    onClick={()=>selectRole(role)}>

                    <ShieldCheck size={20}/>

                    <strong>
                      {roleNames[role][fa?1:0]}
                    </strong>

                    {draft.role===role&&
                      <Check size={15}/>
                    }

                  </button>
                )}

            </div>
          }

          <div className="rp-permission-toolbar">

            <label className="rp-search">
              <Search size={16}/>
              <input
                placeholder={tr('Search modules...','جستجوی ماژول‌ها...')}
                value={moduleSearch}
                onChange={e=>setModuleSearch(e.target.value)}
              />
            </label>

            <span className="rp-count">
              {enabledCount} / {modules.length*4}
              {' '}
              {tr('permissions enabled','دسترسی فعال')}
            </span>

          </div>

          <div className="rp-table-wrap rp-matrix-wrap">

            <table className="rp-matrix">

              <thead>
                <tr>

                  <th>
                    <div className="rp-cell">

                      <Checkbox
                        label={tr('Select all visible permissions','انتخاب همه دسترسی‌های قابل مشاهده')}
                        disabled={!visibleModules.length}
                        checked={
                          visibleModules.length>0&&
                          visibleModules.every(m=>
                            actions.every(
                              a=>draft.permissions[m.id]?.[a]
                            )
                          )
                        }
                        mixed={
                          visibleModules.some(m=>
                            actions.some(
                              a=>draft.permissions[m.id]?.[a]
                            )
                          )&&
                          !visibleModules.every(m=>
                            actions.every(
                              a=>draft.permissions[m.id]?.[a]
                            )
                          )
                        }
                        onChange={selectAll}
                      />

                      {tr('Module','ماژول')}

                    </div>
                  </th>

                  {actions.map(action=>{

                    const count=visibleModules.filter(
                      m=>draft.permissions[m.id]?.[action]
                    ).length;

                    return (
                      <th key={action}>

                        <div className="rp-cell">

                          <Checkbox
                            label={actionNames[action][fa?1:0]}
                            disabled={!visibleModules.length}
                            checked={
                              visibleModules.length>0&&
                              count===visibleModules.length
                            }
                            mixed={
                              count>0&&
                              count<visibleModules.length
                            }
                            onChange={()=>setColumn(action)}
                          />

                          {actionNames[action][fa?1:0]}

                        </div>

                      </th>
                    );
                  })}

                </tr>
              </thead>

              <tbody>

                {visibleModules.map(module=>{

                  const Icon=module.icon;
                  const permissions=draft.permissions[module.id];

                  const count=actions.filter(
                    a=>permissions?.[a]
                  ).length;

                  return (
                    <tr key={module.id}>

                      <td>
                        <div className="rp-cell">

                          <Checkbox
                            label={module[fa?'fa':'en']}
                            checked={count===4}
                            mixed={count>0&&count<4}
                            onChange={()=>setModule(module.id)}
                          />

                          <Icon size={16}
                            className="rp-module-icon"/>

                          <span>
                            {fa?module.fa:module.en}
                          </span>

                        </div>
                      </td>

                      {actions.map(action=>(
                        <td key={action}>

                          <Checkbox
                            label={
                              module[fa?'fa':'en']+' - '+
                              actionNames[action][fa?1:0]
                            }
                            checked={Boolean(
                              permissions?.[action]
                            )}
                            onChange={()=>setPermission(
                              module.id,action
                            )}
                          />

                        </td>
                      ))}

                    </tr>
                  );
                })}

              </tbody>

            </table>

            {!visibleModules.length&&
              <div className="rp-empty">
                {tr('No modules found','ماژولی یافت نشد')}
              </div>
            }

          </div>

          <div className="rp-matrix-note">
            <Lock size={14}/>
            {tr(
              'Create, Update and Delete automatically enable Read access.',
              'فعال کردن ایجاد، ویرایش یا حذف، دسترسی مشاهده را نیز فعال می‌کند.'
            )}
          </div>

          {error&&
            <p role="alert" className="rp-error">
              {error}
            </p>
          }

          <footer className="rp-form-footer">

            <button
              type="button"
              className="rp-btn rp-back"
              onClick={()=>setDiscard(true)}>
              <ArrowLeft size={16}/>
              {tr('Back','بازگشت')}
            </button>

            <div className="rp-actions">

              <button type="button" className="rp-btn"
                onClick={()=>setDiscard(true)}>
                {tr('Cancel','انصراف')}
              </button>

              <button type="submit"
                className="rp-btn rp-primary">
                <Save size={16}/>
                {tr('Save user','ذخیره کاربر')}
              </button>

            </div>

          </footer>

        </form>
      }

      {!draft&&error&&
        <p className="rp-error" role="alert">{error}</p>
      }

      {notice&&
        <div className="rp-toast" role="status">
          <Check size={18}/>
          {notice}
          <button onClick={()=>setNotice('')}
            aria-label={tr('Close','بستن')}>
            <X size={16}/>
          </button>
        </div>
      }

      {(deleting||discard)&&

        <div className="rp-overlay">

          <section className="rp-modal"
            role="alertdialog"
            aria-modal="true"
            aria-label={tr('Warning','هشدار')}>

            <div className="rp-warning">!</div>

            <h2>{tr('Warning','هشدار')}</h2>

            <p>{deleting
              ?tr(
                'Are you sure you want to delete this user?',
                'آیا از حذف این کاربر مطمئن هستید؟'
              )
              :tr(
                'Discard unsaved changes?',
                'تغییرات ذخیره‌نشده کنار گذاشته شوند؟'
              )}
            </p>

            {deleting&&<strong>{deleting.name}</strong>}

            <div className="rp-actions">

              <button className="rp-btn"
                autoFocus
                onClick={()=>{
                  setDeleting(null);
                  setDiscard(false);
                }}>
                {tr('Cancel','انصراف')}
              </button>

              <button className="rp-btn rp-danger"
                onClick={()=>{

                  if(deleting){

                    if(!persist(
                      members.filter(
                        m=>m.id!==deleting.id
                      )
                    )){
                      return;
                    }

                    setNotice(tr(
                      'User deleted.',
                      'کاربر حذف شد.'
                    ));

                    setDeleting(null);

                  }else{

                    setDraft(null);
                    setDiscard(false);
                    setError('');

                  }
                }}>
                {deleting
                  ?tr('Delete','حذف')
                  :tr('Discard','صرف‌نظر')}
              </button>

            </div>

          </section>

        </div>
      }

    </div>
  );
}
