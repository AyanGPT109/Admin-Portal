const APP_DATA = {
  dashboardStats: [
    { title: 'Total Patients', value: '1,248', color: 'teal' },
    { title: 'Active Onboardings', value: '86', color: 'blue' },
    { title: 'Pending Reviews', value: '23', color: 'amber' },
    { title: 'Approved This Week', value: '142', color: 'green' }
  ],

  funnelData: [
    { stage: 'Started', count: 320, color: '#0d9488' },
    { stage: 'Submitted', count: 186, color: '#14b8a6' },
    { stage: 'Reviewed', count: 158, color: '#2dd4bf' },
    { stage: 'Approved', count: 142, color: '#5eead4' }
  ],

  alerts: [
    { type: 'urgent', message: '23 cases awaiting doctor review', count: 23 },
    { type: 'warning', message: '8 incomplete onboardings detected', count: 8 },
    { type: 'info', message: '5 doctors exceeding 48hr turnaround SLA', count: 5 }
  ],

  recentActivity: [
    { id: 'P-2847', doctor: 'Dr. James Chen', status: 'Pending Review', lastAction: '2 hours ago' },
    { id: 'P-2846', doctor: 'Dr. Emily Taylor', status: 'In Review', lastAction: '4 hours ago' },
    { id: 'P-2845', doctor: 'Dr. James Chen', status: 'Approved', lastAction: '6 hours ago' },
    { id: 'P-2844', doctor: 'Dr. Sarah Williams', status: 'Needs Clarification', lastAction: '8 hours ago' },
    { id: 'P-2843', doctor: 'Dr. Emily Taylor', status: 'Approved', lastAction: '12 hours ago' }
  ],

  patients: [
    { id: 'P-2847', assignedDoctor: 'Dr. James Chen', status: 'Pending Review', lastUpdated: '2 hours ago', registrationDate: '2024-02-20' },
    { id: 'P-2846', assignedDoctor: 'Dr. Emily Taylor', status: 'In Review', lastUpdated: '4 hours ago', registrationDate: '2024-02-19' },
    { id: 'P-2845', assignedDoctor: 'Dr. James Chen', status: 'Approved', lastUpdated: '6 hours ago', registrationDate: '2024-02-18' },
    { id: 'P-2844', assignedDoctor: 'Dr. Sarah Williams', status: 'Needs Clarification', lastUpdated: '8 hours ago', registrationDate: '2024-02-17' },
    { id: 'P-2843', assignedDoctor: 'Dr. Emily Taylor', status: 'Approved', lastUpdated: '12 hours ago', registrationDate: '2024-02-16' },
    { id: 'P-2842', assignedDoctor: 'Dr. James Chen', status: 'Pending Review', lastUpdated: '1 day ago', registrationDate: '2024-02-15' },
    { id: 'P-2841', assignedDoctor: 'Dr. Sarah Williams', status: 'In Review', lastUpdated: '1 day ago', registrationDate: '2024-02-14' },
    { id: 'P-2840', assignedDoctor: 'Dr. Emily Taylor', status: 'Rejected', lastUpdated: '2 days ago', registrationDate: '2024-02-13' }
  ],

  doctors: [
    { id: 'D-101', name: 'Dr. James Chen', specialty: 'Internal Medicine', license: 'Active', assignedCases: 12, completedReviews: 248, avgTurnaround: '18 hrs', status: 'Available' },
    { id: 'D-102', name: 'Dr. Emily Taylor', specialty: 'Family Medicine', license: 'Active', assignedCases: 8, completedReviews: 312, avgTurnaround: '14 hrs', status: 'Available' },
    { id: 'D-103', name: 'Dr. Sarah Williams', specialty: 'Pediatrics', license: 'Active', assignedCases: 15, completedReviews: 189, avgTurnaround: '22 hrs', status: 'Busy' },
    { id: 'D-104', name: 'Dr. Michael Brown', specialty: 'General Practice', license: 'Active', assignedCases: 5, completedReviews: 156, avgTurnaround: '16 hrs', status: 'Available' },
    { id: 'D-105', name: 'Dr. Lisa Martinez', specialty: 'Internal Medicine', license: 'Active', assignedCases: 10, completedReviews: 276, avgTurnaround: '20 hrs', status: 'Available' }
  ],

  doctorRequests: [
    { id: 'REQ-2401', name: 'Dr. Alex Rivera', email: 'alex.rivera@email.com', phone: '+1 555 123 4567', specialty: 'Cardiology', yearsExperience: 8, licenseNumber: 'MED-2018-8754', licensingAuthority: 'SCFHS', registrationDate: 'Feb 6, 2026', status: 'Pending', source: 'Doctor Portal' },
    { id: 'REQ-2402', name: 'Dr. Rachel Kim', email: 'rachel.kim@email.com', phone: '+971 55 987 6543', specialty: 'Neurology', yearsExperience: 12, licenseNumber: 'DHA-2014-3421', licensingAuthority: 'DHA', registrationDate: 'Feb 5, 2026', status: 'Pending', source: 'Doctor Portal' },
    { id: 'REQ-2403', name: 'Dr. Marcus Johnson', email: 'marcus.j@email.com', phone: '+1 555 234 5678', specialty: 'Orthopedics', yearsExperience: 6, licenseNumber: 'MED-2020-5512', licensingAuthority: 'MOH', registrationDate: 'Feb 4, 2026', status: 'Pending', source: 'Doctor Portal' }
  ],

  doctorDetails: {
    'D-101': {
      name: 'Dr. James Chen', specialty: 'Internal Medicine', email: 'james.chen@healthcare.com',
      phone: '+1 (555) 234-5678', license: 'MED-2015-4421', licensingAuthority: 'State Medical Board',
      yearsExperience: 15, assignedCases: 12, completedReviews: 248, avgTurnaround: '18 hrs',
      status: 'Available', joinDate: 'Jan 2020', location: 'San Francisco, CA',
      performance: { approvalRate: '96.8%', slaCompliance: '98.2%', patientSatisfaction: '4.8/5' }
    },
    'D-102': {
      name: 'Dr. Emily Taylor', specialty: 'Family Medicine', email: 'emily.taylor@healthcare.com',
      phone: '+1 (555) 345-6789', license: 'MED-2012-8834', licensingAuthority: 'State Medical Board',
      yearsExperience: 18, assignedCases: 8, completedReviews: 312, avgTurnaround: '14 hrs',
      status: 'Available', joinDate: 'Mar 2018', location: 'Los Angeles, CA',
      performance: { approvalRate: '97.5%', slaCompliance: '99.1%', patientSatisfaction: '4.9/5' }
    },
    'D-103': {
      name: 'Dr. Sarah Williams', specialty: 'Pediatrics', email: 'sarah.williams@healthcare.com',
      phone: '+1 (555) 456-7890', license: 'MED-2016-2290', licensingAuthority: 'State Medical Board',
      yearsExperience: 10, assignedCases: 15, completedReviews: 189, avgTurnaround: '22 hrs',
      status: 'Busy', joinDate: 'Jun 2019', location: 'Seattle, WA',
      performance: { approvalRate: '94.2%', slaCompliance: '95.8%', patientSatisfaction: '4.7/5' }
    },
    'D-104': {
      name: 'Dr. Michael Brown', specialty: 'General Practice', email: 'michael.brown@healthcare.com',
      phone: '+1 (555) 567-8901', license: 'MED-2019-1156', licensingAuthority: 'State Medical Board',
      yearsExperience: 7, assignedCases: 5, completedReviews: 156, avgTurnaround: '16 hrs',
      status: 'Available', joinDate: 'Sep 2021', location: 'Portland, OR',
      performance: { approvalRate: '95.6%', slaCompliance: '97.4%', patientSatisfaction: '4.6/5' }
    },
    'D-105': {
      name: 'Dr. Lisa Martinez', specialty: 'Internal Medicine', email: 'lisa.martinez@healthcare.com',
      phone: '+1 (555) 678-9012', license: 'MED-2014-6678', licensingAuthority: 'State Medical Board',
      yearsExperience: 12, assignedCases: 10, completedReviews: 276, avgTurnaround: '20 hrs',
      status: 'Available', joinDate: 'Nov 2017', location: 'Denver, CO',
      performance: { approvalRate: '96.1%', slaCompliance: '98.0%', patientSatisfaction: '4.8/5' }
    }
  },

  reports: {
    completionTime: [
      { week: 'Week 1', avgTime: 4.2 },
      { week: 'Week 2', avgTime: 3.8 },
      { week: 'Week 3', avgTime: 4.5 },
      { week: 'Week 4', avgTime: 3.9 }
    ],
    statusDistribution: [
      { name: 'Approved', value: 142, color: '#10b981' },
      { name: 'Pending', value: 23, color: '#f59e0b' },
      { name: 'In Review', value: 8, color: '#3b82f6' },
      { name: 'Rejected', value: 5, color: '#ef4444' }
    ],
    doctorTurnaround: [
      { doctor: 'Dr. Chen', turnaround: 18 },
      { doctor: 'Dr. Taylor', turnaround: 14 },
      { doctor: 'Dr. Williams', turnaround: 22 },
      { doctor: 'Dr. Brown', turnaround: 16 },
      { doctor: 'Dr. Martinez', turnaround: 20 }
    ],
    dropOff: [
      { step: 'Personal Info', completed: 320, dropOff: 0 },
      { step: 'Medical History', completed: 286, dropOff: 34 },
      { step: 'Lifestyle', completed: 242, dropOff: 44 },
      { step: 'Insurance', completed: 198, dropOff: 44 },
      { step: 'Consent', completed: 186, dropOff: 12 }
    ],
    summary: [
      { label: 'Total Onboardings Started', value: '320', trend: '↑ 12% from last month', trendClass: 'text-green' },
      { label: 'Completion Rate', value: '58.1%', trend: '↑ 3.2% from last month', trendClass: 'text-green' },
      { label: 'Average Time to Approval', value: '4.2 days', trend: '↓ 0.5 days from last month', trendClass: 'text-red' },
      { label: 'Approval Rate', value: '96.3%', trend: '— No change', trendClass: 'text-muted' },
      { label: 'Pending Review Cases', value: '23', trend: '↑ 4 from last month', trendClass: 'text-amber' },
      { label: 'SLA Compliance', value: '98.5%', trend: '↑ 1.2% from last month', trendClass: 'text-green' }
    ]
  },

  roles: [
    { id: 1, name: 'Super Admin', description: 'Full system access and administrative control', userCount: 2, color: 'purple' },
    { id: 2, name: 'Operations Manager', description: 'Manage doctors, users, and system operations', userCount: 5, color: 'blue' },
    { id: 3, name: 'Support Staff', description: 'View reports and assist with doctor onboarding', userCount: 12, color: 'teal' },
    { id: 4, name: 'Read-only', description: 'View-only access to aggregated reports and data', userCount: 8, color: 'slate' }
  ],

  permissions: [
    {
      category: 'Dashboard & Reports',
      items: [
        { name: 'View Dashboard', superAdmin: true, operations: true, support: true, readOnly: true },
        { name: 'View Reports', superAdmin: true, operations: true, support: true, readOnly: true },
        { name: 'Export Reports', superAdmin: true, operations: true, support: false, readOnly: false }
      ]
    },
    {
      category: 'Patient Management',
      items: [
        { name: 'View Patient List', superAdmin: true, operations: true, support: true, readOnly: true },
        { name: 'View Patient Assignments', superAdmin: true, operations: true, support: true, readOnly: false }
      ]
    },
    {
      category: 'Doctor Management',
      items: [
        { name: 'View Doctors', superAdmin: true, operations: true, support: true, readOnly: true },
        { name: 'Approve Doctors', superAdmin: true, operations: true, support: false, readOnly: false },
        { name: 'Add Doctor', superAdmin: true, operations: true, support: false, readOnly: false },
        { name: 'Suspend Doctor', superAdmin: true, operations: true, support: false, readOnly: false },
        { name: 'Remove Doctor', superAdmin: true, operations: false, support: false, readOnly: false }
      ]
    },
    {
      category: 'User Management',
      items: [
        { name: 'View Users', superAdmin: true, operations: true, support: false, readOnly: false },
        { name: 'Manage Users', superAdmin: true, operations: true, support: false, readOnly: false },
        { name: 'Assign Roles', superAdmin: true, operations: false, support: false, readOnly: false }
      ]
    },
    {
      category: 'System Settings',
      items: [
        { name: 'View Settings', superAdmin: true, operations: false, support: false, readOnly: false },
        { name: 'Modify Settings', superAdmin: true, operations: false, support: false, readOnly: false },
        { name: 'Manage Roles', superAdmin: true, operations: false, support: false, readOnly: false },
        { name: 'View Audit Logs', superAdmin: true, operations: true, support: false, readOnly: false }
      ]
    }
  ],

  roleUsers: [
    { initials: 'AU', name: 'Admin User', email: 'admin@healthcare.com', role: 'Super Admin', badgeClass: 'badge-purple' },
    { initials: 'OM', name: 'Operations Manager', email: 'operations@healthcare.com', role: 'Operations Manager', badgeClass: 'badge-blue' }
  ],

  auditLogs: [
    { user: 'Admin User', action: 'Updated system settings', target: 'SLA Settings', timestamp: 'Feb 8, 2026 at 10:15 AM', ip: '192.168.1.10' },
    { user: 'Admin User', action: 'Approved doctor request', target: 'REQ-2398', timestamp: 'Feb 8, 2026 at 9:42 AM', ip: '192.168.1.10' },
    { user: 'Operations Manager', action: 'Viewed patient list', target: '—', timestamp: 'Feb 7, 2026 at 5:30 PM', ip: '192.168.1.15' },
    { user: 'Admin User', action: 'Added new user', target: 'U-104', timestamp: 'Feb 7, 2026 at 4:22 PM', ip: '192.168.1.12' }
  ],

  navItems: [
    { href: 'dashboard.html', label: 'Dashboard', icon: 'dashboard', page: 'dashboard' },
    { href: 'patients.html', label: 'Patients', icon: 'patients', page: 'patients' },
    { href: 'doctors.html', label: 'Doctors', icon: 'doctors', page: 'doctors' },
    { href: 'reports.html', label: 'Reports & Analytics', icon: 'reports', page: 'reports' },
    { href: 'roles-permissions.html', label: 'Roles & Permissions', icon: 'roles', page: 'roles' },
    { href: 'settings.html', label: 'System Settings', icon: 'settings', page: 'settings' }
  ]
};

function getStatusBadgeClass(status) {
  const map = {
    'Approved': 'badge-green',
    'In Review': 'badge-blue',
    'Pending Review': 'badge-amber',
    'Pending': 'badge-amber',
    'Rejected': 'badge-red',
    'Needs Clarification': 'badge-red',
    'Available': 'badge-green',
    'Busy': 'badge-amber',
    'Active': 'badge-green'
  };
  return map[status] || 'badge-slate';
}

function getInitials(name) {
  return name.split(' ').filter(w => w[0] && w[0] === w[0].toUpperCase()).map(w => w[0]).join('').slice(0, 2);
}
