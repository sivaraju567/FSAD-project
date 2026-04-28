// electionData.js
// Contains dummy JSON data for election statistics, live updates, and other election-related information

export const electionStats = {
  activePollingStations: 58,
  reportedIssues: 12,
  totalVoters: 154300,
  votesCast: 84750,
  turnoutPercentage: 55,
  registeredVoters: 180000,
  totalCandidates: 24,
  electionDate: "2024-11-05"
};

export const liveUpdates = [
  {
    id: 1,
    time: '09:10 AM',
    message: 'Polling stations are open and running smoothly.',
    type: 'info'
  },
  {
    id: 2,
    time: '10:45 AM',
    message: 'Turnout remains steady with strong participation.',
    type: 'success'
  },
  {
    id: 3,
    time: '12:30 PM',
    message: 'No major irregularities reported at this time.',
    type: 'info'
  },
  {
    id: 4,
    time: '02:15 PM',
    message: 'Technical issue resolved at Station 12.',
    type: 'success'
  },
  {
    id: 5,
    time: '03:45 PM',
    message: 'High voter turnout observed in urban areas.',
    type: 'info'
  }
];

export const issueCategories = [
  'Voting Access',
  'Security',
  'Equipment',
  'Transparency',
  'Logistics',
  'Crowd Management',
  'Technical Issues'
];

export const recentIssues = [
  {
    id: 1,
    title: 'Ballot paper shortage reported at East Polling Centre',
    category: 'Logistics',
    status: 'Under review',
    time: '9:20 AM',
    description: 'Insufficient ballot papers causing delays',
    priority: 'High'
  },
  {
    id: 2,
    title: 'Unauthorized flyers found near polling station',
    category: 'Security',
    status: 'Investigating',
    time: '10:05 AM',
    description: 'Potential campaign violation detected',
    priority: 'Medium'
  },
  {
    id: 3,
    title: 'Digital registration system offline in Ward 7',
    category: 'Equipment',
    status: 'Resolved',
    time: '8:50 AM',
    description: 'System back online after maintenance',
    priority: 'High'
  },
  {
    id: 4,
    title: 'Long queues at Central Polling Station',
    category: 'Crowd Management',
    status: 'Open',
    time: '11:30 AM',
    description: 'Excessive wait times affecting voter turnout',
    priority: 'High'
  }
];

export const forumThreads = [
  {
    id: 1,
    author: 'Youth Voter',
    title: 'How can first-time voters verify their polling location?',
    replies: 5,
    time: '09:30 AM',
    category: 'Voter Information'
  },
  {
    id: 2,
    author: 'Observer Team',
    title: 'Best practices for documenting election anomalies',
    replies: 3,
    time: '10:12 AM',
    category: 'Observer Guidelines'
  },
  {
    id: 3,
    author: 'Analyst',
    title: 'Turnout trends from urban and rural districts',
    replies: 7,
    time: '11:00 AM',
    category: 'Analytics'
  },
  {
    id: 4,
    author: 'Citizen',
    title: 'What ID documents are acceptable for voting?',
    replies: 2,
    time: '08:45 AM',
    category: 'Voter Information'
  }
];

export const analyticsCards = [
  { label: 'Polling Coverage', value: 92, unit: '%', trend: 'up' },
  { label: 'Issue Response Rate', value: 78, unit: '%', trend: 'up' },
  { label: 'Transparency Index', value: 84, unit: '%', trend: 'stable' },
  { label: 'Voter Satisfaction', value: 89, unit: '%', trend: 'up' }
];

export const pollingStations = [
  { id: 1, name: 'Central School', location: 'Downtown', voters: 1250, status: 'Active' },
  { id: 2, name: 'Community Hall', location: 'North District', voters: 980, status: 'Active' },
  { id: 3, name: 'Library Branch', location: 'East Side', voters: 750, status: 'Active' },
  { id: 4, name: 'Town Hall', location: 'West End', voters: 1100, status: 'Active' }
];

export const candidates = [
  { id: 1, name: 'Alice Johnson', party: 'Progressive Party', votes: 45230 },
  { id: 2, name: 'Bob Smith', party: 'Conservative Alliance', votes: 38940 },
  { id: 3, name: 'Carol Davis', party: 'Green Movement', votes: 28750 },
  { id: 4, name: 'David Wilson', party: 'Independent', votes: 15680 }
];
