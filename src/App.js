import { useState, useCallback, useRef, useEffect } from 'react';
import { PERSONAS, SEAT_FILTERS, POLICY_DOMAINS, LEVELS, PARTIES } from './personas';
import { SA2_DATA, AVT_SEGMENTS } from './avt';
import { runPersona, runSA2, runSummaryBrief, runChat, runSocialMedia } from './api';
import { POLITICAL_CONTEXT, MEDIA_PROFILES } from './context';

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  bg: '#0D1117', surface: '#161B22', surfaceRaised: '#1C2128',
  border: '#30363D', borderLight: '#21262D',
  accent: '#E6C87A', accentDim: '#3D3019',
  text: '#E6EDF3', textMuted: '#8B949E', textDim: '#6E7681',
  success: '#3FB950', successBg: '#0D2818',
  warning: '#D29922', warningBg: '#2D2008',
  danger: '#F85149', dangerBg: '#2D0F0E',
};

const ZONE_COLOURS = {
  'A — South': '#1B3A5C',
  'B — Centre': '#1B4D2E',
  'C — North': '#5C4A1B',
};

const PLATFORMS = ['Facebook', 'Instagram', 'TikTok', 'LinkedIn', 'X (Twitter)', 'WhatsApp'];
const OBJECTIVES = [
  'Promote a policy announcement',
  'Counter an opposition attack',
  'Build candidate profile',
  'Drive community engagement',
  'Highlight local delivery',
  'Address cost of living concerns',
  'Mobilise supporters',
  'Respond to a local issue'
];
const FORMATS = [
  'Post caption',
  'Tile / graphic text',
  'Video script',
  'Story / reel text',
  'Community message'
];

function supportMeta(label) {
  const l = (label || '').toLowerCase();
  if (l.includes('strongly support')) return { color: C.success, bg: C.successBg, bar: C.success };
  if (l.includes('lean support'))    return { color: '#56D364', bg: '#0D2818', bar: '#56D364' };
  if (l.includes('mixed'))           return { color: C.warning, bg: C.warningBg, bar: C.warning };
  if (l.includes('lean oppose'))     return { color: '#FFA657', bg: '#2D1800', bar: '#FFA657' };
  if (l.includes('strongly oppose')) return { color: C.danger, bg: C.dangerBg, bar: C.danger };
  return { color: C.textMuted, bg: C.surfaceRaised, bar: C.textMuted };
}

// ─── SHARED UI ────────────────────────────────────────────────────────────────
const Tag = ({ text }) => <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 3, background: C.surfaceRaised, color: C.textMuted, fontFamily: "'DM Sans', sans-serif" }}>{text}</span>;
const Spinner = () => <div style={{ width: 14, height: 14, border: `2px solid ${C.border}`, borderTopColor: C.accent, borderRadius: '50%', animation: 'spin .7s linear infinite', flexShrink: 0 }} />;
const SLabel = ({ text }) => <div style={{ fontSize: 10, fontWeight: 700, color: C.textDim, textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>{text}</div>;
const DataRow = ({ label, value, hi }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: `1px solid ${C.borderLight}` }}>
    <span style={{ fontSize: 12, color: C.textMuted, fontFamily: "'DM Sans', sans-serif" }}>{label}</span>
    <span style={{ fontSize: 12, fontWeight: hi ? 600 : 400, color: hi ? C.accent : C.text, fontFamily: "'DM Sans', sans-serif" }}>{value}</span>
  </div>
);

const Sel = ({ value, onChange, opts, style }) => (
  <select value={value} onChange={e => onChange(e.target.value)}
    style={{ fontSize: 12, color: C.text, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 6, padding: '7px 10px', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%238B949E' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center', paddingRight: 28, ...style }}>
    {opts.map(o => <option key={o}>{o}</option>)}
  </select>
);

const ModeToggle = ({ value, onChange, options }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${options.length}, 1fr)`, gap: 4, marginBottom: 10 }}>
    {options.map(o => (
      <button key={o.value} onClick={() => onChange(o.value)}
        style={{ padding: '7px', background: value === o.value ? C.accent : C.surfaceRaised, border: 'none', borderRadius: 6, color: value === o.value ? '#0D1117' : C.textMuted, fontSize: 11, fontWeight: value === o.value ? 700 : 400, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
        {o.label}
      </button>
    ))}
  </div>
);

// ─── GATE SCREEN ──────────────────────────────────────────────────────────────
function GateScreen({ onUnlock }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);
  const attempt = () => {
    const adminCode = process.env.REACT_APP_ADMIN_CODE || 'chorusadmin';
    const userCode = process.env.REACT_APP_ACCESS_CODE || 'chorus25';
    if (code.trim() === adminCode) { onUnlock('admin'); return; }
    if (code.trim() === userCode) { onUnlock('user'); return; }
    setError(true); setShaking(true);
    setTimeout(() => setShaking(false), 500);
    setTimeout(() => setError(false), 2000);
  };
  return (
    <div style={{ minHeight: '100vh', background: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}} @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}} .gc{animation:fadeUp .4s ease forwards}`}</style>
      <div className="gc" style={{ width: 380, padding: '48px 40px', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, textAlign: 'center' }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 900, color: C.accent, marginBottom: 6 }}>CHORUS</div>
        <div style={{ fontSize: 11, color: C.textDim, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 40 }}>Synthetic Focus Group · Version 2.0</div>
        <div style={{ fontSize: 13, color: C.textMuted, marginBottom: 20 }}>Enter your access code to continue</div>
        <input type="password" value={code} onChange={e => setCode(e.target.value)} onKeyDown={e => e.key === 'Enter' && attempt()} placeholder="Access code" autoFocus
          style={{ width: '100%', padding: '12px 16px', background: C.bg, border: `1px solid ${error ? C.danger : C.border}`, borderRadius: 8, color: C.text, fontSize: 15, outline: 'none', textAlign: 'center', letterSpacing: '.1em', fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box', animation: shaking ? 'shake .5s ease' : 'none', marginBottom: 12 }} />
        {error && <div style={{ fontSize: 12, color: C.danger, marginBottom: 8 }}>Incorrect access code</div>}
        <button onClick={attempt} style={{ width: '100%', padding: '12px', background: C.accent, border: 'none', borderRadius: 8, color: '#0D1117', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Enter</button>
        <div style={{ marginTop: 32, fontSize: 11, color: C.textDim }}>Beta access · Greenway electorate edition</div>
      </div>
    </div>
  );
}

// ─── CONTEXT PANEL ────────────────────────────────────────────────────────────
function ContextPanel({ context, setContext }) {
  return (
    <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: 16, marginBottom: 14 }}>
      <SLabel text="Political context" />
      <div style={{ display: 'grid', gap: 10, marginTop: 8 }}>
        {[
          { label: 'Level of government', key: 'level', opts: LEVELS },
          { label: 'Proposing party', key: 'party', opts: PARTIES },
          { label: 'Policy domain', key: 'domain', opts: POLICY_DOMAINS },
        ].map(f => (
          <div key={f.key}>
            <div style={{ fontSize: 10, color: C.textDim, marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>{f.label}</div>
            <Sel value={context[f.key]} onChange={v => setContext(c => ({ ...c, [f.key]: v }))} opts={f.opts} style={{ width: '100%' }} />
          </div>
        ))}
        <div>
          <div style={{ fontSize: 10, color: C.textDim, marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>Electorate (optional)</div>
          <input value={context.seat} onChange={e => setContext(c => ({ ...c, seat: e.target.value }))} placeholder="e.g. Greenway, Schofields..."
            style={{ width: '100%', fontSize: 12, color: C.text, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 6, padding: '7px 10px', fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box' }} />
        </div>
      </div>
    </div>
  );
}

// ─── PERSONA / SA2 CARDS ──────────────────────────────────────────────────────
function PersonaCard({ persona, selected, onClick, disabled }) {
  return (
    <div onClick={!disabled || selected ? onClick : undefined}
      style={{ border: `1px solid ${selected ? C.accent : C.border}`, borderRadius: 8, background: selected ? C.accentDim : C.surface, padding: '12px 14px', cursor: disabled && !selected ? 'not-allowed' : 'pointer', opacity: disabled && !selected ? 0.4 : 1, transition: 'all .15s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 6, background: selected ? C.accent : C.surfaceRaised, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: selected ? '#0D1117' : C.textMuted, flexShrink: 0, fontFamily: "'DM Sans', sans-serif" }}>{persona.short}</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: selected ? C.accent : C.text, fontFamily: "'DM Sans', sans-serif" }}>{persona.name}</div>
            <div style={{ fontSize: 10, color: C.textDim, fontFamily: "'DM Sans', sans-serif" }}>{persona.zone}</div>
          </div>
        </div>
        {selected && <div style={{ width: 14, height: 14, borderRadius: '50%', background: C.accent, flexShrink: 0 }} />}
      </div>
      <div style={{ fontSize: 10, color: C.textDim, fontFamily: "'DM Sans', sans-serif" }}>{persona.avtPrimary} — {AVT_SEGMENTS[persona.avtPrimary]?.name}</div>
    </div>
  );
}

function SA2Card({ sa2, selected, onClick, disabled }) {
  return (
    <div onClick={!disabled || selected ? onClick : undefined}
      style={{ border: `1px solid ${selected ? C.accent : C.border}`, borderRadius: 8, background: selected ? C.accentDim : C.surface, padding: '12px 14px', cursor: disabled && !selected ? 'not-allowed' : 'pointer', opacity: disabled && !selected ? 0.4 : 1, transition: 'all .15s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: selected ? C.accent : C.text, fontFamily: "'DM Sans', sans-serif" }}>{sa2.name}</div>
        {selected && <div style={{ width: 14, height: 14, borderRadius: '50%', background: C.accent, flexShrink: 0 }} />}
      </div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 4 }}>
        <div style={{ fontSize: 10, color: C.textMuted, fontFamily: "'DM Sans', sans-serif" }}>HH: <span style={{ color: C.text }}>${sa2.abs.incomeHousehold.toLocaleString()}/wk</span></div>
        <div style={{ fontSize: 10, color: C.textMuted, fontFamily: "'DM Sans', sans-serif" }}>2PP: <span style={{ color: C.accent }}>{sa2.booth2PP}</span></div>
      </div>
      <div style={{ fontSize: 10, color: C.textDim, fontFamily: "'DM Sans', sans-serif" }}>{sa2.avtPrimary} · {sa2.zone}</div>
      {sa2.proxyNote && <div style={{ fontSize: 9, color: C.warning, marginTop: 3, fontFamily: "'DM Sans', sans-serif" }}>⚠ Proxy data</div>}
    </div>
  );
}

// ─── RESULT CARD ──────────────────────────────────────────────────────────────
function ResultCard({ subject, result, loading, label }) {
  const sm = result && !result.error ? supportMeta(result.support_rating) : null;
  const pct = sm ? Math.round(Math.min(100, Math.max(0, result.support_pct))) : 0;
  return (
    <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, overflow: 'hidden' }}>
      <div style={{ padding: '12px 16px', borderBottom: `1px solid ${C.borderLight}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.text, fontFamily: "'DM Sans', sans-serif" }}>{subject.name}</div>
          <div style={{ fontSize: 10, color: C.textDim, fontFamily: "'DM Sans', sans-serif" }}>{label || subject.zone}</div>
        </div>
        {sm && <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20, background: sm.bg, color: sm.color, fontFamily: "'DM Sans', sans-serif" }}>{result.support_rating}</span>}
      </div>
      {loading && !result ? (
        <div style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 10, color: C.textMuted, fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}><Spinner />Generating response...</div>
      ) : result?.error ? (
        <div style={{ padding: 16, fontSize: 13, color: C.danger, fontFamily: "'DM Sans', sans-serif" }}>{result.error}</div>
      ) : result ? (
        <div style={{ padding: '14px 16px', display: 'grid', gap: 12 }}>
          {sm && <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ flex: 1, height: 6, background: C.borderLight, borderRadius: 3 }}>
              <div style={{ height: '100%', width: `${pct}%`, background: sm.bar, borderRadius: 3 }} />
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: C.text, fontFamily: "'DM Sans', sans-serif" }}>{pct}%</span>
          </div>}
          <RSection label="Reaction" content={`"${result.reaction}"`} italic />
          <RSection label="Key concerns" list={result.key_concerns} />
          <RSection label="Likely voting impact" content={result.likely_voting_impact} />
          <RSection label="Questions this voter is asking" list={result.media_questions} />
          <RSection label="Counter-arguments to prepare for" list={result.counter_arguments} />
        </div>
      ) : null}
    </div>
  );
}

function RSection({ label, content, list, italic }) {
  return (
    <div>
      <SLabel text={label} />
      {content && <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, fontStyle: italic ? 'italic' : 'normal', fontFamily: "'DM Sans', sans-serif" }}>{content}</div>}
      {list && <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {list.map((item, i) => (
          <li key={i} style={{ fontSize: 12, color: C.textMuted, padding: '3px 0 3px 14px', position: 'relative', lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>
            <span style={{ position: 'absolute', left: 2, color: C.accent, fontWeight: 700 }}>·</span>{item}
          </li>
        ))}
      </ul>}
    </div>
  );
}

// ─── SUMMARY BRIEF ────────────────────────────────────────────────────────────
function SummaryBrief({ results, items, context, policy, mode }) {
  const [brief, setBrief] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const generate = async () => {
    setLoading(true); setError(null);
    try { setBrief(await runSummaryBrief(items, results, context, policy, mode)); }
    catch (e) { setError(e.message); }
    setLoading(false);
  };
  if (!brief && !loading) return <button onClick={generate} style={{ background: C.accent, border: 'none', borderRadius: 6, padding: '10px 20px', fontSize: 13, fontWeight: 600, color: '#0D1117', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Generate summary brief</button>;
  if (loading) return <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: C.textMuted, fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}><Spinner />Generating brief...</div>;
  if (error) return <div style={{ fontSize: 13, color: C.danger, fontFamily: "'DM Sans', sans-serif" }}>{error}</div>;
  const oc = r => r?.includes('supportive') ? C.success : r?.includes('opposed') ? C.danger : C.warning;
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '16px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginBottom: 12 }}>
          <div><SLabel text="Overall assessment" /><div style={{ fontSize: 16, fontWeight: 600, color: C.text, lineHeight: 1.5, fontFamily: "'DM Sans', sans-serif" }}>{brief.headline}</div></div>
          <div style={{ textAlign: 'center', flexShrink: 0 }}>
            <div style={{ fontSize: 32, fontWeight: 700, color: oc(brief.overall_rating), fontFamily: "'DM Sans', sans-serif" }}>{brief.avg_support}%</div>
            <div style={{ fontSize: 10, color: C.textDim, fontFamily: "'DM Sans', sans-serif" }}>avg support</div>
          </div>
        </div>
        <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 12px', borderRadius: 20, background: C.surfaceRaised, color: oc(brief.overall_rating), fontFamily: "'DM Sans', sans-serif" }}>{brief.overall_rating}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {[{ label: 'Fault lines', items: brief.fault_lines }, { label: 'Top concerns', items: brief.top_concerns }].map((block, i) => (
          <div key={i} style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
            <SLabel text={block.label} />
            {block.items?.map((f, j) => <div key={j} style={{ fontSize: 12, color: C.textMuted, padding: '4px 0 4px 12px', position: 'relative', borderBottom: j < block.items.length - 1 ? `1px solid ${C.borderLight}` : 'none', fontFamily: "'DM Sans', sans-serif" }}><span style={{ position: 'absolute', left: 0, color: C.accent, fontWeight: 700 }}>·</span>{f}</div>)}
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {[{ label: 'Strongest support', content: brief.strongest_support, accent: C.success }, { label: 'Strongest opposition', content: brief.strongest_opposition, accent: C.danger }].map((block, i) => (
          <div key={i} style={{ border: `1px solid ${C.border}`, borderLeft: `3px solid ${block.accent}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
            <SLabel text={block.label} /><div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{block.content}</div>
          </div>
        ))}
      </div>
      <div style={{ border: `1px solid ${C.border}`, borderLeft: `3px solid ${C.accent}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
        <SLabel text="Strategic recommendation" /><div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif" }}>{brief.strategic_recommendation}</div>
      </div>
      <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.warningBg, padding: '14px 16px' }}>
        <SLabel text="⚠ Risk flags" />
        {brief.risk_flags?.map((r, i) => <div key={i} style={{ fontSize: 12, color: C.textMuted, padding: '3px 0 3px 16px', position: 'relative', fontFamily: "'DM Sans', sans-serif" }}><span style={{ position: 'absolute', left: 2, color: C.warning, fontWeight: 700 }}>!</span>{r}</div>)}
      </div>
      <button onClick={() => setBrief(null)} style={{ background: 'none', border: `1px solid ${C.border}`, borderRadius: 6, padding: '8px 16px', fontSize: 12, color: C.textMuted, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Regenerate</button>
    </div>
  );
}

// ─── FOCUS GROUP ──────────────────────────────────────────────────────────────
function FocusGroup({ compareMode, context, setContext }) {
  const [focusMode, setFocusMode] = useState('persona');
  const [selPIds, setSelPIds] = useState(new Set());
  const [selSIds, setSelSIds] = useState(new Set());
  const [policyA, setPolicyA] = useState('');
  const [policyB, setPolicyB] = useState('');
  const [results, setResults] = useState({});
  const [resultsB, setResultsB] = useState({});
  const [loading, setLoading] = useState({});
  const [loadingB, setLoadingB] = useState({});
  const [running, setRunning] = useState(false);
  const [ran, setRan] = useState(false);
  const [zoneFilter, setZoneFilter] = useState('All areas');

  const toggleP = id => setSelPIds(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.size < 6 && n.add(id); return n; });
  const toggleS = id => setSelSIds(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.size < 6 && n.add(id); return n; });

  const activeItems = focusMode === 'persona' ? PERSONAS.filter(p => selPIds.has(p.id)) : SA2_DATA.filter(s => selSIds.has(s.id));
  const selIds = focusMode === 'persona' ? selPIds : selSIds;
  const filtP = PERSONAS.filter(p => zoneFilter === 'All areas' || p.zone === zoneFilter);
  const filtS = SA2_DATA.filter(s => zoneFilter === 'All areas' || s.zone === zoneFilter);

  const callItem = async (item, policy, setRes, setLoad, mode) => {
    setLoad(l => ({ ...l, [item.id]: true }));
    try {
      const r = mode === 'sa2' ? await runSA2(item, policy, context) : await runPersona(item, policy, context);
      setRes(r2 => ({ ...r2, [item.id]: r }));
    } catch (e) { setRes(r2 => ({ ...r2, [item.id]: { error: e.message } })); }
    setLoad(l => ({ ...l, [item.id]: false }));
  };

  const run = async () => {
    if (!policyA.trim() || activeItems.length === 0) return;
    setResults({}); setResultsB({}); setLoading({}); setLoadingB({});
    setRunning(true); setRan(true);
    const calls = activeItems.map(item => callItem(item, policyA, setResults, setLoading, focusMode));
    if (compareMode && policyB.trim()) calls.push(...activeItems.map(item => callItem(item, policyB, setResultsB, setLoadingB, focusMode)));
    await Promise.all(calls);
    setRunning(false);
  };

  const hasResults = activeItems.some(item => results[item.id] && !results[item.id].error);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 20, alignItems: 'start' }}>
      <div style={{ position: 'sticky', top: 20 }}>
        <ContextPanel context={context} setContext={setContext} />
        <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <SLabel text="Select panel" />
            <span style={{ fontSize: 11, color: C.textDim, fontFamily: "'DM Sans', sans-serif" }}>{selIds.size} / 6</span>
          </div>
          <ModeToggle value={focusMode} onChange={v => { setFocusMode(v); setResults({}); setRan(false); }} options={[{ value: 'persona', label: 'By persona' }, { value: 'sa2', label: 'By SA2 suburb' }]} />
          <Sel value={zoneFilter} onChange={setZoneFilter} opts={SEAT_FILTERS} style={{ width: '100%', marginBottom: 10 }} />
          <div style={{ display: 'grid', gap: 6, maxHeight: 420, overflowY: 'auto' }}>
            {focusMode === 'persona'
              ? filtP.map(p => <PersonaCard key={p.id} persona={p} selected={selPIds.has(p.id)} onClick={() => toggleP(p.id)} disabled={selPIds.size >= 6} />)
              : filtS.map(s => <SA2Card key={s.id} sa2={s} selected={selSIds.has(s.id)} onClick={() => toggleS(s.id)} disabled={selSIds.size >= 6} />)
            }
          </div>
        </div>
      </div>
      <div>
        <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '18px 20px', marginBottom: 16 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: C.text, fontFamily: "'DM Sans', sans-serif", marginBottom: 14 }}>{compareMode ? 'Policy comparison' : 'Policy statement'}</div>
          {compareMode ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
              {[{ label: 'Policy A', val: policyA, set: setPolicyA }, { label: 'Policy B', val: policyB, set: setPolicyB }].map((p, i) => (
                <div key={i}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: C.textDim, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>{p.label}</div>
                  <textarea value={p.val} onChange={e => p.set(e.target.value)} placeholder="Enter policy statement..."
                    style={{ width: '100%', fontSize: 13, color: C.text, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 6, padding: '10px 12px', resize: 'vertical', minHeight: 100, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box' }} />
                </div>
              ))}
            </div>
          ) : (
            <textarea value={policyA} onChange={e => setPolicyA(e.target.value)}
              placeholder="Describe the policy in plain language. Include who proposes it, what it does, the funding mechanism, and who benefits."
              style={{ width: '100%', fontSize: 13, color: C.text, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 6, padding: '10px 12px', resize: 'vertical', minHeight: 110, lineHeight: 1.6, marginBottom: 14, fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box' }} />
          )}
          <button onClick={run} disabled={activeItems.length === 0 || running || !policyA.trim()}
            style={{ background: activeItems.length && !running && policyA.trim() ? C.accent : C.surfaceRaised, color: activeItems.length && !running && policyA.trim() ? '#0D1117' : C.textDim, border: 'none', borderRadius: 6, padding: '11px 22px', fontSize: 13, fontWeight: 600, cursor: activeItems.length && !running && policyA.trim() ? 'pointer' : 'not-allowed', fontFamily: "'DM Sans', sans-serif" }}>
            {running ? 'Running focus group...' : activeItems.length === 0 ? 'Select panel to begin' : `Run focus group — ${activeItems.length} ${focusMode === 'sa2' ? 'suburb' : 'persona'}${activeItems.length !== 1 ? 's' : ''}`}
          </button>
        </div>
        {ran && (
          <div style={{ display: 'grid', gap: 10 }}>
            {activeItems.map(item => <ResultCard key={item.id} subject={item} result={results[item.id]} loading={loading[item.id]} label={focusMode === 'sa2' ? `SA2 ${item.code} · ${item.zone}` : item.avtLabel} />)}
            {hasResults && (
              <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '18px 20px', marginTop: 8 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text, fontFamily: "'DM Sans', sans-serif", marginBottom: 14 }}>Summary brief</div>
                <SummaryBrief results={results} items={activeItems} context={context} policy={policyA} mode={focusMode} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── VOTER CHAT ────────────────────────────────────────────────────────────────
function VoterChat({ context, setContext }) {
  const [chatMode, setChatMode] = useState('persona');
  const [selectedP, setSelectedP] = useState(null);
  const [selectedS, setSelectedS] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [zoneFilter, setZoneFilter] = useState('All areas');
  const bottomRef = useRef(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const subject = chatMode === 'persona' ? selectedP : selectedS;
  const startNew = () => { setMessages([]); setInput(''); };

  const send = async () => {
    if (!input.trim() || !subject || loading) return;
    const userMsg = { role: 'user', content: input.trim() };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs); setInput(''); setLoading(true);
    try {
      const reply = await runChat(subject, chatMode, context, newMsgs);
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (e) { setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${e.message}` }]); }
    setLoading(false);
  };

  const filtP = PERSONAS.filter(p => zoneFilter === 'All areas' || p.zone === zoneFilter);
  const filtS = SA2_DATA.filter(s => zoneFilter === 'All areas' || s.zone === zoneFilter);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '270px 1fr', gap: 20, alignItems: 'start' }}>
      <div>
        <ContextPanel context={context} setContext={setContext} />
        <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: 16 }}>
          <SLabel text="Select voter to chat with" />
          <ModeToggle value={chatMode} onChange={v => { setChatMode(v); setSelectedP(null); setSelectedS(null); startNew(); }} options={[{ value: 'persona', label: 'Persona' }, { value: 'sa2', label: 'SA2 suburb' }]} />
          <Sel value={zoneFilter} onChange={setZoneFilter} opts={SEAT_FILTERS} style={{ width: '100%', marginBottom: 10 }} />
          <div style={{ display: 'grid', gap: 6, maxHeight: 380, overflowY: 'auto' }}>
            {chatMode === 'persona'
              ? filtP.map(p => <PersonaCard key={p.id} persona={p} selected={selectedP?.id === p.id} onClick={() => { setSelectedP(p); startNew(); }} disabled={false} />)
              : filtS.map(s => <SA2Card key={s.id} sa2={s} selected={selectedS?.id === s.id} onClick={() => { setSelectedS(s); startNew(); }} disabled={false} />)
            }
          </div>
        </div>
      </div>
      <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, display: 'flex', flexDirection: 'column', height: 660 }}>
        <div style={{ padding: '14px 18px', borderBottom: `1px solid ${C.borderLight}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {subject ? (
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.text, fontFamily: "'DM Sans', sans-serif" }}>Voter Chat — {subject.name}</div>
              <div style={{ fontSize: 11, color: C.textDim, fontFamily: "'DM Sans', sans-serif" }}>{chatMode === 'sa2' ? `SA2 ${subject.code} · ${subject.zone}` : subject.avtLabel}</div>
            </div>
          ) : <div style={{ fontSize: 13, color: C.textMuted, fontFamily: "'DM Sans', sans-serif" }}>Select a persona or SA2 to begin</div>}
          {messages.length > 0 && <button onClick={startNew} style={{ background: C.surfaceRaised, border: `1px solid ${C.border}`, borderRadius: 6, padding: '5px 12px', fontSize: 11, color: C.textMuted, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>New chat</button>}
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {!subject && <div style={{ margin: 'auto', textAlign: 'center', color: C.textDim, fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}><div style={{ fontSize: 28, marginBottom: 12 }}>💬</div>Select a persona or SA2, then ask them anything — policies, issues, campaign messages, what moves their vote.</div>}
          {subject && messages.length === 0 && <div style={{ margin: 'auto', textAlign: 'center', color: C.textDim, fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}><div style={{ fontSize: 22, marginBottom: 10 }}>👋</div><div>Chatting with <strong style={{ color: C.text }}>{subject.name}</strong>.</div><div style={{ fontSize: 11, marginTop: 8 }}>Try: "What do you think about the government's housing policy?" or "Would a rate cut change how you vote?"</div></div>}
          {messages.map((m, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
              <div style={{ maxWidth: '72%', padding: '10px 14px', borderRadius: m.role === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px', background: m.role === 'user' ? C.accent : C.surfaceRaised, color: m.role === 'user' ? '#0D1117' : C.text, fontSize: 13, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{m.content}</div>
            </div>
          ))}
          {loading && <div style={{ display: 'flex' }}><div style={{ padding: '10px 14px', borderRadius: '12px 12px 12px 2px', background: C.surfaceRaised, display: 'flex', alignItems: 'center', gap: 8 }}><Spinner /><span style={{ fontSize: 12, color: C.textMuted, fontFamily: "'DM Sans', sans-serif" }}>Thinking...</span></div></div>}
          <div ref={bottomRef} />
        </div>
        <div style={{ padding: '12px 16px', borderTop: `1px solid ${C.borderLight}`, display: 'flex', gap: 10 }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()} placeholder={subject ? `Ask ${subject.name.split(' ').pop()}...` : 'Select a voter first...'} disabled={!subject || loading}
            style={{ flex: 1, padding: '10px 14px', background: C.bg, border: `1px solid ${C.border}`, borderRadius: 8, color: C.text, fontSize: 13, outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
          <button onClick={send} disabled={!subject || !input.trim() || loading}
            style={{ padding: '10px 18px', background: subject && input.trim() && !loading ? C.accent : C.surfaceRaised, border: 'none', borderRadius: 8, color: subject && input.trim() && !loading ? '#0D1117' : C.textDim, fontSize: 13, fontWeight: 600, cursor: subject && input.trim() && !loading ? 'pointer' : 'not-allowed', fontFamily: "'DM Sans', sans-serif" }}>Send</button>
        </div>
      </div>
    </div>
  );
}

// ─── SOCIAL MEDIA TAB ─────────────────────────────────────────────────────────
function SocialMediaTab({ context, setContext }) {
  const [subjectMode, setSubjectMode] = useState('persona');
  const [selectedP, setSelectedP] = useState(null);
  const [selectedS, setSelectedS] = useState(null);
  const [platform, setPlatform] = useState('Facebook');
  const [objective, setObjective] = useState(OBJECTIVES[0]);
  const [format, setFormat] = useState(FORMATS[0]);
  const [policy, setPolicy] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [zoneFilter, setZoneFilter] = useState('All areas');

  const subject = subjectMode === 'persona' ? selectedP : selectedS;

  const generate = async () => {
    if (!subject || !policy.trim()) return;
    setLoading(true); setError(null); setResult(null);
    try { setResult(await runSocialMedia(subject, subjectMode, context, policy, platform, objective, format)); }
    catch (e) { setError(e.message); }
    setLoading(false);
  };

  const filtP = PERSONAS.filter(p => zoneFilter === 'All areas' || p.zone === zoneFilter);
  const filtS = SA2_DATA.filter(s => zoneFilter === 'All areas' || s.zone === zoneFilter);

  const platformColours = { Facebook: '#1877F2', Instagram: '#E1306C', TikTok: '#69C9D0', LinkedIn: '#0A66C2', 'X (Twitter)': '#1DA1F2', WhatsApp: '#25D366' };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 20, alignItems: 'start' }}>
      {/* Left */}
      <div>
        <ContextPanel context={context} setContext={setContext} />
        <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: 16, marginBottom: 14 }}>
          <SLabel text="Target audience" />
          <ModeToggle value={subjectMode} onChange={v => { setSubjectMode(v); setSelectedP(null); setSelectedS(null); }} options={[{ value: 'persona', label: 'By persona' }, { value: 'sa2', label: 'By SA2' }]} />
          <Sel value={zoneFilter} onChange={setZoneFilter} opts={SEAT_FILTERS} style={{ width: '100%', marginBottom: 10 }} />
          <div style={{ display: 'grid', gap: 6, maxHeight: 300, overflowY: 'auto' }}>
            {subjectMode === 'persona'
              ? filtP.map(p => <PersonaCard key={p.id} persona={p} selected={selectedP?.id === p.id} onClick={() => setSelectedP(p)} disabled={false} />)
              : filtS.map(s => <SA2Card key={s.id} sa2={s} selected={selectedS?.id === s.id} onClick={() => setSelectedS(s)} disabled={false} />)
            }
          </div>
        </div>
      </div>

      {/* Right */}
      <div>
        <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '18px 20px', marginBottom: 16 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: C.text, fontFamily: "'DM Sans', sans-serif", marginBottom: 16 }}>Social media strategy</div>

          {/* Platform selector */}
          <div style={{ marginBottom: 14 }}>
            <SLabel text="Platform" />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {PLATFORMS.map(p => (
                <button key={p} onClick={() => setPlatform(p)}
                  style={{ padding: '6px 14px', borderRadius: 20, border: `1px solid ${platform === p ? platformColours[p] : C.border}`, background: platform === p ? platformColours[p] + '22' : C.surfaceRaised, color: platform === p ? platformColours[p] : C.textMuted, fontSize: 12, fontWeight: platform === p ? 600 : 400, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'all .15s' }}>
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
            <div>
              <SLabel text="Objective" />
              <Sel value={objective} onChange={setObjective} opts={OBJECTIVES} style={{ width: '100%' }} />
            </div>
            <div>
              <SLabel text="Content format" />
              <Sel value={format} onChange={setFormat} opts={FORMATS} style={{ width: '100%' }} />
            </div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <SLabel text="Policy or message to communicate" />
            <textarea value={policy} onChange={e => setPolicy(e.target.value)}
              placeholder="Describe the policy, announcement, or message you want to communicate..."
              style={{ width: '100%', fontSize: 13, color: C.text, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 6, padding: '10px 12px', resize: 'vertical', minHeight: 90, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif", boxSizing: 'border-box' }} />
          </div>

          <button onClick={generate} disabled={!subject || !policy.trim() || loading}
            style={{ background: subject && policy.trim() && !loading ? C.accent : C.surfaceRaised, color: subject && policy.trim() && !loading ? '#0D1117' : C.textDim, border: 'none', borderRadius: 6, padding: '11px 22px', fontSize: 13, fontWeight: 600, cursor: subject && policy.trim() && !loading ? 'pointer' : 'not-allowed', fontFamily: "'DM Sans', sans-serif" }}>
            {loading ? 'Generating content...' : !subject ? 'Select target audience first' : 'Generate social media content'}
          </button>
        </div>

        {/* Results */}
        {loading && <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: 24, display: 'flex', alignItems: 'center', gap: 12, color: C.textMuted, fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}><Spinner />Generating content for {subject?.name} on {platform}...</div>}
        {error && <div style={{ border: `1px solid ${C.danger}`, borderRadius: 8, background: C.dangerBg, padding: 16, fontSize: 13, color: C.danger, fontFamily: "'DM Sans', sans-serif" }}>{error}</div>}
        {result && (
          <div style={{ display: 'grid', gap: 14 }}>
            {/* Target context bar */}
            <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surfaceRaised, padding: '12px 16px', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ fontSize: 12, color: C.textMuted, fontFamily: "'DM Sans', sans-serif" }}>
                Target: <span style={{ color: C.accent, fontWeight: 600 }}>{subject?.name}</span>
              </div>
              <div style={{ fontSize: 12, color: C.textMuted, fontFamily: "'DM Sans', sans-serif" }}>
                Platform: <span style={{ color: platformColours[platform] || C.text, fontWeight: 600 }}>{platform}</span>
              </div>
              <div style={{ fontSize: 12, color: C.textMuted, fontFamily: "'DM Sans', sans-serif" }}>
                Format: <span style={{ color: C.text }}>{format}</span>
              </div>
              <div style={{ fontSize: 12, color: C.textMuted, fontFamily: "'DM Sans', sans-serif" }}>
                Objective: <span style={{ color: C.text }}>{objective}</span>
              </div>
            </div>

            {/* Primary content */}
            <div style={{ border: `1px solid ${platformColours[platform] || C.border}`, borderTop: `3px solid ${platformColours[platform] || C.accent}`, borderRadius: 8, background: C.surface, padding: '18px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <SLabel text="Primary content" />
                <button onClick={() => navigator.clipboard?.writeText(result.primary_content)}
                  style={{ fontSize: 11, color: C.textDim, background: C.surfaceRaised, border: `1px solid ${C.border}`, borderRadius: 4, padding: '3px 10px', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                  Copy
                </button>
              </div>
              <div style={{ fontSize: 14, color: C.text, lineHeight: 1.8, whiteSpace: 'pre-wrap', fontFamily: "'DM Sans', sans-serif", background: C.surfaceRaised, padding: '14px 16px', borderRadius: 6 }}>
                {result.primary_content}
              </div>
            </div>

            {/* Alternative */}
            <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '18px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <SLabel text="Alternative version" />
                <button onClick={() => navigator.clipboard?.writeText(result.alternative)}
                  style={{ fontSize: 11, color: C.textDim, background: C.surfaceRaised, border: `1px solid ${C.border}`, borderRadius: 4, padding: '3px 10px', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                  Copy
                </button>
              </div>
              <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.8, whiteSpace: 'pre-wrap', fontFamily: "'DM Sans', sans-serif", background: C.surfaceRaised, padding: '14px 16px', borderRadius: 6 }}>
                {result.alternative}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div style={{ border: `1px solid ${C.border}`, borderLeft: `3px solid ${C.accent}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
                <SLabel text="Why this framing works" />
                <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{result.strategic_note}</div>
              </div>
              <div style={{ border: `1px solid ${C.border}`, borderLeft: `3px solid ${C.danger}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
                <SLabel text="Messaging trap to avoid" />
                <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{result.what_to_avoid}</div>
              </div>
            </div>

            <button onClick={() => setResult(null)} style={{ background: 'none', border: `1px solid ${C.border}`, borderRadius: 6, padding: '8px 16px', fontSize: 12, color: C.textMuted, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Regenerate</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PROFILES TAB ─────────────────────────────────────────────────────────────
function ProfilesTab() {
  const [profileMode, setProfileMode] = useState('persona');
  const [selectedId, setSelectedId] = useState(null);
  const [zoneFilter, setZoneFilter] = useState('All areas');

  const filtP = PERSONAS.filter(p => zoneFilter === 'All areas' || p.zone === zoneFilter);
  const filtS = SA2_DATA.filter(s => zoneFilter === 'All areas' || s.zone === zoneFilter);
  const selP = selectedId ? PERSONAS.find(p => p.id === selectedId) : null;
  const selS = selectedId ? SA2_DATA.find(s => s.id === selectedId) : null;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 20, alignItems: 'start' }}>
      <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: 16 }}>
        <SLabel text="Browse profiles" />
        <ModeToggle value={profileMode} onChange={v => { setProfileMode(v); setSelectedId(null); }} options={[{ value: 'persona', label: 'Personas' }, { value: 'sa2', label: 'SA2 suburbs' }]} />
        <Sel value={zoneFilter} onChange={v => { setZoneFilter(v); setSelectedId(null); }} opts={SEAT_FILTERS} style={{ width: '100%', marginBottom: 10 }} />
        <div style={{ display: 'grid', gap: 4 }}>
          {(profileMode === 'persona' ? filtP : filtS).map(item => (
            <button key={item.id} onClick={() => setSelectedId(item.id)}
              style={{ padding: '10px 12px', background: selectedId === item.id ? C.accentDim : C.surfaceRaised, border: `1px solid ${selectedId === item.id ? C.accent : 'transparent'}`, borderRadius: 6, color: selectedId === item.id ? C.accent : C.text, textAlign: 'left', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
              <div style={{ fontSize: 12, fontWeight: 600 }}>{item.name}</div>
              <div style={{ fontSize: 10, color: C.textDim, marginTop: 2 }}>{item.zone}</div>
            </button>
          ))}
        </div>
      </div>
      <div>
        {!selectedId && <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '60px 40px', textAlign: 'center' }}><div style={{ fontSize: 11, color: C.textDim, fontFamily: "'DM Sans', sans-serif" }}>Select a {profileMode === 'persona' ? 'persona' : 'suburb'} to view its full profile</div></div>}
        {selP && (
          <div style={{ display: 'grid', gap: 14 }}>
            <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '18px 20px' }}>
              <div style={{ fontSize: 10, color: C.accent, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>Persona Profile</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.text, fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>{selP.name}</div>
              <div style={{ fontSize: 12, color: C.textMuted, marginBottom: 12, fontFamily: "'DM Sans', sans-serif" }}>{selP.avtLabel}</div>
              <DataRow label="Political lean" value={selP.politicalLean} hi />
              <DataRow label="SA2s included" value={selP.sa2s.join(', ')} />
              <DataRow label="Zone" value={selP.zone} />
            </div>
            <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '16px 20px' }}>
              <SLabel text="Full profile" />
              <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.8, whiteSpace: 'pre-line', fontFamily: "'DM Sans', sans-serif" }}>{selP.profile}</div>
            </div>
            <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
              <SLabel text="Media consumption" />
              {(() => { const m = MEDIA_PROFILES[selP.avtPrimary]; return m ? (
                <div style={{ display: 'grid', gap: 6 }}>
                  <DataRow label="Television" value={m.tv} />
                  <DataRow label="Radio" value={m.radio} />
                  <DataRow label="Digital" value={m.digital} />
                  <DataRow label="Social media" value={m.social} />
                  <DataRow label="News frequency" value={m.news_frequency} />
                  <DataRow label="Trust" value={m.trust} />
                  <div style={{ marginTop: 8, padding: '10px 12px', background: C.surfaceRaised, borderRadius: 6 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: C.accent, marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>Campaign implications</div>
                    <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{m.implications}</div>
                  </div>
                </div>
              ) : null; })()}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
                <SLabel text="Key issues" />
                {selP.keyIssues.map((issue, i) => <div key={i} style={{ fontSize: 12, color: C.textMuted, padding: '4px 0 4px 12px', position: 'relative', borderBottom: i < selP.keyIssues.length - 1 ? `1px solid ${C.borderLight}` : 'none', fontFamily: "'DM Sans', sans-serif" }}><span style={{ position: 'absolute', left: 0, color: C.accent, fontWeight: 700 }}>·</span>{issue}</div>)}
              </div>
              <div style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
                <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
                  <SLabel text="Do not raise" />
                  <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{selP.doNotRaise}</div>
                </div>
                <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
                  <SLabel text="How to reach them" />
                  <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{selP.howToReach}</div>
                </div>
              </div>
            </div>
            <div style={{ border: `1px solid ${C.border}`, borderLeft: `3px solid ${C.accent}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
              <SLabel text="Strategic note" />
              <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, fontStyle: 'italic', fontFamily: "'DM Sans', sans-serif" }}>{selP.strategicNote}</div>
            </div>
          </div>
        )}
        {selS && (() => {
          const abs = selS.abs;
          const avtP = AVT_SEGMENTS[selS.avtPrimary];
          const avtS2 = AVT_SEGMENTS[selS.avtSecondary];
          const media = MEDIA_PROFILES[selS.avtPrimary];
          return (
            <div style={{ display: 'grid', gap: 14 }}>
              <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '18px 20px' }}>
                <div style={{ fontSize: 10, color: C.accent, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>SA2 Profile — ABS Census 2021</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: C.text, fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>{selS.name}</div>
                <div style={{ fontSize: 12, color: C.textMuted, marginBottom: 12, fontFamily: "'DM Sans', sans-serif" }}>SA2 {selS.code} · {selS.zone}</div>
                {selS.proxyNote && <div style={{ fontSize: 11, color: C.warning, background: C.warningBg, padding: '6px 10px', borderRadius: 4, marginBottom: 10, fontFamily: "'DM Sans', sans-serif" }}>⚠ {selS.proxyNote}</div>}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginTop: 8 }}>
                  {[
                    { label: '2022 ALP 2PP', value: selS.booth2PP, colour: C.accent },
                    { label: 'Median age', value: abs.medianAge, colour: C.text },
                    { label: 'Unemployment', value: `${abs.unemployment}%`, colour: abs.unemployment > 6 ? C.danger : abs.unemployment < 4 ? C.success : C.text }
                  ].map(s => (
                    <div key={s.label} style={{ padding: '10px 12px', background: C.surfaceRaised, borderRadius: 6, textAlign: 'center' }}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: s.colour, fontFamily: "'DM Sans', sans-serif" }}>{s.value}</div>
                      <div style={{ fontSize: 10, color: C.textDim, marginTop: 2, fontFamily: "'DM Sans', sans-serif" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
                  <SLabel text="Income & housing" />
                  <DataRow label="HH income (weekly)" value={`$${abs.incomeHousehold.toLocaleString()}`} hi />
                  <DataRow label="Personal income (weekly)" value={`$${abs.incomePersonal.toLocaleString()}`} />
                  <DataRow label="Mortgage (monthly)" value={`$${abs.mortgage.toLocaleString()}`} hi={abs.mortgage > 2800} />
                  <DataRow label="Rent (weekly)" value={`$${abs.rent}`} />
                  <DataRow label="% Mortgagee" value={`${abs.ownedMortgage}%`} />
                  <DataRow label="% Renting" value={`${abs.renting}%`} hi={abs.renting > 35} />
                  <DataRow label="% Owned outright" value={`${abs.ownedOutright}%`} />
                  <DataRow label="% Social housing" value={`${abs.socialHousing}%`} hi={abs.socialHousing > 4} />
                </div>
                <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
                  <SLabel text="Country of birth" />
                  <DataRow label="% Born Australia" value={`${abs.bornAustralia}%`} />
                  <DataRow label="% Born India" value={`${abs.bornIndia}%`} hi={abs.bornIndia > 10} />
                  <DataRow label="% Born Philippines" value={`${abs.bornPhilippines}%`} />
                  <DataRow label="% Born China" value={`${abs.bornChina}%`} />
                  <DataRow label="% Born Sri Lanka" value={`${abs.bornSriLanka}%`} />
                  <DataRow label="% Born England/UK" value={`${abs.bornEngland}%`} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
                  <SLabel text="Religion" />
                  <DataRow label="% Christian" value={`${abs.christian}%`} />
                  <DataRow label="% Hindu" value={`${abs.hindu}%`} hi={abs.hindu > 12} />
                  <DataRow label="% Muslim" value={`${abs.muslim}%`} />
                  <DataRow label="% Sikh" value={`${abs.sikh}%`} hi={abs.sikh > 8} />
                  <DataRow label="% No religion" value={`${abs.noReligion}%`} />
                </div>
                <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
                  <SLabel text="Education & employment" />
                  <DataRow label="% Bachelor or higher" value={`${abs.degreeOrHigher}%`} hi={abs.degreeOrHigher > 40} />
                  <DataRow label="% Certificate/Trade" value={`${abs.certificate}%`} />
                  <DataRow label="% No post-school qual" value={`${abs.noPostSchool}%`} />
                  <DataRow label="Population" value={abs.population.toLocaleString()} />
                  <DataRow label="Dwellings" value={abs.dwellings.toLocaleString()} />
                </div>
              </div>
              {media && (
                <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
                  <SLabel text="Media consumption" />
                  <DataRow label="Television" value={media.tv} />
                  <DataRow label="Radio" value={media.radio} />
                  <DataRow label="Digital" value={media.digital} />
                  <DataRow label="Social media" value={media.social} />
                  <DataRow label="News frequency" value={media.news_frequency} />
                  <div style={{ marginTop: 8, padding: '10px 12px', background: C.surfaceRaised, borderRadius: 6 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: C.accent, marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>Campaign implications</div>
                    <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{media.implications}</div>
                  </div>
                </div>
              )}
              <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '14px 16px' }}>
                <SLabel text="Aurum Voter Typology" />
                {[{ seg: avtP, label: 'Primary' }, { seg: avtS2, label: 'Secondary' }].filter(x => x.seg).map(({ seg, label }) => (
                  <div key={seg.code} style={{ marginBottom: 10, paddingBottom: 10, borderBottom: `1px solid ${C.borderLight}` }}>
                    <div style={{ fontSize: 10, color: C.textDim, marginBottom: 2, fontFamily: "'DM Sans', sans-serif" }}>{label}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.accent, marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>{seg.code} — {seg.name}</div>
                    <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{seg.description}</div>
                  </div>
                ))}
                <div style={{ fontSize: 12, color: C.textMuted, fontStyle: 'italic', lineHeight: 1.6, fontFamily: "'DM Sans', sans-serif" }}>{selS.avtRationale}</div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}

// ─── VOTER LIBRARY ────────────────────────────────────────────────────────────
function VoterLibrary() {
  const [zoneFilter, setZoneFilter] = useState('All areas');
  const [expanded, setExpanded] = useState({});
  const filtP = PERSONAS.filter(p => zoneFilter === 'All areas' || p.zone === zoneFilter);
  return (
    <div>
      <Sel value={zoneFilter} onChange={setZoneFilter} opts={SEAT_FILTERS} style={{ marginBottom: 20 }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 12 }}>
        {filtP.map(p => (
          <div key={p.id} style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, overflow: 'hidden' }}>
            <div style={{ padding: '14px 16px' }}>
              <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: ZONE_COLOURS[p.zone] || C.surfaceRaised, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: C.accent, flexShrink: 0, fontFamily: "'DM Sans', sans-serif" }}>{p.short}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.text, fontFamily: "'DM Sans', sans-serif" }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: C.textDim, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>{p.avtLabel}</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, marginBottom: 8 }}>{p.tags.map(t => <Tag key={t} text={t} />)}</div>
              <div style={{ fontSize: 11, color: C.textMuted, fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}><span style={{ color: C.accent }}>Political lean: </span>{p.politicalLean}</div>
              <div style={{ fontSize: 11, color: C.textDim, fontFamily: "'DM Sans', sans-serif" }}>{p.sa2s.join(' · ')}</div>
            </div>
            <div style={{ borderTop: `1px solid ${C.borderLight}`, padding: '8px 16px' }}>
              <button onClick={() => setExpanded(prev => ({ ...prev, [p.id]: !prev[p.id] }))} style={{ background: 'none', border: 'none', color: C.textDim, fontSize: 11, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", padding: 0 }}>
                {expanded[p.id] ? '▲ Hide profile' : '▼ View full profile'}
              </button>
              {expanded[p.id] && <div style={{ marginTop: 10, fontSize: 12, color: C.textMuted, lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif", whiteSpace: 'pre-line' }}>{p.profile}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ADMIN CONSOLE ────────────────────────────────────────────────────────────
function AdminConsole() {
  const [contextText, setContextText] = useState(POLITICAL_CONTEXT);
  const [saved, setSaved] = useState(false);

  const saveContext = () => {
    // For beta: stores in sessionStorage so it persists for the session
    // When you upload a new context doc to Claude and redeploy, context.js is updated
    sessionStorage.setItem('chorus_context_override', contextText);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ maxWidth: 900 }}>
      <div style={{ marginBottom: 20, padding: '14px 18px', background: C.warningBg, border: `1px solid ${C.warning}`, borderRadius: 8 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.warning, fontFamily: "'DM Sans', sans-serif", marginBottom: 4 }}>Admin console — restricted access</div>
        <div style={{ fontSize: 12, color: C.textMuted, fontFamily: "'DM Sans', sans-serif" }}>Changes made here affect the context injected into all focus group, chat, and social media prompts for this session. To permanently update the context for all users, upload a new context document to Claude and redeploy.</div>
      </div>

      <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '20px 22px', marginBottom: 16 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: C.text, fontFamily: "'DM Sans', sans-serif", marginBottom: 6 }}>Current political context</div>
        <div style={{ fontSize: 12, color: C.textMuted, fontFamily: "'DM Sans', sans-serif", marginBottom: 14 }}>This text is injected into every AI prompt. Edit it here to update leaders, election results, local announcements, or any other current political context.</div>
        <textarea value={contextText} onChange={e => setContextText(e.target.value)}
          style={{ width: '100%', fontSize: 12, color: C.text, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 6, padding: '12px 14px', resize: 'vertical', minHeight: 400, lineHeight: 1.7, fontFamily: "'DM Sans', monospace", boxSizing: 'border-box' }} />
        <div style={{ display: 'flex', gap: 10, marginTop: 12, alignItems: 'center' }}>
          <button onClick={saveContext}
            style={{ background: C.accent, border: 'none', borderRadius: 6, padding: '10px 20px', fontSize: 13, fontWeight: 600, color: '#0D1117', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
            {saved ? '✓ Saved for this session' : 'Save for this session'}
          </button>
          <button onClick={() => setContextText(POLITICAL_CONTEXT)}
            style={{ background: 'none', border: `1px solid ${C.border}`, borderRadius: 6, padding: '10px 16px', fontSize: 12, color: C.textMuted, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
            Reset to default
          </button>
          <div style={{ fontSize: 11, color: C.textDim, fontFamily: "'DM Sans', sans-serif" }}>To permanently update for all users: upload a new context doc to Claude and redeploy</div>
        </div>
      </div>

      <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, background: C.surface, padding: '20px 22px' }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: C.text, fontFamily: "'DM Sans', sans-serif", marginBottom: 6 }}>Media consumption profiles</div>
        <div style={{ fontSize: 12, color: C.textMuted, fontFamily: "'DM Sans', sans-serif", marginBottom: 14 }}>Current media profiles by AVT segment. Edit via context document upload and redeploy.</div>
        <div style={{ display: 'grid', gap: 10 }}>
          {Object.values(MEDIA_PROFILES).map(m => (
            <div key={m.name} style={{ border: `1px solid ${C.border}`, borderRadius: 6, padding: '12px 14px' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.accent, marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>{m.name}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                <DataRow label="TV" value={m.tv} />
                <DataRow label="Social" value={m.social} />
                <DataRow label="Digital" value={m.digital} />
                <DataRow label="Trust" value={m.trust} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [userLevel, setUserLevel] = useState(null);
  const [view, setView] = useState('run');
  const [context, setContext] = useState({ level: LEVELS[0], party: PARTIES[0], domain: POLICY_DOMAINS[0], seat: 'Greenway' });

  if (!userLevel) return <GateScreen onUnlock={level => setUserLevel(level)} />;

  const navItems = [
    { id: 'run', label: 'Focus Group' },
    { id: 'compare', label: 'Policy Compare' },
    { id: 'chat', label: 'Voter Chat' },
    { id: 'social', label: 'Social Media' },
    { id: 'profiles', label: 'Profiles' },
    { id: 'library', label: 'Voter Library' },
    ...(userLevel === 'admin' ? [{ id: 'admin', label: '⚙ Admin' }] : []),
  ];

  return (
    <div style={{ minHeight: '100vh', background: C.bg }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        textarea:focus, input:focus { outline: none; border-color: ${C.accent} !important; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 2px; }
        button:active { transform: scale(.98); }
      `}</style>
      <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 52 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 900, color: C.accent }}>CHORUS</span>
            <span style={{ fontSize: 10, color: C.textDim, letterSpacing: '.1em', textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif" }}>2.0 · Greenway</span>
          </div>
          <div style={{ display: 'flex', gap: 2 }}>
            {navItems.map(n => (
              <button key={n.id} onClick={() => setView(n.id)}
                style={{ background: view === n.id ? C.surfaceRaised : 'none', border: 'none', color: n.id === 'admin' ? (view === 'admin' ? C.warning : C.textDim) : view === n.id ? C.text : C.textMuted, fontSize: 13, fontFamily: "'DM Sans', sans-serif", fontWeight: view === n.id ? 500 : 400, padding: '6px 14px', borderRadius: 6, cursor: 'pointer', transition: 'all .15s' }}>
                {n.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {userLevel === 'admin' && <span style={{ fontSize: 10, color: C.warning, background: C.warningBg, padding: '2px 8px', borderRadius: 4, fontFamily: "'DM Sans', sans-serif" }}>Admin</span>}
            <span style={{ fontSize: 11, color: C.textDim, fontFamily: "'DM Sans', sans-serif" }}>Beta</span>
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '24px 28px' }}>
        {view === 'run'      && <FocusGroup compareMode={false} context={context} setContext={setContext} />}
        {view === 'compare'  && <FocusGroup compareMode={true}  context={context} setContext={setContext} />}
        {view === 'chat'     && <VoterChat  context={context} setContext={setContext} />}
        {view === 'social'   && <SocialMediaTab context={context} setContext={setContext} />}
        {view === 'profiles' && <ProfilesTab />}
        {view === 'library'  && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: C.text, marginBottom: 4 }}>Voter Library</h1>
              <p style={{ fontSize: 13, color: C.textMuted, fontFamily: "'DM Sans', sans-serif" }}>Greenway voter personas — built on ABS Census 2021 data, 2022 booth results, and the Aurum Voter Typology.</p>
            </div>
            <VoterLibrary />
          </div>
        )}
        {view === 'admin' && userLevel === 'admin' && <AdminConsole />}
      </div>
    </div>
  );
}
