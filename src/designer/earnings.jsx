/* Designer screen 3: Earnings & ratings. */

function DesignerEarnings() {
  const app = useApp();
  const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];
  const earnings = [2140, 2680, 2420, 2980, 3120, 3460, 3420];
  const max = Math.max(...earnings);

  return (
    <div className="screen-enter max-w-[1280px] mx-auto px-10 py-14">
      <div className="flex items-end justify-between mb-10">
        <div>
          <Eyebrow className="mb-3">Designer studio · Lucie Marchetti</Eyebrow>
          <Display className="text-[44px] leading-[1.05]">Earnings & ratings.</Display>
          <p className="mt-3 text-[14px] text-ash">Rolling 7-month view. Payouts every Friday via Stripe Connect.</p>
        </div>
        <Button kind="outline" icon="download">Export statement</Button>
      </div>

      <div className="grid grid-cols-12 gap-5">
        {/* Big number */}
        <Card className="col-span-8 p-8">
          <div className="flex items-start justify-between">
            <div>
              <Eyebrow>This year, gross</Eyebrow>
              <div className="font-display text-[64px] leading-none mt-2 num">$20,220</div>
              <div className="flex items-center gap-3 mt-3 text-[12px]">
                <Pill kind="sage"><Icon name="trending-up" size={11} />+22% vs last year</Pill>
                <span className="text-ash">Next payout · Friday Apr 19 · $1,820</span>
              </div>
            </div>
            <div className="text-right">
              <Eyebrow>Active projects</Eyebrow>
              <div className="font-display text-[40px] leading-none mt-1 num">7</div>
              <div className="text-[11px] text-mute mt-1">3 awaiting your eye</div>
            </div>
          </div>

          {/* Bar chart */}
          <div className="mt-10">
            <div className="flex items-end h-[180px] gap-3 border-b border-line">
              {earnings.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center justify-end gap-2">
                  <div className="font-mono text-[10px] text-ash num">{(v / 1000).toFixed(1)}k</div>
                  <div className="w-full bg-cream relative" style={{ height: `${(v / max) * 140}px` }}>
                    <div className="absolute inset-x-0 bottom-0 bg-clay" style={{ height: i === earnings.length - 1 ? '100%' : `${(v / max) * 80}%` }} />
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-ash">{months[i]}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="col-span-4 p-8">
          <Eyebrow>Your rating</Eyebrow>
          <div className="flex items-baseline gap-3 mt-3">
            <div className="font-display text-[64px] leading-none num">4.93</div>
            <div className="text-[12px] text-ash">from 142 reviews</div>
          </div>
          <div className="mt-5 space-y-2">
            {[
              [5, 124],
              [4, 14],
              [3, 3],
              [2, 1],
              [1, 0],
            ].map(([s, n]) => (
              <div key={s} className="flex items-center gap-3 text-[12px]">
                <div className="num w-3 text-ash">{s}</div>
                <Icon name="star" size={11} className="text-clay" />
                <div className="flex-1 h-1.5 bg-line"><div className="h-full bg-clay" style={{ width: `${(n / 142) * 100}%` }} /></div>
                <div className="num w-8 text-right text-ash">{n}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-line">
            <Eyebrow className="mb-3">Most cited words</Eyebrow>
            <div className="flex flex-wrap gap-2">
              {[
                ['"got it on the first try"', 'lg'],
                ['"listened"', 'md'],
                ['"editorial"', 'md'],
                ['"patient"', 'sm'],
                ['"calm"', 'sm'],
                ['"refined"', 'md'],
                ['"surprised me"', 'sm'],
              ].map(([w, s], i) => (
                <span key={i} className={`px-3 py-1 bg-cream rounded-full font-display italic ${
                  s === 'lg' ? 'text-[18px]' : s === 'md' ? 'text-[14px]' : 'text-[12px]'
                }`}>{w}</span>
              ))}
            </div>
          </div>
        </Card>

        {/* Recent projects table */}
        <Card className="col-span-12 p-0 mt-2">
          <div className="px-6 pt-6 pb-4 flex items-baseline justify-between">
            <Eyebrow>Recent payouts</Eyebrow>
            <div className="flex items-center gap-2 text-[11px] text-mute">
              <button className="hover:text-ink">All</button> · <button className="hover:text-ink">Paid</button> · <button className="hover:text-ink">Pending</button>
            </div>
          </div>
          <div className="grid grid-cols-12 px-6 py-2 border-y border-line bg-cream font-mono text-[10px] uppercase tracking-[0.14em] text-ash">
            <div className="col-span-3">Project</div>
            <div className="col-span-3">Customer</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Concept fee</div>
            <div className="col-span-2 text-right">Revenue share</div>
          </div>
          {[
            { p: 'Bias-cut silk slip',   c: 'Anaïs L.',   s: 'In production', f: 12, r: 84.50 },
            { p: 'Linen jumpsuit',       c: 'Theodora K.', s: 'Approved',      f: 12, r: 46.20 },
            { p: 'Wool overcoat',        c: 'Jules M.',    s: 'Revision 1',    f: 12, r: 0 },
            { p: 'Velvet wrap top',      c: 'Priya S.',    s: 'Awaiting cust.', f: 12, r: 28.40 },
            { p: 'Pleated trouser suit', c: 'Imani O.',    s: 'Delivered',     f: 12, r: 132.00 },
          ].map((row, i) => (
            <div key={i} className="grid grid-cols-12 px-6 py-4 border-b border-line text-[13px] items-center">
              <div className="col-span-3 font-medium">{row.p}</div>
              <div className="col-span-3 text-ash">{row.c}</div>
              <div className="col-span-2"><Pill kind={row.s === 'Delivered' ? 'sage' : row.s === 'Revision 1' ? 'outline' : 'default'}>{row.s}</Pill></div>
              <div className="col-span-2 num">${row.f.toFixed(2)}</div>
              <div className="col-span-2 text-right num font-medium">${row.r.toFixed(2)}</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

window.DesignerEarnings = DesignerEarnings;
