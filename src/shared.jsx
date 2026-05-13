/* Shared building blocks: typography, buttons, layout, image, annotation, mock loader. */

const { useState, useEffect, useRef, createContext, useContext, useMemo, useCallback } = React;

// ---------- App-wide context (tooltips, current screen, project state) ----------

const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);

// ---------- Lucide icon helper ----------

function Icon({ name, size = 16, stroke = 1.5, className = '', style }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = '';
    const svg = window.lucide.createElement(window.lucide.icons[toPascal(name)] || window.lucide.icons.Circle);
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('stroke-width', stroke);
    ref.current.appendChild(svg);
  }, [name, size, stroke]);
  return <span ref={ref} className={"inline-flex items-center justify-center " + className} style={style} />;
}
function toPascal(s) {
  return s.split('-').map(p => p[0].toUpperCase() + p.slice(1)).join('');
}

// ---------- Buttons ----------

function Button({ kind = 'primary', size = 'md', children, className = '', icon, iconRight, ...rest }) {
  const base = 'inline-flex items-center justify-center gap-2 font-medium tracking-tight transition-colors disabled:opacity-50 disabled:cursor-not-allowed select-none';
  const sizes = {
    sm: 'h-8 px-3 text-[12px]',
    md: 'h-10 px-5 text-[13px]',
    lg: 'h-12 px-7 text-[14px]',
  };
  const kinds = {
    primary:   'bg-ink text-bone hover:bg-black',
    accent:    'bg-clay text-bone hover:bg-clayhi',
    ghost:     'bg-transparent text-ink hover:bg-cream',
    outline:   'bg-transparent text-ink border border-ink/70 hover:bg-ink hover:text-bone',
    soft:      'bg-cream text-ink hover:bg-line',
    link:      'bg-transparent text-ink underline underline-offset-4 decoration-clay hover:decoration-2 px-0',
  };
  return (
    <button className={`${base} ${sizes[size]} ${kinds[kind]} ${className}`} {...rest}>
      {icon && <Icon name={icon} size={size === 'sm' ? 14 : 16} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 14 : 16} />}
    </button>
  );
}

// ---------- Typography ----------

function Eyebrow({ children, className = '' }) {
  return <div className={`font-mono text-[10px] uppercase tracking-[0.18em] text-ash ${className}`}>{children}</div>;
}
function Display({ children, as: As = 'h1', className = '' }) {
  return <As className={`font-display font-light tracking-tight text-ink ${className}`} style={{ fontVariationSettings: '"SOFT" 50, "WONK" 0' }}>{children}</As>;
}

// ---------- Image with editorial caption-fallback ----------

function EdImage({ src, alt = '', className = '', ratio, label, children }) {
  const [loaded, setLoaded] = useState(false);
  const [err, setErr] = useState(false);
  const url = window.AT.UNSPLASH[src] || src;
  return (
    <div className={`relative overflow-hidden img-fade ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      {!err && (
        <img
          src={url}
          alt={alt}
          onLoad={() => setLoaded(true)}
          onError={() => setErr(true)}
          className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          draggable="false"
        />
      )}
      {err && (
        <div className="absolute inset-0 flex items-center justify-center text-mute font-mono text-[10px] uppercase tracking-widest paper-tex">
          {label || alt || 'editorial image'}
        </div>
      )}
      {children}
    </div>
  );
}

// ---------- Annotation tooltip (toggleable) ----------

function Annot({ children, x = 0, y = 0, w = 220, arrow = 'top', visible }) {
  if (!visible) return null;
  return (
    <div
      className="annot"
      data-arrow={arrow}
      style={{
        left: typeof x === 'number' ? x : undefined,
        top:  typeof y === 'number' ? y : undefined,
        right: x === 'auto' ? undefined : undefined,
        width: w,
      }}
    >
      <div className="flex items-start gap-2">
        <div className="mt-[2px] w-[6px] h-[6px] rounded-full bg-clay flex-none" />
        <div>{children}</div>
      </div>
    </div>
  );
}

// ---------- Pill / Tag ----------

function Pill({ children, kind = 'default', className = '' }) {
  const styles = {
    default: 'bg-cream text-ink',
    ink:     'bg-ink text-bone',
    clay:    'bg-clay text-bone',
    outline: 'border border-line text-ash',
    sage:    'bg-sage/15 text-sage',
  };
  return <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-tight ${styles[kind]} ${className}`}>{children}</span>;
}

// ---------- Card ----------

function Card({ children, className = '', as: As = 'div', ...rest }) {
  return <As className={`bg-paper border border-line ${className}`} {...rest}>{children}</As>;
}

// ---------- Loader overlay (1.5s stubbed API) ----------

function LoaderOverlay({ visible, label }) {
  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-bone/85 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="spinner" />
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash">{label || 'Working…'}</div>
      </div>
    </div>
  );
}

function useMockedAction() {
  const [loading, setLoading] = useState(false);
  const [label, setLabel] = useState('');
  const run = useCallback((lab, fn) => {
    setLoading(true); setLabel(lab);
    return new Promise(res => {
      setTimeout(() => {
        setLoading(false);
        const r = typeof fn === 'function' ? fn() : undefined;
        res(r);
      }, 1500);
    });
  }, []);
  return { loading, label, run };
}

// ---------- Top chrome: brand mark + role switcher + tooltip toggle ----------

function TopBar() {
  const app = useApp();
  return (
    <header className="sticky top-0 z-50 bg-bone/90 backdrop-blur border-b border-line">
      <div className="max-w-[1280px] mx-auto px-10 h-[68px] flex items-center justify-between">
        <a href="#" onClick={(e) => { e.preventDefault(); app.go('customer', 'landing'); }} className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-full border border-ink flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-clay" />
          </div>
          <div className="font-display text-[22px] tracking-tight leading-none">Atelier</div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash ml-2 pl-3 border-l border-line">Made for you, exactly</div>
        </a>

        <RoleSwitcher />

        <div className="flex items-center gap-3">
          <TooltipToggle />
          <div className="flex items-center gap-2 pl-3 border-l border-line">
            <EdImage src="av3" className="w-8 h-8 rounded-full" />
            <div className="leading-tight">
              <div className="text-[12px] font-medium">{app.currentName}</div>
              <div className="text-[10px] text-mute">{app.currentSub}</div>
            </div>
          </div>
        </div>
      </div>
      <FlowRail />
    </header>
  );
}

function RoleSwitcher() {
  const app = useApp();
  const roles = [
    { id: 'customer', label: 'Customer' },
    { id: 'designer', label: 'Designer' },
    { id: 'tailor',   label: 'Tailor' },
  ];
  return (
    <div className="flex items-center gap-0 p-1 bg-cream rounded-full border border-line">
      {roles.map(r => (
        <button
          key={r.id}
          onClick={() => app.switchRole(r.id)}
          className={`px-4 h-8 text-[12px] font-medium rounded-full transition-colors ${app.role === r.id ? 'bg-ink text-bone' : 'text-ash hover:text-ink'}`}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}

function TooltipToggle() {
  const app = useApp();
  return (
    <button
      onClick={() => app.setTips(!app.tips)}
      className={`flex items-center gap-2 h-8 px-3 rounded-full text-[11px] font-medium border transition-colors ${app.tips ? 'bg-ink text-bone border-ink' : 'bg-transparent text-ash border-line hover:text-ink'}`}
      title="Toggle design rationale tooltips"
    >
      <Icon name="message-square-text" size={13} />
      <span className="font-mono uppercase tracking-[0.14em]">Rationale {app.tips ? 'on' : 'off'}</span>
    </button>
  );
}

// ---------- Flow breadcrumb rail (per role) ----------

const FLOWS = {
  customer: [
    { id: 'landing',      label: '01 — Brief' },
    { id: 'measurements', label: '02 — Measure' },
    { id: 'design',       label: '03 — 3D design' },
    { id: 'bids',         label: '04 — Tailor bids' },
    { id: 'production',   label: '05 — Production' },
    { id: 'delivery',     label: '06 — Delivery' },
  ],
  designer: [
    { id: 'queue',     label: 'Project queue' },
    { id: 'workspace', label: '3D workspace' },
    { id: 'earnings',  label: 'Earnings' },
  ],
  tailor: [
    { id: 'feed',     label: 'Open projects' },
    { id: 'orders',   label: 'Active orders' },
    { id: 'fabrics',  label: 'Earnings & fabrics' },
  ],
};

function FlowRail() {
  const app = useApp();
  const flow = FLOWS[app.role];
  const idx = flow.findIndex(s => s.id === app.screen);
  return (
    <div className="border-t border-line">
      <div className="max-w-[1280px] mx-auto px-10 h-10 flex items-center gap-1 overflow-x-auto no-scrollbar">
        {flow.map((s, i) => {
          const active = i === idx;
          const past = i < idx && app.role === 'customer';
          return (
            <button
              key={s.id}
              onClick={() => app.go(app.role, s.id)}
              className={`flex items-center gap-2 px-3 h-7 rounded-full text-[11px] font-medium tracking-tight transition-colors ${
                active ? 'bg-ink text-bone' :
                past   ? 'text-ash hover:text-ink' :
                         'text-mute hover:text-ink'
              }`}
            >
              {past && <Icon name="check" size={11} />}
              <span className="font-mono uppercase tracking-[0.12em]">{s.label}</span>
            </button>
          );
        })}
        <div className="ml-auto text-[10px] text-mute font-mono tracking-[0.14em] uppercase">
          {app.role === 'customer' ? 'Project · Anaïs L. · #PRJ-2086' : app.role === 'designer' ? 'Studio · Lucie M.' : 'Atelier Rivière · Montréal'}
        </div>
      </div>
    </div>
  );
}

// ---------- Footer slat for screens ----------

function ScreenFooter({ left, primary, secondary, onPrimary, onSecondary }) {
  return (
    <div className="border-t border-line bg-paper">
      <div className="max-w-[1280px] mx-auto px-10 h-[88px] flex items-center justify-between">
        <div className="text-[12px] text-ash">{left}</div>
        <div className="flex items-center gap-3">
          {secondary && <Button kind="ghost" onClick={onSecondary} size="lg">{secondary}</Button>}
          {primary && <Button kind="accent" onClick={onPrimary} size="lg" iconRight="arrow-right">{primary}</Button>}
        </div>
      </div>
    </div>
  );
}

// ---------- Section heading ----------

function SectionHead({ eyebrow, title, lede, right, className = '' }) {
  return (
    <div className={`flex items-end justify-between gap-10 ${className}`}>
      <div className="max-w-[640px]">
        {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
        <Display className="text-[44px] leading-[1.05]">{title}</Display>
        {lede && <p className="mt-4 text-[15px] text-ash leading-relaxed max-w-[520px]">{lede}</p>}
      </div>
      {right}
    </div>
  );
}

// ---------- Expose globals ----------

Object.assign(window, {
  useApp, AppCtx, Icon, Button, Eyebrow, Display, EdImage, Annot, Pill,
  Card, LoaderOverlay, useMockedAction, TopBar, ScreenFooter, SectionHead,
});
