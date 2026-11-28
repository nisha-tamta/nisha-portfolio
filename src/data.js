// All portfolio content lives here. Edit text in this file; layout lives in components.

export const profile = {
  name: 'Nisha Tamta',
  location: 'United States',
  email: 'nisha.tamta199@gmail.com',
  github: 'https://github.com/nisha-tamta',
  githubLabel: 'github.com/nisha-tamta',
  linkedin: 'https://www.linkedin.com/in/javadevelopernisha',
  linkedinLabel: 'linkedin.com/in/javadevelopernisha',
  resume: '/resume.pdf',
  lede: 'I design and deliver enterprise platforms: the backend services, event-driven systems and integrations behind them, built to hold up in production.',
}

export const education = [
  { degree: 'Master of Computer Applications (MCA)', school: 'Indira Gandhi National Open University', year: '2024' },
  { degree: 'Bachelor of Computer Applications (BCA)', school: 'I.K. Gujral Punjab Technical University', year: '2018' },
]

// How I build: each principle comes straight from the systems in the case studies.
export const principles = [
  {
    title: 'Design for the failure case',
    text: 'Idempotent retries, explicit state tracking, dead letter queues with replay. I assume upstream systems will fail, and make sure no data is duplicated or silently lost when they do.',
  },
  {
    title: 'Clear ownership, clean contracts',
    text: 'Deliberate API design and data ownership, with concurrency control, audit trails and role-based access designed in from the start, not bolted on later.',
  },
  {
    title: 'Performance you can count',
    text: 'Fewer round trips, no N+1 queries, and key pages that load in a constant number of queries. I treat database access as a design decision.',
  },
  {
    title: 'Own it end to end',
    text: 'From solution design through code review to delivery, working with product and business stakeholders on what to build and why.',
  },
]

export const stack = [
  {
    path: 'core/backend',
    title: 'Core Backend',
    icon: 'cpu',
    items: ['Java (8–21)', 'Spring Boot', 'Hibernate', 'JPA', 'REST APIs', 'GraphQL', 'Microservices', 'Multithreading', 'Concurrency'],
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

// Mirrors the résumé exactly (employer, client, dates, bullets).
export const experience = [
  {
    role: 'Technical Lead',
    company: 'QualSoft Inc',
    client: 'Marriott Vacations Worldwide',
    period: 'Jun 2026 – Present',
    location: 'United States',
    mode: 'On-site',
    bullets: [
      'Lead architecture and delivery of the core backend platform for vacation-ownership inventory and revenue management, owning solution design across API design, data ownership, concurrency control, audit trails, and role-based access.',
      'Designed an inventory aggregation service that gives revenue managers a single view of authorized, sold, and available inventory across properties, with threshold alerts and automatic mismatch detection against reservation-system data.',
      'Cut a core settings read from four database round trips to one and eliminated N+1 query patterns across sign-in, authorization, and hierarchy lookups, so key pages load in a constant number of queries.',
      'Serve as primary code reviewer for the core service and partner with product and business stakeholders on backlog refinement, user stories, and technical design documentation.',
    ],
    tags: ['API design', 'Concurrency control', 'Audit trails', 'Role-based access', 'Query optimization'],
  },
  {
    role: 'Career break',
    company: 'Relocation to the US',
    period: 'Mar 2025 – May 2026',
    bullets: ['Earned AWS Certified Developer, Salesforce MuleSoft Developer, and Salesforce Platform Administrator certifications.'],
    tags: [],
    break: true,
  },
  {
    role: 'Software Engineer',
    company: 'Infrablok',
    client: 'IQM (programmatic advertising)',
    period: 'Sep 2023 – Feb 2025',
    location: 'India',
    mode: 'Remote',
    bullets: [
      'Architected an asynchronous creative-processing pipeline on Java, AWS Lambda, SQS, and S3 for image, audio, and video uploads, moving heavy rendering off the request path to reduce API response latency.',
      'Designed event-driven serverless workflows on Lambda, EventBridge, SQS, SNS, and SES with idempotent retries and explicit state tracking, preventing duplicate outputs and data inconsistency under async retries.',
      'Built REST and GraphQL APIs powering campaign dashboards and backend services, and optimized Snowflake and SQL queries to improve data processing throughput.',
    ],
    tags: ['Java', 'AWS Lambda', 'SQS', 'S3', 'EventBridge', 'SNS', 'SES', 'GraphQL', 'Snowflake'],
  },
  {
    role: 'Software Engineer',
    company: 'Edifecs',
    period: 'Dec 2022 – May 2023',
    location: 'India',
    mode: 'Remote',
    bullets: [
      'Integrated Trino to enable efficient querying of large Hadoop-based datasets for a healthcare Enrollment Management platform, and built reusable Java backend components.',
    ],
    tags: ['Java', 'Trino', 'Hadoop'],
  },
  {
    role: 'Software Engineer',
    company: 'Netsmartz',
    client: 'Tata Play Binge (OTT aggregation)',
    period: 'Aug 2021 – Nov 2022',
    location: 'India',
    mode: 'Remote',
    bullets: [
      'Built Java backend services integrating Tata Play Binge with external OTT providers including Apple TV+, Hoichoi, and Lionsgate Play via JSON and XML data exchange.',
      'Partnered with US-based engineering teams on API specifications, feature delivery, and scalable service design.',
    ],
    tags: ['Java', 'REST APIs', 'JSON', 'XML', 'Partner integrations'],
  },
  {
    role: 'Software Engineer',
    company: 'Dataguise, A PKWARE Company',
    period: 'Sep 2018 – Jul 2021',
    location: 'India',
    mode: 'Hybrid',
    bullets: [
      'Designed the multithreaded Java scanning engine for PK Discovery, a HIPAA and PCI-DSS compliance platform for sensitive-data discovery and masking across concurrent database connections.',
      'Resolved race conditions in concurrent data access and standardized query behavior across Oracle, SQL Server, and PostgreSQL for consistent discovery results.',
    ],
    tags: ['Java', 'Multithreading', 'Oracle', 'SQL Server', 'PostgreSQL'],
  },
]

// "At a glance" panel in the hero: what a recruiter scans for first.
export const glance = [
  { label: 'Currently', value: `${experience[0].role}, ${experience[0].company} (client: ${experience[0].client})` },
  { label: 'Experience', value: '6+ years in backend engineering' },
  { label: 'Focus', value: 'Backend architecture · Event-driven systems · Data & query performance' },
  { label: 'Core stack', value: 'Java · Spring Boot · Hibernate/JPA · SQL · AWS · MuleSoft' },
  { label: 'Certified', value: 'AWS Developer · MuleSoft Developer · Salesforce Admin' },
  { label: 'Education', value: 'MCA, Indira Gandhi National Open University' },
  { label: 'Based in', value: 'United States' },
]

/* ── Architecture flows (rendered as animated SVG) ───────────────── */

const iqmFlow = {
  width: 820,
  height: 300,
  label: 'Async creative pipeline: client uploads to a Spring Boot API, originals land in S3, jobs go through SQS to Lambda render workers that write renditions to S3 and emit EventBridge events to SNS and SES.',
  nodes: [
    { id: 'client', x: 4, y: 40, w: 118, label: 'client', sub: 'image · audio · video', tone: 'ext' },
    { id: 'api', x: 144, y: 40, w: 118, label: 'upload-api', sub: 'Java REST API', tone: 'core' },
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

// Case studies. Optional fields the layout already supports, to fill in later:
//   problem: 'one or two sentences on what was broken or missing'
//   team: 'e.g. 8 engineers across 2 time zones'
//   metrics: [{ value: '40%', label: 'faster p99 latency' }, ...]
//   decisions: [{ choice: 'Async pipeline over synchronous upload', why: '...' }, ...]
export const projects = [
  {
    id: 'revenue-inventory',
    org: 'QualSoft Inc · Client: Marriott Vacations Worldwide',
    role: 'Technical Lead',
    period: 'Jun 2026 – present',
    title: 'Vacation-Ownership Inventory & Revenue Platform',
    description:
      'The core backend platform behind vacation-ownership inventory and revenue management. I lead its architecture and delivery, owning solution design across API design, data ownership, concurrency control, audit trails, and role-based access.',
    metrics: [
      { value: '4 → 1', label: 'database round trips for a core settings read' },
      { value: 'O(1)', label: 'queries per key page load, after removing N+1 patterns' },
    ],
    bullets: [
      'Inventory aggregation service that gives revenue managers a single view of authorized, sold, and available inventory across properties',
      'Threshold alerts and automatic mismatch detection against reservation-system data',
      'Eliminated N+1 query patterns across sign-in, authorization, and hierarchy lookups',
      'Primary code reviewer for the core service',
      'Backlog refinement, user stories, and technical design documentation with product and business stakeholders',
    ],
    tagsLabel: 'Scope',
    tags: ['API design', 'Data ownership', 'Concurrency control', 'Audit trails', 'Role-based access', 'Query optimization'],
    views: [],
  },
  {
    id: 'iqm',
    org: 'Infrablok · Client: IQM',
    role: 'Software Engineer',
    period: 'Sep 2023 – Feb 2025',
    title: 'Ad Creative Processing Pipeline',
    description:
      'An asynchronous creative-processing pipeline on Java, AWS Lambda, SQS, and S3 for image, audio, and video uploads, moving heavy rendering off the request path to reduce API response latency.',
    outcome:
      'Lower API response latency, and no duplicate outputs or data inconsistency under async retries, thanks to idempotent retries and explicit state tracking.',
    bullets: [
      'Event-driven serverless workflows on Lambda, EventBridge, SQS, SNS, and SES',
      'Idempotent retries and explicit state tracking (uploaded → processing → partially failed → completed)',
      'REST and GraphQL APIs powering campaign dashboards and backend services',
      'Optimized Snowflake and SQL queries to improve data processing throughput',
    ],
    tags: ['Java', 'AWS Lambda', 'SQS', 'S3', 'EventBridge', 'SNS', 'SES', 'GraphQL', 'Snowflake'],
    views: [
      { id: 'pipeline', label: 'Pipeline', type: 'flow', flow: iqmFlow },
      { id: 'states', label: 'State machine', type: 'states', flow: iqmStates },
    ],
  },
  {
    id: 'cdc',
    org: 'Open source',
    role: 'Personal project',
    title: 'Salesforce → ERP Account CDC Sync',
    description:
      'Real-time, event-driven MuleSoft integration that listens to Salesforce AccountChangeEvent CDC events and keeps ERPNext Customer records in sync automatically: no polling, no manual trigger. Handles CREATE, UPDATE, and DELETE change types across Experience, Process, and System layers.',
    outcome:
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
      { id: 'flow', label: 'Event flow', type: 'flow', flow: cdcFlow },
      { id: 'diagram', label: 'Architecture', type: 'image', src: '/cdc-architecture-diagram.png', alt: 'Salesforce to MuleSoft ERP Account CDC sync architecture diagram' },
      {
        id: 'admin',
        label: 'Admin API',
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
  {
    id: 'account-sync',
    org: 'Open source',
    role: 'Personal project',
    title: 'Salesforce → ERP Account Sync API',
    description:
      'Production-style MuleSoft integration that syncs Salesforce Account data to ERPNext using a 3-layer architecture (Experience, Process, System). MuleSoft retrieves the full Account via SOQL, upserts the Customer in ERPNext using custom_salesforce_id as the match key, and writes the sync status back to Salesforce.',
    outcome:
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
      { id: 'flow', label: 'API layers', type: 'flow', flow: accountSyncFlow },
      { id: 'diagram', label: 'Architecture', type: 'image', src: '/sync-architecture-diagram.png', alt: 'Salesforce to ERPNext MuleSoft sync architecture diagram' },
      {
        id: 'api',
        label: 'API contract',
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
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'approach', label: 'Approach', nav: false },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
