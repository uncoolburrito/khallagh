/* Customer Step 6: Delivery + review. */

function CustomerDelivery() {
  const app = useApp();
  const [tab, setTab] = useState('unbox');  // unbox | review
  const [ratings, setRatings] = useState({ design: 5, tailoring: 5, overall: 5 });
  const [reviewBody, setReviewBody] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { loading, label, run } = useMockedAction();

  const submit = () => run('Publishing review and releasing escrow…', () => setSubmitted(true));

  return (
    <div className="screen-enter max-w-[1280px] mx-auto px-10 py-14">
      <LoaderOverlay visible={loading} label={label} />

      <div className="flex items-end justify-between mb-10">
        <div>
          <Eyebrow className="mb-3">Step 06 · Delivered Apr 28 · 7-day inspection window open</Eyebrow>
          <Display className="text-[44px] leading-[1.05]"><em className="italic">It arrived.</em><br/>How does it feel?</Display>
        </div>
        <div className="flex gap-1 p-1 bg-cream rounded-full border border-line">
          <button onClick={() => setTab('unbox')} className={`px-5 h-9 text-[12px] font-medium rounded-full ${tab === 'unbox' ? 'bg-ink text-bone' : 'text-ash'}`}>Unboxing & care</button>
          <button onClick={() => setTab('review')} className={`px-5 h-9 text-[12px] font-medium rounded-full ${tab === 'review' ? 'bg-ink text-bone' : 'text-ash'}`}>Leave a review</button>
        </div>
      </div>

      {tab === 'unbox' ? (
        <div className="grid grid-cols-12 gap-6">
          {/* Hero photo */}
          <div className="col-span-7">
            <EdImage src="hero2" ratio={4/5} label="unboxing — customer photo placeholder" />
            <div className="mt-3 flex items-center justify-between text-[11px] text-ash font-mono uppercase tracking-[0.14em]">
              <span>Drag your unboxing photo here</span>
              <span>Optional · helps other customers</span>
            </div>
          </div>

          {/* Care */}
          <div className="col-span-5">
            <Card className="p-6">
              <Eyebrow>Care for silk charmeuse</Eyebrow>
              <Display className="text-[24px] mt-2 leading-tight">Specific to your garment.</Display>
              <p className="text-[12.5px] text-ash mt-3 leading-relaxed">
                Mira hand-finished the seams and used a 19mm silk. Treat it like silk lingerie, not a cocktail dress.
              </p>
              <div className="mt-5 space-y-4">
                <CareRow icon="droplets"   title="Wash"     body="Cold hand-wash, pH-neutral wool wash. No agitation. Five minutes max." />
                <CareRow icon="wind"       title="Dry"      body="Roll in a clean towel to absorb. Lay flat in shade. Never tumble." />
                <CareRow icon="flame"      title="Press"    body="Iron on silk setting (~290°F) on the reverse, light press. A pressing cloth helps." />
                <CareRow icon="package-2"  title="Store"    body="On a padded hanger or folded with acid-free tissue. Avoid direct sunlight." />
              </div>
              <Button kind="outline" size="md" className="w-full mt-6" icon="download">Save care card as PDF</Button>
            </Card>

            <Card className="mt-5 p-6">
              <Eyebrow className="mb-3">Inspection window</Eyebrow>
              <div className="flex items-baseline justify-between">
                <span className="font-display text-[26px]">6 days left</span>
                <span className="text-[12px] text-ash">until escrow releases Apr 4</span>
              </div>
              <div className="mt-3 h-1.5 bg-line">
                <div className="h-full bg-clay" style={{ width: '14%' }} />
              </div>
              <p className="mt-4 text-[12px] text-ash leading-relaxed">
                If the fit needs work, request your one free alteration round before releasing escrow.
              </p>
              <Button kind="ghost" size="sm" className="mt-3" icon="ruler">Request alteration round</Button>
            </Card>
          </div>
        </div>
      ) : submitted ? (
        <Card className="p-16 text-center max-w-[640px] mx-auto">
          <div className="w-14 h-14 rounded-full bg-clay text-bone flex items-center justify-center mx-auto"><Icon name="check" size={20} /></div>
          <Display className="text-[32px] mt-6">Thank you.</Display>
          <p className="text-[14px] text-ash mt-3 max-w-[420px] mx-auto">Your review is live. Escrow has been released to Mira and Lucie. We'll save your body profile and design for any reorders.</p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button kind="outline" icon="repeat-2">Reorder in a different color</Button>
            <Button kind="accent" icon="share-2">Share this look</Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-5">
            <EdImage src="ed1" ratio={4/5} label="final piece in context" />
          </div>
          <div className="col-span-7">
            <Card className="p-8">
              <Eyebrow className="mb-4">Rate the experience</Eyebrow>
              <div className="space-y-6">
                <StarRow label="Design"          subtitle="Lucie Marchetti · Milan"  value={ratings.design}    onChange={v => setRatings(r => ({ ...r, design: v }))} />
                <StarRow label="Tailoring quality" subtitle="Mira Adesanya · Brooklyn" value={ratings.tailoring} onChange={v => setRatings(r => ({ ...r, tailoring: v }))} />
                <StarRow label="Overall experience" subtitle="Atelier"                value={ratings.overall}   onChange={v => setRatings(r => ({ ...r, overall: v }))} />
              </div>

              <div className="mt-8 pt-6 border-t border-line">
                <Eyebrow className="mb-3">Words for future customers</Eyebrow>
                <textarea
                  value={reviewBody} onChange={(e) => setReviewBody(e.target.value)} rows={4}
                  placeholder="What surprised you? What would you do differently?"
                  className="w-full bg-paper border border-line px-4 py-3 text-[14px] focus:outline-none focus:border-ink resize-none"
                />
                <div className="mt-3 flex items-center gap-2 text-[11px] text-ash">
                  <button className="px-3 h-7 border border-line rounded-full hover:border-ink">Photo</button>
                  <button className="px-3 h-7 border border-line rounded-full hover:border-ink">Public</button>
                  <button className="px-3 h-7 border border-line rounded-full hover:border-ink">Anonymous</button>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-end gap-3">
                <Button kind="ghost">Skip</Button>
                <Button kind="accent" iconRight="send" onClick={submit}>Publish review · release escrow</Button>
              </div>
            </Card>
          </div>
        </div>
      )}

      <ScreenFooter
        left={submitted ? <span>Project complete · saved to your closet.</span> : <span>Once you publish your review, escrow releases to the tailor and designer.</span>}
        secondary="Back to production"
        primary="Start a new project"
        onPrimary={() => app.go('customer', 'landing')}
        onSecondary={() => app.go('customer', 'production')}
      />
    </div>
  );
}

function CareRow({ icon, title, body }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-full bg-cream flex items-center justify-center flex-none"><Icon name={icon} size={13} /></div>
      <div className="flex-1">
        <div className="text-[13px] font-medium">{title}</div>
        <div className="text-[12px] text-ash leading-snug">{body}</div>
      </div>
    </div>
  );
}

function StarRow({ label, subtitle, value, onChange }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <div>
          <div className="font-display text-[18px]">{label}</div>
          <div className="text-[11px] text-ash">{subtitle}</div>
        </div>
        <div className="flex items-center gap-1">
          {[1,2,3,4,5].map(i => (
            <button key={i} onClick={() => onChange(i)}>
              <Icon name="star" size={22} className={i <= value ? 'text-clay' : 'text-line'} />
            </button>
          ))}
          <span className="ml-3 font-mono text-[12px] num w-8 text-right text-ash">{value.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
}

window.CustomerDelivery = CustomerDelivery;
