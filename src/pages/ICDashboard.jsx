// import { useState, useEffect, useCallback } from 'react';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
// import MetricCard from '../components/MetricCard.jsx';
// import { DEVELOPERS, METRICS, PR_DETAILS, BUGS } from '../data/workbook.js';
// import { fetchInsight } from '../api/claude.js';

// function initials(name) { return name.split(' ').map(p => p[0]).join(''); }

// function patternClass(p) {
//   if (p === 'Healthy flow') return 'healthy';
//   if (p === 'Quality watch') return 'watch';
//   return 'review';
// }
// function patternIcon(p) {
//   if (p === 'Healthy flow') return '✦';
//   if (p === 'Quality watch') return '⚠';
//   return '↻';
// }

// export default function ICDashboard() {
//   const [selectedDev, setSelectedDev] = useState('DEV-002');
//   const [selectedMonth, setSelectedMonth] = useState('2026-04');
//   const [insight, setInsight] = useState(null);
//   const [steps, setSteps] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const dev = DEVELOPERS.find(d => d.id === selectedDev);
//   const metrics = METRICS[selectedDev]?.[selectedMonth];
//   const prs = PR_DETAILS[selectedDev]?.[selectedMonth] || [];
//   const bugs = BUGS[selectedDev]?.[selectedMonth] || [];

//   const prevMonth = selectedMonth === '2026-04' ? '2026-03' : null;
//   const prevMetrics = prevMonth ? METRICS[selectedDev]?.[prevMonth] : null;

//   // Month-over-month trend helper
//   function trendFor(key, lowerIsBetter = true) {
//     if (!prevMetrics) return null;
//     const diff = metrics[key] - prevMetrics[key];
//     if (Math.abs(diff) < 0.01) return { label: 'No change', dir: 'neutral' };
//     const up = diff > 0;
//     const better = lowerIsBetter ? !up : up;
//     const prefix = up ? '+' : '';
//     return { label: `${prefix}${diff.toFixed(1)} vs Mar`, dir: better ? 'up' : 'down' };
//   }

//   // Chart data: compare both months side by side
//   const chartData = ['2026-03', '2026-04'].map(m => {
//     const mx = METRICS[selectedDev]?.[m] || {};
//     return { month: m === '2026-03' ? 'Mar' : 'Apr', cycle: mx.avgCycleTime, lead: mx.avgLeadTime };
//   });

//   const loadInsight = useCallback(async () => {
//     if (!dev || !metrics) return;
//     setLoading(true);
//     setInsight(null);
//     setSteps([]);
//     setError(null);
//     try {
//       const result = await fetchInsight(dev, selectedMonth, metrics);
//       setInsight(result.interpretation);
//       setSteps(result.steps);
//     } catch (e) {
//       setError('Could not load AI insight. Make sure you are connected to the internet.');
//     }
//     setLoading(false);
//   }, [selectedDev, selectedMonth]);

//   useEffect(() => { loadInsight(); }, [loadInsight]);

//   if (!dev || !metrics) return null;

//   return (
//     <div className="fade-in">

//       {/* ── Selector Bar ── */}
//       <div className="selector-bar">
//         <span className="selector-label">Developer</span>
//         <div className="dev-pills">
//           {DEVELOPERS.map(d => (
//             <button
//               key={d.id}
//               className={`dev-pill ${selectedDev === d.id ? 'active' : ''}`}
//               onClick={() => setSelectedDev(d.id)}
//             >
//               <span className="av">{initials(d.name)}</span>
//               {d.name}
//             </button>
//           ))}
//         </div>
//         <span className="selector-label">Month</span>
//         <select className="month-select" value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
//           <option value="2026-03">March 2026</option>
//           <option value="2026-04">April 2026</option>
//         </select>
//       </div>

//       {/* ── Profile Header ── */}
//       <div className="profile-header">
//         <div className="profile-avatar">{initials(dev.name)}</div>
//         <div>
//           <div className="profile-name">{dev.name}</div>
//           <div className="profile-meta">
//             <span className="meta-chip">{dev.level}</span>
//             <span className="meta-chip">{dev.team}</span>
//             <span className="meta-chip">{dev.type}</span>
//             <span className="meta-chip">Manager: {dev.manager}</span>
//             <span className={`pattern-badge ${patternClass(metrics.pattern)}`}>
//               {patternIcon(metrics.pattern)} {metrics.pattern}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* ── 5 Metric Cards ── */}
//       <div className="section-divider"><span>DORA-Aligned Metrics — {selectedMonth}</span></div>
//       <div className="metrics-grid">
//         <MetricCard label="Cycle Time" value={metrics.avgCycleTime} unit="days avg" color="blue"
//           trend={trendFor('avgCycleTime')?.label} trendDir={trendFor('avgCycleTime')?.dir} />
//         <MetricCard label="Lead Time" value={metrics.avgLeadTime} unit="days avg" color="orange"
//           trend={trendFor('avgLeadTime')?.label} trendDir={trendFor('avgLeadTime')?.dir} />
//         <MetricCard label="PR Throughput" value={metrics.mergedPRs} unit="merged PRs" color="green"
//           trend={trendFor('mergedPRs', false)?.label} trendDir={trendFor('mergedPRs', false)?.dir} />
//         <MetricCard label="Deploy Frequency" value={metrics.deployments} unit="prod deploys" color="purple"
//           trend={trendFor('deployments', false)?.label} trendDir={trendFor('deployments', false)?.dir} />
//         <MetricCard label="Bug Rate" value={`${(metrics.bugRate * 100).toFixed(0)}%`}
//           unit={`${metrics.escapedBugs} escaped bugs`} color="red"
//           trend={trendFor('bugRate')?.label} trendDir={trendFor('bugRate')?.dir} />
//       </div>

//       {/* ── AI Interpretation ── */}
//       <div className="section-divider"><span>AI Interpretation</span></div>
//       <div className="insight-box">
//         <div className="insight-title">
//           What the metrics suggest
//           <span className="ai-badge">AI · Claude</span>
//         </div>
//         {loading && (
//           <div className="insight-loading">
//             <div className="spinner"></div>
//             Analysing {dev.name}&apos;s metrics for {selectedMonth}…
//           </div>
//         )}
//         {error && <div style={{ color: '#fca5a5', fontSize: 13 }}>{error}</div>}
//         {insight && <div className="insight-text">{insight}</div>}
//       </div>

//       {/* ── Next Steps + Trend Chart ── */}
//       <div className="two-col">
//         <div className="panel">
//           <div className="panel-title"><span className="dot blue"></span>Suggested Next Steps</div>
//           {loading && <div style={{ color: 'var(--muted)', fontSize: 13 }}>Generating…</div>}
//           {steps.length > 0 && (
//             <div className="steps-list">
//               {steps.map((s, i) => (
//                 <div key={i} className="step-item">
//                   <div className="step-num">{i + 1}</div>
//                   <div className="step-text">{s}</div>
//                 </div>
//               ))}
//             </div>
//           )}
//           {!loading && steps.length === 0 && !error && (
//             <div style={{ color: 'var(--muted)', fontSize: 13 }}>No steps available.</div>
//           )}
//         </div>

//         <div className="panel">
//           <div className="panel-title"><span className="dot blue"></span>Trend: Mar vs Apr</div>
//           <div className="chart-wrap">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={chartData} barGap={4}>
//                 <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} width={28} />
//                 <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid var(--border)' }} />
//                 <Bar dataKey="cycle" name="Cycle Time (d)" fill="var(--accent2)" radius={[4, 4, 0, 0]} />
//                 <Bar dataKey="lead"  name="Lead Time (d)"  fill="var(--warn)"    radius={[4, 4, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* ── PR Details + Bugs ── */}
//       <div className="two-col">
//         <div className="panel">
//           <div className="panel-title"><span className="dot purple"></span>Pull Requests</div>
//           <table className="data-table">
//             <thead>
//               <tr><th>PR</th><th>Review Wait</th><th>Total Time</th><th>Lines</th><th>Rounds</th></tr>
//             </thead>
//             <tbody>
//               {prs.map(pr => (
//                 <tr key={pr.id}>
//                   <td className="mono">{pr.id}</td>
//                   <td className="mono">{pr.reviewWait}h</td>
//                   <td className="mono">{pr.mergeTime}h</td>
//                   <td className="mono">{pr.lines}</td>
//                   <td className="mono">{pr.rounds}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {/* Review wait chart */}
//           <div className="panel-title" style={{ marginTop: 16, marginBottom: 8 }}>
//             <span className="dot orange"></span>Review Wait Time
//           </div>
//           <div className="chart-wrap" style={{ height: 100 }}>
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={prs.map(p => ({ name: p.id, wait: p.reviewWait }))}>
//                 <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fontSize: 10, fill: 'var(--muted)' }} axisLine={false} tickLine={false} width={24} />
//                 <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} formatter={v => [`${v}h`, 'Wait']} />
//                 <Bar dataKey="wait" name="Wait (hrs)" fill="var(--warn)" radius={[3, 3, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>

//         <div className="panel">
//           <div className="panel-title"><span className="dot red"></span>Escaped Bugs this Month</div>
//           {bugs.length === 0 ? (
//             <div style={{ color: 'var(--muted)', fontSize: 13, padding: '12px 0' }}>
//               ✦ No escaped bugs this month — quality looks good!
//             </div>
//           ) : (
//             <table className="data-table">
//               <thead>
//                 <tr><th>Bug</th><th>Severity</th><th>Root Cause</th><th>Status</th></tr>
//               </thead>
//               <tbody>
//                 {bugs.map(b => (
//                   <tr key={b.id}>
//                     <td className="mono">{b.id}</td>
//                     <td><span className={`severity-badge ${b.severity}`}>{b.severity}</span></td>
//                     <td>{b.cause}</td>
//                     <td style={{
//                       color: b.status === 'Open' ? 'var(--accent)' : 'var(--accent3)',
//                       fontSize: 12, fontWeight: 600
//                     }}>{b.status}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}

//           {/* How cycle time breaks down visually */}
//           <div className="panel-title" style={{ marginTop: 20, marginBottom: 8 }}>
//             <span className="dot green"></span>Time Breakdown (avg)
//           </div>
//           <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
//             {[
//               { label: 'Cycle Time', val: metrics.avgCycleTime, max: 10, color: 'var(--accent2)' },
//               { label: 'Lead Time',  val: metrics.avgLeadTime,  max: 10, color: 'var(--warn)' },
//             ].map(item => (
//               <div key={item.label}>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--muted)', marginBottom: 3 }}>
//                   <span>{item.label}</span><span className="mono">{item.val}d</span>
//                 </div>
//                 <div style={{ height: 6, borderRadius: 3, background: 'var(--paper2)', overflow: 'hidden' }}>
//                   <div style={{ height: '100%', width: `${Math.min((item.val / item.max) * 100, 100)}%`, background: item.color, borderRadius: 3 }}></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import MetricCard from '../components/MetricCard.jsx';
import { DEVELOPERS, METRICS, PR_DETAILS, BUGS } from '../data/workbook.js';
import { fetchInsight } from '../api/claude.js';

function initials(name) { return name.split(' ').map(p => p[0]).join(''); }

function patternClass(p) {
  if (p === 'Healthy flow') return 'healthy';
  if (p === 'Quality watch') return 'watch';
  return 'review';
}
function patternIcon(p) {
  if (p === 'Healthy flow') return '✦';
  if (p === 'Quality watch') return '⚠';
  return '↻';
}

export default function ICDashboard() {
  const [selectedDev, setSelectedDev] = useState('DEV-002');
  const [selectedMonth, setSelectedMonth] = useState('2026-04');
  const [insight, setInsight] = useState(null);
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(false);

  const dev = DEVELOPERS.find(d => d.id === selectedDev);
  const metrics = METRICS[selectedDev]?.[selectedMonth];
  const prs = PR_DETAILS[selectedDev]?.[selectedMonth] || [];
  const bugs = BUGS[selectedDev]?.[selectedMonth] || [];

  const prevMonth = selectedMonth === '2026-04' ? '2026-03' : null;
  const prevMetrics = prevMonth ? METRICS[selectedDev]?.[prevMonth] : null;

  function trendFor(key, lowerIsBetter = true) {
    if (!prevMetrics) return null;
    const diff = metrics[key] - prevMetrics[key];
    if (Math.abs(diff) < 0.01) return { label: 'No change', dir: 'neutral' };
    const up = diff > 0;
    const better = lowerIsBetter ? !up : up;
    return { label: `${up ? '+' : ''}${diff.toFixed(1)} vs Mar`, dir: better ? 'up' : 'down' };
  }

  const chartData = ['2026-03', '2026-04'].map(m => {
    const mx = METRICS[selectedDev]?.[m] || {};
    return { month: m === '2026-03' ? 'Mar' : 'Apr', cycle: mx.avgCycleTime, lead: mx.avgLeadTime };
  });

  function loadInsight() {
    if (!dev || !metrics) return;
    setLoading(true);
    setInsight(null);
    setSteps([]);
    fetchInsight(dev, selectedMonth, metrics).then(result => {
      setInsight(result.interpretation);
      setSteps(result.steps);
      setLoading(false);
    });
  }

  useEffect(() => {
    loadInsight();
  }, [selectedDev, selectedMonth]);

  if (!dev || !metrics) return null;

  return (
    <div className="fade-in">
      {/* Selector Bar */}
      <div className="selector-bar">
        <span className="selector-label">Developer</span>
        <div className="dev-pills">
          {DEVELOPERS.map(d => (
            <button key={d.id} className={`dev-pill ${selectedDev === d.id ? 'active' : ''}`} onClick={() => setSelectedDev(d.id)}>
              <span className="av">{initials(d.name)}</span>
              {d.name}
            </button>
          ))}
        </div>
        <span className="selector-label">Month</span>
        <select className="month-select" value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
          <option value="2026-03">March 2026</option>
          <option value="2026-04">April 2026</option>
        </select>
      </div>

      {/* Profile */}
      <div className="profile-header">
        <div className="profile-avatar">{initials(dev.name)}</div>
        <div>
          <div className="profile-name">{dev.name}</div>
          <div className="profile-meta">
            <span className="meta-chip">{dev.level}</span>
            <span className="meta-chip">{dev.team}</span>
            <span className="meta-chip">{dev.type}</span>
            <span className="meta-chip">Manager: {dev.manager}</span>
            <span className={`pattern-badge ${patternClass(metrics.pattern)}`}>
              {patternIcon(metrics.pattern)} {metrics.pattern}
            </span>
          </div>
        </div>
      </div>

      {/* 5 Metrics */}
      <div className="section-divider"><span>DORA-Aligned Metrics — {selectedMonth}</span></div>
      <div className="metrics-grid">
        <MetricCard label="Cycle Time" value={metrics.avgCycleTime} unit="days avg" color="blue"
          trend={trendFor('avgCycleTime')?.label} trendDir={trendFor('avgCycleTime')?.dir} />
        <MetricCard label="Lead Time" value={metrics.avgLeadTime} unit="days avg" color="orange"
          trend={trendFor('avgLeadTime')?.label} trendDir={trendFor('avgLeadTime')?.dir} />
        <MetricCard label="PR Throughput" value={metrics.mergedPRs} unit="merged PRs" color="green"
          trend={trendFor('mergedPRs', false)?.label} trendDir={trendFor('mergedPRs', false)?.dir} />
        <MetricCard label="Deploy Frequency" value={metrics.deployments} unit="prod deploys" color="purple"
          trend={trendFor('deployments', false)?.label} trendDir={trendFor('deployments', false)?.dir} />
        <MetricCard label="Bug Rate" value={`${(metrics.bugRate * 100).toFixed(0)}%`}
          unit={`${metrics.escapedBugs} escaped`} color="red"
          trend={trendFor('bugRate')?.label} trendDir={trendFor('bugRate')?.dir} />
      </div>

      {/* AI Insight */}
      <div className="section-divider"><span>AI Interpretation</span></div>
      <div className="insight-box">
        <div className="insight-title">
          What the metrics suggest
          <span className="ai-badge">AI · DevPulse Engine</span>
        </div>
        {loading && (
          <div className="insight-loading">
            <div className="spinner"></div>
            Analysing {dev.name}&apos;s metrics…
          </div>
        )}
        {insight && <div className="insight-text">{insight}</div>}
      </div>

      {/* Next Steps + Chart */}
      <div className="two-col">
        <div className="panel">
          <div className="panel-title"><span className="dot blue"></span>Suggested Next Steps</div>
          {loading && <div style={{ color: 'var(--muted)', fontSize: 13 }}>Generating…</div>}
          {steps.length > 0 && (
            <div className="steps-list">
              {steps.map((s, i) => (
                <div key={i} className="step-item">
                  <div className="step-num">{i + 1}</div>
                  <div className="step-text">{s}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-title"><span className="dot blue"></span>Trend: Mar vs Apr</div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barGap={4}>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} width={28} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid var(--border)' }} />
                <Bar dataKey="cycle" name="Cycle Time (d)" fill="var(--accent2)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="lead" name="Lead Time (d)" fill="var(--warn)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* PR + Bugs */}
      <div className="two-col">
        <div className="panel">
          <div className="panel-title"><span className="dot purple"></span>Pull Requests</div>
          <table className="data-table">
            <thead><tr><th>PR</th><th>Review Wait</th><th>Total Time</th><th>Lines</th><th>Rounds</th></tr></thead>
            <tbody>
              {prs.map(pr => (
                <tr key={pr.id}>
                  <td className="mono">{pr.id}</td>
                  <td className="mono">{pr.reviewWait}h</td>
                  <td className="mono">{pr.mergeTime}h</td>
                  <td className="mono">{pr.lines}</td>
                  <td className="mono">{pr.rounds}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="panel-title" style={{ marginTop: 16, marginBottom: 8 }}>
            <span className="dot orange"></span>Review Wait Time (hrs)
          </div>
          <div className="chart-wrap" style={{ height: 100 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={prs.map(p => ({ name: p.id, wait: p.reviewWait }))}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'var(--muted)' }} axisLine={false} tickLine={false} width={24} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }} formatter={v => [`${v}h`, 'Wait']} />
                <Bar dataKey="wait" fill="var(--warn)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel">
          <div className="panel-title"><span className="dot red"></span>Escaped Bugs</div>
          {bugs.length === 0 ? (
            <div style={{ color: 'var(--muted)', fontSize: 13, padding: '12px 0' }}>
              ✦ No escaped bugs this month — quality looks good!
            </div>
          ) : (
            <table className="data-table">
              <thead><tr><th>Bug</th><th>Severity</th><th>Root Cause</th><th>Status</th></tr></thead>
              <tbody>
                {bugs.map(b => (
                  <tr key={b.id}>
                    <td className="mono">{b.id}</td>
                    <td><span className={`severity-badge ${b.severity}`}>{b.severity}</span></td>
                    <td>{b.cause}</td>
                    <td style={{ color: b.status === 'Open' ? 'var(--accent)' : 'var(--accent3)', fontSize: 12, fontWeight: 600 }}>{b.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <div className="panel-title" style={{ marginTop: 20, marginBottom: 8 }}>
            <span className="dot green"></span>Time Breakdown
          </div>
          {[
            { label: 'Cycle Time', val: metrics.avgCycleTime, max: 10, color: 'var(--accent2)' },
            { label: 'Lead Time', val: metrics.avgLeadTime, max: 10, color: 'var(--warn)' },
          ].map(item => (
            <div key={item.label} style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--muted)', marginBottom: 4 }}>
                <span>{item.label}</span><span className="mono">{item.val}d</span>
              </div>
              <div style={{ height: 6, borderRadius: 3, background: 'var(--paper2)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${Math.min((item.val / item.max) * 100, 100)}%`, background: item.color, borderRadius: 3 }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}