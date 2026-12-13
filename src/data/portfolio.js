export const profile = {
  name: 'Santhosh Devale',
  role: 'Field Solution Manager',
  company: '10BedICU · eGov Foundation',
  client: 'HFWS, Govt. of Karnataka',
  location: 'Karnataka, India',
  education: 'MCA · BITM Ballari',
  email: 'santhosh.devale@gmail.com',
  phone: '+91 866 095 5230',
  github: 'https://github.com/santhosh-devale',
  linkedin: 'https://linkedin.com',
  status: 'Open to work',
  tagline: 'Healthcare technology professional with 4+ years experience bridging clinical operations and digital systems. Currently driving TeleICU and CARE HMIS implementation as Field Solution Manager at 10BedICU, from hospital readiness and onboarding to go-live and adoption, across 190+ government hospitals in Karnataka.',
  about: [
    'With over 4 years in health-tech, I specialise in deploying and supporting TeleICU and HMIS systems in government hospitals across Karnataka — translating complex clinical workflows into intuitive digital experiences for doctors, nurses, and administrators.',
    'My work combines hands-on field training, technical troubleshooting, UI design, and web development. I am fluent in React/TypeScript and design tools like Figma, and I bridge the gap between product teams and clinical end-users effectively.',
  ],
  chips: ['Healthcare IT', 'TeleICU Systems', 'HMIS Implementation', 'React.js', 'UI/UX Design', 'Tech Training', 'Clinical Workflows'],
  languages: 'Kannada · English · Hindi · Telugu · Marathi',
};

export const stats = [
  { num: 4, suffix: '+', label: '// Years_Experience' },
  { num: 190, suffix: '+', label: '// Hospitals_Supported' },
  { num: 2, suffix: '', label: '// TeleICU_HMIS_Products' },
  { num: 5, suffix: '', label: '// Languages_Spoken' },
];

export const typedPhrases = [
  'TeleICU | Field Solution Manager',
  'Healthcare IT Professional',
  'React / TypeScript Developer',
  'TeleICU & HMIS Implementation',
  'Field Operations Leader',
  'Clinical Workflow Specialist',
];

export const experience = [
  {
    role: 'Field Solution Manager',
    org: '10BedICU · eGov Foundation',
    period: 'Apr 2026 – Present',
    badges: ['Current', 'Promoted'],
    client: 'HFWS, Govt. of Karnataka · CARE 3.0 TeleICU & HMIS',
    bullets: [
      'Promoted from Hub Engineer to Field Solution Manager, driving TeleICU and CARE HMIS implementation across government hospitals in Karnataka.',
      'Drive implementation and operational continuity across the 43 TeleICU pilot hospitals, and plan the scale-up to new facilities: phasing, resources, infrastructure and timelines.',
      'Lead hospital readiness and onboarding: infrastructure and connectivity assessments, gap closure, facility and master data configuration, user and role setup, staging validation and go-live clearance.',
      'Coordinate CARE HMIS deployment and guide HMIS Coordinators through implementation, go-live and post-go-live adoption.',
      'Coordinate with the State Health Department, district officers, hospital authorities and internal teams; run monthly programme reviews and track risks, dependencies and action points to closure.',
      'Support clinical workflow adoption and the CARE referral workflow, including ICU bed availability, facility categorisation (L1/L2/L3) and transfer tracking.',
      'Bridge field and product teams: document requirements and issues, run UAT on new features and fixes, and coordinate FHIR, SNOMED CT, LOINC and HL7 requirements.',
      'Prepare progress reports and operational data analysis for government and internal stakeholders, and document implementation learnings for other state teams.',
    ],
    tags: ['Programme Implementation', 'TeleICU Scale-Up', 'CARE HMIS', 'Facility Onboarding', 'Stakeholder Coordination', 'UAT'],
    current: true,
  },
  {
    role: 'Hub Engineer (Program Engineer)',
    org: '10BedICU · eGov Foundation',
    period: 'Feb 2024 – Apr 2026',
    badges: [],
    client: 'HFWS, Govt. of Karnataka · CARE 3.0 WMS',
    bullets: [
      'Conducted end-user training on CARE 3.0 for ICU doctors and nurses across 43+ government hospitals in Karnataka.',
      'Provided on-site and remote technical support ensuring smooth day-to-day ICU workflows.',
      'Assisted hospitals with ABHA integration, patient registration, admission, clinical documentation, and discharge.',
      'Supported critical ICU modules: vitals monitoring, doctor notes, and clinical documentation.',
      'Collected structured field-level feedback and relayed to product/dev teams for continuous platform improvement.',
      'Contributed to the 10BedICU website built on Webflow, along with design, video editing, and training content creation.',
    ],
    tags: ['ABHA Integration', 'Clinical Training', 'Webflow', 'Field Support'],
    current: false,
  },
  {
    role: 'Tech Support Engineer',
    org: 'District Hospital Ballari',
    period: 'Jun 2021 – Feb 2024',
    badges: [],
    client: 'Govt. of Karnataka · eHospital · K2 Portal',
    bullets: [
      'Delivered end-user training and on-ground support for eHospital modules: OPD/IPD workflows, appointments, billing, and reports.',
      'Supported clinical staff in effective use of the K2 portal for data entry and operational reporting.',
      'Managed digital operations for District Hospital Ballari Portal — content updates, service listings, and data visibility.',
      'Resolved portal-related issues for doctors, nurses, receptionists, lab technicians, and admin staff.',
    ],
    tags: ['eHospital', 'OPD/IPD', 'End-User Training', 'K2 Portal'],
    current: false,
  },
];

export const projects = [
  { name: 'Care Survey', lang: 'TypeScript', langColor: '#3178c6', desc: 'Phone and desktop survey app for tracking ICU form completion in CARE, with a hospital performance dashboard.', stars: null, fork: null },
  { name: 'Care Status Wall', lang: 'JavaScript', langColor: '#f7df1e', desc: 'A status wall that gives an at-a-glance view of CARE deployment status across hospitals.', stars: null, fork: null },
  { name: 'My Finance Tracker', lang: 'JavaScript', langColor: '#f7df1e', desc: 'A personal finance app to track income, expenses, savings and budgets in a simple, organized way.', stars: null, fork: null },
  { name: 'DHB', lang: 'JavaScript', langColor: '#f7df1e', desc: 'A hospital operations dashboard and monitoring experience for digital health teams.', stars: null, fork: null },
  { name: 'Fhir Dental Demo Backend', lang: 'JavaScript', langColor: '#f7df1e', desc: 'Backend services for a FHIR-based dental demo application.', stars: null, fork: null },
  { name: 'Fhir Dental Demo Front End', lang: 'JavaScript', langColor: '#f7df1e', desc: 'Frontend experience for a FHIR-powered dental demo user interface.', stars: null, fork: null },
];

export const skills = [
  {
    title: 'Frontend Development',
    icon: 'code',
    items: [
      { name: 'JavaScript / TypeScript', pct: 85 },
      { name: 'React.js', pct: 82 },
      { name: 'HTML & CSS', pct: 88 },
    ],
  },
  {
    title: 'Design Tools',
    icon: 'pen',
    items: [
      { name: 'Figma', pct: 80 },
      { name: 'Webflow', pct: 85 },
      { name: 'Corel Draw', pct: 78 },
      { name: 'Canva', pct: 90 },
    ],
  },
  {
    title: 'Dev Tools & APIs',
    icon: 'terminal',
    items: [
      { name: 'GitHub / Git', pct: 80 },
      { name: 'Postman / HTTP', pct: 75 },
      { name: 'REST APIs', pct: 72 },
    ],
  },
  {
    title: 'Systems & Platforms',
    icon: 'monitor',
    items: [
      { name: 'TeleICU Systems', pct: 92 },
      { name: 'Windows / Linux', pct: 88 },
      { name: 'Technical Training', pct: 95 },
    ],
  },
];

export const domainExpertise = [
  'Clinical Workflow Analysis', 'TeleICU Implementation', 'End-User Training',
  'Technical Documentation', 'Field Support', 'ABHA Integration',
  'Hospital Operations', 'Stakeholder Communication', 'Programme Implementation',
  'Facility Readiness & Onboarding', 'Referral Workflows', 'FHIR / SNOMED CT / HL7',
  'UAT & Product Testing', 'Risk & Dependency Management', 'Programme Reporting',
  'Webflow', 'Video Editing',
];

export const education = [
  {
    degree: 'Master of Computer Application',
    short: 'MCA',
    inst: 'Ballari Institute of Technology and Management',
    loc: 'Ballari, Karnataka',
    year: '2010 – 2013',
    tags: ['Computer Science', 'Software Engineering', 'Algorithms', 'Databases', 'Networking', 'System Design'],
  },
  {
    degree: 'Bachelor of Computer Applications',
    short: 'BCA',
    inst: 'National College, Ballari',
    loc: 'Ballari, Karnataka',
    year: '2007 – 2010',
    tags: ['Computer Applications', 'Web Development', 'Database Management', 'OOP', 'Operating Systems', 'Networking'],
  },
];
