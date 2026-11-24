import AdminRoles from './admin/AdminRoles';
import AdminUsers from './admin/AdminUsers';
import AdminCalendar from './admin/AdminCalendar';
import AdminChat from './admin/AdminChat';
import AdminMail from './admin/AdminMail';
import AdminPayments from './admin/AdminPayments';
import AdminAnalytics from './admin/AdminAnalytics';
import AdminCampaign from './admin/AdminCampaign';
import AdminProductivity from './admin/AdminProductivity';
import AdminLogistics from './admin/AdminLogistics';
import AdminFinanceScene from './admin/AdminFinanceScene';
import WoodNest from './WoodNest';

﻿import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './style.css';
import './extra-pages.css';
import ExtraPages from './ExtraPages';
import '@fontsource/vazirmatn/400.css';

import {
  Search,
  Bell,
  Settings,
  Moon,
  Sun,
  ChevronRight,
  Wallet,
  BarChart3,
  Truck,
  Briefcase,
  Megaphone,
  PieChart,
  CreditCard,
  ShoppingCart,
  Mail,
  MessageSquare,
  KanbanSquare,
  CalendarDays,
  Contact,
  Users,
  ShieldCheck,
  ExternalLink,
  Globe,
  UserCircle2,
  CircleDollarSign,
  TrendingUp,
  MoreVertical,
  Star,
  Sparkles
} from 'lucide-react';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart as RPieChart,
  Pie,
  Cell
} from 'recharts';

type ThemeMode = 'dark' | 'light';

const statCards = [
  {
    title: 'Sales',
    subtitle: 'Total Profit',
    value: '$88.5k',
    delta: '-18%',
    type: 'bars'
  },
  {
    title: 'Order',
    subtitle: 'Last week',
    value: '124K',
    delta: '+12.6%',
    type: 'bars-blue'
  },
  {
    title: 'Profit',
    subtitle: 'Last Month',
    value: '624K',
    delta: '+12.6%',
    type: 'line'
  },
  {
    title: 'User reach',
    subtitle: 'Last week',
    value: '32K',
    delta: '+12%',
    type: 'donut'
  },
  {
    title: 'Total Income',
    subtitle: 'Last week',
    value: '$4,673',
    delta: '+25.2%',
    type: 'icon-green'
  },
  {
    title: 'Total Expense',
    subtitle: 'Last month',
    value: '$1.28K',
    delta: '-12.2%',
    type: 'icon-blue'
  }
] as const;

const transactionData = [
  { name: 'Jan', value: 38 },
  { name: 'Feb', value: 52 },
  { name: 'Mar', value: 32 },
  { name: 'Apr', value: 12 },
  { name: 'May', value: 35 },
  { name: 'Jun', value: 28 },
  { name: 'Jul', value: 33 },
  { name: 'Aug', value: 25 }
];

const salesTrend = [
  { name: '12:00', store: 12 },
  { name: '13:00', store: 12 },
  { name: '14:00', store: 18 },
  { name: '15:00', store: 18 },
  { name: '16:00', store: 14 },
  { name: '17:00', store: 14 },
  { name: '18:00', store: 20 },
  { name: '19:00', store: 20 },
  { name: '20:00', store: 26 }
];

const donutData = [
  { name: 'Visitors', value: 500 },
  { name: 'Others', value: 500 }
];

const menuGroups = [
  {
    title: 'DASHBOARD',
    items: [
      { icon: TrendingUp, label: 'Sales', active: true },
      { icon: Wallet, label: 'Finance' },
      { icon: Truck, label: 'Logistics' },
      { icon: Briefcase, label: 'Productivity' },
      { icon: Megaphone, label: 'Campaign' },
      { icon: PieChart, label: 'Analytics' },
      { icon: CreditCard, label: 'Payments' },
    ]
  },
  {
    title: 'APPS',
    items: [
      { icon: Mail, label: 'Mail' },
      { icon: MessageSquare, label: 'Chat' },
      { icon: CalendarDays, label: 'Calendar' },
      { icon: Users, label: 'Users', hasArrow: true },
      { icon: ShieldCheck, label: 'Roles & Permissions', hasArrow: true },
    ]
  },
  {
    title: 'PAGES',
    items: [
      { icon: ExternalLink, label: 'Landing Page', external: true },
      { icon: ChevronRight, label: 'User Settings', hasArrow: true },
      { icon: UserCircle2, label: 'User Profile' },
      { icon: CircleDollarSign, label: 'Pricing' },
      { icon: Star, label: 'FAQ' }
    ]
  }
];

function MiniBars({ mode = 'green' }: { mode?: 'green' | 'blue' }) {
  const bars = mode === 'green'
    ? [42, 28, 50, 24, 58, 20, 44]
    : [26, 36, 30, 42, 38, 28, 34];

  return (
    <div className={`tiny-bars ${mode}`}>
      {bars.map((h, i) => (
        <span key={i} style={{ height: `${h}px` }} />
      ))}
    </div>
  );
}

function TinyLine() {
  const points = useMemo(() => '0,42 18,24 36,32 54,10 72,22 90,12 108,20', []);
  return (
    <svg viewBox="0 0 110 50" className="tiny-svg">
      <polyline points={points} fill="none" stroke="var(--accent-green)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <g fill="var(--accent-green)">
        <circle cx="0" cy="42" r="2.5" />
        <circle cx="18" cy="24" r="2.5" />
        <circle cx="36" cy="32" r="2.5" />
        <circle cx="54" cy="10" r="2.5" />
        <circle cx="72" cy="22" r="2.5" />
        <circle cx="90" cy="12" r="2.5" />
        <circle cx="108" cy="20" r="2.5" />
      </g>
    </svg>
  );
}

function TinyDonut() {
  return (
    <div className="tiny-donut-wrap">
      <ResponsiveContainer width="100%" height="100%">
        <RPieChart>
          <Pie
            data={donutData}
            innerRadius={22}
            outerRadius={34}
            dataKey="value"
            startAngle={90}
            endAngle={-270}
            paddingAngle={2}
          >
            <Cell fill="#ff4d8d" />
            <Cell fill="rgba(255,255,255,.08)" />
          </Pie>
        </RPieChart>
      </ResponsiveContainer>
      <div className="tiny-donut-center">
        <strong>500</strong>
        <span>Visitors</span>
      </div>
    </div>
  );
}

function StatCard({ item }: { item: typeof statCards[number] }) {
  return (
    <section className="card stat-card">
      <div className="stat-top">
        <div>
          <h4>{item.title}</h4>
          <p>{item.subtitle}</p>
        </div>
      </div>

      <div className="stat-preview">
        {item.type === 'bars' && <MiniBars mode="green" />}
        {item.type === 'bars-blue' && <MiniBars mode="blue" />}
        {item.type === 'line' && <TinyLine />}
        {item.type === 'donut' && <TinyDonut />}
        {item.type === 'icon-green' && (
          <div className="icon-badge green"><CircleDollarSign size={18} /></div>
        )}
        {item.type === 'icon-blue' && (
          <div className="icon-badge blue"><Wallet size={18} /></div>
        )}
      </div>

      <div className="stat-bottom">
        <strong>{item.value}</strong>
        <span className={item.delta.startsWith('-') ? 'delta down' : 'delta up'}>{item.delta}</span>
      </div>
    </section>
  );
}

function Sidebar({page,setPage,fa}:{page:string;setPage:(p:string)=>void;fa:boolean}) {
      const labels:Record<string,string>={
        Sales:'فروش',Finance:'امور مالی',
        Logistics:'حمل و نقل',Productivity:'بهره‌وری',
        Campaign:'کمپین‌ها',Analytics:'تحلیل داده',
        Payments:'پرداخت‌ها',eCommerce:'فروشگاه',
        Orders:'سفارش‌ها',Mail:'ایمیل',Chat:'گفتگو',
        Kanban:'برد وظایف',Calendar:'تقویم',
        Contact:'مخاطبین',Users:'کاربران',
        'Roles & Permissions':'نقش‌ها و دسترسی‌ها',
        PropXYZ:'املاک','Landing Page':'صفحه معرفی',
        'User Settings':'تنظیمات کاربری',
        'User Profile':'پروفایل',
        Pricing:'تعرفه‌ها',FAQ:'سوالات متداول'
      };
  return (
    <aside className="sidebar">
      <div className="brand-box">
        <div className="brand-logo">✳</div>
        <div>
          <div className="brand-name">AdminCN</div>
          <div className="brand-sub">Dashboard Template</div>
        </div>
      </div>

      {menuGroups.map((group) => (
        <div className="menu-group" key={group.title}>
          <div className="menu-title">{group.title}</div>
          <div className="menu-list">
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label} onClick={()=>setPage(item.label)}
                  className={`menu-item ${page === item.label ? 'active' : ''}`}
                  type="button"
                >
                  <span className="menu-left">
                    <Icon size={15} />
                    <span>{fa?(labels[item.label]||item.label):item.label}</span>
                  </span>

                  {'hasArrow' in item && item.hasArrow && <ChevronRight size={14} className="menu-arrow" />}
                  {'external' in item && item.external && <ExternalLink size={13} className="menu-arrow" />}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
}

function TopBar({
  theme,
  toggleTheme
}: {
  theme: ThemeMode;
  toggleTheme: () => void;
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-btn square"><Search size={16} /></button>
        <div className="search-box">
          <Search size={15} />
          <input placeholder="Type to search..." />
          <span className="shortcut">⌘K</span>
        </div>
      </div>

      <div className="topbar-right">
        <button className="icon-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button className="icon-btn"><Bell size={16} /></button>
        <button className="icon-btn"><Settings size={16} /></button>

        <div className="profile-mini">
          <div className="avatar">A</div>
          <div className="status-dot" />
        </div>
      </div>
    </header>
  );
}

function MainDashboard() {
  return (
    <main className="dashboard">
      <section className="stats-grid">
        {statCards.map((item) => (
          <StatCard key={item.title} item={item} />
        ))}
      </section>

      <section className="dashboard-grid">
        <div className="card transaction-card">
          <div className="card-head">
            <div>
              <h3>Total Transaction</h3>
              <p>Weekly overview</p>
            </div>
            <button className="icon-btn transparent"><MoreVertical size={16} /></button>
          </div>

          <div className="chart-wrap tall">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={transactionData} barCategoryGap="24%">
                <CartesianGrid vertical={false} stroke="var(--grid)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} />
                <Tooltip
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{
                    background: 'var(--tooltip-bg)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    color: 'var(--text)'
                  }}
                />
                <Bar dataKey="value" radius={[12, 12, 12, 12]} fill="var(--bar)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card report-card">
          <div className="card-head">
            <div>
              <h3>Report</h3>
              <p>Last month transactions $23.4K</p>
            </div>
            <button className="icon-btn transparent"><MoreVertical size={16} /></button>
          </div>

          <div className="report-grid">
            <div className="report-box">
              <div className="report-icon pink">$</div>
              <span>This week</span>
              <strong>+82.46%</strong>
            </div>

            <div className="report-box">
              <div className="report-icon green">▣</div>
              <span>This week</span>
              <strong>-24.8%</strong>
            </div>
          </div>

          <div className="report-footer">
            <div>
              <p>Performance</p>
              <strong>+94.13%</strong>
            </div>
            <button className="light-btn">View Report</button>
          </div>
        </div>

        <div className="card sales-card">
          <div className="sales-head-row">
            <div className="sales-chip"><TrendingUp size={12} /></div>
            <button className="light-pill">Details</button>
          </div>

          <h3>Total sales</h3>
          <div className="sales-amount-row">
            <strong>$2,150.00</strong>
            <span className="badge-mini">+6%</span>
          </div>

          <div className="sales-list">
            <div>
              <span><Globe size={13} /> Online Store</span>
              <b>$20k <em>+12.6%</em></b>
            </div>
            <div>
              <span><ShoppingCart size={13} /> Offline Store</span>
              <b>$20k <em className="down">-4.2%</em></b>
            </div>
          </div>

          <div className="chart-wrap sales-line">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesTrend}>
                <CartesianGrid vertical={false} stroke="var(--grid)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    background: 'var(--tooltip-bg)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    color: 'var(--text)'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="store"
                  stroke="var(--accent-green)"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card upgrade-card">
          <div className="card-head">
            <div>
              <h3>Upgrade your plan</h3>
              <p>To fully enjoy all the amazing features and benefits of our premium plan.</p>
            </div>
            <button className="icon-btn transparent"><MoreVertical size={16} /></button>
          </div>

          <div className="plan-box">
            <div className="plan-left">
              <div className="plan-icon">▣</div>
              <div>
                <strong>Platinum</strong>
                <span>Last 6 months</span>
              </div>
            </div>
            <div className="plan-price">$5,550<span>/Year</span></div>
          </div>
        </div>

        <div className="card earning-card">
          <div className="card-head">
            <div>
              <h3>Earning Report</h3>
              <p>Weekly Earning overview</p>
            </div>
          </div>

          <div className="earning-list">
            <div className="earning-row">
              <span><i className="dot blue" /> Net profit</span>
              <strong>$1,623 <em>^ 20.3%</em></strong>
            </div>
            <div className="earning-row">
              <span><i className="dot green" /> Sales</span>
              <strong>$6,500 <em>^ 16.2%</em></strong>
            </div>
            <div className="earning-row">
              <span><i className="dot cyan" /> Total income</span>
              <strong>$8,750 <em>^ 21.1%</em></strong>
            </div>
            <div className="earning-row">
              <span><i className="dot purple" /> Sales, Affiliation</span>
              <strong>$3,450 <em>^ 8.4%</em></strong>
            </div>
          </div>
        </div>

        <div className="card design-card">
          <div className="design-top">
            <div className="teacher-avatar">◉</div>
            <button className="icon-btn transparent"><MoreVertical size={16} /></button>
          </div>

          <div className="design-body">
            <h3>Design strategy master class</h3>
            <p>07 Jun 2025 at 10:00 PM</p>
          </div>

          <div className="design-banner">
            <div className="paper one" />
            <div className="paper two" />
            <div className="paper three" />
            <div className="spark"><Sparkles size={18} /></div>
          </div>
        </div>
      </section>
    </main>
  );
}

function App() {
      const [page,setPage]=useState(()=>{
      const pending=sessionStorage.getItem('nexa-open-page');
      sessionStorage.removeItem('nexa-open-page');
      return pending||'Sales';
    });
      const [fa,setFa]=useState(localStorage.getItem('nexa-v4-lang')==='fa');
      useEffect(()=>{
        localStorage.setItem('nexa-v4-lang',fa?'fa':'en');
        document.documentElement.lang=fa?'fa':'en';
        document.documentElement.dir=fa?'rtl':'ltr';
      },[fa]);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('admincn-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('admincn-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-shell">
      <Sidebar page={page} fa={fa} setPage={(next)=>{
      if(next==='Landing Page'){
        window.location.assign('/landing');
      }else{
        setPage(next);
      }
    }}/>
      <div className="page-shell">
        <div className="wn-admin-return">
          <button onClick={()=>window.location.assign('/')}>
            {fa?'بازگشت به سایت اصلی':'Back to WoodNest Website'}
          </button>
        </div>
        <TopBar theme={theme} toggleTheme={toggleTheme} />
        <div className="nx-language">
      <button className="nx-btn" onClick={()=>setFa(v=>!v)}>
        {fa?'English':'فارسی'}
      </button>
    </div>
    {page==='Sales'
      ? <MainDashboard/>
      : page === 'Finance'
        ? <AdminFinanceScene fa={fa}/>
        : page === 'Logistics'
        ? <AdminLogistics fa={fa} theme={theme}/>
        : page === 'Productivity'
        ? <AdminProductivity fa={fa} theme={theme}/>
        : page === 'Campaign'
        ? <AdminCampaign fa={fa} theme={theme}/>
        : page === 'Analytics'
        ? <AdminAnalytics fa={fa} theme={theme}/>
        : page === 'Payments'
        ? <AdminPayments fa={fa} theme={theme}/>
        : page === 'Mail'
        ? <AdminMail fa={fa} theme={theme}/>
        : page === 'Chat'
        ? <AdminChat fa={fa} theme={theme}/>
        : page === 'Calendar'
        ? <AdminCalendar fa={fa} theme={theme}/>
        : page === 'Users'
        ? <AdminUsers fa={fa} theme={theme}/>
        : page === 'Roles & Permissions'
        ? <AdminRoles fa={fa} theme={theme}/>
        : <ExtraPages
            key={page}
            page={page}
            fa={fa}
            theme={theme}
            toggleTheme={toggleTheme}
          />}
    
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/^\/admin\/?$/.test(window.location.pathname)?<App/>:<WoodNest/>}
  </React.StrictMode>
);

// NEXA_NAV_V4

// NEXA_ACCENT_SETTINGS
try {
  const settings=JSON.parse(
    localStorage.getItem('nexa-modern-settings')||'{}'
  );

  if(typeof settings.accent==='string' &&
     /^#[0-9a-fA-F]{6}$/.test(settings.accent)){
    document.documentElement.style.setProperty(
      '--nexa-user-accent',
      settings.accent
    );
  }
}catch{}

// NEXA_STANDALONE_LANDING

// WOODNEST_PUBLIC_V1
