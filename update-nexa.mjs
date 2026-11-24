import fs from 'node:fs';

const read = p => fs.readFileSync(p, 'utf8');
const write = (p, s) => fs.writeFileSync(p, s, 'utf8');

const mainPath = 'src/main.tsx';
const serverPath = 'server.ts';
const cssPath = 'src/style.css';

let main = read(mainPath);
let server = read(serverPath);
let css = read(cssPath);

if (!main.includes('NEXA_DELETE_MODAL_V1') &&
    !main.includes("if(!trash&&!window.confirm(t('confirm')))return;")) {
  throw new Error('Unexpected project version.');
}

for (const p of [mainPath, serverPath, cssPath]) {
  if (!fs.existsSync(p + '.bak')) {
    fs.copyFileSync(p, p + '.bak');
  }
}

// ========================================
// Bilingual delete confirmation modal
// ========================================

const modal = `
import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
  onConfirm: () => void;
  onCancel: () => void;
};

export default function DeleteConfirm({
  onConfirm,
  onCancel
}: Props) {
  const { i18n } = useTranslation();
  const fa = i18n.language === 'fa';
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="nexa-confirm-dialog"
      dir={fa ? 'rtl' : 'ltr'}
      aria-labelledby="confirm-title"
      aria-describedby="confirm-description"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      onClick={e => {
        if (e.target === e.currentTarget) {
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          ) onCancel();
        }
      }}
    >
      <div className="nexa-warning-icon">
        <svg viewBox="0 0 80 80" fill="none">
          <circle cx="40" cy="40" r="36"
            stroke="currentColor" strokeWidth="3.5" />
          <path d="M40 17V51"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round" />
          <circle cx="40" cy="61" r="3"
            fill="currentColor" />
        </svg>
      </div>

      <h2 id="confirm-title">
        {fa ? 'هشدار' : 'Warning'}
      </h2>

      <p id="confirm-description">
        {fa
          ? 'آیا شما از حذف این مورد مطمئن هستید؟'
          : 'Are you sure you want to delete this item?'}
      </p>

      <div className="nexa-confirm-actions">
        <button
          type="button"
          autoFocus
          className="nexa-cancel-btn"
          onClick={onCancel}
        >
          {fa ? 'انصراف' : 'Cancel'}
        </button>

        <button
          type="button"
          className="nexa-delete-btn"
          onClick={onConfirm}
        >
          {fa ? 'حذف' : 'Delete'}
        </button>
      </div>
    </dialog>
  );
}
`;

write('src/DeleteConfirm.tsx', modal);

if (!main.includes('NEXA_DELETE_MODAL_V1')) {

  main = "import DeleteConfirm from './DeleteConfirm';\n" + main;

  const start = main.indexOf('function RecordList(');
  const end = main.indexOf('function Audit(', start);

  if (start < 0 || end < 0) {
    throw new Error('RecordList not found');
  }

  let section = main.slice(start, end);

  section = section.replace(
    "const [error,setError]=useState(false);",
    "const [error,setError]=useState(false);const [deleteTarget,setDeleteTarget]=useState<Row|null>(null);"
  );

  section = section.replace(
    "if(!trash&&!window.confirm(t('confirm')))return;",
    ""
  );

  section = section.replace(
    'onClick={()=>void mutate(r)}',
    'onClick={()=>trash?void mutate(r):setDeleteTarget(r)}'
  );

  section = section.replace(
    'return <><div className="heading">',
    `return <>
    {deleteTarget && (
      <DeleteConfirm
        onCancel={()=>setDeleteTarget(null)}
        onConfirm={()=>{
          const record=deleteTarget;
          setDeleteTarget(null);
          void mutate(record);
        }}
      />
    )}
    <div className="heading">`
  );

  main = main.slice(0, start)
    + section
    + main.slice(end);

  main += '\n// NEXA_DELETE_MODAL_V1\n';

  write(mainPath, main);
}

// ========================================
// Modal styles
// ========================================

if (!css.includes('NEXA_CONFIRM_STYLE_V1')) {

  css += `

/* NEXA_CONFIRM_STYLE_V1 */

.nexa-confirm-dialog {
  position: fixed;
  inset: 0;
  margin: auto;
  width: min(440px, calc(100vw - 32px));
  max-width: 440px;
  padding: 30px 22px 20px;
  background: var(--panel);
  color: var(--text);
  border: none;
  border-radius: 7px;
  box-shadow: 0 18px 65px #0002;
  text-align: center;
  animation: nexaModalIn .22s ease-out;
}

.nexa-confirm-dialog::backdrop {
  background: rgba(0, 0, 0, .45);
}

.nexa-warning-icon {
  width: 82px;
  height: 82px;
  margin: 0 auto 24px;
  color: #f8bb86;
}

.nexa-warning-icon svg {
  width: 100%;
  height: 100%;
}

.nexa-confirm-dialog h2 {
  font-size: 25px;
  font-weight: 700;
  margin: 0 0 14px;
  color: var(--text);
}

.nexa-confirm-dialog p {
  font-size: 15px;
  line-height: 1.8;
  margin: 0 0 25px;
  color: var(--muted);
}

.nexa-confirm-actions {
  display: flex;
  justify-content: flex-start;
  gap: 9px;
}

.nexa-confirm-actions button {
  min-width: 78px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  border: 0;
  border-radius: 5px;
  color: #fff;
  transition: background .2s;
}

.nexa-cancel-btn {
  background: #6c6875;
}

.nexa-cancel-btn:hover {
  background: #55515e;
}

.nexa-delete-btn {
  background: #e43e53;
}

.nexa-delete-btn:hover {
  background: #c92d42;
}

.nexa-cancel-btn:focus-visible {
  outline: 3px solid #a6a2b7;
  outline-offset: 2px;
}

@keyframes nexaModalIn {
  from {
    opacity: 0;
    transform: scale(.9);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nexa-confirm-dialog {
    animation: none;
  }
}

`;

  write(cssPath, css);
}

// ========================================
// Static bilingual demo data
// ========================================

const seedCode = `
/* NEXA_DEMO_SEED_V1 */

db.exec(\`
  CREATE TABLE IF NOT EXISTS demo_seeds (
    name TEXT PRIMARY KEY
  )
\`);

const demoNames: Record<string, string[][]> = {
  customers: [
    ['Ali Ahmadi', 'علی احمدی'],
    ['Sara Mohammadi', 'سارا محمدی'],
    ['Reza Karimi', 'رضا کریمی'],
    ['Maryam Hosseini', 'مریم حسینی'],
    ['Nima Rahimi', 'نیما رحیمی'],
    ['Negar Ebrahimi', 'نگار ابراهیمی']
  ],

  companies: [
    ['Nova Technology', 'فناوری نووا'],
    ['Atlas Group', 'گروه اطلس'],
    ['Aria Digital', 'آریا دیجیتال'],
    ['Modern Systems', 'سیستم‌های مدرن']
  ],

  leads: [
    ['Website Request', 'درخواست طراحی سایت'],
    ['New Partnership', 'همکاری جدید'],
    ['Software Consultation', 'مشاوره نرم‌افزار']
  ],

  categories: [
    ['Electronics', 'لوازم الکترونیکی'],
    ['Fashion', 'پوشاک'],
    ['Digital Products', 'محصولات دیجیتال'],
    ['Home Accessories', 'لوازم منزل']
  ],

  products: [
    ['Wireless Headphones', 'هدفون بی‌سیم'],
    ['Smart Watch', 'ساعت هوشمند'],
    ['Mechanical Keyboard', 'کیبورد مکانیکی'],
    ['Gaming Mouse', 'ماوس گیمینگ'],
    ['Laptop Stand', 'پایه لپ‌تاپ'],
    ['USB-C Hub', 'هاب تایپ سی']
  ],

  suppliers: [
    ['Atlas Supply', 'تامین کالای اطلس'],
    ['Nova Distribution', 'پخش نووا'],
    ['Aria Trading', 'بازرگانی آریا']
  ],

  projects: [
    ['Corporate Website', 'وب‌سایت شرکتی'],
    ['Online Store', 'فروشگاه اینترنتی'],
    ['CRM Platform', 'سیستم مدیریت مشتریان'],
    ['Mobile Application', 'اپلیکیشن موبایل']
  ],

  tasks: [
    ['Design Homepage', 'طراحی صفحه اصلی'],
    ['Develop API', 'توسعه رابط برنامه‌نویسی'],
    ['Fix Login Issues', 'رفع مشکلات ورود'],
    ['Optimize Database', 'بهینه‌سازی دیتابیس'],
    ['Review UI', 'بررسی رابط کاربری']
  ],

  orders: [
    ['Online Purchase', 'خرید اینترنتی'],
    ['Corporate Order', 'سفارش شرکتی'],
    ['Digital Subscription', 'اشتراک دیجیتال']
  ],

  invoices: [
    ['Website Development', 'توسعه وب‌سایت'],
    ['Monthly Subscription', 'اشتراک ماهانه'],
    ['Technical Support', 'پشتیبانی فنی']
  ],

  expenses: [
    ['Server Hosting', 'هزینه سرور'],
    ['Office Equipment', 'تجهیزات اداری'],
    ['Advertising', 'تبلیغات'],
    ['Software License', 'مجوز نرم‌افزار']
  ],

  posts: [
    ['Latest Technology News', 'آخرین اخبار فناوری'],
    ['Web Design Guide', 'راهنمای طراحی وب'],
    ['Digital Marketing', 'بازاریابی دیجیتال']
  ],

  pages: [
    ['About Us', 'درباره ما'],
    ['Contact Us', 'تماس با ما'],
    ['Privacy Policy', 'حریم خصوصی'],
    ['Terms of Service', 'شرایط استفاده'],
    ['Our Services', 'خدمات ما']
  ],

  tickets: [
    ['Login Problem', 'مشکل ورود'],
    ['Payment Issue', 'مشکل پرداخت'],
    ['Account Verification', 'تایید حساب'],
    ['Feature Request', 'درخواست قابلیت جدید']
  ],

  events: [
    ['Team Meeting', 'جلسه تیم'],
    ['Project Review', 'بررسی پروژه'],
    ['Client Meeting', 'جلسه با مشتری']
  ],

  knowledge: [
    ['Getting Started', 'شروع کار'],
    ['Account Settings', 'تنظیمات حساب'],
    ['Frequently Asked Questions', 'سوالات متداول']
  ],

  notifications: [
    ['New Order Received', 'سفارش جدید دریافت شد'],
    ['Payment Successful', 'پرداخت موفق'],
    ['System Update', 'به‌روزرسانی سیستم']
  ],

  forms: [
    ['Contact Form', 'فرم تماس'],
    ['Customer Feedback', 'نظرسنجی مشتری'],
    ['Registration Form', 'فرم ثبت‌نام']
  ],

  workflows: [
    ['Order Approval', 'تایید سفارش'],
    ['Customer Onboarding', 'ثبت مشتری جدید'],
    ['Ticket Assignment', 'ارجاع تیکت']
  ],

  media: [
    ['Product Banner', 'بنر محصول'],
    ['Company Logo', 'لوگوی شرکت'],
    ['Homepage Cover', 'تصویر صفحه اصلی']
  ],

  settings: [
    ['General Settings', 'تنظیمات عمومی'],
    ['Email Settings', 'تنظیمات ایمیل'],
    ['Security Settings', 'تنظیمات امنیتی']
  ]
};

function makeDemoValue(
  key: string,
  rule: string,
  i: number
): string | number {

  if (key === 'email')
    return 'demo' + (i + 1) + '@example.com';

  if (key === 'phone')
    return '0912000' + String(i + 1).padStart(4, '0');

  if (key === 'website')
    return 'https://example.com/demo/' + (i + 1);

  if (key === 'sku')
    return 'NX-' + String(i + 1).padStart(5, '0');

  if (key === 'reference')
    return 'ORD-' + String(i + 1).padStart(5, '0');

  if (key === 'starts_at')
    return '2027-01-15 09:00:00';

  if (key === 'ends_at')
    return '2027-01-15 11:00:00';

  if (key === 'deadline')
    return '2027-02-15';

  if (key === 'body_fa')
    return 'این یک محتوای آزمایشی برای نمایش امکانات پنل است.';

  if (key === 'body_en')
    return 'Sample content for the Nexa Admin dashboard.';

  const enumRule = rule.split('|')
    .find(r => r.startsWith('in:'));

  if (enumRule) {
    const options = enumRule.slice(3).split(',');
    return options[i % options.length];
  }

  if (rule.includes('integer')) {
    if (key === 'price_minor' || key === 'amount')
      return 250000 + i * 175000;

    if (key === 'score' || key === 'progress')
      return (i * 13 + 25) % 101;

    return (i * 7 + 10) % 150;
  }

  return 'Demo ' + (i + 1);
}

if (!db.prepare(
  'SELECT name FROM demo_seeds WHERE name=?'
).get('nexa-demo-v1')) {

  db.exec('BEGIN');

  try {
    const insertDemo = db.prepare(
      'INSERT INTO records(module,payload,created_at) VALUES(?,?,?)'
    );

    let totalDemo = 0;

    for (const [module, rawDef] of Object.entries(defs)) {

      const def = rawDef as {
        en: string;
        fa: string;
        demo?: number;
        rules: Record<string,string>;
      };

      const existing = db.prepare(
        'SELECT count(*) AS n FROM records WHERE module=?'
      ).get(module) as { n: number };

      // Preserve existing user records.
      if (existing.n > 0) continue;

      const names = demoNames[module] ||
        [[def.en, def.fa]];

      const count = def.demo || 18;

      for (let i = 0; i < count; i++) {

        const name = names[i % names.length];
        const suffix = i >= names.length
          ? ' ' + (Math.floor(i / names.length) + 1)
          : '';

        const details = Object.fromEntries(
          Object.entries(def.rules).map(
            ([key, rule]) => [
              key,
              makeDemoValue(key, rule, i)
            ]
          )
        );

        const statuses = [
          'active',
          'active',
          'completed',
          'draft',
          'inactive',
          'open'
        ];

        const record = {
          name_en: name[0] + suffix,
          name_fa: name[1] + suffix,
          status: statuses[i % statuses.length],
          description: 'Nexa Admin - Demo data / اطلاعات آزمایشی',
          details
        };

        const date = new Date(
          Date.now() - i * 86400000
        ).toISOString()
         .slice(0, 19)
         .replace('T', ' ');

        insertDemo.run(
          module,
          JSON.stringify(record),
          date
        );

        totalDemo++;
      }
    }

    db.prepare(
      'INSERT INTO demo_seeds(name) VALUES(?)'
    ).run('nexa-demo-v1');

    db.exec('COMMIT');

    console.log(
      'Nexa demo records created: ' + totalDemo
    );

  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
`;

if (!server.includes('NEXA_DEMO_SEED_V1')) {

  const marker = 'const email=';

  if (!server.includes(marker)) {
    throw new Error('Server structure not recognized');
  }

  server = server.replace(
    marker,
    seedCode + '\n' + marker
  );

  write(serverPath, server);
}

console.log('');
console.log('====================================');
console.log(' NEXA ADMIN UPDATED SUCCESSFULLY');
console.log(' Bilingual demo data: READY');
console.log(' Delete confirmation modal: READY');
console.log(' Original file backups: CREATED');
console.log('====================================');
