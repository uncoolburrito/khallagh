/* Designer screen 1: Project queue. */

function DesignerQueue() {
  const app = useApp();
  const [filter, setFilter] = useState('all');
  const [pickedId, setPickedId] = useState(null);
  const { loading, label, run } = useMockedAction();

  const filtered = window.AT.DESIGNER_QUEUE.filter(q => {
    if (filter === 'all') return true;
    if (filter === 'new') return q.status === 'New';
    if (filter === 'active') return q.status === 'In progress';
    if (filter === 'rev') return q.status === 'Revisions';
    return true;
  });

  const pickUp = (q) => run('Opening 3D workspace for ' + q.customer + '…', () => {
    setPickedId(q.id);
    app.go('designer', 'workspace');
  });

  return (
    <div className="screen-enter max-w-[1280px] mx-auto px-10 py-14">
      <LoaderOverlay visible={loading} label={label} />

      <div className="flex items-end justify-between mb-10">
        <div>
          <Eyebrow className="mb-3">Designer · Lucie Marchetti · Milan studio</Eyebrow>
          <Display className="text-[44px] leading-[1.05]">12 briefs waiting<br/>for your eye today.</Display>
        </div>
        <div className="flex items-center gap-6">
          <StatPill label="Avg. response"  value="6.2h" trend="0.4h faster" />
          <StatPill label="Active projects" value="7" trend="3 awaiting you" />
          <StatPill label="This week"      value="$3,420" trend="+22% vs avg" />
        </div>
      </div>

      <div className="flex items-center gap-2 mb-6">
        {[
          { id: 'all',    label: 'All projects', n: window.AT.DESIGNER_QUEUE.length },
          { id: 'new',    label: 'New',          n: 1 },
          { id: 'active', label: 'In progress',  n: 1 },
          { id: 'rev',    label: 'Revisions',    n: 1 },
        ].map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)}
            className={`px-4 h-9 text-[12px] font-medium rounded-full border transition-colors ${filter === f.id ? 'bg-ink text-bone border-ink' : 'border-line text-ash hover:border-ink hover:text-ink'}`}>
            {f.label} <span className="ml-1 text-mute num">({f.n})</span>
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <button className="w-9 h-9 rounded-full border border-line flex items-center justify-center hover:border-ink"><Icon name="search" size={14} /></button>
          <button className="w-9 h-9 rounded-full border border-line flex items-center justify-center hover:border-ink"><Icon name="sliders-horizontal" size={14} /></button>
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((q, i) => (
          <Card key={q.id} className="p-6 hover:border-ink transition-colors">
            <div className="grid grid-cols-12 gap-6 items-start">
              {/* Refs */}
              <div className="col-span-2 grid grid-cols-2 gap-1">
                {q.refs.map((r, j) => <EdImage key={j} src={r} ratio={1} />)}
              </div>

              {/* Brief */}
              <div className="col-span-6">
                <div className="flex items-center gap-2 mb-1">
                  <Pill kind={q.status === 'New' ? 'clay' : q.status === 'Revisions' ? 'outline' : 'sage'}>{q.status}</Pill>
                  <span className="text-[11px] text-ash font-mono uppercase tracking-[0.12em]">Submitted {q.age} ago</span>
                </div>
                <div className="flex items-baseline gap-3">
                  <Display className="text-[24px] leading-tight">{q.customer}</Display>
                  <span className="text-[12px] text-ash">· {q.city}</span>
                </div>
                <p className="mt-2 text-[13.5px] text-ash leading-relaxed max-w-[520px]">{q.brief}</p>
                <div className="mt-3 flex items-center gap-2">
                  <Pill kind="outline"><Icon name="calendar" size={11} />{q.occasion}</Pill>
                  <Pill kind="outline"><Icon name="layers" size={11} />{q.fabric}</Pill>
                </div>
              </div>

              {/* Budget + action */}
              <div className="col-span-4 flex flex-col items-end">
                <Eyebrow>Budget</Eyebrow>
                <div className="font-display text-[24px] mt-1 num">{q.budget}</div>
                <div className="text-[11px] text-ash mt-1">Designer fee: $12 per concept</div>
                <div className="mt-4 flex items-center gap-2">
                  <Button kind="ghost" size="sm" icon="message-circle">Ask a question</Button>
                  <Button kind="primary" size="sm" iconRight="arrow-right" onClick={() => pickUp(q)}>
                    {q.status === 'New' ? 'Pick up brief' : q.status === 'Revisions' ? 'View revision note' : 'Open workspace'}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Annot visible={app.tips} x={20} y={500} arrow="left" w={240}>
        Briefs surface reference images and budget first. Designers self-select projects — no auto-assignment, no chained queue.
      </Annot>
    </div>
  );
}

function StatPill({ label, value, trend }) {
  return (
    <div className="text-right">
      <Eyebrow>{label}</Eyebrow>
      <div className="font-display text-[26px] num leading-tight mt-0.5">{value}</div>
      <div className="text-[10px] text-ash">{trend}</div>
    </div>
  );
}

window.DesignerQueue = DesignerQueue;
