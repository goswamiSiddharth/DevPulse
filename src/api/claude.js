// export async function fetchInsight(dev, month, metrics) {
//   const prompt = `You are a developer productivity coach. A developer has shared their monthly metrics. Give a SHORT, honest interpretation (3-4 sentences) and exactly 2 specific, actionable next steps.

// DO NOT use markdown headers, asterisks, or bullet symbols.
// Write the interpretation as plain paragraph text.
// Then write "Next Steps:" on its own line, followed by "1." and "2." numbered steps.

// Developer: ${dev.name} | ${dev.level} | ${dev.team} | ${dev.type} service
// Month: ${month}

// Metrics:
// - Cycle Time: ${metrics.avgCycleTime} days (time from issue In Progress to Done)
// - Lead Time: ${metrics.avgLeadTime} days (time from PR opened to production)
// - PR Throughput: ${metrics.mergedPRs} merged PRs
// - Deployment Frequency: ${metrics.deployments} deployments
// - Bug Rate: ${(metrics.bugRate * 100).toFixed(0)}% (${metrics.escapedBugs} escaped bugs / ${metrics.issuesDone} issues completed)
// - Pattern: ${metrics.pattern}`;

//   const response = await fetch('http://localhost:3001/api/insight', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//       model: 'claude-sonnet-4-20250514',
//       max_tokens: 1000,
//       messages: [{ role: 'user', content: prompt }],
//     }),
//   });

//   if (!response.ok) throw new Error(`Proxy error: ${response.status}`);
//   const data = await response.json();
//   const text = data.content?.[0]?.text || '';

//   const parts = text.split(/Next Steps:/i);
//   const interpretation = parts[0].trim();
//   const stepLines = parts[1]
//     ? parts[1].trim().split('\n').filter(l => l.trim()).map(l => l.replace(/^\d+\.\s*/, '').trim()).filter(Boolean)
//     : [];

//   return { interpretation, steps: stepLines };
// }



function generateInsight(dev, month, metrics) {
  const { avgCycleTime, avgLeadTime, bugRate, mergedPRs, deployments, escapedBugs, pattern } = metrics;

  // ── Cycle Time story ──
  let cycleStory = '';
  if (avgCycleTime <= 4) {
    cycleStory = `${dev.name}'s cycle time of ${avgCycleTime} days is efficient, suggesting tickets are well-scoped and work is moving through without significant blockers.`;
  } else if (avgCycleTime <= 6) {
    cycleStory = `A cycle time of ${avgCycleTime} days is moderate — tickets may be larger than ideal or facing some waiting time between states.`;
  } else {
    cycleStory = `The cycle time of ${avgCycleTime} days is on the higher side, which often points to large ticket scope, context-switching, or time spent waiting on dependencies.`;
  }

  // ── Lead Time story ──
  let leadStory = '';
  if (avgLeadTime <= 3) {
    leadStory = `Lead time of ${avgLeadTime} days shows PRs are moving to production quickly, indicating a healthy review and CI/CD pipeline.`;
  } else if (avgLeadTime <= 4.5) {
    leadStory = `Lead time of ${avgLeadTime} days is acceptable but suggests PRs spend some time in review or waiting for CI to pass before deployment.`;
  } else {
    leadStory = `A lead time of ${avgLeadTime} days indicates PRs are sitting in review longer than ideal — this can slow down the entire delivery pipeline.`;
  }

  // ── Bug Rate story ──
  let bugStory = '';
  if (bugRate === 0) {
    bugStory = `No escaped bugs this month is a strong quality signal — test coverage and code review appear to be working well.`;
  } else if (bugRate <= 0.3) {
    bugStory = `A bug rate of ${(bugRate * 100).toFixed(0)}% is manageable but worth monitoring. One escaped bug can often be traced to a specific test gap or edge case.`;
  } else {
    bugStory = `A bug rate of ${(bugRate * 100).toFixed(0)}% — ${escapedBugs} escaped bug${escapedBugs > 1 ? 's' : ''} — is a flag worth investigating. This often points to insufficient test coverage or rushing changes under pressure.`;
  }

  const interpretation = `${cycleStory} ${leadStory} ${bugStory}`;

  // ── Next Steps ──
  const steps = [];

  if (avgCycleTime > 5) {
    steps.push(`Break tickets into smaller, more focused units of work — aim for tasks completable in 2–3 days to reduce cycle time and make progress more visible.`);
  } else if (avgLeadTime > 4) {
    steps.push(`Proactively follow up on open PRs that have been waiting more than 24 hours — a quick message to reviewers can cut lead time significantly.`);
  } else {
    steps.push(`Continue the current momentum. Consider taking on one more complex ticket to challenge the next level of impact.`);
  }

  if (bugRate > 0) {
    steps.push(`Review the root cause of the escaped bug${escapedBugs > 1 ? 's' : ''} and add a targeted regression test before closing the incident — this prevents the same issue recurring next sprint.`);
  } else if (avgLeadTime > 3.5) {
    steps.push(`Experiment with smaller PR sizes (under 300 lines) — smaller diffs get reviewed faster and typically have higher review quality, which should reduce your lead time.`);
  } else {
    steps.push(`Share a technique or workflow that's working well with a teammate — knowledge sharing often improves the whole team's velocity, not just your own.`);
  }

  return { interpretation, steps };
}

export async function fetchInsight(dev, month, metrics) {
  // Simulate a small delay so the loading spinner shows (makes it feel real)
  await new Promise(r => setTimeout(r, 900));
  return generateInsight(dev, month, metrics);
}