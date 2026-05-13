/* Designer screen 2: 3D modeling workspace with AI co-pilot. */

function DesignerWorkspace() {
  const app = useApp();
  const [prompt, setPrompt] = useState('Lower the cowl by 2cm; soften the gather. Lengthen hem to floor.');
  const [hist, setHist] = useState([
    { who: 'ai',  body: 'Base concept generated from brief. Bias slip, cowl neck, clay silk. Floor length, no slit.' },
    { who: 'lucie', body: 'Cowl is a touch high. Drop 2cm, soften gather.' },
    { who: 'ai',  body: 'Updated. Cowl now sits 4cm below collarbone, gather softened (12 → 7 folds).' },
  ]);
  const [color, setColor] = useState('#C66B4A');
  const [handle, setHandle] = useState(null);
  const [thinking, setThinking] = useState(false);

  const submit = () => {
    if (!prompt.trim()) return;
    const p = prompt;
    setHist(h => [...h, { who: 'lucie', body: p }]);
    setPrompt('');
    setThinking(true);
    setTimeout(() => {
      setHist(h => [...h, { who: 'ai', body: 'Updated. Re-rendering — done. Side seam re-curved slightly to follow the gather change.' }]);
      setThinking(false);
    }, 1400);
  };

  return (
    <div className="screen-enter">
      <div className="max-w-[1280px] mx-auto px-10 pt-8 pb-4">
        <div className="flex items-end justify-between mb-6">
          <div>
            <Eyebrow className="mb-2">Workspace · Anaïs L. · Paris · #PRJ-2086</Eyebrow>
            <Display className="text-[36px] leading-[1.05]">Bias-cut silk slip · revision 1 of 2</Display>
          </div>
          <div className="flex items-center gap-2">
            <Button kind="ghost" size="sm" icon="arrow-left" onClick={() => app.go('designer', 'queue')}>Queue</Button>
            <Button kind="outline" size="sm" icon="save">Save draft</Button>
            <Button kind="accent"  size="sm" icon="send">Send to customer</Button>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-10 grid grid-cols-12 gap-5">
        {/* Brief side */}
        <div className="col-span-3">
          <Card className="p-5">
            <Eyebrow className="mb-3">Original brief</Eyebrow>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-1">
                <EdImage src="ref1" ratio={1} />
                <EdImage src="ref2" ratio={1} />
              </div>
              <p className="text-[13px] leading-relaxed text-ink">
                "Long slip dress in clay or champagne silk. Cowl neck, bias cut, no slit. Not too 'wedding.' Like a Joan Didion essay."
              </p>
              <div className="pt-3 border-t border-line text-[12px] space-y-1.5">
                <div className="flex justify-between"><span className="text-ash">Occasion</span><span>Sister's wedding</span></div>
                <div className="flex justify-between"><span className="text-ash">Budget</span><span className="num">$540–$720</span></div>
                <div className="flex justify-between"><span className="text-ash">Fabric</span><span>Silk</span></div>
                <div className="flex justify-between"><span className="text-ash">Mood pins</span><span>2 pinned</span></div>
              </div>
            </div>
          </Card>

          <Card className="mt-4 p-5">
            <Eyebrow className="mb-3">Customer notes</Eyebrow>
            <p className="text-[12px] text-ash italic border-l-2 border-clay pl-3 leading-relaxed">
              "Cowl is a touch high in revision 0. Drop 2cm if you can — and softer drape, please."
            </p>
            <div className="mt-3 text-[11px] text-mute font-mono uppercase tracking-[0.12em]">Submitted 4 hours ago · rev 1 of 2</div>
          </Card>
        </div>

        {/* 3D workspace */}
        <div className="col-span-6">
          <div className="studio-bg border border-line relative overflow-hidden" style={{ height: 640 }}>
            <GarmentRender color={color} fabric={'silk'} angle={15} zoom={1.05} />

            {/* Direct-manipulation handles overlay */}
            {[
              { id: 'cowl',    x: 50, y: 18, label: 'Cowl depth' },
              { id: 'waist',   x: 50, y: 50, label: 'Side seam' },
              { id: 'hem',     x: 50, y: 90, label: 'Hem length' },
              { id: 'strap',   x: 40, y: 12, label: 'Strap width' },
            ].map(h => (
              <button key={h.id} onClick={() => setHandle(h.id)}
                className={`absolute -translate-x-1/2 -translate-y-1/2 group`}
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
              >
                <div className={`w-3 h-3 rounded-full ring-2 transition-all ${handle === h.id ? 'bg-clay ring-clay/30 scale-150' : 'bg-bone ring-ink/40 hover:scale-125'}`} />
                <div className={`absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap text-[10px] font-mono uppercase tracking-[0.12em] px-2 py-0.5 ${handle === h.id ? 'bg-ink text-bone' : 'bg-bone/80 text-ash'}`}>
                  {h.label}
                </div>
              </button>
            ))}

            {/* Chrome */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <Pill kind="ink"><Icon name="layers" size={11} />Mesh · 12,408 polys</Pill>
              <Pill kind="outline" className="bg-bone"><Icon name="sparkles" size={11} />AI co-pilot active</Pill>
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-1.5">
              {['rotate-3d', 'move', 'scissors', 'ruler', 'eye'].map(i => (
                <button key={i} className="w-9 h-9 bg-bone border border-line flex items-center justify-center hover:border-ink"><Icon name={i} size={14} /></button>
              ))}
            </div>

            {/* Color */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-bone/95 backdrop-blur p-2 border border-line">
              {['#C66B4A', '#D9C6A3', '#1F1B17', '#7B8A6E', '#EFE9DE'].map(c => (
                <button key={c} onClick={() => setColor(c)} className={`w-6 h-6 rounded-full border ${color === c ? 'border-ink ring-2 ring-bone ring-offset-1 ring-offset-ink' : 'border-line'}`} style={{ backgroundColor: c }} />
              ))}
            </div>

            {thinking && (
              <div className="absolute inset-0 bg-bone/60 backdrop-blur-[1px] flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="spinner" />
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">Re-rendering · 1.2s</div>
                </div>
              </div>
            )}
          </div>

          {/* Handle controls */}
          {handle && (
            <Card className="mt-3 p-4 flex items-center gap-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ash">{handle}</div>
              <input type="range" min="0" max="100" defaultValue="50" className="clay-slider flex-1" />
              <div className="flex items-center gap-2">
                <Button kind="ghost" size="sm">Reset</Button>
                <Button kind="primary" size="sm">Bake change</Button>
              </div>
            </Card>
          )}
        </div>

        {/* AI co-pilot */}
        <div className="col-span-3">
          <Card className="overflow-hidden h-[640px] flex flex-col">
            <div className="px-5 pt-5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-clay text-bone flex items-center justify-center"><Icon name="sparkles" size={12} /></div>
                <div>
                  <div className="text-[13px] font-medium">AI co-pilot</div>
                  <div className="text-[10px] text-ash">Direct mesh + prompt control</div>
                </div>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-4 space-y-3">
              {hist.map((m, i) => (
                <div key={i} className={`flex gap-2 ${m.who === 'lucie' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-none text-[10px] ${m.who === 'lucie' ? 'bg-ink text-bone' : 'bg-clay text-bone'}`}>
                    {m.who === 'lucie' ? 'L' : <Icon name="sparkles" size={10} />}
                  </div>
                  <div className={`max-w-[80%] ${m.who === 'lucie' ? 'text-right' : ''}`}>
                    <div className={`px-3 py-2 text-[12px] leading-relaxed ${m.who === 'lucie' ? 'bg-ink text-bone' : 'bg-cream text-ink'}`}>
                      {m.body}
                    </div>
                  </div>
                </div>
              ))}
              {thinking && (
                <div className="flex gap-2 items-center text-[11px] text-ash">
                  <div className="w-6 h-6 rounded-full bg-clay text-bone flex items-center justify-center text-[10px]"><Icon name="sparkles" size={10} /></div>
                  <div className="bg-cream px-3 py-2">Adjusting mesh…</div>
                </div>
              )}
            </div>
            <div className="border-t border-line p-3">
              <textarea
                value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } }}
                placeholder="Lower the cowl by 2cm, soften gather…"
                className="w-full bg-transparent text-[12.5px] focus:outline-none resize-none"
              />
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center gap-1">
                  <button className="px-2 h-7 text-[11px] rounded-full border border-line text-ash hover:border-ink">Cowl ↓</button>
                  <button className="px-2 h-7 text-[11px] rounded-full border border-line text-ash hover:border-ink">Hem +</button>
                  <button className="px-2 h-7 text-[11px] rounded-full border border-line text-ash hover:border-ink">Drape</button>
                </div>
                <button onClick={submit} className="w-8 h-8 rounded-full bg-clay text-bone flex items-center justify-center hover:bg-clayhi"><Icon name="send" size={12} /></button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="h-16" />
    </div>
  );
}

window.DesignerWorkspace = DesignerWorkspace;
