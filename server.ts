import {createServer} from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {randomBytes,scryptSync,timingSafeEqual} from 'node:crypto';
import {mkdirSync,readFileSync} from 'node:fs';
mkdirSync('data',{recursive:true});const db=new DatabaseSync('data/nexa.sqlite');
const defs=JSON.parse(readFileSync('src/modules.json','utf8'));
db.exec(`CREATE TABLE IF NOT EXISTS records(id INTEGER PRIMARY KEY,module TEXT, payload TEXT, deleted INTEGER DEFAULT 0,created_at TEXT DEFAULT CURRENT_TIMESTAMP);CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY,action TEXT,module TEXT,created_at TEXT DEFAULT CURRENT_TIMESTAMP);CREATE TABLE IF NOT EXISTS users(email TEXT PRIMARY KEY, salt TEXT, hash TEXT);CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, expires INTEGER);`);

/* NEXA_DEMO_SEED_V1 */

db.exec(`
  CREATE TABLE IF NOT EXISTS demo_seeds (
    name TEXT PRIMARY KEY
  )
`);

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

const email='admin@nexa.local';if(!db.prepare('SELECT email FROM users WHERE email=?').get(email)){const salt=randomBytes(16).toString('hex');db.prepare('INSERT INTO users VALUES(?,?,?)').run(email,salt,scryptSync(process.env.NEXA_PASSWORD||'NexaDemo2026!',salt,64).toString('hex'));}
const audit=(action:string,module:string)=>db.prepare('INSERT INTO audit(action,module) VALUES(?,?)').run(action,module);
function validate(v:any,m:string){if(!v||typeof v.name_en!=='string'||!v.name_en.trim()||typeof v.name_fa!=='string'||!v.name_fa.trim()||!['active','inactive','draft','open','closed','completed'].includes(v.status))throw Error('Invalid record');const details:any={};for(const [k,r] of Object.entries(defs[m].rules) as [string,string][]){let x=v.details?.[k];if(x===null||x===undefined||x===''){if(r.includes('required'))throw Error(k+' required');details[k]=null;continue;}if(r.includes('integer')&&!Number.isSafeInteger(x))throw Error(k+' invalid');if(!['string','number'].includes(typeof x))throw Error(k+' invalid');for(const rule of r.split('|')){if(rule.startsWith('in:')&&!rule.slice(3).split(',').includes(String(x)))throw Error(k+' invalid');if(rule.startsWith('min:')&&typeof x==='number'&&x<Number(rule.slice(4)))throw Error(k+' invalid');if(rule.startsWith('max:')&&(typeof x==='number'?x:String(x).length)>Number(rule.slice(4)))throw Error(k+' invalid');}details[k]=x;}return {name_en:v.name_en.slice(0,200),name_fa:v.name_fa.slice(0,200),status:v.status,description:String(v.description||'').slice(0,10000),details};}
const page=(rows:any[],p:number)=>({data:rows.slice((p-1)*15,p*15),current_page:p,last_page:Math.max(1,Math.ceil(rows.length/15)),total:rows.length});
createServer(async(req,res)=>{const send=(status:number,data:any)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data));};try{const url=new URL(req.url||'/','http://localhost');const path=url.pathname.replace(/^\/api\/v1\//,'');const method=req.method;let body:any={};if(['POST','PUT'].includes(method||'')){let s='';for await(const c of req){s+=c;if(s.length>1000000)return send(413,{error:'Too large'});}body=s?JSON.parse(s):{};}
if(path==='login'&&method==='POST'){const u=db.prepare('SELECT * FROM users WHERE email=?').get(String(body.email||'')) as any;if(!u||typeof body.password!=='string'||body.password.length>255||!timingSafeEqual(Buffer.from(u.hash,'hex'),scryptSync(body.password,u.salt,64)))return send(401,{error:'Invalid credentials'});const token=randomBytes(32).toString('hex');db.prepare('INSERT INTO sessions VALUES(?,?)').run(token,Date.now()+86400000);return send(200,{token});}
const token=(req.headers.authorization||'').replace(/^Bearer /,'');if(!db.prepare('SELECT token FROM sessions WHERE token=? AND expires>?').get(token,Date.now()))return send(401,{error:'Unauthorized'});
if(path==='logout'&&method==='POST'){db.prepare('DELETE FROM sessions WHERE token=?').run(token);return send(200,{});}if(path==='me')return send(200,{user:{name:'Administrator',locale:'fa',theme:'system'},organizations:[{id:1,name:'Nexa Workspace',role:'admin'}]});if(req.headers['x-organization']!=='1')return send(403,{});
const p=Math.max(1,Math.floor(Number(url.searchParams.get('page'))||1));if(path==='dashboard')return send(200,{counts:Object.fromEntries(Object.keys(defs).map(m=>[m,(db.prepare('SELECT count(*) n FROM records WHERE module=? AND deleted=0').get(m) as any).n]))});if(path==='audit')return send(200,page(db.prepare('SELECT * FROM audit ORDER BY id DESC').all(),p));
const [prefix,m,id,action]=path.split('/');if(prefix!=='records'||!Object.hasOwn(defs,m))return send(404,{});if(!id&&method==='GET'){const q=(url.searchParams.get('q')||'').toLowerCase();const status=url.searchParams.get('status');const rows=db.prepare('SELECT * FROM records WHERE module=? AND deleted=? ORDER BY id DESC').all(m,url.searchParams.get('trash')==='1'?1:0).map((r:any)=>({...JSON.parse(r.payload),id:r.id,created_at:r.created_at})).filter(r=>(!status||r.status===status)&&JSON.stringify(r).toLowerCase().includes(q));return send(200,page(rows,p));}
if(!id&&method==='POST'){const v=validate(body,m);const r=db.prepare('INSERT INTO records(module,payload) VALUES(?,?)').run(m,JSON.stringify(v));audit('create',m);return send(201,{id:Number(r.lastInsertRowid)});}if(!db.prepare('SELECT id FROM records WHERE id=? AND module=?').get(Number(id),m))return send(404,{});if(method==='PUT'&&!action){db.prepare('UPDATE records SET payload=? WHERE id=? AND module=? AND deleted=0').run(JSON.stringify(validate(body,m)),Number(id),m);audit('update',m);}else if(method==='DELETE'&&!action){db.prepare('UPDATE records SET deleted=1 WHERE id=? AND module=?').run(Number(id),m);audit('delete',m);}else if(method==='POST'&&action==='restore'){db.prepare('UPDATE records SET deleted=0 WHERE id=? AND module=?').run(Number(id),m);audit('restore',m);}else return send(405,{});return send(200,{});
}catch(e){return send(400,{error:e instanceof Error?e.message:'Invalid request'});}}).listen(8000,'127.0.0.1',()=>console.log('Nexa API: http://127.0.0.1:8000'));
