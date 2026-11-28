// All portfolio content lives here. Edit text in this file; layout lives in components.

export const profile = {
  name: 'Nisha Tamta',
  email: 'nisha.tamta199@gmail.com',
  github: 'https://github.com/nisha-tamta',
  githubLabel: 'github.com/nisha-tamta',
  linkedin: 'https://www.linkedin.com/in/javadevelopernisha',
  linkedinLabel: 'linkedin.com/in/javadevelopernisha',
  resume: '/resume.pdf',
  roles: ['Technical Lead', 'Backend & Integration Architecture', 'Java · AWS · MuleSoft'],
  certLine: ['AWS Certified Developer', 'MuleSoft Certified', 'Salesforce Certified Administrator'],
  summary:
    'Technical Lead with 6+ years building scalable Java backends, event-driven systems, and enterprise integrations. I lead engineering for an enterprise revenue and inventory management platform, owning architecture, integration, and delivery across a distributed team. Java, Spring Boot, AWS, MuleSoft, Salesforce, and React.',
  typed: [
    'enterprise platforms',
    'event-driven systems',
    'API-led integrations',
    'Kubernetes microservices',
    'async pipelines on AWS',
  ],
}

export const stats = [
  { key: 'experience.years', value: 6, suffix: '+', label: 'years building backend systems' },
  { key: 'experience.teams', value: 5, label: 'engineering teams shipped with' },
  { key: 'certs.active', value: 3, label: 'certifications earned in 2026' },
  { key: 'platforms.led', value: 1, label: 'enterprise platform led, architecture to delivery' },
]

export const about = {
  paragraphs: [
    "I'm a Technical Lead with 6+ years of experience building scalable backend services, REST APIs, cloud-based applications, and enterprise integrations. My background includes Java, Spring Boot, SQL, AWS, MuleSoft, Salesforce, and React.",
    'Today I lead engineering for an enterprise revenue and inventory management platform, owning architecture, integration, and delivery across a distributed team. I focus on reliable systems, clean data flows, and maintainable end-to-end solutions.',
  ],
  education: [
    { degree: 'Master of Computer Applications (MCA)', school: 'Indira Gandhi National Open University', year: '2024' },
    { degree: 'Bachelor of Computer Applications (BCA)', school: 'I.K. Gujral Punjab Technical University', year: '2018' },
  ],
}

export const stack = [
  {
    path: 'core/backend',
    title: 'Core Backend',
    icon: 'cpu',
    items: ['Java', 'Spring Boot', 'Hibernate', 'JPA', 'REST APIs', 'Microservices', 'Multithreading', 'Concurrency'],
  },
  {
    path: 'cloud/aws',
    title: 'AWS & Cloud',
    icon: 'cloud',
    items: ['Lambda', 'EventBridge', 'SQS', 'SNS', 'SES', 'S3', 'RDS', 'CloudWatch', 'IAM', 'API Gateway'],
  },
  {
    path: 'integration/mulesoft',
    title: 'Integration',
    icon: 'link',
    items: ['MuleSoft', 'DataWeave', 'API-led Connectivity', 'Postman', 'Swagger', 'OAuth 2.0', 'JSON', 'XML'],
  },
  {
    path: 'integration/salesforce',
    title: 'Salesforce',
    icon: 'bolt',
    items: ['Salesforce Connector', 'Bulk API', 'Composite API', 'Platform Events', 'CDC', 'External IDs'],
  },
  {
    path: 'data/stores',
    title: 'Databases',
    icon: 'db',
    items: ['SQL', 'PostgreSQL', 'MySQL', 'Oracle', 'SQL Server', 'MongoDB', 'Snowflake'],
  },
  {
    path: 'arch/patterns',
    title: 'Architecture Patterns',
    icon: 'graph',
    items: ['Event-Driven', 'Async Processing', 'Idempotency', 'Distributed Workflows', 'Dead Letter Queues', 'Reconciliation'],
  },
  {
    path: 'ops/build',
    title: 'Build, CI/CD & Testing',
    icon: 'terminal',
    items: ['Git', 'Maven', 'Gradle', 'Jenkins', 'JUnit', 'Elasticsearch', 'Kibana'],
  },
  {
    path: 'ui/frontend',
    title: 'Frontend',
    icon: 'layout',
    items: ['React', 'JavaScript', 'HTML', 'CSS'],
  },
]

export const marquee = [
  'Java', 'Spring Boot', 'AWS Lambda', 'SQS', 'EventBridge', 'S3', 'MuleSoft 4', 'DataWeave 2.0',
  'Salesforce CDC', 'REST APIs', 'Microservices', 'Snowflake', 'PostgreSQL', 'Oracle', 'Hibernate',
  'React', 'Jenkins', 'JUnit', 'Kibana', 'OAuth 2.0',
]

export const experience = [
  {
    hash: 'f4c81d9',
    ref: 'HEAD -> main',
    role: 'Technical Lead',
    company: 'Marriott Vacations Worldwide',
    product: 'Enterprise revenue & inventory management platform',
    period: '07/2026 – Present',
    location: 'US',
    bullets: [
      'Leading engineering for an enterprise revenue and inventory management platform, owning architecture, integration and delivery across a distributed team.',
    ],
    tags: ['Kubernetes', 'Microservices', 'API-led Connectivity', 'RBAC', 'CI/CD', 'GitOps'],
  },
  {
    hash: 'a91f3c2',
    role: 'Software Engineer',
    company: 'Infrablok',
    product: 'IQM: programmatic ad-tech platform',
    period: '09/2023 – 05/2025',
    location: 'India',
    mode: 'Remote',
    bullets: [
      'Built REST APIs and Java backend services on Spring Boot for IQM, an ad-tech platform processing high-volume creative and campaign data.',
      'Designed event-driven serverless components on AWS Lambda integrated with EventBridge, SQS, SNS, SES, and S3 to deliver resilient async workflows with idempotent retries and explicit state recovery.',
      'Optimized Snowflake and SQL queries to improve backend data processing throughput.',
    ],
    tags: ['Java', 'Spring Boot', 'AWS Lambda', 'EventBridge', 'SQS', 'SNS', 'SES', 'S3', 'Snowflake'],
  },
  {
    hash: '6d02be1',
    role: 'Software Engineer',
    company: 'Edifecs',
    product: 'Healthcare enrollment & data workflows',
    period: '12/2022 – 05/2023',
    location: 'India',
    mode: 'Remote',
    bullets: [
      'Integrated Trino into the application stack to enable efficient querying of large Hadoop-based datasets for healthcare workflows.',
      'Developed reusable Java backend components for Enrollment Management and contributed to validation, configuration, and production-readiness testing.',
    ],
    tags: ['Java', 'Trino', 'Hadoop', 'Healthcare'],
  },
  {
    hash: '3c7e9b0',
    role: 'Software Engineer',
    company: 'Netsmartz',
    product: 'Tata Play Binge: OTT aggregation platform',
    period: '08/2021 – 11/2022',
    location: 'India',
    mode: 'Remote',
    bullets: [
      'Built Java-based backend services and REST APIs for Tata Play Binge, an OTT aggregation platform.',
      'Integrated with external streaming platforms including Apple TV+, Hoichoi, and Lionsgate Play using JSON and XML-based data exchange.',
    ],
    tags: ['Java', 'REST APIs', 'JSON', 'XML', 'Partner Integrations'],
  },
  {
    hash: '0e1a7f4',
    ref: 'tag: v1.0',
    role: 'Software Engineer',
    company: 'Dataguise, A PKWARE Company',
    product: 'PK Discovery: sensitive data discovery & masking',
    period: '09/2018 – 07/2021',
    location: 'India',
    mode: 'Hybrid',
    bullets: [
      'Developed backend features for a sensitive data discovery and masking platform with compliance support for HIPAA, PCI-DSS, and PHI across Oracle, SQL Server, and PostgreSQL.',
      'Engineered multi-threaded Java backend for scanning semi-structured JSON and XML payloads with optimized resource allocation and thread-safety in concurrent data access paths.',
    ],
    tags: ['Java', 'Multithreading', 'Oracle', 'SQL Server', 'PostgreSQL', 'JSON', 'XML'],
  },
]

/* ── Architecture flows (rendered as animated SVG) ───────────────── */

const iqmFlow = {
  width: 820,
  height: 300,
  label: 'Async creative pipeline: client uploads to a Spring Boot API, originals land in S3, jobs go through SQS to Lambda render workers that write renditions to S3 and emit EventBridge events to SNS and SES.',
  nodes: [
    { id: 'client', x: 4, y: 40, w: 118, label: 'client', sub: 'creative upload', tone: 'ext' },
    { id: 'api', x: 144, y: 40, w: 118, label: 'upload-api', sub: 'Spring Boot', tone: 'core' },
    { id: 'raw', x: 284, y: 40, w: 118, label: 's3://originals', sub: 'raw creative', tone: 'store' },
    { id: 'sqs', x: 424, y: 40, w: 118, label: 'sqs:render-q', sub: 'async jobs', tone: 'store' },
    { id: 'lambda', x: 564, y: 40, w: 118, label: 'λ workers', sub: 'thumb · multi-res', tone: 'core' },
    { id: 'out', x: 700, y: 40, w: 116, label: 's3://renditions', sub: 'outputs', tone: 'store' },
    { id: 'state', x: 284, y: 196, w: 140, label: 'creative-state', sub: 'explicit state', tone: 'core' },
    { id: 'evb', x: 564, y: 196, w: 118, label: 'EventBridge', sub: 'pipeline events', tone: 'store' },
    { id: 'notify', x: 700, y: 196, w: 116, label: 'SNS · SES', sub: 'notifications', tone: 'ext' },
  ],
  edges: [
    { from: 'client', to: 'api', dur: 2.2 },
    { from: 'api', to: 'raw', dur: 2.2 },
    { from: 'raw', to: 'sqs', dur: 2.2 },
    { from: 'sqs', to: 'lambda', dur: 2.2 },
    { from: 'lambda', to: 'out', dur: 2.0 },
    { from: 'api', to: 'state', fs: 'b', ts: 'l', label: 'uploaded', lx: 212, ly: 186 },
    { from: 'lambda', to: 'state', d: 'M593 94 V146 H354 V196', label: 'status updates', lx: 474, ly: 139, anchor: 'middle' },
    { from: 'lambda', to: 'evb', fs: 'b', fo: 30, ts: 't', to_o: 30 },
    { from: 'evb', to: 'notify' },
    { from: 'lambda', to: 'sqs', d: 'M610 40 V18 H496 V40', tone: 'warn', dashed: true, label: 'idempotent retry', lx: 553, ly: 12, anchor: 'middle', dur: 2.6 },
  ],
}

const iqmStates = {
  width: 820,
  height: 312,
  label: 'Creative state machine: uploaded to processing, processing to completed, or to partially failed which retries back to processing.',
  nodes: [
    { id: 'uploaded', x: 20, y: 100, w: 150, label: 'UPLOADED', sub: 'stored in S3', tone: 'ext' },
    { id: 'processing', x: 250, y: 100, w: 150, label: 'PROCESSING', sub: 'workers rendering', tone: 'core' },
    { id: 'failed', x: 450, y: 210, w: 170, label: 'PARTIALLY_FAILED', sub: 'some renditions missing', tone: 'fail' },
    { id: 'completed', x: 650, y: 100, w: 150, label: 'COMPLETED', sub: 'all outputs ready', tone: 'store' },
  ],
  edges: [
    { from: 'uploaded', to: 'processing', dur: 2 },
    { from: 'processing', to: 'completed', label: 'all renditions ok', lx: 525, ly: 118, anchor: 'middle', dur: 3 },
    { from: 'processing', to: 'failed', fs: 'b', fo: 20, ts: 'l', label: 'worker error', lx: 352, ly: 230, tone: 'fail' },
    { from: 'failed', to: 'processing', d: 'M535 264 V284 H300 V154', tone: 'warn', dashed: true, label: 'idempotent retry · no duplicate outputs', lx: 418, ly: 302, anchor: 'middle', dur: 3 },
  ],
}

const accountSyncFlow = {
  width: 830,
  height: 290,
  label: 'API-led account sync: an HTTP client calls the experience API, which hands off to the process layer and then the system layer, which queries Salesforce and upserts the customer in ERPNext, then writes the sync status back to Salesforce.',
  bands: [
    { x: 176, w: 156, label: 'EXPERIENCE' },
    { x: 346, w: 156, label: 'PROCESS' },
    { x: 516, w: 156, label: 'SYSTEM' },
  ],
  nodes: [
    { id: 'client', x: 4, y: 118, w: 128, label: 'http client', sub: 'Postman · curl', tone: 'ext' },
    { id: 'exp', x: 190, y: 118, w: 128, label: 'exp-api', sub: 'HTTP · validate', tone: 'core' },
    { id: 'proc', x: 360, y: 118, w: 128, label: 'proc-sync', sub: 'orchestrate', tone: 'core' },
    { id: 'sys', x: 530, y: 118, w: 128, label: 'sys-layer', sub: 'SF + ERP calls', tone: 'core' },
    { id: 'sf', x: 704, y: 34, w: 122, label: 'Salesforce', sub: 'SOQL · writeback', tone: 'ext' },
    { id: 'erp', x: 704, y: 202, w: 122, label: 'ERPNext', sub: 'GET → PUT | POST', tone: 'store' },
  ],
  edges: [
    { from: 'client', to: 'exp', label: 'POST', lx: 161, ly: 138, anchor: 'middle' },
    { from: 'exp', to: 'proc' },
    { from: 'proc', to: 'sys' },
    { from: 'sys', to: 'sf', label: 'query + status writeback', lx: 672, ly: 52, anchor: 'end' },
    { from: 'sys', to: 'erp', label: 'upsert by salesforce id', lx: 672, ly: 250, anchor: 'end' },
  ],
}

const cdcFlow = {
  width: 830,
  height: 300,
  label: 'Real-time CDC sync: Salesforce AccountChangeEvent flows to the experience listener, which checks an idempotency store, then process and system layers update ERPNext. Failures park in a dead letter queue that an admin API can replay, and a nightly reconciliation job diffs Salesforce against ERPNext.',
  nodes: [
    { id: 'sf', x: 4, y: 122, w: 140, label: 'Salesforce CDC', sub: 'AccountChangeEvent', tone: 'ext' },
    { id: 'exp', x: 186, y: 122, w: 140, label: 'cdc-event-api', sub: 'dedupe · route', tone: 'core' },
    { id: 'proc', x: 360, y: 122, w: 132, label: 'proc-cdc-sync', sub: 'sync | delete', tone: 'core' },
    { id: 'sys', x: 526, y: 122, w: 150, label: 'sys-erp-*', sub: 'create/update/disable', tone: 'core' },
    { id: 'erp', x: 712, y: 122, w: 114, label: 'ERPNext', sub: 'Customer API', tone: 'store' },
    { id: 'idem', x: 186, y: 12, w: 140, label: 'idempotency-store', sub: 'ObjectStore 7d TTL', tone: 'store' },
    { id: 'dlq', x: 186, y: 234, w: 140, label: 'dlq-store', sub: 'parked failures', tone: 'fail' },
    { id: 'admin', x: 4, y: 234, w: 140, label: 'admin-api', sub: 'inspect · replay', tone: 'ext' },
    { id: 'recon', x: 526, y: 234, w: 150, label: 'reconcile-job', sub: 'nightly · 02:00 UTC', tone: 'core' },
  ],
  edges: [
    { from: 'sf', to: 'exp', dur: 1.8 },
    { from: 'exp', to: 'idem', fs: 't', ts: 'b', label: 'replayId_recordId_changeType', lx: 264, ly: 100, anchor: 'start', tone: 'store', dur: 1.6 },
    { from: 'exp', to: 'proc' },
    { from: 'proc', to: 'sys' },
    { from: 'sys', to: 'erp' },
    { from: 'exp', to: 'dlq', fs: 'b', ts: 't', label: 'on failure', lx: 264, ly: 210, anchor: 'start', tone: 'fail', dashed: true, dur: 2.4 },
    { from: 'admin', to: 'dlq', label: 'replay', lx: 165, ly: 254, anchor: 'middle', tone: 'warn' },
    { from: 'recon', to: 'sys', fs: 't', ts: 'b', label: 'diff SF ↔ ERP', lx: 609, ly: 210, anchor: 'start', dur: 2.2 },
  ],
}

export const projects = [
  {
    id: 'revenue-inventory',
    code: 'P-01',
    path: '~/work/marriott-vacations/revenue-inventory-platform',
    kind: 'Work project · Marriott Vacations Worldwide',
    title: 'Enterprise Revenue & Inventory Management Platform',
    description:
      'A cloud-native platform that drives inventory allocation and yield decisions across a global vacation ownership portfolio.',
    bullets: [
      'Architected domain-driven microservices on Kubernetes, with API-first contracts for inventory, rate strategy and access control',
      'Engineered a multi-tier allocation engine that models capacity across ownership, membership and rental channels, including composite unit configurations',
      'Delivered live integration with the central reservation system through an API-led connectivity layer',
      'Built configurable yield controls, such as length-of-stay, arrival-day and closed-to-arrival restrictions, that govern distribution',
      'Implemented hierarchical role-based access control with delegated authority across a multi-region organization',
      'Set up CI/CD and GitOps deployment pipelines across environments',
    ],
    tags: ['Kubernetes', 'Microservices', 'Domain-Driven Design', 'API-first', 'API-led Connectivity', 'RBAC', 'CI/CD', 'GitOps'],
    views: [],
  },
  {
    id: 'iqm',
    code: 'P-02',
    path: '~/work/iqm/creative-pipeline',
    kind: 'Work project · IQM Platform',
    title: 'Ad Creative Processing Pipeline',
    description:
      'Designed an async creative upload pipeline on AWS Lambda, SQS, and S3, eliminating upload timeouts by offloading thumbnail generation and multi-resolution rendering to background workers.',
    impact:
      'Reduced API response latency and ensured data consistency through idempotent retry logic and explicit state tracking.',
    bullets: [
      'Java backend services and REST APIs for IQM, a programmatic ad-tech platform processing high-volume creative and campaign data',
      'Event-driven serverless workflows on Lambda with EventBridge, SQS, SNS, SES, and S3 for resilient async processing',
      'Explicit state machine (uploaded → processing → partially failed → completed) keeps retries consistent',
      'Optimized Snowflake and SQL queries to improve backend data processing throughput',
    ],
    tags: ['Java', 'Spring Boot', 'AWS Lambda', 'SQS', 'S3', 'EventBridge', 'SNS', 'SES'],
    views: [
      { id: 'pipeline', label: 'pipeline.flow', type: 'flow', flow: iqmFlow },
      { id: 'states', label: 'state-machine', type: 'states', flow: iqmStates },
    ],
  },
  {
    id: 'account-sync',
    code: 'P-03',
    path: '~/github/salesforce-mulesoft-account-sync',
    kind: 'MuleSoft 4 · API-led · public repo',
    title: 'Salesforce → ERP Account Sync API',
    description:
      'Production-style MuleSoft integration that syncs Salesforce Account data to ERPNext using a 3-layer architecture (Experience, Process, System). MuleSoft retrieves the full Account via SOQL, upserts the Customer in ERPNext using custom_salesforce_id as the match key, and writes the sync status back to Salesforce.',
    impact:
      'Full round-trip sync: Salesforce drives the data, ERPNext receives it, and sync status (ERP_Status__c, Last_ERP_Sync__c) is written back to Salesforce automatically.',
    bullets: [
      '3-layer flow: Experience (HTTP + validation), Process (orchestration), System (SF + ERP calls)',
      'Upsert logic: GET by custom_salesforce_id → PUT if exists, POST if new',
      'Sync status writeback to Salesforce: ERP_Status__c, Last_ERP_Sync__c, External_Id__c',
      'Structured error handling (400 / 404 / 502 / 500) with a correlationId in every response',
    ],
    tags: ['MuleSoft 4', 'DataWeave 2.0', 'Salesforce Connector', 'ERPNext (Frappe REST)', 'Maven', 'Java 17', 'Postman'],
    repo: 'https://github.com/nisha-tamta/salesforce-mulesoft-account-sync',
    views: [
      { id: 'flow', label: 'flow.mule', type: 'flow', flow: accountSyncFlow },
      { id: 'diagram', label: 'architecture.png', type: 'image', src: '/sync-architecture-diagram.png', alt: 'Salesforce to ERPNext MuleSoft sync architecture diagram' },
      {
        id: 'api',
        label: 'api.http',
        type: 'api',
        endpoint: { method: 'POST', path: '/api/customers/sync' },
        request: '{ "salesforceId": "001ak00002j5UxDAAU" }',
        responses: [
          { status: 200, type: 'SUCCESS', note: 'correlationId + Salesforce account + ERP customer' },
          { status: 400, type: 'VALIDATION', note: 'salesforceId missing or empty body' },
          { status: 404, type: 'NOT_FOUND', note: 'Account not found in Salesforce' },
          { status: 502, type: 'ERP_CALL_FAILED', note: 'ERPNext request failed' },
          { status: 500, type: 'SYSTEM', note: 'Unexpected error' },
        ],
      },
    ],
  },
  {
    id: 'cdc',
    code: 'P-04',
    path: '~/github/salesforce-mulesoft-customer-sync',
    kind: 'MuleSoft 4 · event-driven · public repo',
    title: 'Salesforce → ERP Account CDC Sync',
    description:
      'Real-time, event-driven MuleSoft integration that listens to Salesforce AccountChangeEvent CDC events and keeps ERPNext Customer records in sync automatically: no polling, no manual trigger. Handles CREATE, UPDATE, and DELETE change types across Experience, Process, and System layers.',
    impact:
      'Four production resilience patterns: idempotency store, dead letter queue with admin replay API, pending-disable coordination for race conditions, and a nightly reconciliation job that catches missed events.',
    bullets: [
      'CDC listener on AccountChangeEvent fires on every Account create, update, or delete',
      'Idempotency key replayId + recordId + changeType, written only on success so failures stay replayable',
      'Dead letter queue with HTTP admin API to list, inspect, replay, or discard failed events',
      'Pending-disable marker resolves DELETE-before-CREATE races without orphaned records',
      'Nightly reconciliation detects and repairs missing, stale, or orphaned ERP records',
    ],
    tags: ['MuleSoft 4', 'DataWeave 2.0', 'Salesforce CDC', 'Salesforce Connector', 'ERPNext (Frappe REST)', 'ObjectStore', 'Maven', 'Java 17'],
    repo: 'https://github.com/nisha-tamta/salesforce-mulesoft-customer-sync',
    views: [
      { id: 'flow', label: 'cdc.flow', type: 'flow', flow: cdcFlow },
      { id: 'diagram', label: 'architecture.png', type: 'image', src: '/cdc-architecture-diagram.png', alt: 'Salesforce to MuleSoft ERP Account CDC sync architecture diagram' },
      {
        id: 'admin',
        label: 'admin-api.http',
        type: 'endpoints',
        endpoints: [
          { method: 'GET', path: '/api/admin/dlq', note: 'List all DLQ entry keys with count' },
          { method: 'GET', path: '/api/admin/dlq/{key}', note: 'Inspect one entry with full event context' },
          { method: 'POST', path: '/api/admin/dlq/{key}/replay', note: 'Re-run the original flow; removed on success' },
          { method: 'DELETE', path: '/api/admin/dlq/{key}', note: 'Discard a single entry without replaying' },
          { method: 'DELETE', path: '/api/admin/dlq', note: 'Clear all DLQ entries' },
          { method: 'POST', path: '/api/admin/reconcile', note: 'Run reconciliation now; returns a summary' },
        ],
      },
    ],
  },
]

export const certifications = [
  {
    mark: 'AWS',
    name: 'AWS Certified Developer – Associate',
    code: 'DVA-C02',
    issuer: 'Amazon Web Services',
    year: '2026',
    url: 'https://www.credly.com/badges/8e9366de-ef05-4bad-aade-03cf65f6036b/public_url',
    verify: 'Verify on Credly',
  },
  {
    mark: 'MULE',
    name: 'Salesforce Certified MuleSoft Developer',
    issuer: 'Salesforce / MuleSoft',
    year: '2026',
    url: 'https://trailhead.salesforce.com/en/credentials/verification/',
    verify: 'Verify on Trailhead',
  },
  {
    mark: 'SFDC',
    name: 'Salesforce Certified Platform Administrator',
    issuer: 'Salesforce',
    year: '2026',
    url: 'https://trailhead.salesforce.com/en/credentials/verification/',
    verify: 'Verify on Trailhead',
  },
]

export const sections = [
  { id: 'about', label: 'about' },
  { id: 'stack', label: 'stack' },
  { id: 'experience', label: 'experience' },
  { id: 'projects', label: 'projects' },
  { id: 'certifications', label: 'certs' },
  { id: 'contact', label: 'contact' },
]
