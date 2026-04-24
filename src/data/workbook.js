// ── ALL DATA FROM THE WORKBOOK ────────────────────────────────────────────────

export const DEVELOPERS = [
  { id: 'DEV-001', name: 'Ava Chen',    manager: 'Rina Kapoor', team: 'Payments API',  type: 'backend',  level: 'SDE2' },
  { id: 'DEV-002', name: 'Noah Patel',  manager: 'Rina Kapoor', team: 'Payments API',  type: 'backend',  level: 'SDE1' },
  { id: 'DEV-006', name: 'Ishan Mehta', manager: 'Rina Kapoor', team: 'Payments API',  type: 'backend',  level: 'SDE3' },
  { id: 'DEV-003', name: 'Mia Lopez',   manager: 'Samir Gupta', team: 'Checkout Web',  type: 'frontend', level: 'SDE1' },
  { id: 'DEV-004', name: 'Lucas Reed',  manager: 'Samir Gupta', team: 'Checkout Web',  type: 'frontend', level: 'SDE2' },
  { id: 'DEV-008', name: 'Zara Khan',   manager: 'Samir Gupta', team: 'Checkout Web',  type: 'frontend', level: 'SDE1' },
  { id: 'DEV-005', name: 'Emma Roy',    manager: 'Priya Nair',  team: 'Mobile Growth', type: 'mobile',   level: 'SDE1' },
  { id: 'DEV-007', name: 'Owen Brooks', manager: 'Priya Nair',  team: 'Mobile Growth', type: 'mobile',   level: 'SDE2' },
];

// Calculated from Metric_Examples sheet
export const METRICS = {
  'DEV-001': {
    '2026-03': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:0, avgCycleTime:3.95, avgLeadTime:2.4,  bugRate:0,   pattern:'Healthy flow' },
    '2026-04': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:0, avgCycleTime:3.9,  avgLeadTime:3.35, bugRate:0,   pattern:'Healthy flow' },
  },
  'DEV-002': {
    '2026-03': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:0, avgCycleTime:5.9,  avgLeadTime:4.3,  bugRate:0,   pattern:'Healthy flow' },
    '2026-04': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:1, avgCycleTime:5.4,  avgLeadTime:3.75, bugRate:0.5, pattern:'Quality watch' },
  },
  'DEV-006': {
    '2026-03': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:0, avgCycleTime:3.75, avgLeadTime:2.35, bugRate:0,   pattern:'Healthy flow' },
    '2026-04': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:1, avgCycleTime:3.7,  avgLeadTime:2.35, bugRate:0.5, pattern:'Quality watch' },
  },
  'DEV-003': {
    '2026-03': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:1, avgCycleTime:4.05, avgLeadTime:3.85, bugRate:0.5, pattern:'Quality watch' },
    '2026-04': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:0, avgCycleTime:3.05, avgLeadTime:3.55, bugRate:0,   pattern:'Healthy flow' },
  },
  'DEV-004': {
    '2026-03': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:0, avgCycleTime:3.85, avgLeadTime:2.1,  bugRate:0,   pattern:'Healthy flow' },
    '2026-04': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:0, avgCycleTime:3.55, avgLeadTime:2.9,  bugRate:0,   pattern:'Healthy flow' },
  },
  'DEV-008': {
    '2026-03': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:0, avgCycleTime:3.8,  avgLeadTime:3.15, bugRate:0,   pattern:'Healthy flow' },
    '2026-04': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:1, avgCycleTime:3.85, avgLeadTime:3.4,  bugRate:0.5, pattern:'Quality watch' },
  },
  'DEV-005': {
    '2026-03': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:1, avgCycleTime:5.95, avgLeadTime:4.95, bugRate:0.5, pattern:'Quality watch' },
    '2026-04': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:0, avgCycleTime:6.5,  avgLeadTime:4.7,  bugRate:0,   pattern:'Needs review' },
  },
  'DEV-007': {
    '2026-03': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:1, avgCycleTime:4.55, avgLeadTime:4.3,  bugRate:0.5, pattern:'Quality watch' },
    '2026-04': { issuesDone:2, mergedPRs:2, deployments:2, escapedBugs:0, avgCycleTime:4.8,  avgLeadTime:3.65, bugRate:0,   pattern:'Healthy flow' },
  },
};

// From Fact_Pull_Requests sheet
export const PR_DETAILS = {
  'DEV-001': {
    '2026-03': [{ id:'PR-001', reviewWait:10.5, mergeTime:34.5, lines:209, rounds:3 },{ id:'PR-002', reviewWait:14.6, mergeTime:27.6, lines:468, rounds:2 }],
    '2026-04': [{ id:'PR-003', reviewWait:11.0, mergeTime:31.0, lines:247, rounds:2 },{ id:'PR-004', reviewWait:9.6,  mergeTime:18.6, lines:509, rounds:2 }],
  },
  'DEV-002': {
    '2026-03': [{ id:'PR-005', reviewWait:26.7, mergeTime:45.7, lines:287, rounds:2 },{ id:'PR-006', reviewWait:21.7, mergeTime:40.7, lines:337, rounds:2 }],
    '2026-04': [{ id:'PR-007', reviewWait:27.1, mergeTime:43.1, lines:344, rounds:1 },{ id:'PR-008', reviewWait:20.9, mergeTime:37.9, lines:776, rounds:2 }],
  },
  'DEV-006': {
    '2026-03': [{ id:'PR-009', reviewWait:5.7,  mergeTime:21.7, lines:425, rounds:3 },{ id:'PR-010', reviewWait:13.5, mergeTime:25.5, lines:179, rounds:1 }],
    '2026-04': [{ id:'PR-011', reviewWait:4.0,  mergeTime:15.0, lines:660, rounds:3 },{ id:'PR-012', reviewWait:8.0,  mergeTime:22.0, lines:687, rounds:1 }],
  },
  'DEV-003': {
    '2026-03': [{ id:'PR-013', reviewWait:18.5, mergeTime:42.5, lines:536, rounds:1 },{ id:'PR-014', reviewWait:16.0, mergeTime:32.0, lines:579, rounds:1 }],
    '2026-04': [{ id:'PR-015', reviewWait:16.8, mergeTime:36.8, lines:290, rounds:2 },{ id:'PR-016', reviewWait:5.1,  mergeTime:30.1, lines:618, rounds:1 }],
  },
  'DEV-004': {
    '2026-03': [{ id:'PR-017', reviewWait:10.6, mergeTime:24.6, lines:310, rounds:1 },{ id:'PR-018', reviewWait:7.8,  mergeTime:19.8, lines:441, rounds:1 }],
    '2026-04': [{ id:'PR-019', reviewWait:14.4, mergeTime:30.4, lines:638, rounds:2 },{ id:'PR-020', reviewWait:13.4, mergeTime:29.4, lines:257, rounds:2 }],
  },
  'DEV-008': {
    '2026-03': [{ id:'PR-021', reviewWait:20.7, mergeTime:36.7, lines:172, rounds:1 },{ id:'PR-022', reviewWait:19.6, mergeTime:37.6, lines:678, rounds:1 }],
    '2026-04': [{ id:'PR-023', reviewWait:20.5, mergeTime:38.5, lines:225, rounds:2 },{ id:'PR-024', reviewWait:17.7, mergeTime:38.7, lines:374, rounds:2 }],
  },
  'DEV-005': {
    '2026-03': [{ id:'PR-025', reviewWait:22.7, mergeTime:36.7, lines:191, rounds:2 },{ id:'PR-026', reviewWait:19.3, mergeTime:40.3, lines:566, rounds:3 }],
    '2026-04': [{ id:'PR-027', reviewWait:22.3, mergeTime:34.3, lines:458, rounds:3 },{ id:'PR-028', reviewWait:7.7,  mergeTime:24.7, lines:750, rounds:3 }],
  },
  'DEV-007': {
    '2026-03': [{ id:'PR-029', reviewWait:17.1, mergeTime:33.1, lines:604, rounds:1 },{ id:'PR-030', reviewWait:16.0, mergeTime:37.0, lines:194, rounds:2 }],
    '2026-04': [{ id:'PR-031', reviewWait:14.3, mergeTime:28.3, lines:300, rounds:3 },{ id:'PR-032', reviewWait:16.6, mergeTime:30.6, lines:580, rounds:2 }],
  },
};

// From Fact_Bug_Reports sheet
export const BUGS = {
  'DEV-002': { '2026-04': [{ id:'BUG-001', severity:'medium', cause:'test gap',      status:'Open'   }] },
  'DEV-006': { '2026-04': [{ id:'BUG-002', severity:'low',    cause:'release config', status:'Open'  }] },
  'DEV-008': { '2026-04': [{ id:'BUG-003', severity:'high',   cause:'edge case',     status:'Open'   }] },
  'DEV-003': { '2026-03': [{ id:'BUG-004', severity:'medium', cause:'edge case',     status:'Closed' }] },
  'DEV-005': { '2026-03': [{ id:'BUG-005', severity:'medium', cause:'test gap',      status:'Closed' }] },
  'DEV-007': { '2026-03': [{ id:'BUG-006', severity:'high',   cause:'edge case',     status:'Closed' }] },
};

// From Manager_Sample_View sheet
export const MANAGER_DATA = [
  { id:'MGR-01', name:'Rina Kapoor', team:'Payments API',  size:3,
    '2026-03':{ lead:3.02, cycle:4.53, bugRate:0,    signal:'Healthy flow'      },
    '2026-04':{ lead:3.15, cycle:4.33, bugRate:0.33, signal:'Watch bottlenecks' } },
  { id:'MGR-02', name:'Samir Gupta', team:'Checkout Web',  size:3,
    '2026-03':{ lead:3.03, cycle:3.90, bugRate:0.17, signal:'Watch bottlenecks' },
    '2026-04':{ lead:3.28, cycle:3.48, bugRate:0.17, signal:'Watch bottlenecks' } },
  { id:'MGR-03', name:'Priya Nair',  team:'Mobile Growth', size:2,
    '2026-03':{ lead:4.63, cycle:5.25, bugRate:0.5,  signal:'Watch bottlenecks' },
    '2026-04':{ lead:4.18, cycle:5.65, bugRate:0,    signal:'Healthy flow'      } },
];
