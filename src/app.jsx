/* App: top-level router for role + screen. */

function App() {
  const [role, setRole] = useState('customer');
  const [screen, setScreen] = useState('landing');
  const [tips, setTips] = useState(false);
  const [project, setProject] = useState(null);

  const switchRole = (r) => {
    setRole(r);
    setScreen(r === 'customer' ? 'landing' : r === 'designer' ? 'queue' : 'feed');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const go = (r, s) => {
    setRole(r);
    setScreen(s);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const personas = {
    customer: { name: 'Anaïs L.',          sub: 'Paris · Customer' },
    designer: { name: 'Lucie Marchetti',   sub: 'Milan · Senior designer' },
    tailor:   { name: 'Atelier Rivière',   sub: 'Montréal · Tailor' },
  };
  const p = personas[role];

  const ctxVal = useMemo(() => ({
    role, screen, tips, setTips,
    switchRole, go,
    project, setProject,
    currentName: p.name, currentSub: p.sub,
  }), [role, screen, tips, project]);

  return (
    <AppCtx.Provider value={ctxVal}>
      <TopBar />
      <main key={role + '-' + screen}>
        {role === 'customer' && screen === 'landing'      && <CustomerLanding />}
        {role === 'customer' && screen === 'brief'        && <CustomerBrief />}
        {role === 'customer' && screen === 'measurements' && <CustomerMeasurements />}
        {role === 'customer' && screen === 'design'       && <CustomerDesign />}
        {role === 'customer' && screen === 'bids'         && <CustomerBids />}
        {role === 'customer' && screen === 'production'   && <CustomerProduction />}
        {role === 'customer' && screen === 'delivery'     && <CustomerDelivery />}
        {role === 'designer' && screen === 'queue'        && <DesignerQueue />}
        {role === 'designer' && screen === 'workspace'    && <DesignerWorkspace />}
        {role === 'designer' && screen === 'earnings'     && <DesignerEarnings />}
        {role === 'tailor'   && screen === 'feed'         && <TailorFeed />}
        {role === 'tailor'   && screen === 'orders'       && <TailorOrders />}
        {role === 'tailor'   && screen === 'fabrics'      && <TailorFabrics />}
      </main>
      <footer className="border-t border-line bg-paper mt-20">
        <div className="max-w-[1280px] mx-auto px-10 py-10 flex items-center justify-between text-[11px] text-ash">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-full border border-ink flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-clay" />
            </div>
            <span className="font-display text-[14px] text-ink">Atelier</span>
            <span className="font-mono uppercase tracking-[0.14em]">© 2026 · Made for you, exactly</span>
          </div>
          <div className="flex items-center gap-6 font-mono uppercase tracking-[0.14em]">
            <span>How it works</span><span>Become a designer</span><span>Tailor partnership</span><span>Press</span>
          </div>
        </div>
      </footer>
    </AppCtx.Provider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
