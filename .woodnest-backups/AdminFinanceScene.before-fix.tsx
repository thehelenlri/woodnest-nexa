import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowUpRight,
  BadgeDollarSign,
  Bell,
  BriefcaseBusiness,
  CreditCard,
  DollarSign,
  Eye,
  Plus,
  Receipt,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Wallet
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import './admin-finance.css';

type OrgLike = {
  id: number;
  name: string;
  role: string;
};

type Props = {
  org?: OrgLike;
};

type Range = '7d' | '30d' | '1y';

const weekData = {
  '7d': [
    { name: 'Sun', savings: 8, income: 12, expenses: 5 },
    { name: 'Mon', savings: 10, income: 11, expenses: 6 },
    { name: 'Tue', savings: 9, income: 14, expenses: 7 },
    { name: 'Wed', savings: 15, income: 21, expenses: 6 },
    { name: 'Thu', savings: 12, income: 18, expenses: 8 },
    { name: 'Fri', savings: 17, income: 24, expenses: 9 },
    { name: 'Sat', savings: 16, income: 22, expenses: 7 }
  ],
  '30d': [
    { name: 'W1', savings: 28, income: 41, expenses: 20 },
    { name: 'W2', savings: 31, income: 39, expenses: 22 },
    { name: 'W3', savings: 35, income: 46, expenses: 21 },
    { name: 'W4', savings: 38, income: 50, expenses: 24 }
  ],
  '1y': [
    { name: 'Jan', savings: 42, income: 56, expenses: 28 },
    { name: 'Feb', savings: 38, income: 52, expenses: 29 },
    { name: 'Mar', savings: 47, income: 61, expenses: 31 },
    { name: 'Apr', savings: 51, income: 63, expenses: 33 },
    { name: 'May', savings: 48, income: 60, expenses: 35 },
    { name: 'Jun', savings: 53, income: 68, expenses: 36 },
    { name: 'Jul', savings: 55, income: 71, expenses: 37 },
    { name: 'Aug', savings: 58, income: 73, expenses: 39 },
    { name: 'Sep', savings: 56, income: 72, expenses: 38 },
    { name: 'Oct', savings: 61, income: 78, expenses: 41 },
    { name: 'Nov', savings: 64, income: 82, expenses: 43 },
    { name: 'Dec', savings: 69, income: 88, expenses: 45 }
  ]
} as const;

const cashFlowData = [
  { name: 'Jan', value: 9.2 },
  { name: 'Feb', value: 12.4 },
  { name: 'Mar', value: 11.6 },
  { name: 'Apr', value: 14.7 },
  { name: 'May', value: 13.5 },
  { name: 'Jun', value: 16.1 },
  { name: 'Jul', value: 17.4 },
  { name: 'Aug', value: 18.2 }
];

const quickPayments = [
  { name: 'Davis', color: 'green' },
  { name: 'Ella', color: 'gold' },
  { name: 'Leo', color: 'blue' },
  { name: 'Amanda', color: 'rose' },
  { name: 'Ann', color: 'teal' },
  { name: 'Sim', color: 'violet' }
] as const;

const transactions = [
  { name: 'Dividend payout', amount: '+1,100', status: 'Completed', brand: 'TD', positive: true },
  { name: 'Corporate subscription', amount: '-400', status: 'Done', brand: 'PS', positive: false },
  { name: 'Investment ETF', amount: '-950', status: 'Done', brand: 'VN', positive: false },
  { name: 'Consulting services', amount: '+2,100', status: 'Completed', brand: 'CX', positive: true },
  { name: 'Equipment purchase', amount: '-1,700', status: 'Pending', brand: 'EQ', positive: false },
  { name: 'Partner payout', amount: '+600', status: 'Completed', brand: 'PP', positive: true },
  { name: 'Hotel refund', amount: '+500', status: 'Completed', brand: 'HF', positive: true }
] as const;

const analysis = [
  { label: 'Housing', value: 18 },
  { label: 'Debt payments', value: 7 },
  { label: 'Food', value: 6 },
  { label: 'Transportation', value: 9 },
  { label: 'Healthcare', value: 10 },
  { label: 'Investments', value: 17 },
  { label: 'Other', value: 33 }
] as const;

const goals = [
  { label: 'Reserve', progress: 70, amount: '$7,000 / $10,000' },
  { label: 'Travel', progress: 52, amount: '$2,500 / $4,800' },
  { label: 'Car', progress: 31, amount: '$5,600 / $18,000' },
  { label: 'Real estate', progress: 84, amount: '$8,300 / $10,000' }
] as const;

function Initials({ name, color }: { name: string; color: string }) {
  return <span className={`af-initials af-${color}`}>{name.slice(0, 2)}</span>;
}

export default function AdminFinanceScene({ org }: Props) {
  const { i18n } = useTranslation();
  const fa = i18n.language === 'fa';
  const lang = fa ? 'fa-IR' : 'en-US';

  const tr = (en: string, per: string) => (fa ? per : en);

  const [range, setRange] = useState<Range>('7d');

  const chartData = useMemo(() => weekData[range], [range]);

  const totals = useMemo(() => {
    const all = chartData.reduce(
      (acc, item) => {
        acc.savings += item.savings;
        acc.income += item.income;
        acc.expenses += item.expenses;
        return acc;
      },
      { savings: 0, income: 0, expenses: 0 }
    );

    return {
      balance: all.income + all.savings - all.expenses,
      income: all.income * 250,
      expenses: all.expenses * 200,
      saved: all.savings * 220
    };
  }, [chartData]);

  const money = (value: number) =>
    `$${new Intl.NumberFormat(lang).format(value)}`;

  return (
    <div className="af-page">
      <div className="af-topbar">
        <div className="af-search">
          <Search size={16} />
          <input
            placeholder={tr('Quick search', 'جستجوی سریع')}
            aria-label={tr('Quick search', 'جستجوی سریع')}
          />
        </div>

        <div className="af-topbar-actions">
          <button className="af-icon-btn" aria-label="Notifications">
            <Bell size={16} />
          </button>
          <button className="af-icon-btn" aria-label="Security">
            <ShieldCheck size={16} />
          </button>

          <div className="af-user-pill">
            <span className="af-user-avatar">MJ</span>
            <div>
              <strong>{org?.name || 'Michael Johnson'}</strong>
              <small>{tr('Finance overview', 'نمای مالی')}</small>
            </div>
          </div>

          <button className="af-ghost-btn">
            <Plus size={15} />
            {tr('Add widget', 'افزودن ویجت')}
          </button>
        </div>
      </div>

      <div className="af-grid">
        <section className="af-card af-balance-card">
          <div className="af-card-head">
            <div>
              <h2>{money(totals.balance)}</h2>
              <p>{tr('Balance overview', 'نمای کلی موجودی')}</p>
            </div>

            <div className="af-range-switch">
              {(['7d', '30d', '1y'] as Range[]).map((item) => (
                <button
                  key={item}
                  className={range === item ? 'active' : ''}
                  onClick={() => setRange(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="af-chart-legend">
            <span><i className="af-dot af-dot-savings" />{tr('Savings', 'پس‌انداز')}</span>
            <span><i className="af-dot af-dot-income" />{tr('Income', 'درآمد')}</span>
            <span><i className="af-dot af-dot-expenses" />{tr('Expenses', 'هزینه')}</span>
          </div>

          <div className="af-bar-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barGap={6}>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="savings" fill="var(--af-accent-2)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="income" fill="var(--af-accent)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="expenses" fill="var(--af-accent-3)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="af-card af-mini-stack">
          <div className="af-stat-row">
            <div>
              <span>{tr('Total income', 'کل درآمد')}</span>
              <strong>{money(totals.income)}</strong>
              <small className="up">+5.1% {tr('from last period', 'نسبت به دوره قبل')}</small>
            </div>
            <TrendingUp size={18} />
          </div>

          <div className="af-stat-row">
            <div>
              <span>{tr('Total expenses', 'کل هزینه‌ها')}</span>
              <strong>{money(totals.expenses)}</strong>
              <small className="down">-1.5% {tr('from last period', 'نسبت به دوره قبل')}</small>
            </div>
            <TrendingDown size={18} />
          </div>

          <div className="af-stat-row">
            <div>
              <span>{tr('Saved balance', 'مانده پس‌انداز')}</span>
              <strong>{money(totals.saved)}</strong>
              <small className="up">+20.7% {tr('from last period', 'نسبت به دوره قبل')}</small>
            </div>
            <Wallet size={18} />
          </div>
        </section>

        <section className="af-card af-wallet-card">
          <div className="af-card-head compact">
            <div>
              <h3>{tr('My card', 'کارت من')}</h3>
              <p>{tr('Quick actions', 'عملیات سریع')}</p>
            </div>

            <button className="af-tiny-btn">
              <Plus size={14} />
              {tr('Add card', 'افزودن کارت')}
            </button>
          </div>

          <div className="af-credit-card">
            <div className="af-credit-top">
              <span>{tr('Debit card', 'کارت دبیت')}</span>
              <strong>VISA</strong>
            </div>

            <div className="af-card-chip" />

            <div className="af-card-number">•••• •••• •••• 7890</div>

            <div className="af-card-holder">
              <div>
                <small>{tr('Card holder', 'دارنده کارت')}</small>
                <span>Michael Johnson</span>
              </div>
              <div>
                <small>{tr('Valid thru', 'اعتبار تا')}</small>
                <span>05 / 30</span>
              </div>
            </div>
          </div>

          <div className="af-quick-actions">
            <button><Wallet size={15} />{tr('Top up', 'شارژ')}</button>
            <button><Send size={15} />{tr('Send', 'ارسال')}</button>
            <button><Receipt size={15} />{tr('Request', 'درخواست')}</button>
            <button><Eye size={15} />{tr('History', 'تاریخچه')}</button>
          </div>

          <div className="af-quick-payments">
            <div className="af-list-head">
              <strong>{tr('Quick payment', 'پرداخت سریع')}</strong>
            </div>

            <div className="af-avatar-row">
              {quickPayments.map((item) => (
                <div key={item.name} className="af-avatar-col">
                  <Initials name={item.name} color={item.color} />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="af-card af-limit-card">
          <div className="af-card-head compact">
            <div>
              <h3>{tr('Monthly spending limit', 'سقف هزینه ماهانه')}</h3>
              <p>{tr('Recurring accounts', 'حساب‌های تکرارشونده')}</p>
            </div>
            <button className="af-icon-btn"><Plus size={14} /></button>
          </div>

          <div className="af-progress-block">
            <div className="af-progress-labels">
              <span>$8,600</span>
              <span>$10,000</span>
            </div>
            <div className="af-progress">
              <span style={{ width: '86%' }} />
            </div>
          </div>
        </section>

        <section className="af-card af-tips-card">
          <div className="af-card-head compact">
            <div>
              <h3>{tr('Optimize your budget', 'بهینه‌سازی بودجه')}</h3>
              <p>{tr('Tips based on your activity', 'نکات بر اساس فعالیت شما')}</p>
            </div>
            <Sparkles size={18} />
          </div>

          <p className="af-muted">
            {tr(
              'Use budget categories, track recurring payments and review cost-heavy segments every 10 to 15 days.',
              'از دسته‌بندی بودجه استفاده کن، پرداخت‌های تکرارشونده را پیگیری کن و هر ۱۰ تا ۱۵ روز بخش‌های پرهزینه را بررسی کن.'
            )}
          </p>

          <button className="af-link-btn">
            {tr('Read more', 'بیشتر بخوان')}
            <ArrowUpRight size={15} />
          </button>
        </section>

        <section className="af-card af-analysis-card">
          <div className="af-card-head compact">
            <div>
              <h3>{tr('Cost analysis', 'تحلیل هزینه')}</h3>
              <p>{tr('Spending overview', 'مرور هزینه‌ها')}</p>
            </div>

            <select className="af-select" defaultValue="January">
              <option>January</option>
              <option>February</option>
              <option>March</option>
            </select>
          </div>

          <div className="af-analysis-total">{money(8450)}</div>

          <div className="af-analysis-bars">
            {analysis.map((item) => (
              <div key={item.label} className="af-analysis-row">
                <div className="af-analysis-name">{item.label}</div>
                <div className="af-analysis-meter">
                  <span style={{ width: `${item.value}%` }} />
                </div>
                <div className="af-analysis-value">{item.value}%</div>
              </div>
            ))}
          </div>
        </section>

        <section className="af-card af-health-card">
          <div className="af-card-head compact">
            <div>
              <h3>{tr('Financial health', 'سلامت مالی')}</h3>
              <p>{tr('Current status', 'وضعیت فعلی')}</p>
            </div>

            <select className="af-select" defaultValue="30d">
              <option>30d</option>
              <option>90d</option>
              <option>1y</option>
            </select>
          </div>

          <div className="af-health-money">{money(15780)}</div>

          <div className="af-health-ring">
            <div className="af-health-ring-inner">
              <strong>75%</strong>
              <span>{tr('of monthly income saved', 'از درآمد ماهانه ذخیره شده')}</span>
            </div>
          </div>

          <p className="af-muted">
            {tr(
              'Based on aggregated transaction metrics over the last 30 days.',
              'بر اساس داده‌های تجمیعی تراکنش‌ها در ۳۰ روز گذشته.'
            )}
          </p>
        </section>

        <section className="af-card af-goals-card">
          <div className="af-card-head compact">
            <div>
              <h3>{tr('Goal tracker', 'پیگیری اهداف')}</h3>
              <p>{tr('This year', 'امسال')}</p>
            </div>
            <button className="af-tiny-btn">
              <Plus size={14} />
              {tr('Add goals', 'افزودن هدف')}
            </button>
          </div>

          <div className="af-goals-list">
            {goals.map((goal) => (
              <div key={goal.label} className="af-goal-item">
                <div className="af-goal-icon">
                  <Target size={15} />
                </div>

                <div className="af-goal-content">
                  <div className="af-goal-top">
                    <strong>{goal.label}</strong>
                    <span>{goal.amount}</span>
                  </div>

                  <div className="af-progress compact">
                    <span style={{ width: `${goal.progress}%` }} />
                  </div>

                  <small>
                    {goal.progress}% {tr('completed', 'تکمیل شده')}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="af-card af-history-card">
          <div className="af-card-head compact">
            <div>
              <h3>{tr('Transaction history', 'تاریخچه تراکنش‌ها')}</h3>
              <p>{tr('Latest payments', 'آخرین پرداخت‌ها')}</p>
            </div>

            <select className="af-select" defaultValue="7d">
              <option>7d</option>
              <option>30d</option>
              <option>1y</option>
            </select>
          </div>

          <div className="af-history-list">
            {transactions.map((item) => (
              <div key={item.name} className="af-history-item">
                <div className="af-history-left">
                  <span className="af-history-brand">{item.brand}</span>
                  <div>
                    <strong>{item.name}</strong>
                    <small>{item.status}</small>
                  </div>
                </div>

                <div className={item.positive ? 'af-amount up' : 'af-amount down'}>
                  {item.amount}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="af-card af-trend-card">
          <div className="af-card-head compact">
            <div>
              <h3>{tr('Cash flow trend', 'روند جریان نقدی')}</h3>
              <p>{tr('Last 8 months', '۸ ماه اخیر')}</p>
            </div>
            <BadgeDollarSign size={18} />
          </div>

          <div className="af-area-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cashFlowData}>
                <defs>
                  <linearGradient id="flowFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--af-accent)" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="var(--af-accent)" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="var(--af-accent)"
                  fill="url(#flowFill)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="af-trend-bottom">
            <div>
              <small>{tr('Portfolio growth', 'رشد پرتفوی')}</small>
              <strong>+18.2%</strong>
            </div>
            <div>
              <small>{tr('Active plan', 'پلن فعال')}</small>
              <strong>{tr('Premium', 'پریمیوم')}</strong>
            </div>
            <div>
              <small>{tr('Category', 'دسته')}</small>
              <strong>{tr('Finance', 'مالی')}</strong>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
