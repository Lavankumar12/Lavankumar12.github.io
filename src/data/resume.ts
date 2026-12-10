export interface SkillNode {
  name: string;
  level: number;
  tag: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'amber' | 'cyan' | 'blue' | 'coral';
  skills: SkillNode[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  tech: string[];
  metrics: { label: string; value: string }[];
  accent: 'amber' | 'cyan' | 'blue' | 'coral';
  demoType: 'gcp-novaretail' | 'mediscrape' | 'fetal' | 'census';
}

export interface TimelineEntry {
  id: string;
  period: string;
  shortPeriod: string;
  role: string;
  organization: string;
  shortOrg: string;
  subOrg?: string;
  type: 'work' | 'internship';
  bullets: string[];
  tags: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  credential?: string;
}

export const PROFILE = {
  name: 'Lavan Kumar Adduri',
  monogram: 'LK',
  roleHeadline: 'Data Science & Cloud Data Engineer',
  location: 'Hyderabad, Telangana',
  email: 'lavanadduri12@gmail.com',
  web3formsKey: '',
  phone: '7386711211',
  phoneFormatted: '+91 73867 11211',
  linkedinUrl:
    'https://www.linkedin.com/search/results/all/?keywords=Lavan%20Kumar%20Adduri',
  githubUrl: 'https://github.com/Lavankumar12',
  objective:
    'Computer Science graduate specializing in Data Science (CGPA: 8.93), combining enterprise software training at Cognizant (JP Morgan & Chase) with hands-on Google Cloud data engineering, Machine Learning, and Power BI analytics.',
  stats: [
    { label: 'B.Tech CSE (Data Science) CGPA', display: '8.93' },
    { label: 'Cloud, AI & Data Certifications', display: '6+' },
    { label: 'Industry & Research Roles', display: '4' },
    { label: 'IEEE VCE Branch Chairperson', display: '2025' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cloud',
    title: 'GCP & Cloud Data',
    subtitle: 'Managed cloud storage, batch/streaming ETL, and warehousing.',
    accent: 'blue',
    skills: [
      { name: 'Google Cloud Platform (GCP)', level: 91, tag: 'GCS, BigQuery, IAM' },
      { name: 'Cloud Dataflow & Pub/Sub', level: 88, tag: 'Batch & Streaming ETL' },
      { name: 'Amazon Web Services (AWS)', level: 84, tag: 'Cloud Foundations' },
    ],
  },
  {
    id: 'programming-ml',
    title: 'Programming & ML',
    subtitle: 'Core algorithmic logic, SQL transformations, and predictive models.',
    accent: 'cyan',
    skills: [
      { name: 'Python', level: 94, tag: 'Primary Language' },
      { name: 'SQL (BigQuery & ANSI)', level: 92, tag: 'Views, MV, Windowing' },
      { name: 'Machine Learning', level: 88, tag: 'Classification & Tuning' },
    ],
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    subtitle: 'High-volume data wrangling, vectorization, and Spark pipelines.',
    accent: 'amber',
    skills: [
      { name: 'Pandas & NumPy', level: 92, tag: 'DataFrames & ETL' },
      { name: 'PySpark', level: 84, tag: 'Distributed Processing' },
      { name: 'Matplotlib', level: 87, tag: 'Statistical Plotting' },
    ],
  },
  {
    id: 'visualization',
    title: 'Visualization & BI',
    subtitle: 'Interactive executive dashboards, KPIs, and reporting layers.',
    accent: 'coral',
    skills: [
      { name: 'Power BI Desktop & Service', level: 92, tag: 'DAX & Workspaces' },
      { name: 'Dashboard Development', level: 90, tag: 'KPI Systems' },
      { name: 'Excel & Google Sheets', level: 89, tag: 'Data Audits & Pivots' },
    ],
  },
  {
    id: 'data-eng',
    title: 'Data Engineering Tools',
    subtitle: 'Lakehouse notebooks, Apache Beam, and collaborative ML.',
    accent: 'blue',
    skills: [
      { name: 'Databricks', level: 86, tag: 'Associate Data Engineer' },
      { name: 'Apache Beam & JS UDFs', level: 85, tag: 'Dataflow Transforms' },
      { name: 'Google Colab', level: 92, tag: 'ML Prototyping' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gcp-novaretail',
    index: '01',
    title: 'NovaRetail GCP Data Platform',
    subtitle: 'Batch & Real-Time Streaming Analytics Engine on Google Cloud',
    category: 'GCP CAPSTONE · DATA ENGINEERING',
    description:
      'End-to-end cloud data engineering solution unifying historical batch ETL and real-time event streaming on GCP using Cloud Storage, Pub/Sub, Dataflow (Apache Beam), and BigQuery with materialized views.',
    highlights: [
      'Configured GCS buckets (novasales-lavan & lavan-sales-bucket) in asia-south1 with Object Versioning and 30/45-day Lifecycle rules.',
      'Built Dataflow batch pipelines (nova-job-lavan & lavan-sales-job) using bq_schema.json and transform.js UDFs into BigQuery.',
      'Engineered real-time Pub/Sub (lavan-topic) → Streaming Dataflow (Exactly-once, WriteFailedRecords) → BigQuery streaming_sales.',
      'Built deduplicated tables, LEFT JOIN views (product_sales_report), and materialized views (product_sales_summary_mv).',
    ],
    tech: ['GCP', 'BigQuery', 'Dataflow', 'Pub/Sub', 'Cloud Storage', 'Apache Beam'],
    metrics: [
      { label: 'Pipelines', value: 'Batch + Stream' },
      { label: 'Warehouse', value: 'BigQuery MV' },
      { label: 'Region', value: 'asia-south1' },
    ],
    accent: 'blue',
    demoType: 'gcp-novaretail',
  },
  {
    id: 'mediscrape',
    index: '02',
    title: 'MediScrape',
    subtitle: 'Disease Symptom Extractor & Intelligence Engine',
    category: 'PYTHON · WEB SCRAPING · ANALYTICS',
    description:
      'Automated biomedical extraction pipeline built with BeautifulSoup and Pandas to harvest, clean, and index Wikipedia symptom taxonomies into an instant symptom-to-disease search interface.',
    highlights: [
      'Built a BeautifulSoup-based scraper to extract disease names and symptom clusters from Wikipedia.',
      'Structured and cleaned raw clinical text using Pandas for rapid retrieval and normalization.',
      'Added multi-symptom disease search and visualized category-wise symptom frequency distributions.',
    ],
    tech: ['Python', 'BeautifulSoup', 'Pandas', 'Matplotlib'],
    metrics: [
      { label: 'Pipeline', value: 'Automated ETL' },
      { label: 'Search', value: 'Multi-Symptom' },
      { label: 'Visuals', value: 'Freq. Charts' },
    ],
    accent: 'amber',
    demoType: 'mediscrape',
  },
  {
    id: 'fetal-health',
    index: '03',
    title: 'Fetal Health Prediction',
    subtitle: 'Clinical ML Classifier on Cardiotocography (CTG) Signals',
    category: 'MACHINE LEARNING · HEALTHCARE AI',
    description:
      'Supervised multi-class classification system analyzing Cardiotocography (CTG) fetal heart rate and uterine contraction features to classify risk across Normal, Suspect, and Pathological states.',
    highlights: [
      'Built multi-class classification models on the CTG dataset to categorize fetal health conditions.',
      'Executed Exploratory Data Analysis (EDA), data cleaning, and domain feature engineering.',
      'Optimized model accuracy through hyperparameter tuning, cross-validation, and trend visualizations.',
    ],
    tech: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib'],
    metrics: [
      { label: 'Classes', value: '3 Risk Tiers' },
      { label: 'Tuning', value: 'Grid + CV' },
      { label: 'Domain', value: 'CTG Telemetry' },
    ],
    accent: 'cyan',
    demoType: 'fetal',
  },
  {
    id: 'census-2011',
    index: '04',
    title: 'Census 2011 Power BI Suite',
    subtitle: 'Interactive Demographic Intelligence Dashboard',
    category: 'POWER BI · DATA VISUALIZATION',
    description:
      'Executive Power BI analytical workspace transforming Census 2011 demographic records into an interactive regional disparity explorer across population, literacy rate, employment status, and gender ratio.',
    highlights: [
      'Cleaned and structured Census 2011 demographic datasets for multi-dimensional KPI reporting.',
      'Designed interactive slicers, charts, and regional disparity KPIs in Power BI Desktop.',
      'Published collaborative dashboards directly to Power BI Workspace for seamless sharing.',
    ],
    tech: ['Power BI Desktop', 'Power BI Workspace', 'DAX', 'KPI Design'],
    metrics: [
      { label: 'Metrics', value: '4 Core KPIs' },
      { label: 'Publish', value: 'PBI Workspace' },
      { label: 'Controls', value: 'Dynamic Slicers' },
    ],
    accent: 'coral',
    demoType: 'census',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'cognizant',
    period: 'Feb 2026 – Present',
    shortPeriod: 'Feb 2026',
    role: 'Programmer Analyst Trainee',
    organization: 'Cognizant Technology Solutions',
    shortOrg: 'Cognizant',
    subOrg: 'JP Morgan & Chase — Cognizant',
    type: 'work',
    bullets: [
      'Undergoing enterprise training in software development, programming concepts, databases, and enterprise technologies.',
      'Collaborating with engineering teams on project workflows, SDLC practices, and analytical problem-solving.',
    ],
    tags: ['Enterprise Tech', 'Databases', 'JP Morgan & Chase'],
  },
  {
    id: 'tema',
    period: 'Dec 2025 – Jan 2026',
    shortPeriod: 'Dec 2025',
    role: 'Associate Software Engineer Trainee',
    organization: 'Tema Business Systems',
    shortOrg: 'Tema Systems',
    type: 'work',
    bullets: [
      'Performed rigorous data validation and quality checks to ensure data accuracy.',
      'Analyzed large datasets using SQL and Excel to surface actionable business insights.',
    ],
    tags: ['SQL', 'Excel', 'Data Validation'],
  },
  {
    id: 'msme-citd',
    period: 'Jan 2025 – Mar 2025',
    shortPeriod: 'Jan 2025',
    role: 'Academic Project Intern',
    organization: 'MSME - Central Institute of Tool Design (CITD)',
    shortOrg: 'MSME – CITD',
    type: 'internship',
    bullets: [
      'Worked on applied academic research, structured data collection, analysis, and technical documentation.',
      'Collaborated with mentors to develop practical solutions for project objectives.',
    ],
    tags: ['Research', 'Data Analysis', 'Documentation'],
  },
  {
    id: 'shree-diviza',
    period: 'Apr 2023 – Jul 2023',
    shortPeriod: 'Apr 2023',
    role: 'Web Development Intern',
    organization: 'Shree Diviza Tech',
    shortOrg: 'Shree Diviza',
    type: 'internship',
    bullets: [
      'Assisted in front-end website development, maintenance, UX improvements, testing, and debugging.',
    ],
    tags: ['Frontend UI', 'UX', 'Testing'],
  },
];

export const EDUCATION = {
  degree: 'B.Tech — CSE (Data Science)',
  institution: 'Vaagdevi College of Engineering',
  graduation: '2025',
  cgpa: '8.93',
};

export const CERTIFICATIONS: CertificationItem[] = [
  { name: 'Databricks Associate Data Engineer', issuer: 'Databricks' },
  { name: 'AWS Cloud Foundations', issuer: 'Amazon Web Services' },
  { name: 'Claude Certified Associate – Foundations', issuer: 'Anthropic' },
  { name: 'GitHub Copilot', issuer: 'Microsoft', credential: '034E50-A1DDJ0' },
  { name: 'Python (Verified Skill)', issuer: 'HackerRank' },
  { name: 'SQL (Verified Skill)', issuer: 'HackerRank' },
];

export const ACHIEVEMENTS = [
  {
    title: 'Richard E. Merwin Scholar',
    org: 'IEEE Computer Society',
    year: 'HONOR',
    description:
      'International IEEE CS scholarship recognizing academic excellence and chapter leadership.',
  },
  {
    title: 'Chairperson, IEEE VCE Student Branch',
    org: 'Vaagdevi College of Engineering',
    year: '2025',
    description:
      'Led technical workshops, seminars, and student engineering initiatives.',
  },
];
