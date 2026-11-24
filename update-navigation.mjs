import fs from 'node:fs';

const path='src/main.tsx';
let code=fs.readFileSync(path,'utf8');

if(!code.includes('NEXA_NAV_V4')){

  function replace(oldText,newText){
    if(!code.includes(oldText)){
      throw new Error('Project structure differs: '+oldText);
    }
    code=code.replace(oldText,newText);
  }

  replace(
    "import './style.css';",
    "import './style.css';\nimport ExtraPages from './ExtraPages';\nimport '@fontsource/vazirmatn/400.css';"
  );

  replace(
    'function Sidebar() {',
    `function Sidebar({page,setPage,fa}:{page:string;setPage:(p:string)=>void;fa:boolean}) {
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
      };`
  );

  replace(
    "item.active ? 'active' : ''",
    "page === item.label ? 'active' : ''"
  );

  replace(
    'key={item.label}',
    'key={item.label} onClick={()=>setPage(item.label)}'
  );

  replace(
    '<span>{item.label}</span>',
    '<span>{fa?(labels[item.label]||item.label):item.label}</span>'
  );

  replace(
    'function App() {',
    `function App() {
      const [page,setPage]=useState('Sales');
      const [fa,setFa]=useState(localStorage.getItem('nexa-v4-lang')==='fa');
      useEffect(()=>{
        localStorage.setItem('nexa-v4-lang',fa?'fa':'en');
        document.documentElement.lang=fa?'fa':'en';
        document.documentElement.dir=fa?'rtl':'ltr';
      },[fa]);`
  );

  replace(
    '<Sidebar />',
    '<Sidebar page={page} setPage={setPage} fa={fa}/>'
  );

  replace(
    '<MainDashboard />',
    `<div className="nx-language">
      <button className="nx-btn" onClick={()=>setFa(v=>!v)}>
        {fa?'English':'فارسی'}
      </button>
    </div>
    {page==='Sales'
      ? <MainDashboard/>
      : <ExtraPages key={page} page={page} fa={fa} theme={theme} toggleTheme={toggleTheme}/>}
    `
  );

  code+='\n// NEXA_NAV_V4\n';

  if(!fs.existsSync(path+'.before-v4')){
    fs.copyFileSync(path,path+'.before-v4');
  }

  fs.writeFileSync(path,code,'utf8');
}

console.log('Nexa navigation updated.');
