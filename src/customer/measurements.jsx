/* Customer Step 2: Measurements. */

function CustomerMeasurements() {
  const app = useApp();
  const [active, setActive] = useState('chest');
  const [method, setMethod] = useState('self');  // self | scout | upload
  const [savedProfile, setSavedProfile] = useState(true);
  const { loading, label, run } = useMockedAction();

  const proceed = () => {
    run('Saving body profile…', () => app.go('customer', 'design'));
  };

  return (
    <div className="screen-enter max-w-[1280px] mx-auto px-10 py-14">
      <LoaderOverlay visible={loading} label={label} />

      <div className="grid grid-cols-12 gap-10">
        {/* Left: body diagram */}
        <div className="col-span-7">
          <Eyebrow className="mb-3">Step 02 · Measurements</Eyebrow>
          <Display className="text-[48px] leading-[1.04]">Your body, on file.<br/>One time. Reused forever.</Display>
          <p className="mt-4 text-[14px] text-ash max-w-[440px]">
            Fourteen points. Each has a 30-to-90 second how-to video. Save it once as a profile and skip this step for every future project.
          </p>

          {/* Body diagram */}
          <Card className="mt-10 p-8 relative overflow-hidden" style={{ minHeight: 720 }}>
            <div className="absolute top-6 left-6 flex items-center gap-2">
              <Pill kind="outline"><Icon name="user-round" size={11} />Anaïs L. · Body profile #1</Pill>
              {savedProfile && <Pill kind="sage"><Icon name="check" size={11} />Saved · last edited 2 weeks ago</Pill>}
            </div>
            <div className="absolute top-6 right-6 flex items-center gap-2">
              <button className="w-9 h-9 rounded-full border border-line flex items-center justify-center hover:border-ink"><Icon name="rotate-3d" size={14} /></button>
              <button className="w-9 h-9 rounded-full border border-line flex items-center justify-center hover:border-ink"><Icon name="ruler" size={14} /></button>
              <button className="w-9 h-9 rounded-full bg-ink text-bone flex items-center justify-center"><Icon name="maximize-2" size={14} /></button>
            </div>

            {/* Silhouette */}
            <div className="relative mx-auto" style={{ width: 320, height: 620, marginTop: 60 }}>
              <BodySilhouette />
              {/* Measurement points */}
              {window.AT.MEASUREMENT_POINTS.map(p => (
                <button
                  key={p.id}
                  onClick={() => setActive(p.id)}
                  className="absolute group"
                  style={{ left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%, -50%)' }}
                >
                  <div className={`w-3 h-3 rounded-full transition-all ${active === p.id ? 'bg-clay scale-150 ring-2 ring-clay/30' : 'bg-ink/40 hover:bg-ink hover:scale-125'}`} />
                  {active === p.id && (
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap bg-ink text-bone px-2 py-1 text-[10px] font-mono uppercase tracking-[0.12em]">
                      {p.label}
                    </div>
                  )}
                </button>
              ))}
            </div>

            <Annot visible={app.tips} x={20} y={120} arrow="left" w={220}>
              The visual diagram is more accurate than a long form. Customers don't always know what "high hip" means, but they know where it is.
            </Annot>
          </Card>
        </div>

        {/* Right: how-to + methods */}
        <div className="col-span-5">
          <div className="sticky top-[150px]">
            {/* Active point */}
            <Card className="overflow-hidden">
              <div className="relative">
                <EdImage src="atelier1" ratio={16/9} />
                <div className="absolute inset-0 bg-ink/40 flex items-center justify-center">
                  <button className="w-14 h-14 rounded-full bg-bone flex items-center justify-center hover:scale-105 transition-transform">
                    <Icon name="play" size={20} className="ml-0.5" />
                  </button>
                </div>
                <div className="absolute bottom-3 right-3 bg-ink/80 text-bone px-2 py-1 text-[10px] font-mono tracking-[0.12em] num">
                  {window.AT.MEASUREMENT_POINTS.find(p => p.id === active)?.v}
                </div>
              </div>
              <div className="p-5">
                <Eyebrow>How to measure</Eyebrow>
                <div className="font-display text-[26px] mt-1 leading-tight">{window.AT.MEASUREMENT_POINTS.find(p => p.id === active)?.label}</div>
                <p className="text-[13px] text-ash mt-2 leading-relaxed">
                  {active === 'chest'
                    ? 'Wrap the tape around the fullest part. Keep it level all the way around. Don\'t inhale — measure as you exhale.'
                    : active === 'waist'
                    ? 'Find your natural waist — the narrowest part, usually just above your belly button. Don\'t pull tight.'
                    : 'A short demo for ' + window.AT.MEASUREMENT_POINTS.find(p => p.id === active)?.label + '. Tap play to watch.'}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <input className="bg-cream px-3 h-10 text-[14px] num w-28 focus:outline-none border border-line focus:border-ink" placeholder="0.0" defaultValue="34.5" />
                  <span className="text-[12px] text-ash">inches</span>
                  <button className="ml-auto text-[12px] text-ash hover:text-ink underline underline-offset-4">Switch to cm</button>
                </div>
              </div>
            </Card>

            {/* Method picker */}
            <div className="mt-8">
              <Eyebrow className="mb-3">Three ways to do this</Eyebrow>
              <div className="space-y-3">
                <MethodCard
                  active={method === 'self'} onClick={() => setMethod('self')}
                  icon="smartphone" title="Self-measure at home" price="Free"
                  desc="Your phone uses its camera to verify each point as you tape it. Most accurate."
                  meta="10–15 min · 14 short videos"
                />
                <MethodCard
                  active={method === 'scout'} onClick={() => setMethod('scout')}
                  icon="map-pin" title="Book an Atelier Scout" price="$40"
                  desc="A vetted local fit specialist comes to you, measures you, and uploads the profile."
                  meta="Available in 8 launch cities · next slot: tomorrow 3pm"
                />
                <MethodCard
                  active={method === 'upload'} onClick={() => setMethod('upload')}
                  icon="file-up" title="Upload existing measurements" price="Free"
                  desc="Have a tailor's spec sheet? Drop the PDF or type it in manually."
                  meta="Supports PDF, image, or 14-field form"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <ScreenFooter
        left={<span>14 of 14 points measured · your profile will be reusable across future projects.</span>}
        secondary="Back to brief"
        primary="Continue to design"
        onPrimary={proceed}
        onSecondary={() => app.go('customer', 'brief')}
      />
    </div>
  );
}

function MethodCard({ active, onClick, icon, title, price, desc, meta }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-5 border transition-all ${active ? 'bg-paper border-ink' : 'bg-paper border-line hover:border-ash'}`}
    >
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-full flex-none flex items-center justify-center border ${active ? 'bg-clay text-bone border-clay' : 'border-line text-ash'}`}>
          <Icon name={icon} size={16} />
        </div>
        <div className="flex-1">
          <div className="flex items-baseline justify-between">
            <div className="font-display text-[18px] leading-tight">{title}</div>
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-ash">{price}</div>
          </div>
          <p className="text-[12.5px] text-ash mt-1 leading-relaxed">{desc}</p>
          <div className="text-[11px] text-mute mt-2">{meta}</div>
        </div>
        <div className={`w-4 h-4 rounded-full border-2 flex-none mt-1 flex items-center justify-center ${active ? 'border-clay bg-clay' : 'border-line'}`}>
          {active && <div className="w-1.5 h-1.5 rounded-full bg-bone" />}
        </div>
      </div>
    </button>
  );
}

function BodySilhouette() {
  // Simple silhouette via SVG — neutral, no anatomical detail.
  return (
    <svg viewBox="0 0 200 400" className="absolute inset-0 w-full h-full">
      <defs>
        <linearGradient id="bodyG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFE9DE" />
          <stop offset="100%" stopColor="#E5DFD5" />
        </linearGradient>
      </defs>
      {/* Head */}
      <ellipse cx="100" cy="28" rx="18" ry="22" fill="url(#bodyG)" stroke="#D8D1C2" strokeWidth="0.5" />
      {/* Neck */}
      <rect x="92" y="48" width="16" height="14" fill="url(#bodyG)" stroke="#D8D1C2" strokeWidth="0.5" />
      {/* Torso */}
      <path d="M 70 64 Q 60 70 58 95 Q 56 130 62 165 Q 65 180 70 195 L 130 195 Q 135 180 138 165 Q 144 130 142 95 Q 140 70 130 64 Q 115 60 100 60 Q 85 60 70 64 Z"
        fill="url(#bodyG)" stroke="#D8D1C2" strokeWidth="0.5" />
      {/* Arms */}
      <path d="M 60 70 Q 48 90 44 130 Q 42 170 46 210 L 56 212 Q 58 175 62 140 Q 64 110 70 90 Z" fill="url(#bodyG)" stroke="#D8D1C2" strokeWidth="0.5" />
      <path d="M 140 70 Q 152 90 156 130 Q 158 170 154 210 L 144 212 Q 142 175 138 140 Q 136 110 130 90 Z" fill="url(#bodyG)" stroke="#D8D1C2" strokeWidth="0.5" />
      {/* Hips */}
      <path d="M 68 195 Q 60 215 62 240 L 100 245 L 138 240 Q 140 215 132 195 Z" fill="url(#bodyG)" stroke="#D8D1C2" strokeWidth="0.5" />
      {/* Legs */}
      <path d="M 70 240 Q 68 290 72 340 Q 74 370 78 388 L 96 388 Q 98 360 98 320 Q 98 280 95 240 Z" fill="url(#bodyG)" stroke="#D8D1C2" strokeWidth="0.5" />
      <path d="M 130 240 Q 132 290 128 340 Q 126 370 122 388 L 104 388 Q 102 360 102 320 Q 102 280 105 240 Z" fill="url(#bodyG)" stroke="#D8D1C2" strokeWidth="0.5" />
    </svg>
  );
}

window.CustomerMeasurements = CustomerMeasurements;
