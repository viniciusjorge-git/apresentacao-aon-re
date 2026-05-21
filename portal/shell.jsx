// FL Portal — Sidebar + Topbar + small reusable bits

const NAV_ITEMS = [
  { id: 'home',         label: 'Home',          Icon: IconHome,     count: null },
  { id: 'dashboard',    label: 'Dashboard',     Icon: IconDash,     count: null },
  { id: 'cotacoes',     label: 'Cotações',      Icon: IconQuote,    count: 14 },
  { id: 'apolices',     label: 'Apólices',      Icon: IconPolicy,   count: null },
  { id: 'pagamentos',   label: 'Pagamentos',    Icon: IconPay,      count: 3 },
  { id: 'sinistros',    label: 'Sinistros',     Icon: IconClaim,    count: null },
  { id: 'configuracoes', label: 'Configurações', Icon: IconSettings, count: null },
];

function Sidebar({ active, onSelect, onLogout }) {
  return (
    <aside className="sidebar" data-screen-label="Sidebar">
      <div className="brand">
        <div className="brand-mark">
          <span style={{position:'relative'}}>FL</span>
        </div>
        <div className="brand-name">
          <strong>FL Portal</strong>
          <small>Financial Lines</small>
        </div>
      </div>

      <div className="nav-section-label">Menu</div>
      <nav className="nav">
        {NAV_ITEMS.map(it => (
          <button
            key={it.id}
            className={'nav-item' + (active === it.id ? ' is-active' : '')}
            onClick={() => onSelect(it.id)}
          >
            <span className="nav-icon"><it.Icon /></span>
            <span>{it.label}</span>
            {it.count != null && <span className="nav-count">{it.count}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-foot">
        <div className="user-card" onClick={onLogout} title="Sair">
          <div className="avatar">RC</div>
          <div className="user-meta">
            <strong>Rafael Camargo</strong>
            <small>Subscritor · Sênior</small>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ crumb, onSearch }) {
  return (
    <div className="topbar">
      <div className="crumb">
        <span>FL Portal</span>
        <span className="sep">/</span>
        {crumb.map((c, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="sep">/</span>}
            {i === crumb.length - 1 ? <strong>{c}</strong> : <span>{c}</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="topbar-right">
        <div className="search">
          <IconSearch />
          <input
            placeholder="Buscar apólices, cotações, clientes…"
            onChange={(e) => onSearch && onSearch(e.target.value)}
          />
        </div>
        <button className="icon-btn" title="Notificações" style={{position:'relative'}}>
          <IconBell />
          <span className="badge" />
        </button>
        <button className="icon-btn" title="Calendário"><IconCalendar /></button>
      </div>
    </div>
  );
}

function PageHead({ eyebrow, title, sub, actions }) {
  return (
    <div className="page-head">
      <div>
        {eyebrow && <span className="t-eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {sub && <div className="page-sub">{sub}</div>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}

function Pill({ tone = 'neutral', children, dot }) {
  const cls = {
    neutral: 'pill pill-neutral',
    accent:  'pill pill-accent',
    warn:    'pill pill-warn',
    danger:  'pill pill-danger',
    info:    'pill pill-info',
  }[tone] || 'pill';
  return (
    <span className={cls}>
      {dot && <span className="dot" />}
      {children}
    </span>
  );
}

function Metric({ label, value, currency, delta, deltaTone = 'pos', caption, sparkline }) {
  return (
    <div className="metric">
      <div className="metric-key">
        <span>{label}</span>
      </div>
      {sparkline && <svg className="metric-spark" viewBox="0 0 84 30" preserveAspectRatio="none">{sparkline}</svg>}
      <div className="metric-val">
        {currency && <span className="currency">{currency}</span>}
        {value}
      </div>
      <div className="metric-foot">
        {delta != null && (
          <span className={'delta' + (deltaTone === 'neg' ? ' neg' : '')}>
            {deltaTone === 'neg' ? <IconArrowDown /> : <IconArrowUp />}
            {delta}
          </span>
        )}
        {caption && <span className="ref">{caption}</span>}
      </div>
    </div>
  );
}

// Tiny sparkline helper — accepts array of values, returns <path/> children.
function Spark({ values, color = 'currentColor', fill = 'none' }) {
  const w = 84, h = 30;
  const min = Math.min(...values), max = Math.max(...values);
  const span = (max - min) || 1;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - ((v - min) / span) * (h - 4) - 2;
    return [x, y];
  });
  const d = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ');
  const fillD = `${d} L${w},${h} L0,${h} Z`;
  return (
    <>
      {fill !== 'none' && <path d={fillD} fill={fill} />}
      <path d={d} stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

Object.assign(window, { Sidebar, Topbar, PageHead, Pill, Metric, Spark, NAV_ITEMS });
