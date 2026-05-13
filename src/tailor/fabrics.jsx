/* Tailor screen 3: Earnings & partner fabric catalog. */

function TailorFabrics() {
  const [cart, setCart] = useState([]);
  const toggleCart = (id) => setCart(c => c.includes(id) ? c.filter(x => x !== id) : [...c, id]);
  const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];
  const earnings = [1820, 2240, 1980, 2620, 2840, 2960, 2840];
  const max = Math.max(...earnings);

  return (
    <div className="screen-enter max-w-[1280px] mx-auto px-10 py-14">
      <div className="flex items-end justify-between mb-10">
        <div>
          <Eyebrow className="mb-3">Atelier Rivière · Earnings & sourcing</Eyebrow>
          <Display className="text-[44px] leading-[1.05]">Books & bolts.</Display>
        </div>
        <div className="flex items-center gap-2">
          <Button kind="ghost" icon="download">Statement (CSV)</Button>
          <Button kind="outline" icon="receipt">Tax pack 2025</Button>
        </div>
      </div>

      {/* Earnings */}
      <div className="grid grid-cols-12 gap-5 mb-10">
        <Card className="col-span-8 p-8">
          <div className="flex items-start justify-between">
            <div>
              <Eyebrow>YTD revenue · after platform fee</Eyebrow>
              <div className="font-display text-[56px] leading-none mt-2 num">$17,300</div>
              <div className="flex items-center gap-3 mt-3 text-[12px]">
                <Pill kind="sage"><Icon name="trending-up" size={11} />+18% vs last year</Pill>
                <span className="text-ash">Next payout · Fri Apr 19 · $1,242</span>
              </div>
            </div>
            <div className="text-right">
              <Eyebrow>Garments delivered</Eyebrow>
              <div className="font-display text-[40px] leading-none mt-1 num">38</div>
              <div className="text-[11px] text-mute mt-1">Avg. 9 days production</div>
            </div>
          </div>

          <div className="mt-10 flex items-end h-[160px] gap-3 border-b border-line">
            {earnings.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center justify-end gap-2">
                <div className="font-mono text-[10px] text-ash num">{(v / 1000).toFixed(1)}k</div>
                <div className="w-full bg-cream" style={{ height: `${(v / max) * 120}px` }}>
                  <div className="h-full bg-clay" style={{ opacity: i === earnings.length - 1 ? 1 : 0.7 }} />
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-ash">{months[i]}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="col-span-4 p-8">
          <Eyebrow>Repeat customers</Eyebrow>
          <div className="font-display text-[48px] num leading-none mt-2">14</div>
          <div className="text-[12px] text-ash">37% of all commissions</div>

          <div className="mt-6 pt-6 border-t border-line">
            <Eyebrow className="mb-3">Last 5 garments</Eyebrow>
            <div className="space-y-2">
              {[
                ['Silk slip dress',     'A. L.',     '$634'],
                ['Wool overcoat',       'J. M.',     '$1,090'],
                ['Pleated trousers',    'I. O.',     '$420'],
                ['Linen jacket',        'T. K.',     '$510'],
                ['Velvet wrap top',     'P. S.',     '$298'],
              ].map(([t, c, v], i) => (
                <div key={i} className="flex items-baseline justify-between text-[12px] py-1 border-b border-line/60">
                  <div className="flex-1">{t}</div>
                  <div className="text-ash mx-3">{c}</div>
                  <div className="num font-medium">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Fabric catalog */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <Eyebrow className="mb-2">Partner fabric catalog</Eyebrow>
          <Display className="text-[32px] leading-tight">Wholesale rates, no minimums.</Display>
          <p className="text-[13px] text-ash mt-2 max-w-[440px]">Source for an active order with one click. Atelier handles billing and ships directly to your studio.</p>
        </div>
        <div className="flex items-center gap-3">
          <input placeholder="Search fabrics, suppliers…" className="bg-paper border border-line px-4 h-10 text-[13px] w-72 focus:outline-none focus:border-ink" />
          {cart.length > 0 && (
            <Button kind="accent" iconRight="arrow-right" size="md">
              Order {cart.length} swatch{cart.length === 1 ? '' : 'es'}
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        {window.AT.FABRIC_CATALOG.map(f => {
          const inCart = cart.includes(f.id);
          return (
            <Card key={f.id} className={`col-span-4 p-0 overflow-hidden transition-all ${inCart ? 'border-clay' : ''}`}>
              <EdImage src={f.swatch} ratio={4/3} />
              <div className="p-5">
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="font-display text-[18px] leading-tight">{f.name}</div>
                    <div className="text-[11px] text-ash mt-1">{f.supplier}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-[18px] num">{f.price}</div>
                    <Pill kind={f.stock === 'In stock' ? 'sage' : f.stock === 'Backorder' ? 'outline' : 'clay'} className="mt-1">{f.stock}</Pill>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <Button kind="ghost" size="sm" icon="eye">Spec sheet</Button>
                  <Button
                    kind={inCart ? 'primary' : 'outline'} size="sm"
                    icon={inCart ? 'check' : 'plus'}
                    onClick={() => toggleCart(f.id)}
                    className="ml-auto"
                  >
                    {inCart ? 'Added' : 'Order swatch'}
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

window.TailorFabrics = TailorFabrics;
