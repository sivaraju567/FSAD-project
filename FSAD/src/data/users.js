// users.js
// Contains dummy user data for authentication and user management

export const users = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    role: 'Admin',
    displayName: 'System Administrator',
    email: 'admin@election.gov',
    department: 'IT Security',
    lastLogin: '2024-01-15T08:30:00Z'
  },
  {
    id: 2,
    username: 'citizen1',
    password: 'citizen123',
    role: 'Citizen',
    displayName: 'John Citizen',
    email: 'john.citizen@email.com',
    voterId: 'VOT123456',
    district: 'Downtown District',
    lastLogin: '2024-01-14T10:15:00Z'
  },
  {
    id: 3,
    username: 'observer1',
    password: 'observer123',
    role: 'Election Observer',
    displayName: 'Sarah Observer',
    email: 'sarah.observer@ngo.org',
    organization: 'Election Watch',
    assignedStations: ['Station 1', 'Station 5'],
    lastLogin: '2024-01-15T09:00:00Z'
  },
  {
    id: 4,
    username: 'analyst1',
    password: 'analyst123',
    role: 'Data Analyst',
    displayName: 'Mike Analyst',
    email: 'mike.analyst@analytics.com',
    department: 'Data Analytics',
    clearanceLevel: 'High',
    lastLogin: '2024-01-15T07:45:00Z'
  },
  {
    id: 5,
    username: 'citizen2',
    password: 'citizen456',
    role: 'Citizen',
    displayName: 'Emma Voter',
    email: 'emma.voter@email.com',
    voterId: 'VOT789012',
    district: 'North District',
    lastLogin: '2024-01-13T14:20:00Z'
  },
  {
    id: 6,
    username: 'observer2',
    password: 'observer456',
    role: 'Election Observer',
    displayName: 'David Monitor',
    email: 'david.monitor@watch.org',
    organization: 'Citizen Oversight',
    assignedStations: ['Station 3', 'Station 7'],
    lastLogin: '2024-01-14T11:30:00Z'
  }
];

// User roles configuration
export const userRoles = {
  Admin: {
    permissions: ['manage_users', 'view_all_data', 'resolve_issues', 'system_config'],
    dashboard: '/admin'
  },
  Citizen: {
    permissions: ['report_issues', 'view_public_data', 'participate_forum'],
    dashboard: '/citizen'
  },
  'Election Observer': {
    permissions: ['report_issues', 'view_station_data', 'monitor_election'],
    dashboard: '/observer'
  },
  'Data Analyst': {
    permissions: ['view_analytics', 'export_data', 'generate_reports'],
    dashboard: '/analyst'
  }
};
