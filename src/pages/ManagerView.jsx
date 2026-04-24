import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MANAGER_DATA } from '../data/workbook.js';

const TEAM_COLORS = ['#c8401a', '#1a6bc8', '#1a9c5c'];

export default function ManagerView() {
  const [selectedMonth, setSelectedMonth] = useState('2026-04');

  const chartData = MANAGER_DATA.map((m, i) => ({
    team: m.team,
    lead: m[selectedMonth].lead,
    cycle: m[selectedMonth].cycle,
    bugRate: +(m[selectedMonth].bugRate * 100).toFixed(1),
    color: TEAM_COLORS[i],
  }));

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 26 }}>Team Overview</div>
          <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 4 }}>
            Aggregated signals across 3 teams · 8 developers
          </div>
        </div>
        <select className="month-select" value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}>
          <option value="2026-03">March 2026</option>
          <option value="2026-04">April 2026</option>
        </select>
      </div>

      {/* Team Cards */}
      <div className="section-divider"><span>Team Signals</span></div>
      <div className="team-grid">
        {MANAGER_DATA.map(mgr => {
          const d = mgr[selectedMonth];
          return (
            <div key={mgr.id} className="team-card">
              <div className="team-card-name">{mgr.team}</div>
              <div className="team-card-mgr">Manager: {mgr.name} · {mgr.size} developers</div>
              <div className="team-stats">
                <div>
                  <div className="team-stat-label">Avg Lead Time</div>
                  <div className="team-stat-val">{d.lead.toFixed(1)}<span className="team-stat-unit"> d</span></div>
                </div>
                <div>
                  <div className="team-stat-label">Avg Cycle Time</div>
                  <div className="team-stat-val">{d.cycle.toFixed(1)}<span className="team-stat-unit"> d</span></div>
                </div>
                <div>
                  <div className="team-stat-label">Bug Rate</div>
                  <div className="team-stat-val">{(d.bugRate * 100).toFixed(0)}<span className="team-stat-unit">%</span></div>
                </div>
                <div>
                  <div className="team-stat-label">Team Size</div>
                  <div className="team-stat-val">{mgr.size}<span className="team-stat-unit"> devs</span></div>
                </div>
              </div>
              <span className={`signal-badge ${d.signal === 'Healthy flow' ? 'healthy' : 'watch'}`}>
                {d.signal === 'Healthy flow' ? '✦' : '⚠'} {d.signal}
              </span>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="section-divider"><span>Cross-Team Comparison</span></div>
      <div className="two-col">
        <div className="panel">
          <div className="panel-title"><span className="dot blue"></span>Lead & Cycle Time by Team</div>
          <div className="chart-wrap" style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barGap={4}>
                <XAxis dataKey="team" tick={{ fontSize: 10, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} width={28} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid var(--border)' }} />
                <Bar dataKey="lead"  name="Lead Time (d)"  fill="var(--accent2)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="cycle" name="Cycle Time (d)" fill="var(--warn)"    radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel">
          <div className="panel-title"><span className="dot red"></span>Bug Rate % by Team</div>
          <div className="chart-wrap" style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="team" tick={{ fontSize: 10, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} width={28} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid var(--border)' }} formatter={v => [`${v}%`, 'Bug Rate']} />
                <Bar dataKey="bugRate" name="Bug Rate %" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Summary Table */}
      <div className="panel" style={{ marginTop: 0 }}>
        <div className="panel-title"><span className="dot green"></span>Full Manager Summary</div>
        <table className="data-table" style={{ fontSize: 13 }}>
          <thead>
            <tr>
              <th>Team</th><th>Manager</th><th>Devs</th>
              <th>Avg Lead Time</th><th>Avg Cycle Time</th><th>Bug Rate</th><th>Signal</th>
            </tr>
          </thead>
          <tbody>
            {MANAGER_DATA.map(mgr => {
              const d = mgr[selectedMonth];
              return (
                <tr key={mgr.id}>
                  <td style={{ fontWeight: 600 }}>{mgr.team}</td>
                  <td>{mgr.name}</td>
                  <td className="mono">{mgr.size}</td>
                  <td className="mono">{d.lead.toFixed(2)} d</td>
                  <td className="mono">{d.cycle.toFixed(2)} d</td>
                  <td className="mono">{(d.bugRate * 100).toFixed(1)}%</td>
                  <td>
                    <span className={`signal-badge ${d.signal === 'Healthy flow' ? 'healthy' : 'watch'}`}>
                      {d.signal}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
