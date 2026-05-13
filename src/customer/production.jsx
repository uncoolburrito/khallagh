/* Customer Step 5: Escrow + production tracker + messaging. */

function CustomerProduction() {
  const app = useApp();
  const [stepIdx, setStepIdx] = useState(2); // first virtual fitting in progress
  const [thread, setThread] = useState(0); // 0=mira (tailor), 1=lucie (designer)
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState({
    0: [
      { who: 'mira',  body: 'Silk arrived from B&J yesterday. Cutting tomorrow morning — I\'ll send a photo of the lay-out.', at: 'Mon 9:14am' },
      { who: 'you',   body: 'Thank you Mira. Can you confirm the cowl drape from yesterday\'s render?', at: 'Mon 9:22am' },
      { who: 'mira',  body: 'Confirmed. I\'ll baste the cowl first so we can adjust during the fitting call if needed.', at: 'Mon 9:25am' },
    ],
    1: [
      { who: 'lucie', body: 'Reminder: your first virtual fitting is Thursday at 4pm Paris time. 15 minutes. You\'ll wear the basted dress and we\'ll see the cowl in motion.', at: 'Tue 11:02am' },
    ]
  });
  const { loading, label, run } = useMockedAction();

  const advance = () => run('Updating milestone…', () => setStepIdx(i => Math.min(i + 1, window.AT.PRODUCTION_MILESTONES.length)));

  const send = () => {
    if (!draft.trim()) return;
    setMessages(m => ({ ...m, [thread]: [...m[thread], { who: 'you', body: draft, at: 'Now' }] }));
    setDraft('');
  };

  const proceedToDelivery = () => {
    if (stepIdx < window.AT.PRODUCTION_MILESTONES.length) {
      run('Marking as delivered…', () => { setStepIdx(window.AT.PRODUCTION_MILESTONES.length); app.go('customer', 'delivery'); });
    } else {
      app.go('customer', 'delivery');
    }
  };

  return (
    <div className="screen-enter max-w-[1280px] mx-auto px-10 py-14">
      <LoaderOverlay visible={loading} label={label} />

      <div className="flex items-end justify-between mb-10">
        <div>
          <Eyebrow className="mb-3">Step 05 · In production · Order #PRJ-2086</Eyebrow>
          <Display className="text-[44px] leading-[1.05]">$726 in escrow.<br/>Stitching in Brooklyn.</Display>
        </div>
        <div className="flex items-center gap-3">
          <Pill kind="sage"><Icon name="lock" size={11} />Escrow funded · $726.00</Pill>
          <Pill kind="outline"><Icon name="calendar" size={11} />Est. delivery Apr 28 – May 2</Pill>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Production tracker */}
        <div className="col-span-8">
          <Card className="p-8">
            <div className="flex items-baseline justify-between mb-6">
              <div>
                <Eyebrow>Production milestones</Eyebrow>
                <div className="font-display text-[26px] mt-1">Step {Math.min(stepIdx + 1, 6)} of 6 — <span className="text-clay">{window.AT.PRODUCTION_MILESTONES[Math.min(stepIdx, 5)].label}</span></div>
              </div>
              <Button kind="outline" size="sm" icon="play" onClick={advance} disabled={stepIdx >= window.AT.PRODUCTION_MILESTONES.length}>
                Advance milestone (demo)
              </Button>
            </div>

            <div className="relative mt-8">
              {/* Track line */}
              <div className="absolute left-[14px] top-3 bottom-3 w-px bg-line" />
              <div className="absolute left-[14px] top-3 w-px bg-clay transition-all duration-700" style={{ height: `${(stepIdx / (window.AT.PRODUCTION_MILESTONES.length - 1)) * 100}%` }} />

              <ol className="space-y-6">
                {window.AT.PRODUCTION_MILESTONES.map((m, i) => {
                  const done = i < stepIdx;
                  const active = i === stepIdx;
                  return (
                    <li key={m.id} className="relative pl-12">
                      <div className={`absolute left-0 top-0 w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all ${
                        done ? 'bg-clay border-clay text-bone' :
                        active ? 'bg-bone border-clay ring-4 ring-clay/15' :
                                 'bg-bone border-line'
                      }`}>
                        {done ? <Icon name="check" size={12} /> : <div className={`w-2 h-2 rounded-full ${active ? 'bg-clay' : 'bg-line'}`} />}
                      </div>
                      <div className="flex items-baseline justify-between">
                        <div className={`font-display text-[18px] ${active ? 'text-ink' : done ? 'text-ash' : 'text-mute'}`}>{m.label}</div>
                        {done && <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-mute">Completed</div>}
                        {active && <div className="text-[10px] font-mono uppercase tracking-[0.12em] text-clay">In progress</div>}
                      </div>
                      <div className={`text-[12.5px] mt-1 ${active || done ? 'text-ash' : 'text-mute'}`}>{m.hint}</div>
                      {m.id === 'fit' && active && (
                        <div className="mt-3 inline-flex items-center gap-2 bg-cream px-3 py-2 text-[12px]">
                          <Icon name="video" size={13} className="text-clay" />
                          Fitting call · Thu Apr 18 · 4:00pm Paris
                          <button className="ml-3 font-medium underline underline-offset-2">Join call</button>
                          <button className="text-ash hover:text-ink">Reschedule</button>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          </Card>

          {/* Guarantees */}
          <div className="mt-5 grid grid-cols-3 gap-4">
            <GuaranteeCard
              icon="shield-check" title="7-day inspection"
              body="Funds release only after delivery + 7 days. Open a dispute any time before that."
            />
            <GuaranteeCard
              icon="ruler" title="Adjustment guarantee"
              body="One free round of alterations at the tailor's cost if the fit is off."
            />
            <GuaranteeCard
              icon="undo-2" title="Full refund window"
              body="If we can't make it right, we refund the entire commission — labor included."
            />
          </div>
        </div>

        {/* Messaging thread */}
        <div className="col-span-4">
          <Card className="overflow-hidden">
            <div className="px-5 pt-5">
              <Eyebrow>In-project messaging</Eyebrow>
              <div className="mt-3 flex gap-1 p-1 bg-cream rounded-full border border-line">
                <button onClick={() => setThread(0)} className={`flex-1 h-8 text-[12px] font-medium rounded-full transition-colors ${thread === 0 ? 'bg-ink text-bone' : 'text-ash'}`}>
                  Tailor · Mira
                </button>
                <button onClick={() => setThread(1)} className={`flex-1 h-8 text-[12px] font-medium rounded-full transition-colors ${thread === 1 ? 'bg-ink text-bone' : 'text-ash'}`}>
                  Designer · Lucie
                </button>
              </div>
            </div>

            <div className="px-5 py-4 max-h-[420px] overflow-y-auto no-scrollbar space-y-3">
              {messages[thread].map((m, i) => (
                <div key={i} className={`flex gap-2 ${m.who === 'you' ? 'flex-row-reverse' : ''}`}>
                  <EdImage src={m.who === 'you' ? 'av3' : m.who === 'mira' ? 'av4' : 'av2'} className="w-7 h-7 rounded-full flex-none" />
                  <div className={`max-w-[80%] ${m.who === 'you' ? 'text-right' : ''}`}>
                    <div className={`px-3 py-2 text-[12.5px] leading-relaxed ${m.who === 'you' ? 'bg-ink text-bone' : 'bg-cream text-ink'}`}>
                      {m.body}
                    </div>
                    <div className="text-[10px] text-mute mt-1 font-mono">{m.at}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-line p-3 flex items-center gap-2">
              <button className="w-8 h-8 rounded-full hover:bg-cream flex items-center justify-center"><Icon name="paperclip" size={14} /></button>
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder={`Message ${thread === 0 ? 'Mira' : 'Lucie'}…`}
                className="flex-1 bg-transparent text-[13px] focus:outline-none"
              />
              <button onClick={send} className="w-8 h-8 rounded-full bg-clay text-bone flex items-center justify-center hover:bg-clayhi"><Icon name="send" size={13} /></button>
            </div>
          </Card>

          <Card className="mt-5 p-5">
            <Eyebrow className="mb-3">Order summary</Eyebrow>
            <div className="flex items-start gap-3">
              <div className="w-16 h-20 bg-clay/20 flex items-center justify-center">
                <svg viewBox="0 0 40 60" width="32" height="48">
                  <path d="M 10 8 Q 8 12 10 18 L 8 48 L 32 48 L 30 18 Q 32 12 30 8 Q 25 6 20 6 Q 15 6 10 8 Z" fill="#C66B4A" />
                </svg>
              </div>
              <div>
                <div className="font-display text-[16px] leading-tight">Bias-cut silk slip</div>
                <div className="text-[11px] text-ash mt-1">Clay · silk charmeuse · size custom</div>
                <div className="text-[11px] text-ash">By Mira Adesanya, Brooklyn</div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-line text-[12px] space-y-1">
              <Row label="Subtotal"  value="$704" />
              <Row label="Shipping"  value="$22" />
              <div className="pt-2 mt-2 border-t border-line/60 flex justify-between">
                <span className="font-medium">In escrow</span>
                <span className="font-display text-[20px] num">$726</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <ScreenFooter
        left={<span>Order is in production. You'll be notified when each milestone advances.</span>}
        secondary="Open dispute"
        primary={stepIdx >= window.AT.PRODUCTION_MILESTONES.length - 1 ? "It's arrived — open delivery" : "Skip to delivery (demo)"}
        onPrimary={proceedToDelivery}
      />
    </div>
  );
}

function GuaranteeCard({ icon, title, body }) {
  return (
    <Card className="p-5">
      <Icon name={icon} size={20} className="text-clay" />
      <div className="font-display text-[16px] mt-3 leading-tight">{title}</div>
      <div className="text-[12px] text-ash mt-1.5 leading-snug">{body}</div>
    </Card>
  );
}

window.CustomerProduction = CustomerProduction;
