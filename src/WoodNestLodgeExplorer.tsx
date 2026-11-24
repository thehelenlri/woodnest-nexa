import { useState, useMemo } from 'react';
import {
  Compass, Search, MapPin, Mountain, Trees,
  Waves, ArrowUpRight, ArrowLeft, ArrowRight,
  Heart, Star, Users, Wifi, KeyRound,
  Plus, Minus, Maximize2, LayoutGrid,
  Layers, CalendarDays, Check, X,
  Sun, Moon, Navigation, SlidersHorizontal,
  ChevronRight, Camera, Info
} from 'lucide-react';

import './woodnest-lodges-explorer.css';

type Lodge = {
  id: number;
  name: string;
  fa?: string;
  location: string;
  locationFa?: string;
  image: string;
  price: number;
  rating: number;
  guests: number;
  category?: string;
  altitude?: number;
  distance?: number;
};

type Props = {
  fa: boolean;
  navigate: (path: string) => void;
  lodges: Lodge[];
};

const positions = [
  { x: 29, y: 26 },
  { x: 51, y: 20 },
  { x: 72, y: 34 },
  { x: 24, y: 54 },
  { x: 48, y: 48 },
  { x: 69, y: 62 }
];

export function showLodgeExplorer(path: string): boolean {
  return path === '/lodges';
}

function Photo({
  lodge,
  className = ''
}: {
  lodge: Lodge;
  className?: string;
}) {
  return (
    <img
      key={lodge.image}
      src={lodge.image}
      alt={lodge.name}
      className={className}
      loading="lazy"
      decoding="async"
      onError={e => {
        const fallback = '/images/woodnest/fallback.jpg';

        if (!e.currentTarget.src.endsWith(fallback)) {
          e.currentTarget.src = fallback;
        }
      }}
    />
  );
}

function Pine({
  x, y, scale = 1
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse
        cx="8" cy="8"
        rx="24" ry="11"
        fill="#031817"
        opacity=".23"
      />

      <path
        d="M-3 -8H4V15H-3Z"
        fill="#70533b"
      />

      <path
        d="M0 -77L-27 -27L0 -13L27 -27Z"
        className="wl-tree-light"
      />

      <path
        d="M0 -77L27 -27L0 -13Z"
        className="wl-tree-dark"
      />

      <path
        d="M0 -52L-32 -3L0 11L32 -3Z"
        className="wl-tree-light"
      />

      <path
        d="M0 -52L32 -3L0 11Z"
        className="wl-tree-dark"
      />
    </g>
  );
}

function Cabin({
  active,
  index
}: {
  active: boolean;
  index: number;
}) {
  const roofs = [
    '#304e57',
    '#765b45',
    '#3b5450',
    '#405363',
    '#85734e',
    '#31545f'
  ];

  return (
    <svg viewBox="0 0 170 150" aria-hidden="true">

      <ellipse
        cx="88" cy="120"
        rx="69" ry="23"
        fill="#021715"
        opacity=".24"
      />

      {active && (
        <ellipse
          cx="88" cy="115"
          rx="74" ry="32"
          fill="#efd398"
          opacity=".17"
          stroke="#efd398"
          strokeWidth="2"
          className="wl-cabin-highlight"
        />
      )}

      <path
        d="M13 111L80 80L158 112L88 145Z"
        className="wl-cabin-base"
      />

      <path
        d="M23 62L86 88L86 130L23 103Z"
        className="wl-cabin-wall"
      />

      <path
        d="M86 88L145 57L145 99L86 130Z"
        className="wl-cabin-side"
      />

      <path
        d="M15 65L52 18L115 43L86 96Z"
        fill={roofs[index % roofs.length]}
      />

      <path
        d="M52 18L113 0L160 51L115 43Z"
        fill={roofs[index % roofs.length]}
        stroke="#ffffff"
        strokeOpacity=".13"
      />

      <path
        d="M86 96L115 43L160 51L145 62Z"
        fill="#233c42"
      />

      <g
        stroke="#0c252b"
        strokeOpacity=".24"
        strokeWidth="2">

        <path d="M28 77L82 99"/>
        <path d="M28 88L82 110"/>
        <path d="M28 99L82 121"/>

        <path d="M91 102L141 76"/>
        <path d="M91 113L141 87"/>

      </g>

      <path
        d="M34 76L55 85V105L34 96Z"
        className="wl-window"
      />

      <path
        d="M62 88L78 95V115L62 108Z"
        className="wl-window"
      />

      <path
        d="M99 92L118 82V112L99 122Z"
        className="wl-window"
      />

      <path
        d="M125 78L139 70V93L125 101Z"
        className="wl-window"
      />

      <path
        d="M44 80V100M70 91V111M109 87V117"
        stroke="#43514a"
        strokeWidth="2"
      />

      <path
        d="M116 19V0L128 5V30Z"
        fill="#354c50"
      />

      <path
        d="M96 131L118 119L126 123L103 137Z"
        fill="#a18c6d"
      />

    </svg>
  );
}

function Terrain() {

  const trees = [
    [80,310,1.1],[110,260,.85],
    [145,218,1.2],[190,187,.8],
    [230,154,1.1],[286,131,.8],
    [355,111,1.25],[420,92,.75],
    [480,119,1.2],[550,143,.85],
    [610,168,1.25],[690,200,.9],
    [750,230,1.2],[825,262,1.1],
    [867,309,.95],[910,352,1.2],
    [945,405,1],[920,460,1.3],
    [850,496,.85],[790,527,1.1],
    [720,555,1.3],[650,590,.9],
    [573,625,1.15],[510,656,1],
    [420,636,1.2],[345,601,.95],
    [260,556,1.2],[190,514,1],
    [120,480,1.2],[75,410,1],
    [180,350,.7],[380,370,.85],
    [590,320,.8],[710,410,.75],
    [340,490,.9],[515,530,.85]
  ];

  return (
    <svg
      className="wl-terrain"
      viewBox="0 0 1000 760"
      aria-hidden="true">

      <defs>

        <pattern
          id="wl-grid"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse">

          <path
            d="M40 0H0V40"
            fill="none"
            stroke="currentColor"
            strokeOpacity=".055"
          />

        </pattern>

        <linearGradient
          id="wl-lake-gradient"
          x1="0" y1="0" x2="1" y2="1">

          <stop className="wl-lake-start"/>
          <stop offset="1" className="wl-lake-end"/>

        </linearGradient>

        <linearGradient
          id="wl-ground-gradient"
          x1="0" y1="0" x2="1" y2="1">

          <stop className="wl-ground-start"/>
          <stop offset="1" className="wl-ground-end"/>

        </linearGradient>

      </defs>

      <rect
        width="1000"
        height="760"
        fill="url(#wl-grid)"
      />

      {Array.from({ length: 8 }, (_, i) => (
        <ellipse
          key={i}
          cx="510"
          cy="375"
          rx={485 - i * 24}
          ry={330 - i * 17}
          fill="none"
          stroke="currentColor"
          strokeOpacity=".045"
          strokeWidth="1"
        />
      ))}

      <path
        d="M37 367L470 77L964 350L964 410L510 715L37 425Z"
        className="wl-island-edge"
      />

      <path
        d="M37 367L470 77L964 350L510 655Z"
        fill="url(#wl-ground-gradient)"
        stroke="#8da99c"
        strokeOpacity=".2"
      />

      <path
        d="M89 360L475 114L909 351L506 616Z"
        fill="none"
        stroke="#b3c9b9"
        strokeOpacity=".13"
        strokeWidth="2"
      />

      <path
        d="M487 491
           C525 455 612 423 695 446
           C778 470 780 507 725 544
           C662 585 569 603 511 570
           C453 539 450 520 487 491Z"
        fill="url(#wl-lake-gradient)"
        stroke="#b1d9d7"
        strokeOpacity=".24"
        strokeWidth="3"
      />

      <g
        fill="none"
        stroke="#c9e9e5"
        strokeOpacity=".25"
        strokeWidth="2"
        strokeLinecap="round">

        <path d="M535 505Q580 492 630 506"/>
        <path d="M581 539Q630 526 680 535"/>
        <path d="M510 548Q552 558 592 547"/>

      </g>

      <path
        d="M150 361
           L299 266
           Q355 230 420 270
           L537 339
           L685 255
           M420 270L420 413
           L268 500
           M420 413L585 421
           L767 366"
        fill="none"
        className="wl-road-edge"
        strokeWidth="22"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M150 361
           L299 266
           Q355 230 420 270
           L537 339
           L685 255
           M420 270L420 413
           L268 500
           M420 413L585 421
           L767 366"
        fill="none"
        className="wl-road"
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M150 361L299 266
           Q355 230 420 270
           L537 339L685 255
           M420 270L420 413L268 500"
        fill="none"
        stroke="#efdfb2"
        strokeOpacity=".3"
        strokeDasharray="5 10"
        strokeWidth="1.5"
      />

      {Array.from({ length: 75 }, (_, i) => {

        const x = 170 + (i * 73) % 660;
        const y = 170 + (i * 47) % 370;

        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={3 + i % 5}
            ry={2 + i % 3}
            fill="#bfd0a5"
            opacity=".12"
          />
        );

      })}

      {trees
        .sort((a, b) => a[1] - b[1])
        .map(([x, y, scale], i) => (
          <Pine
            key={i}
            x={x}
            y={y}
            scale={scale}
          />
        ))}

      <g
        transform="translate(850 590)"
        className="wl-map-compass">

        <circle
          r="28"
          fill="none"
          stroke="currentColor"
          strokeOpacity=".25"
        />

        <path
          d="M0 -22L6 6L0 1L-6 6Z"
          fill="currentColor"
        />

        <path
          d="M0 22L6 -6L0 -1L-6 -6Z"
          fill="currentColor"
          opacity=".35"
        />

        <text
          y="-35"
          textAnchor="middle"
          fontSize="10"
          fill="currentColor">
          N
        </text>

      </g>

    </svg>
  );
}

export default function WoodNestLodgeExplorer({
  fa,
  navigate,
  lodges
}: Props) {

  const tr = (en: string, per: string) => fa ? per : en;

  const [query, setQuery] = useState(
    () => new URLSearchParams(window.location.search)
      .get('destination') || ''
  );

  const [category, setCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(
    () => Math.max(600, ...lodges.map(l => l.price))
  );

  const [guests, setGuests] = useState(1);
  const [sort, setSort] = useState('recommended');
  const [selectedId, setSelectedId] = useState(
    lodges[0]?.id ?? 0
  );

  const [view, setView] = useState('map');
  const [zoom, setZoom] = useState(1);
  const [sceneNight, setSceneNight] = useState(true);
  const [expanded, setExpanded] = useState(false);

  const [saved, setSaved] = useState<number[]>(() => {
    try {
      const value = JSON.parse(
        localStorage.getItem('woodnest-explorer-saved') || '[]'
      );

      return Array.isArray(value)
        ? value.filter((v: unknown) => typeof v === 'number')
        : [];
    } catch {
      return [];
    }
  });

  const [start, setStart] = useState(() => {
    const d = new Date();
    return localDate(d);
  });

  const [end, setEnd] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return localDate(d);
  });

  function localDate(d: Date) {
    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, '0'),
      String(d.getDate()).padStart(2, '0')
    ].join('-');
  }

  function nextDate(value: string) {
    const d = new Date(value + 'T12:00:00');
    d.setDate(d.getDate() + 1);
    return localDate(d);
  }

  function getCategory(lodge: Lodge) {

    const value = (
      (lodge.category || '') + ' ' + lodge.name
    ).toLowerCase();

    if (/lake|water/.test(value)) return 'lake';

    if (/mountain|alpine|meadow/.test(value)) {
      return 'mountain';
    }

    return 'forest';
  }

  const filtered = useMemo(() => {

    return lodges.filter(lodge => {

      const text = [
        lodge.name,
        lodge.fa,
        lodge.location,
        lodge.locationFa
      ].join(' ').toLowerCase();

      return text.includes(query.trim().toLowerCase())
        && lodge.price <= maxPrice
        && lodge.guests >= guests
        && (
          category === 'all' ||
          category === getCategory(lodge) ||
          (category === 'saved' && saved.includes(lodge.id))
        );

    }).sort((a, b) => {

      if (sort === 'price') return a.price - b.price;
      if (sort === 'expensive') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;

      return a.id - b.id;

    });

  }, [lodges, query, category, maxPrice, guests, sort, saved]);

  const selected =
    filtered.find(l => l.id === selectedId)
    || filtered[0];

  const nights = Math.max(
    1,
    Math.round(
      (
        Date.parse(end + 'T00:00:00Z') -
        Date.parse(start + 'T00:00:00Z')
      ) / 86400000
    ) || 1
  );

  function toggleSaved(id: number) {

    const next = saved.includes(id)
      ? saved.filter(v => v !== id)
      : [...saved, id];

    setSaved(next);

    try {
      localStorage.setItem(
        'woodnest-explorer-saved',
        JSON.stringify(next)
      );
    } catch {
      // Keep the current session state.
    }
  }

  function reset() {
    setQuery('');
    setCategory('all');
    setGuests(1);
    setMaxPrice(Math.max(600, ...lodges.map(l => l.price)));
    setSort('recommended');
  }

  function selectLodge(id: number) {
    setSelectedId(id);
  }

  function moveSelection(direction: number) {

    if (!filtered.length) return;

    const current = filtered.findIndex(
      l => l.id === selected?.id
    );

    const next = (
      current + direction + filtered.length
    ) % filtered.length;

    setSelectedId(filtered[next].id);
  }

  function reserve(lodge: Lodge) {

    // Existing WoodNest booking and details page.
    navigate('/lodges/' + lodge.id);
  }

  const categories = [
    ['all', 'All', 'همه', Compass],
    ['forest', 'Forest', 'جنگل', Trees],
    ['mountain', 'Mountain', 'کوهستان', Mountain],
    ['lake', 'Lakeside', 'دریاچه', Waves],
    ['saved', 'Saved', 'منتخب', Heart]
  ] as const;

  return (
    <main
      className={
        'wl-page ' + (expanded ? 'wl-expanded' : '')
      }
      dir={fa ? 'rtl' : 'ltr'}>

      <section className="wl-page-heading">

        <div>

          <span className="wl-eyebrow">
            <Compass size={16}/>
            WOODNEST / LODGE EXPLORER
          </span>

          <h1>
            {tr(
              'Find your perfect hideaway.',
              'خلوتگاه رویایی خود را پیدا کنید.'
            )}
          </h1>

          <p>
            {tr(
              'Explore our collection in a new way.',
              'مجموعه اقامتگاه‌های ما را به روشی متفاوت کشف کنید.'
            )}
          </p>

        </div>

        <div className="wl-heading-actions">

          <button
            className={view === 'map' ? 'active' : ''}
            aria-pressed={view === 'map'}
            onClick={() => setView('map')}>

            <Layers size={17}/>
            {tr('Explorer', 'نمای تعاملی')}

          </button>

          <button
            className={view === 'grid' ? 'active' : ''}
            aria-pressed={view === 'grid'}
            onClick={() => setView('grid')}>

            <LayoutGrid size={17}/>
            {tr('Grid view', 'نمای کارت‌ها')}

          </button>

        </div>

      </section>

      <div className="wl-filter-bar">

        <div className="wl-search">

          <Search size={19}/>

          <input
            value={query}
            aria-label={tr('Search lodges','جستجوی اقامتگاه')}
            placeholder={tr(
              'Search lodges or destinations...',
              'جستجوی اقامتگاه یا مقصد...'
            )}
            onChange={e => setQuery(e.target.value)}
          />

          {query && (
            <button
              aria-label={tr('Clear search','پاک کردن جستجو')}
              onClick={() => setQuery('')}>
              <X size={16}/>
            </button>
          )}

        </div>

        <div className="wl-category-tabs">

          {categories.map(([id,en,per,Icon]) => (

            <button
              key={id}
              className={category === id ? 'active' : ''}
              aria-pressed={category === id}
              onClick={() => setCategory(id)}>

              <Icon size={16}/>
              {tr(en,per)}

            </button>

          ))}

        </div>

        <label className="wl-sort">

          <SlidersHorizontal size={17}/>

          <select
            value={sort}
            aria-label={tr('Sort lodges','مرتب‌سازی')}
            onChange={e => setSort(e.target.value)}>

            <option value="recommended">
              {tr('Recommended','پیشنهادی')}
            </option>

            <option value="price">
              {tr('Lowest price','کمترین قیمت')}
            </option>

            <option value="expensive">
              {tr('Highest price','بیشترین قیمت')}
            </option>

            <option value="rating">
              {tr('Top rated','بیشترین امتیاز')}
            </option>

          </select>

        </label>

      </div>

      <div className="wl-advanced-filters">

        <label>
          {tr('Maximum nightly price','حداکثر قیمت هر شب')}

          <strong>${maxPrice}</strong>

          <input
            type="range"
            min="100"
            max={Math.max(600, ...lodges.map(l => l.price))}
            step="10"
            value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
          />
        </label>

        <div className="wl-guest-control">

          <Users size={18}/>

          {tr('Guests','مسافران')}

          <button
            disabled={guests <= 1}
            aria-label={tr('Remove guest','کاهش تعداد مسافر')}
            onClick={() => setGuests(v => Math.max(1, v - 1))}>
            <Minus size={15}/>
          </button>

          <strong>{guests}</strong>

          <button
            disabled={guests >= 10}
            aria-label={tr('Add guest','افزایش تعداد مسافر')}
            onClick={() => setGuests(v => Math.min(10, v + 1))}>
            <Plus size={15}/>
          </button>

        </div>

        <button className="wl-reset" onClick={reset}>
          {tr('Reset filters','پاک کردن فیلترها')}
        </button>

        <span className="wl-result-count">
          {filtered.length} {tr('lodges found','اقامتگاه یافت شد')}
        </span>

      </div>

      {view === 'map' ? (

        <div className="wl-dashboard">

          <aside className="wl-list-panel wl-panel">

            <div className="wl-panel-heading">

              <div>

                <span className="wl-eyebrow">
                  COLLECTION / 01
                </span>

                <h2>{tr('Our lodges','اقامتگاه‌های ما')}</h2>

              </div>

              <span className="wl-count">
                {filtered.length}
              </span>

            </div>

            <div className="wl-list">

              {filtered.map(lodge => (

                <button
                  key={lodge.id}
                  className={
                    'wl-list-item ' +
                    (selected?.id === lodge.id ? 'active' : '')
                  }
                  aria-pressed={selected?.id === lodge.id}
                  onClick={() => selectLodge(lodge.id)}>

                  <div className="wl-list-photo">

                    <Photo lodge={lodge}/>

                    <span>
                      <Star size={11} fill="currentColor"/>
                      {lodge.rating}
                    </span>

                  </div>

                  <div className="wl-list-info">

                    <strong>
                      {fa ? lodge.fa || lodge.name : lodge.name}
                    </strong>

                    <small>
                      <MapPin size={11}/>
                      {fa
                        ? lodge.locationFa || lodge.location
                        : lodge.location}
                    </small>

                    <span>
                      ${lodge.price}
                      <small>{tr('/night','/شب')}</small>
                    </span>

                  </div>

                  <ChevronRight size={16}/>

                </button>

              ))}

              {!filtered.length && (

                <div className="wl-empty">
                  <Trees size={30}/>
                  <p>{tr('No matching lodges','اقامتگاهی یافت نشد')}</p>
                  <button onClick={reset}>
                    {tr('Reset filters','پاک کردن فیلترها')}
                  </button>
                </div>

              )}

            </div>

            <div className="wl-list-footer">

              <Trees size={20}/>

              <p>
                {tr(
                  'Every retreat has its own story.',
                  'هر اقامتگاه داستان خودش را دارد.'
                )}
              </p>

            </div>

          </aside>

          <section className="wl-map-panel wl-panel">

            <div className="wl-map-header">

              <div>

                <span className="wl-eyebrow">
                  WOODNEST / OVERVIEW
                </span>

                <h2>
                  {tr('Retreat overview','نمای اقامتگاه‌ها')}
                </h2>

              </div>

              <div className="wl-map-mode">

                <button
                  className={!sceneNight ? 'active' : ''}
                  aria-label={tr('Day scene','نمای روز')}
                  aria-pressed={!sceneNight}
                  onClick={() => setSceneNight(false)}>
                  <Sun size={17}/>
                </button>

                <button
                  className={sceneNight ? 'active' : ''}
                  aria-label={tr('Night scene','نمای شب')}
                  aria-pressed={sceneNight}
                  onClick={() => setSceneNight(true)}>
                  <Moon size={17}/>
                </button>

              </div>

            </div>

            <div className={
              'wl-map-viewport ' +
              (sceneNight ? 'wl-scene-night' : 'wl-scene-day')
            }>

              <div className="wl-map-canvas"
                style={{
                  width: `${zoom * 100}%`,
                  minWidth: `${zoom * 100}%`
                }}>

                <Terrain/>

                {lodges.slice(0, positions.length).map((lodge, i) => {

                  const position = positions[i];

                  const visible = filtered.some(
                    v => v.id === lodge.id
                  );

                  const active = selected?.id === lodge.id;

                  return (

                    <button
                      key={lodge.id}
                      className={
                        'wl-map-cabin ' +
                        (active ? 'active ' : '') +
                        (!visible ? 'inactive' : '')
                      }
                      style={{
                        left: position.x + '%',
                        top: position.y + '%'
                      }}
                      disabled={!visible}
                      aria-label={lodge.name}
                      aria-pressed={active}
                      onClick={() => selectLodge(lodge.id)}>

                      <Cabin active={active} index={i}/>

                      <span className="wl-cabin-label">

                        <i/>

                        {fa
                          ? lodge.fa || lodge.name
                          : lodge.name}

                        {active && <Check size={12}/>}

                      </span>

                    </button>

                  );

                })}

                <span
                  className="wl-map-tag wl-tag-forest">

                  <Trees size={15}/>
                  {tr('Forest area','منطقه جنگلی')}

                </span>

                <span
                  className="wl-map-tag wl-tag-lake">

                  <Waves size={15}/>
                  {tr('Lakeside','کنار دریاچه')}

                </span>

                <span
                  className="wl-map-tag wl-tag-trail">

                  <Navigation size={15}/>
                  {tr('Nature trail','مسیر طبیعت‌گردی')}

                </span>

              </div>

            </div>

            <div className="wl-map-tools">

              <button
                aria-label={tr('Zoom in','بزرگ‌نمایی')}
                disabled={zoom >= 1.8}
                onClick={() => setZoom(v => Math.min(1.8, v + .2))}>
                <Plus size={20}/>
              </button>

              <button
                aria-label={tr('Zoom out','کوچک‌نمایی')}
                disabled={zoom <= 1}
                onClick={() => setZoom(v => Math.max(1, v - .2))}>
                <Minus size={20}/>
              </button>

              <button
                aria-label={tr('Reset zoom','اندازه اولیه')}
                onClick={() => setZoom(1)}>
                <Compass size={20}/>
              </button>

              <button
                aria-label={tr('Expand explorer','گسترش نقشه')}
                aria-pressed={expanded}
                onClick={() => setExpanded(v => !v)}>
                {expanded
                  ? <X size={20}/>
                  : <Maximize2 size={19}/>}
              </button>

            </div>

            <div className="wl-map-footer">

              <div>
                <i className="wl-legend-selected"/>
                {tr('Selected','انتخاب‌شده')}
              </div>

              <div>
                <i className="wl-legend-normal"/>
                {tr('Other lodges','سایر اقامتگاه‌ها')}
              </div>

              <span>{Math.round(zoom * 100)}%</span>

            </div>

            <p className="wl-map-disclaimer">
              <Info size={13}/>
              {tr(
                'Conceptual collection map. Lodges are located in different countries.',
                'نقشه مفهومی مجموعه؛ اقامتگاه‌ها در کشورهای مختلف قرار دارند.'
              )}
            </p>

          </section>

          <aside className="wl-detail-panel wl-panel">

            {selected ? (

              <>

                <div className="wl-panel-heading">

                  <div>

                    <span className="wl-eyebrow">
                      SELECTED RETREAT
                    </span>

                    <h2>{tr('Your hideaway','خلوتگاه شما')}</h2>

                  </div>

                  <button
                    className={
                      'wl-heart-button ' +
                      (saved.includes(selected.id) ? 'active' : '')
                    }
                    aria-label={tr('Save lodge','ذخیره اقامتگاه')}
                    aria-pressed={saved.includes(selected.id)}
                    onClick={() => toggleSaved(selected.id)}>

                    <Heart
                      size={19}
                      fill={saved.includes(selected.id)
                        ? 'currentColor'
                        : 'none'}/>

                  </button>

                </div>

                <div className="wl-selected-photo">

                  <Photo lodge={selected}/>

                  <span className="wl-photo-label">
                    <Camera size={13}/>
                    {tr('Sample photography','تصویر نمونه')}
                  </span>

                  <div className="wl-photo-arrows">

                    <button
                      aria-label={tr('Previous lodge','اقامتگاه قبلی')}
                      onClick={() => moveSelection(-1)}>
                      <ArrowLeft size={16}/>
                    </button>

                    <button
                      aria-label={tr('Next lodge','اقامتگاه بعدی')}
                      onClick={() => moveSelection(1)}>
                      <ArrowRight size={16}/>
                    </button>

                  </div>

                </div>

                <div className="wl-selected-info">

                  <div className="wl-location">

                    <MapPin size={15}/>

                    {fa
                      ? selected.locationFa || selected.location
                      : selected.location}

                  </div>

                  <h2>
                    {fa
                      ? selected.fa || selected.name
                      : selected.name}
                  </h2>

                  <div className="wl-review">

                    <Star size={16} fill="currentColor"/>

                    <strong>{selected.rating}</strong>

                    <span>
                      {tr('Sample rating','امتیاز نمونه')}
                    </span>

                  </div>

                  <div className="wl-amenities">

                    <span>
                      <Users size={18}/>
                      {selected.guests}
                      {tr(' guests',' مسافر')}
                    </span>

                    <span>
                      <Wifi size={18}/>
                      Wi-Fi
                    </span>

                    <span>
                      <KeyRound size={18}/>
                      {tr('Self check-in','ورود مستقل')}
                    </span>

                    <span>
                      <Trees size={18}/>
                      {tr('Nature retreat','طبیعت‌گردی')}
                    </span>

                  </div>

                </div>

                <div className="wl-booking">

                  <div className="wl-booking-heading">

                    <CalendarDays size={19}/>

                    <h3>
                      {tr('Plan your stay','برنامه اقامت')}
                    </h3>

                  </div>

                  <div className="wl-dates">

                    <label>

                      {tr('Check-in','ورود')}

                      <input
                        type="date"
                        value={start}
                        min={localDate(new Date())}
                        onChange={e => {

                          if (!e.target.value) return;

                          setStart(e.target.value);

                          if (e.target.value >= end) {
                            setEnd(nextDate(e.target.value));
                          }

                        }}/>

                    </label>

                    <label>

                      {tr('Check-out','خروج')}

                      <input
                        type="date"
                        value={end}
                        min={nextDate(start)}
                        onChange={e => {

                          if (
                            e.target.value &&
                            e.target.value > start
                          ) {
                            setEnd(e.target.value);
                          }

                        }}/>

                    </label>

                  </div>

                  <div className="wl-cost-row">

                    <span>
                      ${selected.price} x {nights}
                      {tr(' nights',' شب')}
                    </span>

                    <strong>
                      ${(selected.price * nights).toLocaleString()}
                    </strong>

                  </div>

                  <div className="wl-total">

                    <div>

                      <small>
                        {tr('Estimated total','هزینه تقریبی')}
                      </small>

                      <strong>
                        ${(selected.price * nights).toLocaleString()}
                      </strong>

                    </div>

                    <span>USD</span>

                  </div>

                  <button
                    className="wl-reserve"
                    onClick={() => reserve(selected)}>

                    {tr('View lodge & reserve','مشاهده و رزرو اقامتگاه')}

                    <ArrowUpRight size={19}/>

                  </button>

                  <p className="wl-booking-note">

                    {tr(
                      'Demo estimate. Confirm dates and final price on the booking page.',
                      'هزینه آزمایشی؛ تاریخ و قیمت نهایی را در صفحه رزرو تأیید کنید.'
                    )}

                  </p>

                </div>

              </>

            ) : (

              <div className="wl-empty">

                <Compass size={36}/>

                <p>
                  {tr('Select a matching lodge','یک اقامتگاه انتخاب کنید')}
                </p>

              </div>

            )}

          </aside>

        </div>

      ) : (

        <div className="wl-grid">

          {filtered.map(lodge => (

            <article className="wl-grid-card" key={lodge.id}>

              <div className="wl-grid-photo">

                <button
                  aria-label={lodge.name}
                  onClick={() => reserve(lodge)}>
                  <Photo lodge={lodge}/>
                </button>

                <button
                  className="wl-grid-heart"
                  aria-label={tr('Save lodge','ذخیره اقامتگاه')}
                  aria-pressed={saved.includes(lodge.id)}
                  onClick={() => toggleSaved(lodge.id)}>

                  <Heart
                    size={20}
                    fill={saved.includes(lodge.id)
                      ? 'currentColor'
                      : 'none'}/>

                </button>

              </div>

              <div className="wl-grid-content">

                <div className="wl-location">
                  <MapPin size={15}/>
                  {fa
                    ? lodge.locationFa || lodge.location
                    : lodge.location}
                </div>

                <h2>
                  {fa
                    ? lodge.fa || lodge.name
                    : lodge.name}
                </h2>

                <div className="wl-grid-meta">

                  <span>
                    <Users size={16}/>
                    {lodge.guests}
                    {tr(' guests',' مسافر')}
                  </span>

                  <span>
                    <Star size={16} fill="currentColor"/>
                    {lodge.rating}
                  </span>

                </div>

                <div className="wl-grid-bottom">

                  <strong>
                    ${lodge.price}
                    <small>{tr('/night','/شب')}</small>
                  </strong>

                  <button
                    className="wl-reserve"
                    onClick={() => reserve(lodge)}>

                    {tr('Reserve','رزرو')}
                    <ArrowUpRight size={17}/>

                  </button>

                </div>

              </div>

            </article>

          ))}

          {!filtered.length && (

            <div className="wl-empty">

              <Compass size={40}/>

              <p>{tr('No matching lodges','اقامتگاهی یافت نشد')}</p>

              <button onClick={reset}>
                {tr('Reset filters','پاک کردن فیلترها')}
              </button>

            </div>

          )}

        </div>

      )}

      <div className="wl-summary">

        <div>
          <Trees size={26}/>
          <strong>{lodges.length}</strong>
          <span>{tr('Curated retreats','اقامتگاه منتخب')}</span>
        </div>

        <div>
          <Mountain size={26}/>
          <strong>03</strong>
          <span>{tr('Nature experiences','تجربه طبیعت')}</span>
        </div>

        <div>
          <Heart size={26}/>
          <strong>{saved.length}</strong>
          <span>{tr('Saved retreats','اقامتگاه ذخیره‌شده')}</span>
        </div>

        <div>
          <Compass size={26}/>
          <strong>
            {filtered.length}
          </strong>
          <span>{tr('Matching your search','مطابق جستجوی شما')}</span>
        </div>

      </div>

    </main>
  );
}
