/* Customer Step 3: 3D design viewer (hero of the product). */

function CustomerDesign() {
  const app = useApp();
  const [color, setColor] = useState('clay');
  const [fabric, setFabric] = useState('silk');
  const [angle, setAngle] = useState(15);
  const [zoom, setZoom] = useState(1);
  const [showRevModal, setShowRevModal] = useState(false);
  const [revisions, setRevisions] = useState(0);
  const { loading, label, run } = useMockedAction();

  const approve = () => run('Approving design and routing to tailors…', () => app.go('customer', 'bids'));
  const requestRev = () => {
    setShowRevModal(false);
    run('Sending revision notes to Lucie…', () => setRevisions(r => r + 1));
  };

  const colors = [
    { id: 'clay',       hex: '#C66B4A', label: 'Clay' },
    { id: 'champagne',  hex: '#D9C6A3', label: 'Champagne' },
    { id: 'ink',        hex: '#1F1B17', label: 'Midnight ink' },
    { id: 'sage',       hex: '#7B8A6E', label: 'Sage' },
    { id: 'bone',       hex: '#EFE9DE', label: 'Bone' },
  ];
  const current = colors.find(c => c.id === color);

  return (
    <div className="screen-enter">
      <LoaderOverlay visible={loading} label={label} />

      <div className="max-w-[1280px] mx-auto px-10 pt-10 pb-4">
        <div className="flex items-end justify-between mb-6">
          <div>
            <Eyebrow className="mb-2">Step 03 · Concept · Revision {revisions} of 2</Eyebrow>
            <Display className="text-[40px] leading-[1.05]">Bias-cut silk slip <em className="italic">in clay</em>.</Display>
          </div>
          <Pill kind="sage"><Icon name="sparkles" size={11} />AI base · designer-refined · 2 of 2 revisions left</Pill>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-10 grid grid-cols-12 gap-6">
        {/* 3D viewer */}
        <div className="col-span-8 relative">
          <div className="studio-bg border border-line relative overflow-hidden" style={{ height: 720 }}>
            {/* Garment "render" */}
            <GarmentRender color={current.hex} fabric={fabric} angle={angle} zoom={zoom} />

            {/* Viewer chrome */}
            <div className="absolute top-5 left-5 flex items-center gap-2">
              <Pill kind="ink"><Icon name="box" size={11} />3D · 360°</Pill>
              <Pill kind="outline" className="bg-bone"><Icon name="ruler" size={11} />Sized to your profile</Pill>
            </div>
            <div className="absolute top-5 right-5 flex items-center gap-2">
              <button className="w-9 h-9 rounded-full bg-bone border border-line flex items-center justify-center hover:border-ink"><Icon name="maximize" size={14} /></button>
              <button className="w-9 h-9 rounded-full bg-bone border border-line flex items-center justify-center hover:border-ink"><Icon name="share-2" size={14} /></button>
            </div>

            {/* Rotation control */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-bone/95 backdrop-blur px-4 py-2 border border-line rounded-full">
              <button onClick={() => setAngle(a => a - 30)} className="w-8 h-8 rounded-full hover:bg-cream flex items-center justify-center"><Icon name="chevron-left" size={14} /></button>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash num min-w-[80px] text-center">{((angle % 360 + 360) % 360).toString().padStart(3, '0')}° rotation</div>
              <button onClick={() => setAngle(a => a + 30)} className="w-8 h-8 rounded-full hover:bg-cream flex items-center justify-center"><Icon name="chevron-right" size={14} /></button>
              <div className="w-px h-5 bg-line" />
              <button onClick={() => setZoom(z => Math.max(0.8, z - 0.1))} className="w-8 h-8 rounded-full hover:bg-cream flex items-center justify-center"><Icon name="zoom-out" size={14} /></button>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash num min-w-[40px] text-center">{Math.round(zoom * 100)}%</div>
              <button onClick={() => setZoom(z => Math.min(1.6, z + 0.1))} className="w-8 h-8 rounded-full hover:bg-cream flex items-center justify-center"><Icon name="zoom-in" size={14} /></button>
            </div>

            {/* Color swatches */}
            <div className="absolute bottom-6 right-6 flex flex-col items-center gap-2 bg-bone/95 backdrop-blur p-3 border border-line">
              <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-ash mb-1">Colorway</div>
              {colors.map(c => (
                <button key={c.id} onClick={() => setColor(c.id)} title={c.label}
                  className={`w-7 h-7 rounded-full border transition-transform ${color === c.id ? 'scale-110 border-ink ring-2 ring-bone ring-offset-1 ring-offset-ink' : 'border-line hover:scale-105'}`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>

            <Annot visible={app.tips} x={32} y={460} arrow="left" w={220}>
              The 3D viewer is the product. Without it, the customer is buying blind. Every other screen exists to support this moment of approval.
            </Annot>
          </div>

          {/* Thumb strip */}
          <div className="mt-4 flex items-center gap-2">
            {['atelier1', 'atelier2', 'sewing1', 'fabric1'].map((s, i) => (
              <button key={i} className={`w-20 h-20 border ${i === 0 ? 'border-ink' : 'border-line opacity-70 hover:opacity-100'}`}>
                <EdImage src={s} className="w-full h-full" />
              </button>
            ))}
            <div className="ml-auto text-[11px] text-ash font-mono uppercase tracking-[0.14em]">4 reference renders · drag to compare</div>
          </div>
        </div>

        {/* Right rail */}
        <div className="col-span-4">
          <Card className="p-6">
            <Eyebrow>Designer</Eyebrow>
            <div className="mt-3 flex items-center gap-3">
              <EdImage src="av2" className="w-12 h-12 rounded-full" />
              <div>
                <div className="font-display text-[18px] leading-tight">{window.AT.DESIGNER.name}</div>
                <div className="text-[11px] text-ash">{window.AT.DESIGNER.tagline}</div>
              </div>
              <button className="ml-auto w-9 h-9 rounded-full border border-line flex items-center justify-center hover:border-ink"><Icon name="message-circle" size={14} /></button>
            </div>
            <p className="mt-4 text-[12px] text-ash leading-relaxed border-l-2 border-clay pl-3">
              "I leaned into your Joan Didion reference — kept the silhouette quiet, let the silk do the work. Cowl is set just below the collarbone. Happy to soften or sharpen."
            </p>
          </Card>

          <Card className="mt-4 p-6">
            <Eyebrow>Written description</Eyebrow>
            <p className="mt-3 text-[14px] leading-relaxed">
              Floor-length bias-cut slip in clay-toned silk charmeuse. Adjustable spaghetti straps, soft cowl neckline,
              French seams throughout. Hem hand-rolled. Side slit eliminated per your brief.
            </p>
            <div className="mt-5 pt-4 border-t border-line">
              <Eyebrow className="mb-3">Materials</Eyebrow>
              <div className="space-y-2 text-[13px]">
                {[
                  ['Body',    'Silk charmeuse, 19mm'],
                  ['Lining',  'Habotai silk, 8mm'],
                  ['Trim',    'Bias binding, self-fabric'],
                  ['Notions', 'Adjustable slider strap'],
                ].map(([l, v]) => (
                  <div key={l} className="flex justify-between border-b border-line/50 pb-1.5">
                    <span className="text-ash">{l}</span><span className="font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 pt-4 border-t border-line">
              <Eyebrow className="mb-3">Fabric in viewer</Eyebrow>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'silk',   sw: 'sw_silk',   label: 'Silk' },
                  { id: 'linen',  sw: 'sw_linen',  label: 'Linen' },
                  { id: 'velvet', sw: 'sw_velvet', label: 'Velvet' },
                ].map(f => (
                  <button key={f.id} onClick={() => setFabric(f.id)} className={`text-left ${fabric === f.id ? '' : 'opacity-60 hover:opacity-100'}`}>
                    <EdImage src={f.sw} ratio={1} className={fabric === f.id ? 'ring-2 ring-clay' : ''} />
                    <div className="text-[11px] mt-1 text-ash">{f.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </Card>

          <Card className="mt-4 p-6">
            <Eyebrow className="mb-3">Revisions</Eyebrow>
            <div className="flex items-center gap-2">
              {[0, 1].map(i => (
                <div key={i} className={`flex-1 h-1.5 rounded-full ${i < revisions ? 'bg-clay' : 'bg-line'}`} />
              ))}
            </div>
            <div className="mt-3 text-[12px] text-ash">{2 - revisions} revisions remaining. Each new render is delivered within 24 hours.</div>
          </Card>

          <div className="mt-5 space-y-2">
            <Button kind="accent" size="lg" className="w-full" icon="check" onClick={approve}>Approve design</Button>
            <Button kind="outline" size="lg" className="w-full" icon="rotate-cw" onClick={() => setShowRevModal(true)}>Request revision</Button>
            <Button kind="ghost" size="md" className="w-full">Cancel project</Button>
          </div>
        </div>
      </div>

      <div className="h-20" />

      {showRevModal && <RevisionModal onClose={() => setShowRevModal(false)} onSubmit={requestRev} />}
    </div>
  );
}

function GarmentRender({ color, fabric, angle, zoom }) {
  // Editorial "studio" render: dress silhouette in CSS/SVG with color overlay
  const sway = Math.sin((angle * Math.PI) / 180) * 8;
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div style={{ transform: `scale(${zoom}) translateX(${sway}px)`, transition: 'transform 0.5s ease' }}>
        <svg viewBox="0 0 300 600" width="380" height="640" style={{ filter: 'drop-shadow(0 30px 40px rgba(31,27,23,0.18))' }}>
          <defs>
            <linearGradient id="dressFill" x1="0" y1="0" x2="0.3" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.85" />
              <stop offset="40%" stopColor={color} stopOpacity="1" />
              <stop offset="100%" stopColor={color} stopOpacity="0.78" />
            </linearGradient>
            <linearGradient id="dressShade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"  stopColor="#000" stopOpacity="0" />
              <stop offset="50%" stopColor="#000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000" stopOpacity={fabric === 'velvet' ? 0.35 : 0.18} />
            </linearGradient>
            <linearGradient id="dressLight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"  stopColor="#fff" stopOpacity={fabric === 'silk' ? 0.35 : 0.12} />
              <stop offset="40%" stopColor="#fff" stopOpacity="0" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <pattern id="linenWeave" patternUnits="userSpaceOnUse" width="4" height="4">
              <rect width="4" height="4" fill={color} />
              <path d="M 0 2 L 4 2" stroke="#000" strokeOpacity="0.1" strokeWidth="0.5" />
              <path d="M 2 0 L 2 4" stroke="#000" strokeOpacity="0.06" strokeWidth="0.5" />
            </pattern>
          </defs>
          {/* Mannequin head shadow */}
          <ellipse cx="150" cy="32" rx="22" ry="26" fill="#1F1B17" opacity="0.08" />
          {/* Dress body */}
          <path d="M 110 80
                   Q 100 90 105 110
                   L 100 160
                   Q 92 220 88 290
                   Q 84 380 80 470
                   Q 78 540 76 580
                   L 224 580
                   Q 222 540 220 470
                   Q 216 380 212 290
                   Q 208 220 200 160
                   L 195 110
                   Q 200 90 190 80
                   Q 175 78 150 78
                   Q 125 78 110 80 Z"
            fill={fabric === 'linen' ? 'url(#linenWeave)' : 'url(#dressFill)'}
            stroke="#1F1B17" strokeOpacity="0.18" strokeWidth="0.6"
          />
          {/* Cowl */}
          <path d="M 120 84 Q 150 100 180 84 Q 168 96 150 102 Q 132 96 120 84 Z" fill="#000" opacity="0.18" />
          {/* Straps */}
          <path d="M 122 80 Q 130 60 138 56" fill="none" stroke={color} strokeWidth="2.5" />
          <path d="M 178 80 Q 170 60 162 56" fill="none" stroke={color} strokeWidth="2.5" />
          {/* Shading and highlight */}
          <path d="M 110 80
                   Q 100 90 105 110
                   L 100 160
                   Q 92 220 88 290
                   Q 84 380 80 470
                   Q 78 540 76 580
                   L 224 580
                   Q 222 540 220 470
                   Q 216 380 212 290
                   Q 208 220 200 160
                   L 195 110
                   Q 200 90 190 80
                   Q 175 78 150 78
                   Q 125 78 110 80 Z"
            fill="url(#dressShade)" />
          <path d="M 110 80
                   Q 100 90 105 110
                   L 100 160
                   Q 92 220 88 290
                   Q 84 380 80 470
                   Q 78 540 76 580
                   L 130 580
                   L 132 80 Z"
            fill="url(#dressLight)" />
          {/* Bias drape lines */}
          {[120, 180, 280, 380, 480].map((y, i) => (
            <path key={i} d={`M ${88 + i * 2} ${y} Q 150 ${y + 8} ${212 - i * 2} ${y}`} stroke="#000" strokeOpacity="0.08" strokeWidth="0.6" fill="none" />
          ))}
          {/* Hem shadow */}
          <ellipse cx="150" cy="585" rx="80" ry="6" fill="#000" opacity="0.15" />
        </svg>
      </div>
      {/* Studio floor seam */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-ink/10" />
    </div>
  );
}

function RevisionModal({ onClose, onSubmit }) {
  const [note, setNote] = useState('');
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-ink/40 backdrop-blur-sm" onClick={onClose}>
      <Card className="w-[560px] p-8" onClick={(e) => e.stopPropagation()}>
        <Eyebrow>Request revision</Eyebrow>
        <Display className="text-[28px] mt-2 leading-tight">What would you change?</Display>
        <p className="text-[13px] text-ash mt-3">Be specific or impressionistic — both work. Lucie will re-render within 24 hours.</p>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={5}
          placeholder="e.g. The cowl is sitting a touch high. Can we drop it 2 inches and soften the gather?"
          className="mt-5 w-full bg-paper border border-line px-4 py-3 text-[14px] focus:outline-none focus:border-ink resize-none"
        />
        <div className="mt-4 flex items-center gap-2 text-[12px] text-ash">
          <Icon name="paperclip" size={13} /> Attach a sketch or reference (optional)
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <Button kind="ghost" onClick={onClose}>Cancel</Button>
          <Button kind="accent" onClick={onSubmit} iconRight="send" disabled={note.length < 4}>Send to designer</Button>
        </div>
      </Card>
    </div>
  );
}

window.CustomerDesign = CustomerDesign;
