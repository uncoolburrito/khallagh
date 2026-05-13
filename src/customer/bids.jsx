/* Customer Step 4: Tailor bids. */

function CustomerBids() {
  const app = useApp();
  const [selected, setSelected] = useState(null);
  const { loading, label, run } = useMockedAction();

  const proceed = () => {
    if (!selected) return;
    run('Funding escrow and notifying tailor…', () => app.go('customer', 'production'));
  };

  return (
    <div className="screen-enter max-w-[1280px] mx-auto px-10 py-14">
      <LoaderOverlay visible={loading} label={label} />

      <div className="flex items-end justify-between mb-10">
        <div>
          <Eyebrow className="mb-3">Step 04 · Tailor bids · 3 received in 18 hours</Eyebrow>
          <Display className="text-[44px] leading-[1.05]">Three vetted tailors,<br/>three honest quotes.</Display>
          <p className="mt-4 text-[14px] text-ash max-w-[520px]">
            Tailors bid blind on the design. Each one has been quality-checked through three test garments before they reach you.
          </p>
        </div>
        <div className="relative">
          <Pill kind="outline" className="mb-3"><Icon name="check-circle-2" size={11} />Design approved 2 hours ago</Pill>
          <Annot visible={app.tips} x={-260} y={20} arrow="right" w={240}>
            Three bids instead of one keeps tailors honest and gives the customer agency without overwhelming them.
          </Annot>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5">
        {window.AT.TAILORS.map((t, i) => {
          const total = t.materials + t.labor + t.platform + t.shipping;
          const isSel = selected === t.id;
          return (
            <Card key={t.id} className={`col-span-4 p-0 overflow-hidden transition-all ${isSel ? 'border-ink shadow-[0_18px_40px_-20px_rgba(31,27,23,0.4)]' : ''}`}>
              {/* Portfolio strip */}
              <div className="grid grid-cols-4 gap-px bg-line">
                {t.portfolio.map((p, j) => (
                  <EdImage key={j} src={p} ratio={1} />
                ))}
              </div>

              <div className="p-6">
                <div className="flex items-start gap-3">
                  <EdImage src={t.avatar} className="w-11 h-11 rounded-full flex-none" />
                  <div className="flex-1">
                    <div className="font-display text-[20px] leading-tight">{t.name}</div>
                    <div className="text-[11px] text-ash mt-0.5 flex items-center gap-1.5"><Icon name="map-pin" size={11} />{t.city}</div>
                  </div>
                  {i === 0 && <Pill kind="clay">Featured</Pill>}
                </div>

                <div className="mt-4 flex items-center gap-1 text-[12px]">
                  <Icon name="star" size={12} className="text-clay" />
                  <span className="font-medium num">{t.rating}</span>
                  <span className="text-ash">· {t.reviews} commissions</span>
                </div>

                <p className="mt-3 text-[12.5px] text-ash leading-relaxed italic border-l-2 border-clay pl-3">
                  "{t.note}"
                </p>

                <div className="mt-5 pt-4 border-t border-line space-y-2 text-[13px]">
                  <Row label="Specialty"  value={t.specialty} />
                  <Row label="Delivery"   value={t.delivery} muted />
                </div>

                <div className="mt-5 pt-4 border-t border-line space-y-1.5 text-[13px]">
                  <Eyebrow className="mb-2">Itemized quote</Eyebrow>
                  <PriceRow label="Materials"      value={t.materials} />
                  <PriceRow label="Labor"          value={t.labor} />
                  <PriceRow label="Platform · 12%" value={t.platform} small />
                  <PriceRow label="Shipping"       value={t.shipping} small />
                  <div className="pt-2 mt-2 border-t border-line flex items-baseline justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash">Total</span>
                    <span className="font-display text-[26px] num">${total}</span>
                  </div>
                </div>

                <Button
                  kind={isSel ? 'primary' : 'outline'}
                  size="lg"
                  className="w-full mt-5"
                  icon={isSel ? 'check' : undefined}
                  onClick={() => setSelected(t.id)}
                >
                  {isSel ? 'Selected' : 'Choose this tailor'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Trust band */}
      <div className="mt-12 grid grid-cols-4 gap-5">
        {[
          { i: 'shield-check', t: 'Escrow held',     d: 'Funds release only after your 7-day inspection window.' },
          { i: 'rotate-cw',    t: 'Free alterations', d: 'One round of fit corrections at the tailor\'s cost.' },
          { i: 'eye',          t: 'Mid-build fitting', d: 'Optional 15-min video call before final stitching.' },
          { i: 'package',      t: 'Tracked shipping', d: 'Insured against transit damage up to total order value.' },
        ].map((b, i) => (
          <div key={i} className="flex items-start gap-3 py-4 border-t border-line">
            <Icon name={b.i} size={18} className="text-clay flex-none mt-0.5" />
            <div>
              <div className="text-[13px] font-medium">{b.t}</div>
              <div className="text-[12px] text-ash leading-snug mt-0.5">{b.d}</div>
            </div>
          </div>
        ))}
      </div>

      <ScreenFooter
        left={selected ? <span>You're choosing <span className="font-medium text-ink">{window.AT.TAILORS.find(t => t.id === selected)?.name}</span>. Full payment will be held in escrow.</span> : <span>Select a tailor to proceed. You can chat with any of them before deciding.</span>}
        secondary="Back to design"
        primary={selected ? "Fund escrow and start production" : "Select a tailor first"}
        onPrimary={proceed}
        onSecondary={() => app.go('customer', 'design')}
      />
    </div>
  );
}

function Row({ label, value, muted }) {
  return (
    <div className="flex justify-between">
      <span className="text-ash">{label}</span>
      <span className={muted ? 'text-ash' : 'font-medium'}>{value}</span>
    </div>
  );
}
function PriceRow({ label, value, small }) {
  return (
    <div className="flex justify-between items-baseline">
      <span className={`${small ? 'text-mute text-[12px]' : 'text-ash'}`}>{label}</span>
      <span className={`num ${small ? 'text-mute text-[12px]' : ''}`}>${value}</span>
    </div>
  );
}

window.CustomerBids = CustomerBids;
