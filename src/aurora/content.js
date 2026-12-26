export const skills = [
  {
    title: 'Languages',
    pct: 92,
    obj: 'cube',
    c: '69,240,160',
    items: ['Java', 'JavaScript', 'Python', 'C++'],
  },
  {
    title: 'Backend',
    pct: 90,
    obj: 'stack',
    c: '255,77,225',
    items: ['Spring Boot', 'Hibernate / JPA', 'Node.js', 'Express', 'REST APIs', 'Microservices'],
  },
  {
    title: 'Messaging & Streaming',
    pct: 84,
    obj: 'radar',
    c: '186,47,255',
    items: ['Apache Kafka', 'WebSocket', 'Event-Driven Design', 'LMAX Disruptor'],
  },
  {
    title: 'Databases',
    pct: 85,
    obj: 'db',
    c: '69,240,160',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    title: 'Cloud & DevOps',
    pct: 82,
    obj: 'gyro',
    c: '255,77,225',
    items: ['AWS (EKS)', 'Docker', 'Kubernetes', 'CI/CD · GitHub Actions'],
  },
  {
    title: 'Industrial Systems',
    items: [
      'Critical Manufacturing MES',
      'ISA-95',
      'OPC UA',
      'Ignition SCADA',
      'UaExpert',
      'SECS/GEM',
      'MQTT',
      'FileRaw',
    ],
  },
  {
    title: 'Tools & Practices',
    pct: 86,
    obj: 'gear',
    c: '186,47,255',
    items: ['Git', 'Swagger / OpenAPI', 'Playwright', 'Grafana', 'Postman'],
  },
];
export const projects = [
  {
    num: '01',
    title: 'Medical Management System',
    relatedSkills: ['JavaScript', 'OpenAPI'],
    tags: [
      'Node.js',
      'Express',
      'React',
      'TypeScript',
      'MySQL',
      'JWT',
      'Redis',
      'Docker',
      'Cloudinary',
      'Swagger',
    ],
    bullets: [
      'Digitized records and duty rosters for 500+ medical staff on a platform serving 1,000+ active users.',
      'Used Redis caching to keep 99th-percentile dashboard latency under one second.',
      'Implemented JWT authentication, role-based permissions, bcrypt password hashing and request limits.',
      'Packaged the backend in Docker, documented the API with Swagger and stored uploads in Cloudinary. Deployed the application across Vercel, Railway and Render.',
    ],
    gh: 'https://github.com/Aashish251',
  },
  {
    num: '02',
    title: 'Order Matching Engine',
    relatedSkills: ['WebSocket', 'Event-Driven Design', 'GitHub Actions'],
    tags: ['Java', 'Spring Boot', 'Kafka', 'Redis', 'PostgreSQL', 'Kubernetes', 'LMAX Disruptor', 'Grafana'],
    bullets: [
      'Matched orders in under 1 ms using price-time priority and an LMAX Disruptor ring buffer.',
      'Separated matching from settlement with Kafka and protected concurrent balance updates in PostgreSQL.',
      'Cached market data in Caffeine and Redis and streamed updates over WebSocket.',
      'Automated deployments with GitHub Actions and monitored Kubernetes workloads with Prometheus and Grafana.',
    ],
    gh: 'https://github.com/Aashish251/order-matching-engine',
  },
];
export const experience = [
  {
    employer: 'HCLTech',
    role: 'Technical Lead, MES & Industrial Systems',
    date: 'Oct 2023 – Present',
    location: 'Mumbai, India',
    stack: 'Java · Spring Boot · Critical Manufacturing MES · OPC UA · Ignition SCADA',
    techs: ['Java', 'Spring Boot', 'Kafka', 'MongoDB', 'Redis', 'Kubernetes', 'Docker'],
    areas: [
      {
        id: 'integration',
        name: 'Backend APIs and MES integration',
        label: 'MES integration',
        techs: ['Java', 'Spring Boot', 'REST APIs', 'ISA-95', 'Redis'],
        bullets: [
          'Cut work-order API response time by 80% and eliminated timeouts under concurrent load by replacing recursion with iterative breadth-first search.',
          'Built REST APIs aligned with ISA-95 to synchronize MES, ERP and IoT data across four production lines.',
          'Developed a fault-tolerant Data Exchange Engine (DEE) to send production events from MES to downstream manufacturing systems in real time.',
          'Configured inbound and outbound interfaces to exchange production data between MES and ERP.',
        ],
      },
      {
        id: 'cm-mes',
        name: 'Critical Manufacturing MES rollout',
        label: 'Molding workflows',
        techs: ['Critical Manufacturing MES', 'Master data migration', 'Hypercare'],
        bullets: [
          'Turned standard operating procedures (SOPs) into molding workflows at multiple medical device manufacturing sites, combining standard CM-MES features with targeted customizations.',
          'Configured six molding functions, including Continuous Flow, Kitting, Scan Label and Inspection Plan. Set up scrap percentage calculations and Component Loss/Bonus to track material losses.',
          'Extracted, validated and migrated master data for each site’s production rollout.',
          'Wrote operator manuals, resolved shop-floor issues during post-launch support and managed change requests.',
        ],
      },
      {
        id: 'equipment',
        name: 'Equipment integration and test automation',
        label: 'Equipment testing',
        techs: ['OPC UA', 'Ignition SCADA', 'UaExpert', 'SECS/GEM', 'MQTT', 'FileRaw', 'Playwright', 'CI/CD'],
        bullets: [
          'Eliminated manual entry of PLC and IoT readings using OPC UA and Ignition SCADA. Verified device address spaces and node mappings in UaExpert.',
          'Connected manufacturing equipment to Ignition using SECS/GEM, MQTT and FileRaw.',
          'Tested medical device communication protocols and checked downstream reports against device readings to verify telemetry accuracy.',
          'Automated end-to-end regression tests with Playwright and maintained CI/CD checks for each release.',
        ],
      },
      {
        id: 'solventum',
        name: 'Cloud operations at Solventum',
        label: 'Solventum',
        techs: ['AWS', 'Docker', 'EKS', 'CloudWatch', 'CI/CD'],
        bullets: [
          'Deployed Docker services on Amazon EKS with horizontal scaling and automatic pod restarts.',
          'Monitored services in CloudWatch and maintained automated build, test and deployment checks.',
        ],
      },
    ],
  },
];

export const achievements = [
  { n: '500+', t: 'Coding problems solved on LeetCode and GeeksforGeeks.' },
  { n: '#1148', t: 'Rank out of 90,000+ participants in the Innovate India Coding Championship.' },
  { n: '#156', t: 'Rank in Code KBC, a programming competition with participants from 50+ colleges.' },
  {
    n: 'IEEE',
    t: 'Published at the 14th ICCCNT in 2023.',
    title: '“Multi-objective Image Segmentation using SMS-EMOA for Side Scan Sonar Data Analysis.”',
  },
];
export const certs = [
  'Critical Manufacturing — Back-End Developer',
  'AWS — Serverless APIs & CI/CD',
  'Generative AI L2 — Prompt Engineering',
];
export const termLines = [
  ['c', '$ whoami'],
  ['o', 'aashish_ravidas — technical lead, MES & industrial systems, mumbai IN'],
  ['c', '$ cat ~/stack.txt'],
  ['o', 'java · spring boot · hibernate · node.js · kafka'],
  ['o', 'aws · kubernetes · docker · postgresql · redis'],
  ['c', '$ cat ~/education.txt'],
  ['o', 'b.tech ece — mnit jaipur (2019 – 2023)'],
  ['c', '$ systemctl status career'],
  ['v', '● HCLTech · Oct 2023 to present'],
  ['v', '● clients: danfoss · solventum'],
  ['c', '$ ./current_focus'],
  ['o', 'backend engineering & industrial systems'],
  ['p', '$ █'],
];
