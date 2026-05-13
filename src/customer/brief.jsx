/* Customer Step 1b: Project brief form. */

function CustomerBrief() {
  const app = useApp();
  const [desc, setDesc] = useState("A long bias-cut slip dress for my sister's garden wedding in June. Cowl neck, no slit. Clay or champagne silk. I want it to feel like a Joan Didion essay — confident, unfussy, slightly undone.");
  const [occasion, setOccasion] = useState('Wedding · garden ceremony');
  const [budgetLow, setBudgetLow] = useState(540);
  const [budgetHigh, setBudgetHigh] = useState(720);
  const [fabric, setFabric] = useState('Silk');
  const [pinned, setPinned] = useState(['m1', 'm6']);
  const [stylist, setStylist] = useState(true);
  const [refs, setRefs] = useState(['ref1', 'ref2']);
  const { loading, label, run } = useMockedAction();

  const togglePin = (id) => setPinned(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const submit = () => {
    run('Sending brief to studio…', () => {
      app.setProject({ desc, occasion, budgetLow, budgetHigh, fabric, pinned, stylist, refs });
      app.go('customer', 'measurements');
    });
  };

  return (
    <div className="screen-enter max-w-[1280px] mx-auto px-10 py-14">
      <LoaderOverlay visible={loading} label={label} />
      <div className="grid grid-cols-12 gap-10">
        {/* Left: form */}
        <div className="col-span-7">
          <Eyebrow className="mb-3">Step 01 · Project brief</Eyebrow>
          <Display className="text-[48px] leading-[1.04]">Describe what you<br/>can almost picture.</Display>
          <p className="mt-4 text-[14px] text-ash max-w-[480px]">
            Don't worry about getting the words right. Your designer reads between the lines. Reference images help.
          </p>

          {/* Description */}
          <div className="mt-12 relative">
            <Eyebrow className="mb-2">Description</Eyebrow>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={5}
              className="w-full bg-paper border border-line px-4 py-3 text-[14px] leading-relaxed font-sans focus:outline-none focus:border-ink resize-none"
              placeholder="Try: 'a long wool coat I can throw over jeans but also wear to a gallery opening.'"
            />
            <div className="mt-2 flex items-center justify-between text-[11px] text-mute">
              <span>{desc.length} characters · designer reads in roughly 90s</span>
              <button className="flex items-center gap-1.5 text-ash hover:text-ink"><Icon name="mic" size={12} />Or record voice memo</button>
            </div>
            <Annot visible={app.tips} x={-12} y={-32} arrow="left" w={220}>
              Free text + voice covers customers who think visually and those who think verbally. Both feed the same designer.
            </Annot>
          </div>

          {/* Occasion */}
          <div className="mt-10">
            <Eyebrow className="mb-2">Occasion</Eyebrow>
            <div className="flex flex-wrap gap-2">
              {['Wedding · garden ceremony', 'Everyday wear', 'Workwear', 'Evening event', 'Travel', 'No occasion'].map(o => (
                <button key={o} onClick={() => setOccasion(o)} className={`px-4 h-9 text-[12px] font-medium rounded-full border transition-colors ${occasion === o ? 'bg-ink text-bone border-ink' : 'border-line text-ash hover:border-ink hover:text-ink'}`}>
                  {o}
                </button>
              ))}
            </div>
          </div>

          {/* Budget */}
          <div className="mt-10">
            <div className="flex items-baseline justify-between">
              <Eyebrow>Budget range</Eyebrow>
              <div className="font-display text-[22px] num">${budgetLow} – ${budgetHigh}</div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-6">
              <div>
                <div className="text-[11px] text-mute mb-1">Floor</div>
                <input type="range" min="120" max="2000" step="20" value={budgetLow} onChange={(e) => setBudgetLow(Math.min(+e.target.value, budgetHigh - 60))} className="clay-slider" />
              </div>
              <div>
                <div className="text-[11px] text-mute mb-1">Ceiling</div>
                <input type="range" min="120" max="2000" step="20" value={budgetHigh} onChange={(e) => setBudgetHigh(Math.max(+e.target.value, budgetLow + 60))} className="clay-slider" />
              </div>
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-mute font-mono">
              <span>$120</span><span>$2,000</span>
            </div>
          </div>

          {/* Fabric */}
          <div className="mt-10">
            <Eyebrow className="mb-3">Fabric preference</Eyebrow>
            <div className="grid grid-cols-6 gap-3">
              {[
                { id: 'Cotton', sw: 'sw_cotton' },
                { id: 'Silk',   sw: 'sw_silk' },
                { id: 'Velvet', sw: 'sw_velvet' },
                { id: 'Linen',  sw: 'sw_linen' },
                { id: 'Wool',   sw: 'sw_wool' },
                { id: 'Denim',  sw: 'sw_denim' },
              ].map(f => (
                <button key={f.id} onClick={() => setFabric(f.id)} className={`group text-left ${fabric === f.id ? 'opacity-100' : 'opacity-80 hover:opacity-100'}`}>
                  <EdImage src={f.sw} ratio={1} className={`${fabric === f.id ? 'ring-2 ring-clay' : 'ring-1 ring-line'}`} />
                  <div className={`mt-2 text-[12px] flex items-center justify-between ${fabric === f.id ? 'text-ink font-medium' : 'text-ash'}`}>
                    <span>{f.id}</span>
                    {fabric === f.id && <Icon name="check" size={12} className="text-clay" />}
                  </div>
                </button>
              ))}
            </div>
            <button className="mt-3 text-[12px] text-ash underline underline-offset-4 decoration-line hover:decoration-ink">Other — describe the hand-feel you want</button>
          </div>

          {/* References */}
          <div className="mt-10">
            <Eyebrow className="mb-3">Reference images</Eyebrow>
            <div className="grid grid-cols-4 gap-3">
              {refs.map((r, i) => (
                <div key={i} className="relative group">
                  <EdImage src={r} ratio={1} />
                  <button onClick={() => setRefs(rs => rs.filter((_, j) => j !== i))} className="absolute top-2 right-2 w-6 h-6 rounded-full bg-bone/90 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Icon name="x" size={12} />
                  </button>
                </div>
              ))}
              <button className="aspect-square border border-dashed border-line flex flex-col items-center justify-center gap-2 text-ash hover:border-ink hover:text-ink">
                <Icon name="upload" size={20} />
                <span className="text-[11px]">Upload</span>
              </button>
            </div>
          </div>

          {/* Stylist add-on */}
          <Card className="mt-10 p-5 flex items-start gap-4 border-clay/40 bg-clay/[0.04]">
            <div className="w-12 h-12 rounded-full bg-clay flex items-center justify-center text-bone flex-none">
              <Icon name="video" size={18} />
            </div>
            <div className="flex-1">
              <div className="flex items-baseline justify-between">
                <div className="font-display text-[18px]">Add a 30-min stylist video call <span className="text-clay">+$25</span></div>
                <button
                  onClick={() => setStylist(!stylist)}
                  className={`w-12 h-7 rounded-full transition-colors ${stylist ? 'bg-clay' : 'bg-line'} relative`}
                >
                  <div className={`absolute top-0.5 ${stylist ? 'left-[26px]' : 'left-0.5'} w-6 h-6 rounded-full bg-bone transition-all shadow-sm`} />
                </button>
              </div>
              <p className="text-[13px] text-ash mt-1 max-w-[440px]">For when you have a feeling but not a vocabulary. Pair with a stylist before your designer is briefed.</p>
            </div>
          </Card>
        </div>

        {/* Right: mood board */}
        <div className="col-span-5">
          <div className="sticky top-[150px]">
            <Card className="p-6">
              <div className="flex items-baseline justify-between mb-4">
                <Eyebrow>Mood board · curated library</Eyebrow>
                <span className="text-[11px] text-mute num">{pinned.length} pinned</span>
              </div>
              <p className="text-[12px] text-ash mb-5">Tap to pin what feels right. You don't have to explain why.</p>
              <div className="grid grid-cols-3 gap-2">
                {window.AT.MOOD_LIBRARY.map(m => {
                  const isPinned = pinned.includes(m.id);
                  return (
                    <button key={m.id} onClick={() => togglePin(m.id)} className="relative group">
                      <EdImage src={m.img} ratio={3/4} className={isPinned ? 'ring-2 ring-clay' : ''} />
                      {isPinned && (
                        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-clay text-bone flex items-center justify-center">
                          <Icon name="bookmark" size={12} />
                        </div>
                      )}
                      <div className="absolute bottom-0 left-0 right-0 px-2 py-1.5 bg-gradient-to-t from-ink/80 to-transparent text-bone text-[10px] font-mono uppercase tracking-[0.12em]">
                        {m.tag}
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card className="mt-5 p-5">
              <Eyebrow className="mb-2">What happens next</Eyebrow>
              <ul className="space-y-3 text-[13px] text-ash">
                <li className="flex gap-3"><span className="font-display text-clay text-[16px] leading-none mt-0.5">01</span><span>You'll add measurements (10 min, three options).</span></li>
                <li className="flex gap-3"><span className="font-display text-clay text-[16px] leading-none mt-0.5">02</span><span>A designer picks up your brief within 48 hours and renders a 3D concept.</span></li>
                <li className="flex gap-3"><span className="font-display text-clay text-[16px] leading-none mt-0.5">03</span><span>You approve, request revisions (×2), or cancel — no garment work begins until you say go.</span></li>
              </ul>
            </Card>
          </div>
        </div>
      </div>

      <ScreenFooter
        left={<span>$15 design fee charged on submit · refundable if you cancel within 48 hours.</span>}
        secondary="Save as draft"
        primary="Continue to measurements"
        onPrimary={submit}
      />
    </div>
  );
}

window.CustomerBrief = CustomerBrief;
