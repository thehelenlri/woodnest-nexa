import React, { useState } from 'react';
import {
  Plus, Minus, Search, LayoutGrid,
  Rocket, CreditCard, Settings,
  ShieldCheck, Puzzle, HelpCircle,
  MessageCircle, ArrowUpRight, X
} from 'lucide-react';

import './modern-faq.css';

type Question = [string, string, string, string];

type Category = {
  id: string;
  en: string;
  fa: string;
  icon: typeof HelpCircle;
  questions: Question[];
};

const categories: Category[] = [
  {
    id: 'general',
    en: 'General',
    fa: 'عمومی',
    icon: LayoutGrid,
    questions: [
      [
        'What is Nexa Admin?',
        'Nexa Admin is a modern dashboard for managing business information, projects, customers, orders and analytics in one workspace.',
        'Nexa Admin چیست؟',
        'نکسا ادمین یک داشبورد مدرن برای مدیریت اطلاعات کسب‌وکار، پروژه‌ها، مشتریان، سفارش‌ها و آمار در یک فضای کاری است.'
      ],
      [
        'How does Nexa Admin work?',
        'Use the sidebar to access management modules, create records, monitor reports and organize your daily activities.',
        'نکسا ادمین چگونه کار می‌کند؟',
        'از طریق منوی کناری می‌توانید به ماژول‌های مدیریتی دسترسی داشته باشید، اطلاعات ثبت کنید و گزارش‌ها را مشاهده کنید.'
      ],
      [
        'Who can use Nexa Admin?',
        'The dashboard is designed for developers, freelancers, teams and businesses of different sizes.',
        'چه کسانی می‌توانند از نکسا استفاده کنند؟',
        'این داشبورد برای توسعه‌دهندگان، فریلنسرها، تیم‌ها و کسب‌وکارهای مختلف طراحی شده است.'
      ],
      [
        'Does Nexa support multiple languages?',
        'Yes. The interface supports English and Persian with LTR and RTL layouts.',
        'آیا نکسا از چند زبان پشتیبانی می‌کند؟',
        'بله، رابط کاربری از زبان فارسی و انگلیسی با چینش راست‌چین و چپ‌چین پشتیبانی می‌کند.'
      ],
      [
        'Can I use Nexa on mobile devices?',
        'Yes. The responsive interface adapts to desktop, tablet and mobile screen sizes.',
        'آیا می‌توانم با موبایل از نکسا استفاده کنم؟',
        'بله، رابط واکنش‌گرا برای کامپیوتر، تبلت و موبایل طراحی شده است.'
      ]
    ]
  },
  {
    id: 'start',
    en: 'Getting Started',
    fa: 'شروع کار',
    icon: Rocket,
    questions: [
      [
        'How do I get started?',
        'Explore the dashboard and use the sidebar to open your preferred management module.',
        'چگونه شروع کنم؟',
        'داشبورد را بررسی کنید و از منوی کناری بخش موردنظر خود را انتخاب کنید.'
      ],
      [
        'How can I create a new record?',
        'Open a management module and select Add new. Complete the required fields and save.',
        'چگونه اطلاعات جدید ثبت کنم؟',
        'وارد ماژول موردنظر شوید، گزینه افزودن را انتخاب کنید و اطلاعات را ذخیره کنید.'
      ],
      [
        'Can I edit existing records?',
        'Yes. Select the edit icon beside a record to update its information.',
        'آیا امکان ویرایش اطلاعات وجود دارد؟',
        'بله، با انتخاب آیکون ویرایش کنار هر رکورد می‌توانید اطلاعات آن را تغییر دهید.'
      ],
      [
        'How do I delete a record?',
        'Select the delete icon and confirm your action in the warning window.',
        'چگونه یک رکورد را حذف کنم؟',
        'روی آیکون حذف کلیک کرده و عملیات را در پنجره هشدار تأیید کنید.'
      ],
      [
        'Can I export information?',
        'Supported management pages provide CSV export functionality.',
        'آیا امکان خروجی گرفتن وجود دارد؟',
        'در صفحات مدیریتی دارای قابلیت خروجی، می‌توانید اطلاعات را با فرمت CSV دریافت کنید.'
      ]
    ]
  },
  {
    id: 'billing',
    en: 'Pricing & Billing',
    fa: 'اشتراک و پرداخت',
    icon: CreditCard,
    questions: [
      [
        'What subscription plans are available?',
        'Visit the Pricing page to explore Turquoise Trek, Purple Lift and the enterprise plan.',
        'چه پلن‌هایی وجود دارند؟',
        'در صفحه تعرفه‌ها می‌توانید پلن فیروزه‌ای، بنفش و سازمانی را مشاهده کنید.'
      ],
      [
        'How do I purchase a subscription?',
        'Choose your preferred plan and continue to checkout. A configured payment provider is required for actual payments.',
        'چگونه اشتراک خریداری کنم؟',
        'پلن موردنظر را انتخاب کنید و وارد مرحله پرداخت شوید. پرداخت واقعی نیازمند تنظیم درگاه پرداخت است.'
      ],
      [
        'Which payment methods are supported?',
        'Available payment methods depend on the payment provider configured by the administrator.',
        'چه روش‌های پرداختی پشتیبانی می‌شوند؟',
        'روش‌های پرداخت به درگاه تنظیم‌شده توسط مدیر سایت بستگی دارند.'
      ],
      [
        'Can I upgrade my plan?',
        'You can explore higher plans on the Pricing page. Automatic subscription upgrades require billing integration.',
        'آیا امکان ارتقای پلن وجود دارد؟',
        'می‌توانید پلن‌های بالاتر را در صفحه تعرفه‌ها بررسی کنید. ارتقای خودکار نیازمند اتصال سیستم پرداخت است.'
      ],
      [
        'Is the payment system currently live?',
        'Live transactions require valid merchant payment links and server-side payment verification.',
        'آیا سیستم پرداخت واقعی فعال است؟',
        'پرداخت واقعی نیازمند لینک معتبر درگاه و تأیید تراکنش در سمت سرور است.'
      ]
    ]
  },
  {
    id: 'manage',
    en: 'Account & Settings',
    fa: 'حساب و تنظیمات',
    icon: Settings,
    questions: [
      [
        'How do I update my profile?',
        'Open User Profile to edit your name, email and biography.',
        'چگونه پروفایل خود را تغییر دهم؟',
        'از بخش پروفایل کاربری می‌توانید نام، ایمیل و توضیحات خود را ویرایش کنید.'
      ],
      [
        'How do I enable dark mode?',
        'Click the sun or moon icon in the top navigation bar.',
        'چگونه حالت شب را فعال کنم؟',
        'روی آیکون خورشید یا ماه در نوار بالای سایت کلیک کنید.'
      ],
      [
        'How do I change the language?',
        'Use the Persian or English language button in the workspace.',
        'چگونه زبان سایت را تغییر دهم؟',
        'از دکمه تغییر زبان فارسی یا انگلیسی در فضای کاری استفاده کنید.'
      ],
      [
        'Are my preferences saved?',
        'Theme and local preferences are saved in your browser.',
        'آیا تنظیمات من ذخیره می‌شوند؟',
        'تنظیمات ظاهری و ترجیحات محلی در مرورگر شما ذخیره می‌شوند.'
      ],
      [
        'Can I manage notifications?',
        'You can change your notification preference in User Settings.',
        'آیا می‌توانم اعلان‌ها را مدیریت کنم؟',
        'می‌توانید ترجیحات اعلان‌ها را در تنظیمات کاربری تغییر دهید.'
      ]
    ]
  },
  {
    id: 'integrations',
    en: 'Apps & Integrations',
    fa: 'برنامه‌ها و اتصالات',
    icon: Puzzle,
    questions: [
      [
        'How does the Kanban board work?',
        'Create tasks and move them between stages using drag and drop or the stage selector.',
        'برد کانبان چگونه کار می‌کند؟',
        'وظایف را ایجاد کرده و با کشیدن و رها کردن یا انتخاب وضعیت، آن‌ها را جابه‌جا کنید.'
      ],
      [
        'Can I create calendar events?',
        'Yes. Open Calendar and select a day to create an event.',
        'آیا امکان ثبت رویداد وجود دارد؟',
        'بله، وارد تقویم شوید و با انتخاب روز موردنظر یک رویداد ایجاد کنید.'
      ],
      [
        'Can I send real emails?',
        'The Mail module currently provides a local demonstration. Real email delivery requires a mail service integration.',
        'آیا امکان ارسال ایمیل واقعی وجود دارد؟',
        'بخش ایمیل فعلاً آزمایشی است. ارسال واقعی نیازمند اتصال سرویس ایمیل است.'
      ],
      [
        'Is the chat system real-time?',
        'The current chat module stores demo messages locally. Live communication requires a messaging backend.',
        'آیا چت به صورت زنده است؟',
        'بخش چت فعلی پیام‌های آزمایشی را محلی ذخیره می‌کند. چت زنده نیازمند بک‌اند اختصاصی است.'
      ],
      [
        'Can external APIs be integrated?',
        'The React and TypeScript architecture can be extended to communicate with external APIs.',
        'آیا امکان اتصال API وجود دارد؟',
        'معماری React و TypeScript امکان توسعه و اتصال به APIهای خارجی را دارد.'
      ]
    ]
  },
  {
    id: 'security',
    en: 'Security & Privacy',
    fa: 'امنیت و حریم خصوصی',
    icon: ShieldCheck,
    questions: [
      [
        'Where is my information stored?',
        'The current demonstration stores management records in your browser using LocalStorage.',
        'اطلاعات من کجا ذخیره می‌شوند؟',
        'نسخه نمایشی فعلی اطلاعات مدیریتی را با LocalStorage در مرورگر ذخیره می‌کند.'
      ],
      [
        'Are user permissions enforced?',
        'The permission matrix is currently a demonstration. Real access control requires server-side enforcement.',
        'آیا محدودیت سطح دسترسی اعمال می‌شود؟',
        'جدول سطح دسترسی فعلاً نمایشی است. اعمال واقعی دسترسی‌ها باید در سمت سرور انجام شود.'
      ],
      [
        'What happens if I clear browser data?',
        'Locally stored records and preferences may be removed. Export important demonstration records first.',
        'اگر اطلاعات مرورگر را پاک کنم چه می‌شود؟',
        'ممکن است اطلاعات و تنظیمات محلی حذف شوند. ابتدا از اطلاعات مهم خروجی بگیرید.'
      ],
      [
        'Does Nexa store payment card information?',
        'This interface does not collect card details. Actual payments should be handled by a trusted payment provider.',
        'آیا اطلاعات کارت بانکی ذخیره می‌شوند؟',
        'این رابط اطلاعات کارت بانکی را دریافت نمی‌کند. پرداخت واقعی باید توسط درگاه معتبر انجام شود.'
      ],
      [
        'Is this version production ready?',
        'The current version is a functional demonstration. Authentication, billing and server-side security must be completed before production deployment.',
        'آیا این نسخه آماده انتشار تجاری است؟',
        'نسخه فعلی یک نمونه کاربردی است. پیش از انتشار تجاری، احراز هویت، پرداخت و امنیت سرور باید تکمیل شوند.'
      ]
    ]
  }
];

export default function ModernFAQ({fa}:{fa:boolean}) {

  const [active,setActive] = useState('general');
  const [opened,setOpened] = useState<string|null>('general-0');
  const [search,setSearch] = useState('');

  const tr = (en:string,per:string) => fa ? per : en;

  const selected = categories.find(c=>c.id===active)
    || categories[0];

  const allQuestions = categories.flatMap(c=>
    c.questions.map((q,i)=>({
      category:c,
      question:q,
      key:c.id+'-'+i
    }))
  );

  const normalized = search.trim().toLowerCase();

  const visible = normalized
    ? allQuestions.filter(item=>
        item.question.join(' ').toLowerCase().includes(normalized)
      )
    : selected.questions.map((q,i)=>({
        category:selected,
        question:q,
        key:selected.id+'-'+i
      }));

  const CategoryIcon = selected.icon;

  return (
    <section className="mf-page" dir={fa?'rtl':'ltr'}>

      <div className="mf-glow mf-glow-one"/>
      <div className="mf-glow mf-glow-two"/>

      <div className="mf-container">

        <header className="mf-heading">

          <div className="mf-label">
            <HelpCircle size={14}/>
            {tr('HELP CENTER','مرکز راهنما')}
          </div>

          <h1>{tr('Frequently asked questions','سؤالات متداول')}</h1>

          <p>
            {tr(
              'Everything you need to know about Nexa Admin.',
              'هر آنچه برای استفاده از نکسا ادمین باید بدانید.'
            )}
          </p>

          <div className="mf-search">
            <Search size={18}/>
            <input
              aria-label={tr('Search questions','جستجوی سوالات')}
              placeholder={tr(
                'Search for a question...',
                'سؤال خود را جستجو کنید...'
              )}
              value={search}
              onChange={e=>setSearch(e.target.value)}
            />
            {search&&(
              <button
                aria-label={tr('Clear search','پاک کردن جستجو')}
                onClick={()=>setSearch('')}>
                <X size={16}/>
              </button>
            )}
          </div>

        </header>

        <div className="mf-layout">

          <aside className="mf-categories">

            <div className="mf-category-label">
              {tr('CATEGORIES','دسته‌بندی‌ها')}
            </div>

            {categories.map(category=>{
              const Icon=category.icon;

              return (
                <button
                  key={category.id}
                  className={
                    'mf-category '+
                    (active===category.id&&!search?'active':'')
                  }
                  onClick={()=>{
                    setActive(category.id);
                    setSearch('');
                    setOpened(category.id+'-0');
                  }}>

                  <Icon size={17}/>

                  <span>{fa?category.fa:category.en}</span>

                  <small>{category.questions.length}</small>

                </button>
              );
            })}

          </aside>

          <div className="mf-content">

            <div className="mf-section-title">

              {search
                ? <Search size={20}/>
                : <CategoryIcon size={20}/>
              }

              <h2>
                {search
                  ?tr('Search results','نتایج جستجو')
                  :fa?selected.fa:selected.en+' Questions'}
              </h2>

              <span>{visible.length}</span>

            </div>

            <div className="mf-questions">

              {visible.map(item=>{

                const isOpen=opened===item.key;

                const question=fa
                  ?item.question[2]
                  :item.question[0];

                const answer=fa
                  ?item.question[3]
                  :item.question[1];

                return (
                  <article
                    className={
                      'mf-question '+(isOpen?'open':'')
                    }
                    key={item.key}>

                    <button
                      className="mf-question-button"
                      aria-expanded={isOpen}
                      aria-controls={'answer-'+item.key}
                      onClick={()=>
                        setOpened(isOpen?null:item.key)
                      }>

                      <span>{question}</span>

                      <span className="mf-toggle">
                        {isOpen
                          ?<Minus size={16}/>
                          :<Plus size={16}/>}
                      </span>

                    </button>

                    <div
                      id={'answer-'+item.key}
                      aria-hidden={!isOpen}
                      className="mf-answer">

                      <div className="mf-answer-inner">
                        <p>{answer}</p>
                      </div>

                    </div>

                  </article>
                );
              })}

              {visible.length===0&&(
                <div className="mf-empty">
                  <Search size={34}/>
                  <h3>{tr('No results found','نتیجه‌ای یافت نشد')}</h3>
                  <p>{tr(
                    'Try searching with another keyword.',
                    'با عبارت دیگری جستجو کنید.'
                  )}</p>
                  <button onClick={()=>setSearch('')}>
                    {tr('Clear search','پاک کردن جستجو')}
                  </button>
                </div>
              )}

            </div>

            <div className="mf-help">

              <div className="mf-help-icon">
                <MessageCircle size={22}/>
              </div>

              <div>
                <strong>
                  {tr(
                    'Still have questions?',
                    'هنوز سؤالی دارید؟'
                  )}
                </strong>
                <p>
                  {tr(
                    'Explore the getting started guide.',
                    'راهنمای شروع کار با نکسا را بررسی کنید.'
                  )}
                </p>
              </div>

              <button onClick={()=>{
                setActive('start');
                setSearch('');
                setOpened('start-0');
              }}>
                {tr('Get help','دریافت راهنما')}
                <ArrowUpRight size={15}/>
              </button>

            </div>

          </div>

        </div>

        <footer className="mf-footer">
          NEXA ADMIN
          <span>{tr('Knowledge & Support','دانش و پشتیبانی')}</span>
        </footer>

      </div>

    </section>
  );
}
