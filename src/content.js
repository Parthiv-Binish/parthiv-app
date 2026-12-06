/**
 * Verified portfolio content.
 * Unknown dates, outcomes, client approvals and implementation status remain explicit.
 *
 * @typedef {'Live'|'Prototype'|'In progress'|'Paused'|'Study'|'Not specified'} BuildStatus
 * @typedef {{id:string,slug:string,title:string,kind:string,status:BuildStatus,stack:string[],summary:string,description:string,purpose:string|null,features:string[],notes:string[],proposedStack?:string[],links:{label:string,url:string}[],dates:{start:string|null,end:string|null,period:string|null},audienceEmphasis:string[]}} Build
 */

export const experience = [
  {
    period: 'NOV 2025 — PRESENT',
    role: 'Programmer',
    organisation: 'Tata Consultancy Services',
    detail: 'Network Operations · TMNA Project. Monitor network health, review alerts and incidents, coordinate with site teams and ISPs/vendors, and support troubleshooting, escalation and service restoration.',
    tags: ['NETWORK OPERATIONS', 'TMNA PROJECT']
  },
  {
    period: 'AUG 2025 — OCT 2025',
    role: 'Graduate Trainee',
    organisation: 'Tata Consultancy Services',
    detail: 'Graduate trainee role at TCS.',
    tags: ['GRADUATE TRAINING']
  },
  {
    period: 'MAY 2025 — AUG 2025',
    role: 'Software Development Trainer',
    organisation: 'Progressive Software Solutions & Training',
    detail: 'Worked as a software development trainer.',
    tags: ['SOFTWARE DEVELOPMENT', 'TRAINING']
  }
];

export const skills = {
  operations: [
    'ThousandEyes', 'Cisco DNA Center (DNAC)', 'Cisco vManage', 'Datadog',
    'Nagios Core', 'ServiceNow', 'Liebert SiteScan Web',
    'EcoStruxure IT Data Center Expert', 'Infoblox'
  ],
  engineering: [
    'C', 'C++', 'JavaScript', 'Python', 'PHP', 'HTML', 'CSS', 'React',
    'Node.js', 'NestJS', 'FastAPI', 'Django', 'Flutter', 'MERN stack',
    'MySQL', 'MongoDB', 'PostgreSQL', 'Supabase', 'Redis',
    'Git', 'VS Code', 'Android Studio', 'Linux administration',
    'Cybersecurity fundamentals', 'Cyber Security Analytics'
  ]
};

export const certifications = ['Cyber Security Analytics (CCSA)'];

export const education = {
  degree: 'Bachelor of Computer Applications',
  institution: "St. Joseph's Academy of Higher Education & Research",
  period: '2022 — 2025',
  university: 'Mahatma Gandhi University'
};

export const projects = [
  {
    number: '01',
    slug: 'valo-community',
    title: 'VALO Community',
    kind: 'WEB APPLICATION',
    status: 'In progress',
    shortDescription: 'A VALORANT community platform for discovering live YouTube and Kick streamers, following creators and joining community discussions.',
    description: 'VALO Community brings live-stream discovery and community features together in one platform. The current project documentation describes YouTube and Kick live discovery, streamer profiles, subscriptions for live alerts, user following, community posts, notifications and a role-protected admin console.',
    purpose: 'Make it easier for VALORANT fans to discover active streamers and participate in a shared community.',
    features: [
      'Live-first streamer discovery for YouTube and Kick',
      'Streamer profiles with live status and stream information',
      'Streamer subscriptions for live alerts, kept separate from user following',
      'User profiles, following, community posts, likes and comments',
      'Bookmarks, notifications and reporting/moderation workflows',
      'Admin areas for streamers, submissions, announcements, banners, users, reports, posts, analytics and settings'
    ],
    notes: [
      'The README describes the project as actively developed.',
      'The production frontend is linked below; feature availability may vary by deployment.',
      'The documented architecture includes a React/Vite frontend, FastAPI backend and Supabase for authentication, PostgreSQL data and realtime features.'
    ],
    stack: ['React', 'Vite', 'FastAPI', 'Python', 'Supabase', 'PostgreSQL', 'React Router', 'Tailwind CSS', 'Framer Motion'],
    href: 'https://github.com/Parthiv-Binish/valo-community',
    liveUrl: 'https://letsbuildvalocommunity.vercel.app/'
  },
  {
    number: '02',
    slug: 'face-detection',
    title: 'Face Detection Dashboard',
    kind: 'COMPUTER VISION / FRONTEND PROTOTYPE',
    status: 'Prototype',
    shortDescription: 'A React dashboard prototype that displays a camera stream and requests a face count from a separate detection API.',
    description: 'The repository contains the frontend for a camera-monitoring and face-detection workflow. It displays a video stream and sends a request to a separate detection API, then presents the returned face count.',
    purpose: 'Provide a browser-based interface for viewing a camera feed and interacting with a separate face-detection service.',
    features: [
      'Camera-feed display component',
      'Face-detection action that calls an external API',
      'Display of the face count returned by the API'
    ],
    notes: [
      'This repository contains the frontend only.',
      'The camera-stream service and detection API are separate services and are not included in this repository.',
      'The default endpoints are local development URLs. The README does not describe this as a self-contained or production-ready recognition system.'
    ],
    stack: ['React', 'Vite', 'JavaScript', 'Axios', 'react-speech-recognition'],
    href: 'https://github.com/Parthiv-Binish/Face-Detection'
  },
  {
    number: '03',
    slug: 'utharam-browser',
    title: 'Utharam Browser',
    kind: 'DESKTOP APPLICATION',
    status: 'Not specified',
    shortDescription: 'A lightweight Chromium-based desktop browser built with PyQt5 and QtWebEngine.',
    description: 'Utharam is a custom desktop browser project. Its documented interface combines Chromium-based web rendering with browser utilities and a Qt-based desktop UI.',
    purpose: 'Explore desktop GUI development, embedded web rendering and browser session management.',
    features: [
      'Bookmarks and browsing history',
      'Incognito browsing mode',
      'Colour-coded tab grouping',
      'Download manager and developer tools',
      'Session restore and Google Search integration',
      'Settings panel, including a JavaScript toggle'
    ],
    notes: [
      'The README identifies PyQt5 and QtWebEngine as the core browser technologies.',
      'The documented project structure includes SQLite-backed history/bookmarks and saved session data.',
      'The README describes the project as an educational GUI and web-programming project.'
    ],
    stack: ['Python', 'PyQt5', 'QtWebEngine', 'SQLite', 'PyInstaller'],
    href: 'https://github.com/Parthiv-Binish/Utharam-Browser-PyBrowser-'
  },
  {
    number: '04',
    slug: 'kerala-solar-greengrid',
    title: 'Kerala Solar — GreenGrid',
    kind: 'BUSINESS CASE STUDY / SOLUTION DESIGN',
    status: 'Study',
    shortDescription: 'A research and solution-design study for a proposed solar operations platform, covering business workflows, architecture, data, monitoring and mobile experiences.',
    description: 'GreenGrid Solar is documented as a feasibility and solution-design study for a solar solutions business. The repository contains business workflows, regulatory and compliance research, device-monitoring considerations, platform architecture, a proposed application suite, data design, security planning and a delivery roadmap.',
    purpose: 'Map the operational lifecycle of a solar solutions business and define a modular platform direction before implementation commitments are made.',
    features: [
      'Business workflow and project-lifecycle analysis',
      'Regulatory and compliance research areas requiring verification',
      'Proposed staff portal, customer experience and technician workflows',
      'Platform architecture, access-control and data-model planning',
      'Device monitoring, telemetry and external integration considerations',
      'Roadmap, cost assumptions and stakeholder questions'
    ],
    notes: [
      'This is a study and proposed solution design, not evidence of a deployed production platform.',
      'The repository explicitly states that integrations, regulations, provider access, costs and technical requirements require validation.',
      'The case-study recommendation proposes a React and TypeScript frontend, FastAPI, PostgreSQL, Redis and ARQ workers, with React Native for mobile workflows. These are proposed technologies, not a claim of completed implementation.'
    ],
    stack: ['Research', 'Business workflows', 'Solution architecture', 'Requirements planning'],
    proposedStack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'ARQ', 'React Native'],
    href: 'https://github.com/Parthiv-Binish/Kerala-Solar'
  },
  {
    number: '05',
    slug: 'chirackal-ayurveda',
    title: 'Chirackal Ayurveda Hospital & Pharmacy',
    kind: 'CLIENT DISCOVERY / DIGITAL TRANSFORMATION STUDY',
    status: 'Study',
    shortDescription: 'A preliminary client discovery and planning study for digitising hospital and pharmacy workflows at Chirackal Ayurveda Hospital & Pharmacy.',
    description: 'This client engagement studies the hospital, pharmacy, public digital presence, internal operations and patient-facing services. The repository records a paper-based operating baseline and frames a digital-transformation direction around verified workflows, privacy, role-based access, auditability, backups and practical staff adoption.',
    purpose: 'Understand the establishment and its real workflows before defining requirements or committing to software implementation.',
    features: [
      'Business discovery and current-state assessment',
      'Proposed operating model and workflow documentation',
      'Product scope and requirements planning',
      'Roles, permissions, security and privacy considerations',
      'Data model and architecture planning',
      'Website and patient-experience considerations',
      'Compliance and risk register, delivery roadmap and site-discovery checklist'
    ],
    notes: [
      'The README identifies this as a client project for discovery and planning, with preliminary-study status and operational validation pending.',
      'The discovery baseline records hospital and pharmacy operations as paper-based at a high level.',
      'The README states there is no inpatient facility; day-care arrangements, staffing, volumes, infrastructure and several pharmacy operating details still require site validation.',
      'The study does not claim that all proposed applications or features have been built.'
    ],
    stack: ['Client discovery', 'Workflow analysis', 'Requirements planning', 'Digital transformation'],
    href: 'https://github.com/Parthiv-Binish/Chirackal-Ayurveda-Hospital-Pharmacy-'
  }
];

export const interests = [
  'Network operations', 'Data center operations', 'Incident management',
  'Frontend development', 'Backend APIs', 'Databases and integrations'
];

export const contactLinks = [
  { label: 'GITHUB', href: 'https://github.com/Parthiv-Binish' },
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/parthiv-binish/' }
];

export const builds = projects.map(project => ({
  id: `BLD-${project.number.padStart(4, '0')}`,
  slug: project.slug,
  title: project.title,
  kind: project.kind,
  status: project.status,
  stack: project.stack,
  summary: project.shortDescription,
  description: project.description,
  purpose: project.purpose,
  features: project.features,
  notes: project.notes,
  proposedStack: project.proposedStack || [],
  links: [
    { label: 'Source repository', url: project.href },
    ...(project.liveUrl ? [{ label: 'Live website', url: project.liveUrl }] : [])
  ],
  dates: { start: null, end: null, period: null },
  audienceEmphasis: project.number === '01' ? ['client', 'developer'] : ['recruiter', 'developer']
}));

export const changes = [
  {
    id: 'CHG-0001', slug: 'tcs-programmer-network-operations', type: 'Role',
    title: 'Programmer · Network Operations', organisation: 'Tata Consultancy Services',
    period: experience[0].period, summary: experience[0].detail, shipped: [], learned: [], tools: []
  },
  {
    id: 'CHG-0002', slug: 'tcs-graduate-trainee', type: 'Role',
    title: 'Graduate Trainee', organisation: 'Tata Consultancy Services',
    period: experience[1].period, summary: experience[1].detail, shipped: [], learned: [], tools: []
  },
  {
    id: 'CHG-0003', slug: 'software-development-trainer', type: 'Training',
    title: 'Software Development Trainer', organisation: 'Progressive Software Solutions & Training',
    period: experience[2].period, summary: experience[2].detail, shipped: [], learned: [], tools: []
  },
  {
    id: 'CHG-0004', slug: 'bachelor-of-computer-applications', type: 'Education',
    title: education.degree, organisation: education.institution,
    period: education.period, summary: `${education.degree} · ${education.university}`, shipped: [], learned: [], tools: []
  },
  {
    id: 'CHG-0005', slug: 'cyber-security-analytics-certification', type: 'Training',
    title: certifications[0], organisation: 'Certification',
    period: '', summary: certifications[0], shipped: [], learned: [], tools: []
  }
];

const skillGroups = [
  { group: 'Monitoring', names: ['ThousandEyes', 'Datadog', 'Nagios Core', 'Liebert SiteScan Web', 'EcoStruxure IT Data Center Expert'] },
  { group: 'Network', names: ['Cisco DNA Center (DNAC)', 'Cisco vManage', 'Infoblox', 'ServiceNow', 'Cybersecurity fundamentals', 'Cyber Security Analytics'] },
  { group: 'Backend', names: ['C', 'C++', 'Python', 'PHP', 'Node.js', 'NestJS', 'FastAPI', 'Django', 'VS Code'] },
  { group: 'Frontend', names: ['JavaScript', 'HTML', 'CSS', 'React', 'Flutter', 'MERN stack', 'Android Studio'] },
  { group: 'Databases', names: ['MySQL', 'MongoDB', 'PostgreSQL', 'Supabase', 'Redis'] },
  { group: 'Cloud / Deploy', names: ['Git', 'Linux administration'] }
];

export const skillItems = skillGroups.flatMap(({ group, names }) =>
  names.map(name => ({
    name,
    group,
    usedIn: builds
      .filter(build => build.stack.some(item => item.toLowerCase() === name.toLowerCase()))
      .map(build => build.id)
  }))
);

export const catalog = [
  {
    id: 'SRV-0001', slug: 'website-development', title: 'Website Development',
    description: 'Design and build a responsive website around your content, audience and goals.',
    deliverables: []
  },
  {
    id: 'SRV-0002', slug: 'full-stack-development', title: 'Full-stack Development',
    description: 'Build the frontend and backend parts of a web application, including its data layer.',
    deliverables: []
  },
  {
    id: 'SRV-0003', slug: 'api-development', title: 'API Development',
    description: 'Plan and implement backend APIs and integrations for web applications.',
    deliverables: []
  }
];

export const knowledge = [];
export const now = { updated: null, focus: [] };
