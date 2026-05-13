/* Tailor screen 2: Active orders board with milestone advancement. */

function TailorOrders() {
  const app = useApp();
  const [orders, setOrders] = useState([
    {
      id: 'o1', title: 'Bias-cut silk slip', customer: 'Anaïs L.', city: 'Paris',
      total: 726, stepIdx: 2, due: 'Apr 28', heat: 'On track',
      note: 'Cowl is basted. Confirm fitting Thu before final stitching.',
    },
    {
      id: 'o2', title: 'Linen jumpsuit', customer: 'Theodora K.', city: 'London',
      total: 412, stepIdx: 0, due: 'May 12', heat: 'New',
      note: 'Belgian linen ordered. ETA Tuesday.',
    },
  ]);
  const [openId, setOpenId] = useState('o1');
  const [internalNote, setInternalNote] = useState('Cowl is basted. Confirm fitting Thu before final stitching.');
  const { loading, label, run } = useMockedAction();

  const open = orders.find(o => o.id === openId);
  const advance = (id) => run('Advancing milestone & notifying customer…', () => {
    setOrders(os => os.map(o => o.id === id ? { ...o, stepIdx: Math.min(o.stepIdx + 1, 6) } : o));
  });

  return (
    <div className="screen-enter max-w-[1280px] mx-auto px-10 py-14">
      <LoaderOverlay visible={loading} label={label} />

      <div className="flex items-end justify-between mb-10">
        <div>
          <Eyebrow className="mb-3">Active orders · 2 in production · $1,138 in escrow</Eyebrow>
          <Display className="text-[44px] leading-[1.05]">The bench, today.</Display>
        </div>
        <div className="flex items-center gap-2">
          <Button kind="ghost" icon="calendar">Week view</Button>
          <Button kind="outline" icon="printer">Print run sheet</Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5">
        {/* Order list */}
        <div className="col-span-4 space-y-3">
          {orders.map(o => (
            <button key={o.id} onClick={() => { setOpenId(o.id); setInternalNote(o.note); }} className="block w-full text-left">
              <Card className={`p-5 transition-all ${openId === o.id ? 'border-ink' : 'border-line hover:border-ash'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <Pill kind={o.heat === 'On track' ? 'sage' : 'clay'}>{o.heat}</Pill>
                  <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-ash">Due {o.due}</span>
                </div>
                <div className="font-display text-[18px] leading-tight">{o.title}</div>
                <div className="text-[12px] text-ash mt-1">{o.customer} · {o.city}</div>
                <div className="mt-3 flex items-center gap-1">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className={`flex-1 h-1 rounded-full ${i < o.stepIdx ? 'bg-clay' : i === o.stepIdx ? 'bg-clay/40' : 'bg-line'}`} />
                  ))}
                </div>
                <div className="mt-2 flex items-baseline justify-between text-[11px]">
                  <span className="text-ash">Step {o.stepIdx + 1} of 6 · {window.AT.PRODUCTION_MILESTONES[o.stepIdx]?.label}</span>
                  <span className="font-display text-[14px] num">${o.total}</span>
                </div>
              </Card>
            </button>
          ))}

          <Card className="p-5 border-dashed">
            <div className="text-[12px] text-ash text-center">Pick up a new project from the <button onClick={() => app.go('tailor', 'feed')} className="underline underline-offset-2 text-ink">open bids feed</button></div>
          </Card>
        </div>

        {/* Active order detail */}
        {open && (
          <div className="col-span-8">
            <Card className="p-8">
              <div className="flex items-start justify-between">
                <div>
                  <Eyebrow className="mb-2">Order detail · {open.id.toUpperCase()}</Eyebrow>
                  <Display className="text-[28px] leading-tight">{open.title}</Display>
                  <div className="text-[12px] text-ash mt-1">{open.customer} · {open.city} · Due {open.due}</div>
                </div>
                <Button kind="accent" size="sm" icon="check-circle" onClick={() => advance(open.id)}>
                  Advance to "{window.AT.PRODUCTION_MILESTONES[Math.min(open.stepIdx + 1, 5)].label}"
                </Button>
              </div>

              {/* Milestone tracker (mirrors customer view) */}
              <div className="mt-8 relative">
                <div className="absolute left-[14px] top-3 bottom-3 w-px bg-line" />
                <div className="absolute left-[14px] top-3 w-px bg-clay" style={{ height: `${(open.stepIdx / 5) * 100}%` }} />
                <ol className="space-y-4">
                  {window.AT.PRODUCTION_MILESTONES.map((m, i) => {
                    const done = i < open.stepIdx;
                    const active = i === open.stepIdx;
                    return (
                      <li key={m.id} className="relative pl-12">
                        <div className={`absolute left-0 top-0 w-7 h-7 rounded-full flex items-center justify-center border-2 ${
                          done ? 'bg-clay border-clay text-bone' :
                          active ? 'bg-bone border-clay ring-4 ring-clay/15' : 'bg-bone border-line'
                        }`}>
                          {done ? <Icon name="check" size={12} /> : <div className={`w-2 h-2 rounded-full ${active ? 'bg-clay' : 'bg-line'}`} />}
                        </div>
                        <div className="flex items-baseline justify-between">
                          <div className={`font-display text-[16px] ${active || done ? 'text-ink' : 'text-mute'}`}>{m.label}</div>
                          <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-mute">
                            {done ? 'Done' : active ? 'You are here' : 'Pending'}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </Card>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <Card className="p-6">
                <Eyebrow className="mb-3">Internal notes · only your team sees this</Eyebrow>
                <textarea
                  value={internalNote} onChange={(e) => setInternalNote(e.target.value)}
                  rows={4}
                  className="w-full bg-paper border border-line px-3 py-2 text-[13px] focus:outline-none focus:border-ink resize-none"
                />
                <div className="text-[10px] text-mute mt-2 font-mono uppercase tracking-[0.12em]">Auto-saved · 3s ago</div>
              </Card>

              <Card className="p-6">
                <Eyebrow className="mb-3">Customer's 14-pt profile</Eyebrow>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[12px]">
                  {[
                    ['Bust',         '34.5"'],
                    ['Underbust',    '29.0"'],
                    ['Waist',        '26.5"'],
                    ['Hip',          '37.0"'],
                    ['Shoulder',     '15.0"'],
                    ['Arm length',   '23.5"'],
                    ['Back length',  '15.5"'],
                    ['Inseam',       '30.0"'],
                  ].map(([l, v]) => (
                    <div key={l} className="flex justify-between border-b border-line/60 pb-1">
                      <span className="text-ash">{l}</span>
                      <span className="num">{v}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-4 text-[12px] text-ash underline underline-offset-2 hover:text-ink">View all 14 points + diagram</button>
              </Card>
            </div>

            <Annot visible={app.tips} x={20} y={760} arrow="left" w={240}>
              The customer sees the same milestone tracker — when the tailor advances, they're notified. Internal notes stay private.
            </Annot>
          </div>
        )}
      </div>
    </div>
  );
}

window.TailorOrders = TailorOrders;
