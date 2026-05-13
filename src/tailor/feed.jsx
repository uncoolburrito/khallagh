/* Tailor screen 1: Open projects feed (bid on). */

function TailorFeed() {
  const app = useApp();
  const [bid, setBid] = useState(null);
  const [bidsPlaced, setBidsPlaced] = useState([]);
  const { loading, label, run } = useMockedAction();

  const placeBid = (id) => run('Submitting your bid to Atelier…', () => {
    setBidsPlaced(p => [...p, id]);
    setBid(null);
  });

  return (
    <div className="screen-enter max-w-[1280px] mx-auto px-10 py-14">
      <LoaderOverlay visible={loading} label={label} />

      <div className="flex items-end justify-between mb-10">
        <div>
          <Eyebrow className="mb-3">Atelier Rivière · Montréal · Tailored coats & suiting</Eyebrow>
          <Display className="text-[44px] leading-[1.05]">Open projects.<br/>Bid blind, win on craft.</Display>
        </div>
        <div className="flex items-center gap-6">
          <StatPill label="Bids out"       value="3" trend="Avg. response 18h" />
          <StatPill label="Win rate"       value="42%" trend="last 30 days" />
          <StatPill label="Active orders"  value="2" trend="$1,420 in escrow" />
        </div>
      </div>

      <div className="flex items-center gap-2 mb-6">
        {['Within my specialty', 'All open', 'Local pickup', 'Within 14 days', 'Saved'].map((f, i) => (
          <button key={f} className={`px-4 h-9 text-[12px] font-medium rounded-full border ${i === 0 ? 'bg-ink text-bone border-ink' : 'border-line text-ash hover:border-ink hover:text-ink'}`}>{f}</button>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-5">
        {window.AT.TAILOR_FEED.map((p, i) => {
          const placed = bidsPlaced.includes(p.id);
          return (
            <Card key={p.id} className={`col-span-6 p-6 ${placed ? 'border-clay/50 bg-clay/[0.03]' : ''}`}>
              <div className="flex items-start gap-4">
                <div className="w-16 h-20 bg-cream flex items-center justify-center flex-none">
                  <svg viewBox="0 0 40 60" width="32" height="48">
                    <path d="M 10 8 Q 8 12 10 18 L 8 48 L 32 48 L 30 18 Q 32 12 30 8 Q 25 6 20 6 Q 15 6 10 8 Z" fill="#C66B4A" opacity="0.7" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Pill kind={p.heat === 'Hot' ? 'clay' : p.heat === 'Cooling' ? 'outline' : 'default'}>{p.heat}</Pill>
                    <span className="text-[10px] text-ash font-mono uppercase tracking-[0.14em]">{p.deadline}</span>
                  </div>
                  <Display className="text-[22px] leading-tight">{p.title}</Display>
                  <div className="text-[12px] text-ash mt-1">{p.customer} · {p.city}</div>
                </div>
                <div className="text-right">
                  <Eyebrow>Budget</Eyebrow>
                  <div className="font-display text-[20px] num mt-0.5">{p.budget}</div>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-line grid grid-cols-3 gap-3 text-[12px]">
                <div>
                  <Eyebrow className="mb-1">Fabric</Eyebrow>
                  <div>{p.fabric}</div>
                </div>
                <div>
                  <Eyebrow className="mb-1">Spec sheet</Eyebrow>
                  <button className="text-ash hover:text-ink underline underline-offset-2 inline-flex items-center gap-1">View 14-pt measurements <Icon name="external-link" size={11} /></button>
                </div>
                <div>
                  <Eyebrow className="mb-1">Ship to</Eyebrow>
                  <div className="text-ash">{p.city} · est $34</div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2">
                {placed ? (
                  <Pill kind="sage"><Icon name="check" size={11} />Bid submitted · awaiting customer</Pill>
                ) : (
                  <>
                    <Button kind="ghost" size="sm" icon="bookmark">Save</Button>
                    <Button kind="outline" size="sm" icon="eye">View 3D design</Button>
                    <Button kind="accent" size="sm" iconRight="arrow-right" onClick={() => setBid(p)} className="ml-auto">Place bid</Button>
                  </>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      <Annot visible={app.tips} x={20} y={500} arrow="left" w={240}>
        Tailors see the full 3D design and measurements before bidding — no surprise specs. Customer identity is masked until selected.
      </Annot>

      {bid && <BidModal project={bid} onClose={() => setBid(null)} onSubmit={() => placeBid(bid.id)} />}
    </div>
  );
}

function BidModal({ project, onClose, onSubmit }) {
  const [materials, setMaterials] = useState(180);
  const [labor, setLabor] = useState(300);
  const [days, setDays] = useState(16);
  const platform = Math.round((materials + labor) * 0.12);
  const ship = 30;
  const total = materials + labor + platform + ship;
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-ink/40 backdrop-blur-sm" onClick={onClose}>
      <Card className="w-[680px] p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <div>
            <Eyebrow>Place bid · {project.title}</Eyebrow>
            <Display className="text-[26px] mt-1 leading-tight">{project.customer} · {project.city}</Display>
          </div>
          <button onClick={onClose} className="w-8 h-8 hover:bg-cream flex items-center justify-center"><Icon name="x" size={14} /></button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-5">
          <BidInput label="Materials"      value={materials} setValue={setMaterials} />
          <BidInput label="Labor"          value={labor}     setValue={setLabor} />
          <BidInput label="Delivery (days)" value={days}     setValue={setDays} unit="days" max={45} min={5} />
          <div>
            <Eyebrow className="mb-2">Platform fee · 12%</Eyebrow>
            <div className="font-display text-[24px] num">${platform}</div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-line">
          <Eyebrow className="mb-2">Note to customer</Eyebrow>
          <textarea rows={3} placeholder="Mention your specialty, fabric sourcing plan, or hand-finishing." className="w-full bg-paper border border-line px-4 py-3 text-[13px] focus:outline-none focus:border-ink resize-none" />
        </div>

        <div className="mt-6 flex items-baseline justify-between pt-5 border-t border-line">
          <div>
            <Eyebrow>Customer pays</Eyebrow>
            <div className="font-display text-[40px] num">${total}</div>
            <div className="text-[11px] text-ash mt-0.5">You receive ${materials + labor} after platform & shipping. Held in escrow until release.</div>
          </div>
          <div className="flex items-center gap-3">
            <Button kind="ghost" onClick={onClose}>Cancel</Button>
            <Button kind="accent" iconRight="send" onClick={onSubmit}>Submit bid</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
function BidInput({ label, value, setValue, unit = '$', max = 4000, min = 0 }) {
  return (
    <div>
      <Eyebrow className="mb-2">{label}</Eyebrow>
      <div className="flex items-center gap-2 bg-paper border border-line px-3 h-11">
        <span className="text-ash text-[12px]">{unit === '$' ? '$' : ''}</span>
        <input type="number" value={value} onChange={(e) => setValue(+e.target.value || 0)} min={min} max={max} className="flex-1 bg-transparent focus:outline-none text-[16px] num" />
        {unit !== '$' && <span className="text-ash text-[11px]">{unit}</span>}
      </div>
    </div>
  );
}

window.TailorFeed = TailorFeed;
