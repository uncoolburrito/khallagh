/* Customer Step 1a: Landing page. */

function CustomerLanding() {
  const app = useApp();
  return (
    <div className="screen-enter">
      {/* Hero */}
      <section className="max-w-[1280px] mx-auto px-10 pt-16 pb-20">
        <div className="grid grid-cols-12 gap-8 items-end">
          <div className="col-span-7 relative">
            <Eyebrow className="mb-6">Vol. 04 · Spring/Summer 26</Eyebrow>
            <Display className="text-[88px] leading-[0.95] tracking-[-0.02em]">
              The clothes you<br/>
              <em className="not-italic" style={{ fontStyle: 'italic', fontVariationSettings: '"opsz" 144, "SOFT" 100' }}>can't quite</em> find,<br/>
              made to your measure.
            </Display>
            <p className="mt-8 text-[17px] text-ash leading-relaxed max-w-[480px]">
              You describe it. A designer renders it in 3D. You approve it, then a vetted
              tailor sews it. Escrow held until you say it fits.
            </p>
            <div className="mt-10 flex items-center gap-4">
              <Button kind="accent" size="lg" iconRight="arrow-right" onClick={() => app.go('customer', 'brief')}>
                Start a project
              </Button>
              <Button kind="link" size="lg">See how it works</Button>
            </div>

            {/* Process strip */}
            <div className="mt-16 grid grid-cols-4 gap-6 border-t border-line pt-6">
              {[
                { n: '01', t: 'Brief',     s: '5 minutes' },
                { n: '02', t: 'Render',   s: '48 hours' },
                { n: '03', t: 'Approve',  s: 'Up to 2 revisions' },
                { n: '04', t: 'Receive',  s: '10–24 days' },
              ].map((s, i) => (
                <div key={i}>
                  <div className="font-mono text-[10px] text-mute tracking-[0.18em]">{s.n}</div>
                  <div className="font-display text-[20px] mt-1">{s.t}</div>
                  <div className="text-[12px] text-ash mt-0.5">{s.s}</div>
                </div>
              ))}
            </div>

            <Annot visible={app.tips} x={-12} y={20} arrow="left" w={240}>
              The headline frames the gap — between fast fashion and traditional tailoring —
              that the rest of the marketing has to keep proving.
            </Annot>
          </div>

          <div className="col-span-5">
            <EdImage src="hero1" ratio={4/5} label="editorial hero · woman in clay silk" />
            <div className="mt-3 flex items-center justify-between text-[11px] text-ash">
              <span className="font-mono uppercase tracking-[0.16em]">Project 0186 · Anaïs L.</span>
              <span className="font-mono uppercase tracking-[0.16em]">Bias slip · silk charmeuse</span>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof band */}
      <section className="border-y border-line bg-paper">
        <div className="max-w-[1280px] mx-auto px-10 py-14 grid grid-cols-12 gap-8">
          <div className="col-span-3">
            <Eyebrow>What women say</Eyebrow>
            <Display className="text-[28px] mt-3 leading-tight">2,400 garments<br/>made this year.</Display>
            <div className="mt-6 flex items-center gap-1.5">
              {[1,2,3,4,5].map(i => <Icon key={i} name="star" size={14} className="text-clay" />)}
              <span className="ml-2 text-[12px] text-ash num">4.91 across 1,308 reviews</span>
            </div>
          </div>
          {window.AT.STYLISTS_QUOTES.map((q, i) => (
            <div key={i} className="col-span-3 border-l border-line pl-6">
              <Icon name="quote" size={18} className="text-clay mb-3" />
              <p className="font-display text-[20px] leading-[1.3] italic">"{q.body}"</p>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ash">{q.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="max-w-[1280px] mx-auto px-10 py-20">
        <SectionHead
          eyebrow="Recent commissions"
          title="A few things our customers couldn't find anywhere else."
          right={<Button kind="ghost" iconRight="arrow-up-right">All commissions</Button>}
        />
        <div className="mt-12 grid grid-cols-12 gap-5">
          {[
            { src: 'ed2', span: 'col-span-5 row-span-2', label: 'Bias-cut silk slip · Anaïs L.' },
            { src: 'ed3', span: 'col-span-4', label: 'Tailored wool coat · Jules M.' },
            { src: 'ed4', span: 'col-span-3', label: 'Linen jumpsuit · Theodora K.' },
            { src: 'ed5', span: 'col-span-4', label: 'Velvet wrap top · Priya S.' },
            { src: 'ed6', span: 'col-span-3', label: 'Wool trouser suit · Imani O.' },
          ].map((p, i) => (
            <div key={i} className={`${p.span} relative`}>
              <EdImage src={p.src} ratio={p.span.includes('row-span') ? undefined : 4/5} className={p.span.includes('row-span') ? 'h-full' : ''} label={p.label} />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-bone">
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] bg-ink/70 px-2 py-1 backdrop-blur-sm">{p.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="border-t border-line bg-ink text-bone">
        <div className="max-w-[1280px] mx-auto px-10 py-20 grid grid-cols-12 gap-10 items-center">
          <div className="col-span-7">
            <Eyebrow className="text-mute mb-4">Start your first project</Eyebrow>
            <Display className="text-[56px] leading-[1.02] text-bone">
              Tell us what's in your<br/>head. We'll show it to<br/>you in 3D first.
            </Display>
            <p className="mt-6 text-[15px] text-bone/70 max-w-[440px]">
              $15 design fee. Includes one AI-rendered concept and two designer-led revisions.
              You only pay for the garment if you approve the design.
            </p>
          </div>
          <div className="col-span-5 flex justify-end">
            <Button kind="accent" size="lg" iconRight="arrow-right" onClick={() => app.go('customer', 'brief')} className="!h-14 !px-9 text-[15px]">
              Start a project — $15 design fee
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

window.CustomerLanding = CustomerLanding;
