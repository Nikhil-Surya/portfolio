export const profile = {
  name: 'Nikhil Suryawanshi',
  role: 'Data Engineer',
  location: 'San Francisco, CA',
  email: 'nikhilwanshi@gmail.com',
  github: 'https://github.com/Nikhil-Surya',
  linkedin: 'https://www.linkedin.com/in/nikhilsuryawanshi',
  resume: 'assets/Resume_Nikhil_Suryawanshi.pdf',
  rotating: ['billing pipelines', 'reconciliations', 'data quality checks', 'RAG pipelines', 'dashboards people trust'],
};

export type Kpi = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  detail: string;
  accent: string; // hex
};

export const heroKpis: Kpi[] = [
  { value: 2.9, prefix: '$', suffix: 'M', decimals: 1, label: 'recouped annually', detail: 'Correcting missing and incorrect burden rates at PG&E', accent: '#34d399' },
  { value: 64, label: 'projects automated', detail: 'Custom invoicing & billing automations, each tailored to the client', accent: '#a78bfa' },
  { value: 80, suffix: '%', label: 'less reconciliation time', detail: 'Cleared a 5-6 month backlog and automated monthly accruals', accent: '#60a5fa' },
  { value: 3, suffix: '+', label: 'years in data', detail: 'Across utilities, manufacturing, nonprofit and consulting', accent: '#fbbf24' },
];

export const impactKpis: Kpi[] = [
  { value: 700, prefix: '$', suffix: 'M', label: 'initiative tracked', detail: 'Coherent cost-saving program, 7 Power BI dashboards', accent: '#f97316' },
  { value: 150, prefix: '$', suffix: 'M', label: 'reallocation informed', detail: 'Post-acquisition ERP analysis for the C-Suite', accent: '#f472b6' },
  { value: 15, suffix: ' min', label: 'weekly review (was 4 hrs)', detail: 'Automated bill-rate & timesheet discrepancy checks', accent: '#22d3ee' },
  { value: 60, suffix: '%+', label: 'faster volunteer matching', detail: 'Llama RAG pipeline at Saayam for All', accent: '#a3e635' },
  { value: 25, suffix: '%', label: 'data accuracy gain', detail: 'Governance across 10+ stakeholder teams', accent: '#c084fc' },
  { value: 35, suffix: '%', label: 'lower query latency', detail: 'SAP views on 5M+ transactional records', accent: '#38bdf8' },
];

/** Azure SQL delivery system, in progress at PG&E. Drives both the hero diagram and the experience card. */
export const deliverySystem: { id: string; kind: 'source' | 'output'; label: string; area: string; outcome: string }[] = [
  { id: 'billing', kind: 'source', label: 'Billing & eRecruit', area: 'Billing and eRecruit data', outcome: 'Files shared and loaded weekly, so discrepancies are caught early and deliverables go out on time' },
  { id: 'trackers', kind: 'source', label: 'Project trackers', area: 'Project trackers', outcome: 'One permanent, central record across all projects, with full history retained and trends tracked' },
  { id: 'invoicing', kind: 'source', label: 'Invoicing system', area: 'Invoicing system', outcome: 'Live invoice status, including rejections, pulled directly from the source of truth with no manual work' },
  { id: 'airtable', kind: 'source', label: 'Airtable & safety', area: 'Airtable and field safety tracker', outcome: 'Stay as they are and feed the database' },
  { id: 'bi', kind: 'output', label: 'Weekly Power BI', area: 'Weekly reporting and Power BI', outcome: 'Run directly from SQL, a stable source' },
  { id: 'deliverables', kind: 'output', label: 'Deliverables', area: 'Invoicing deliverables, rosters, headcount', outcome: 'Automated from one set of SQL data' },
  { id: 'audit', kind: 'output', label: 'Audit trail', area: 'Audit', outcome: 'Source, load date and changes tracked, with discrepancies flagged' },
];

export type Experience = {
  company: string;
  short: string;
  role: string;
  period: string;
  location: string;
  logo?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  impact: string;
  current?: boolean;
  showDeliverySystem?: boolean;
  earlier?: boolean;
};

export const experiences: Experience[] = [
  {
    company: 'PG&E via Insight Global',
    short: 'PG&E',
    role: 'Data Engineer',
    period: 'Jun 2026 - Present',
    location: 'San Ramon, CA',
    current: true,
    showDeliverySystem: true,
    summary: 'I own invoicing, billing and revenue-reconciliation automation, so project financials tie out and finance teams can trust the numbers.',
    highlights: [
      'Currently implementing an Azure SQL database as the central delivery system, bringing billing, eRecruit, project tracker, invoicing, Airtable and field safety data into one source for reporting, deliverables and audit.',
      'Built and deployed custom invoicing and billing automations across 64 active projects, each tailored to the client.',
      'Cleared a 5-6 month backlog and automated monthly accruals, cutting reconciliation time 80%.',
      'Recouped ~$2.9M annually by reconciling missing and incorrect consultant and account burden rates.',
      'Automated weekly integrity checks on bill rates and timesheet hours before payday and invoicing, taking review from 4 hours to 15 minutes.',
      'Led 3 interns to automate Taulia invoice tracking with Power Automate RPA: live status, deadline monitoring, real-time rejection alerts.',
      'Built weekly reporting on financials, budget burndown and headcount utilization that flags margin-squeezing overtime and doubletime.',
    ],
    stack: ['Azure SQL', 'SQL', 'Python', 'Excel / Power Query', 'Power Automate', 'Power BI'],
    impact: '~$2.9M recouped / yr · 80% faster reconciliation · 4 hrs → 15 min',
  },
  {
    company: 'Saayam for All',
    short: 'Saayam',
    role: 'Data Scientist Volunteer',
    period: 'Jul 2025 - Jun 2026',
    location: 'San Jose, CA',
    summary: 'I built AI and analytics tooling for a volunteer nonprofit: matching volunteers to projects and showing where requests get stuck.',
    highlights: [
      'Designed a Llama RAG pipeline that matches volunteers to projects from profiles, project descriptions and resource needs, replacing manual meetings.',
      'Cut allocation cycle time 60%+ and improved project delivery rate 20%.',
      'Built dashboards on 10K+ request records (MySQL/PostgreSQL) joined with historical AWS S3 data to track resolution-time trends by region.',
      'Shipped an LLM-powered search layer with automated weekly S3 refreshes, standardizing volunteer and project data.',
    ],
    stack: ['Python', 'Llama', 'RAG', 'PostgreSQL', 'AWS S3'],
    impact: '60%+ faster allocation · +20% delivery rate · 10K+ records',
  },
  {
    company: 'Coherent Corp',
    short: 'Coherent',
    role: 'Data Analyst Intern',
    period: 'Jan 2024 - May 2024',
    location: 'Saxonburg, PA',
    logo: 'Coherent-white-bg.png',
    summary: 'Financial and operational analytics inside a Fortune 1000 manufacturer during a post-acquisition cost-saving push.',
    highlights: [
      'Informed a $150M cost-saving reallocation by analyzing post-acquisition ERP data (EPS, revenue, COGS; GAAP/non-GAAP) for the C-Suite.',
      'Designed seven sector-specific Power BI dashboards tracking a $700M initiative, exposing the three biggest causes of budget overruns.',
      'Improved data accuracy 25% across 10+ teams with governance in Amplify: role-based access, anomaly detection and data hygiene.',
    ],
    stack: ['SQL', 'Python', 'Excel', 'Power BI', 'ERP'],
    impact: '$150M reallocation · $700M initiative · +25% accuracy',
  },
  {
    company: 'SankalpSoft Solutions',
    short: 'SankalpSoft',
    role: 'Data Analyst',
    period: 'May 2021 - Jun 2022',
    location: 'Nashik, India',
    logo: 'sankalpsoft-white-bg.png',
    summary: 'I built the data layer and dashboards behind reporting for 20+ retail and operations clients.',
    highlights: [
      'Built SAP views and schemas on 5M+ transactional records, cutting retrieval latency 35% and reporting turnaround 15%.',
      'Designed and maintained SQL-driven AWS QuickSight dashboards for 20+ clients, giving executives real-time KPI visibility.',
    ],
    stack: ['SAP', 'SQL', 'AWS QuickSight', 'Data Modeling'],
    impact: '-35% latency · 20+ clients · 5M+ records',
  },
  {
    company: 'Rochester Institute of Technology',
    short: 'RIT',
    role: 'Graduate Teaching Assistant',
    period: 'Jan 2025 - May 2025',
    location: 'Rochester, NY',
    logo: 'RIT_logo.jpg',
    earlier: true,
    summary: 'TA for ISTE 612: Information Retrieval & Text Mining, covering grading, lab sessions and project mentoring.',
    highlights: [
      'Led labs on vector space models, kNN classification, LDA topic modeling and core NLP techniques.',
      'Gave rubric-aligned feedback on text classification and topic modeling assignments.',
      'Mentored student teams building semester-long IR systems in Python.',
    ],
    stack: ['Python', 'scikit-learn', 'NLTK', 'Pandas'],
    impact: 'Hands-on NLP mentorship for graduate students',
  },
  {
    company: 'Rochester Institute of Technology',
    short: 'RIT',
    role: 'Lead Teaching Assistant',
    period: 'Aug 2023 - Dec 2023',
    location: 'Rochester, NY',
    logo: 'RIT_logo.jpg',
    earlier: true,
    summary: 'Lead TA for SWEN 101: Software Engineering Freshmen Seminar.',
    highlights: [
      'Led a team of 3 TAs coordinating grading and lab help across sections.',
      'Managed project and midterm assessments for fair, consistent evaluation.',
    ],
    stack: ['Git', 'Python', 'Canvas LMS'],
    impact: 'Consistent grading across course deliverables',
  },
  {
    company: 'MASS Technologies',
    short: 'MASS',
    role: 'Data Analyst Intern',
    period: 'Jul 2021 - Oct 2021',
    location: 'Pune, India',
    logo: 'Mass-white-bg.png',
    earlier: true,
    summary: 'I built an ML university recommender with optimized ETL and a Flask web interface.',
    highlights: [
      'Built a KNN / decision-tree recommender that reduced user selection time 20%; feature weighting added 8% accuracy.',
      'Optimized ETL with batching, parallelism and caching, cutting query time 11%.',
    ],
    stack: ['Python', 'scikit-learn', 'Flask', 'REST APIs'],
    impact: '-20% decision time · +8% accuracy',
  },
];

export type ProjectCategory = 'Data Engineering' | 'Analytics' | 'AI / ML';

export type Project = {
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  tech: string[];
  metrics: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  emoji: string;
};

export const projects: Project[] = [
  {
    title: 'Automated Data Warehousing with Airflow & dbt',
    tagline: 'Orchestrated ELT from 20+ sources into Snowflake',
    description: 'Airflow orchestrates an ELT workflow that loads 20+ datasets into Snowflake, with dbt handling the transformation layer. Power BI dashboards sit on top of the modeled data, replacing hand-built reports.',
    category: 'Data Engineering',
    tech: ['Airflow', 'dbt', 'Snowflake', 'Power BI'],
    metrics: ['20+ datasets', '70% less manual reporting', 'Orchestrated ELT'],
    featured: true,
    emoji: '🏗️',
  },
  {
    title: 'Streaming Data Pipeline for Real-Time Analytics',
    tagline: '500K+ daily transactions, minutes not days',
    description: 'A real-time ingestion pipeline built on Kafka, Spark Streaming and AWS Kinesis that processes 500K+ daily transactions into Redshift. Operational dashboards went from a 24-hour reporting lag to under 5 minutes.',
    category: 'Data Engineering',
    tech: ['Kafka', 'Spark Streaming', 'AWS Kinesis', 'Redshift'],
    metrics: ['500K+ txns / day', '24 hrs → <5 min lag', 'Real-time dashboards'],
    featured: true,
    emoji: '⚡',
  },
  {
    title: 'SmartQuery AI: Talk to Your Data',
    tagline: 'LangChain + RAG assistant over enterprise data (Coherent)',
    description: 'A conversational analytics assistant built at Coherent Corp. Users ask questions in plain English; a LangChain/RAG layer retrieves the right context and writes the SQL. It automates data cleaning, trend detection and insight filtering.',
    category: 'AI / ML',
    tech: ['Python', 'SQL', 'LangChain', 'RAG'],
    metrics: ['60% less data prep', '3x faster insights', 'Natural-language SQL'],
    featured: true,
    emoji: '🤖',
  },
  {
    title: 'Customer Lifetime Value Prediction',
    tagline: 'Segmentation + LTV modeling on 250K+ records',
    description: 'An ETL pipeline loads 250K+ policy, behavioral and transactional records into Snowflake. Segmentation and LTV models surface premium, claims and tenure patterns, and a Power BI layer supports risk-adjusted targeting.',
    category: 'Data Engineering',
    tech: ['Python', 'SQL', 'Snowflake', 'Power BI'],
    metrics: ['250K+ records', '+18% retention targeting', 'Snowflake ETL'],
    github: 'https://github.com/Nikhil-Surya/Customer-Lifetime-Value-Prediction-',
    emoji: '💎',
  },
  {
    title: 'Grocery Inflation Tracker',
    tagline: 'Serverless AWS pipeline tracking 100+ SKUs',
    description: 'A cloud-native pipeline that ingests daily prices from 5 retailers into S3, catalogs and transforms them with Glue, and queries them with Athena. CPI-style QuickSight dashboards track price volatility.',
    category: 'Data Engineering',
    tech: ['Python', 'AWS S3', 'Glue', 'Athena', 'QuickSight'],
    metrics: ['100+ SKUs, 5 retailers', '10+ hrs / month saved', 'Serverless ETL'],
    github: 'https://github.com/Nikhil-Surya/Grocery-Inflation-Tracker',
    emoji: '🛒',
  },
  {
    title: 'YouTrendify: YouTube Insights Engine',
    tagline: 'Predictive models on 100K+ YouTube records',
    description: 'Collects trending-video data through the YouTube Data API into MySQL, adds NLP features (keywords, sentiment) and trains regression models to explain subscriber growth. Results are explored in Looker and Plotly Dash.',
    category: 'AI / ML',
    tech: ['Python', 'MySQL', 'Looker', 'scikit-learn'],
    metrics: ['89.8% R²', '100K+ records, 28 features', '20+ countries'],
    github: 'https://github.com/Nikhil-Surya/YouTrendify',
    emoji: '📈',
  },
  {
    title: "Analyzing LLMs' Political Stances",
    tagline: 'MS capstone on bias and sycophancy in LLMs',
    description: 'A multi-layered framework (stance classification, lexical fingerprinting and identity-framed prompts) for measuring partisan lean and sycophancy in GPT-3.5, GPT-4o, Llama 2/3, Mistral and Gemma 2.',
    category: 'AI / ML',
    tech: ['Python', 'Transformers', 'Prompt Engineering', 'NLP'],
    metrics: ['6 LLMs evaluated', '90+ prompts', '3 novel methods'],
    github: 'https://github.com/Nikhil-Surya/Capstone_Project',
    emoji: '🧠',
  },
  {
    title: 'Portfolio Optimization & Risk Analysis',
    tagline: 'MPT, HRP and CVaR with 10K Monte Carlo runs',
    description: 'Pipelines ingest 5+ years of market data to optimize portfolios with Modern Portfolio Theory, Hierarchical Risk Parity and CVaR, validated through walk-forward backtesting. Results are served in Streamlit and Power BI.',
    category: 'Analytics',
    tech: ['Python', 'SQL', 'Postgres', 'Streamlit', 'Power BI'],
    metrics: ['20% risk reduction', '10,000+ simulations', 'Walk-forward backtests'],
    github: 'https://github.com/Nikhil-Surya/Portfolio-Optimization',
    demo: 'https://blackscholepricingmodel.streamlit.app/',
    emoji: '📊',
  },
  {
    title: 'Inventory & Merchandise Analysis',
    tagline: 'Stock efficiency and supplier performance KPIs',
    description: 'SQL-automated ad-hoc reporting and Power BI dashboards that monitor sell-through and margin, showing where stockouts and supply-chain delays were coming from.',
    category: 'Analytics',
    tech: ['Python', 'SQL', 'Power BI', 'Excel'],
    metrics: ['15% fewer stockouts', 'Automated SQL reporting', 'Live KPI dashboards'],
    github: 'https://github.com/Nikhil-Surya/Inventory-and-Supply-Chain-Analysis',
    emoji: '📦',
  },
  {
    title: 'ML for Code Quality Prediction',
    tagline: 'Predicting quality shifts across 54 Java repos',
    description: 'Supervised and unsupervised models on static software metrics and commit-message intent, predicting code-quality evolution across 54 open-source Java projects.',
    category: 'AI / ML',
    tech: ['Python', 'Java', 'NLP', 'scikit-learn'],
    metrics: ['+15% accuracy', '54 repositories', 'Commit-intent NLP'],
    github: 'https://github.com/Nikhil-Surya/Study-of-Static-Metric-Value',
    emoji: '🧪',
  },
  {
    title: 'VAST Challenge 2016: GAStech Operations',
    tagline: 'Visual analytics of building and security anomalies',
    description: 'Proximity-card and sensor data analyzed in Python, Tableau and QGIS, surfacing after-hours entries, HVAC misconfigurations and CO2/Hazium spikes tied to personnel movement.',
    category: 'Analytics',
    tech: ['Python', 'Tableau', 'QGIS'],
    metrics: ['8 behavioral anomalies', '3 floors analyzed', '2 sensor anomalies'],
    github: 'https://github.com/Nikhil-Surya/GASTech_Analysis',
    emoji: '🛰️',
  },
  {
    title: 'Sales Performance Dashboard',
    tagline: 'Excel wrangling + Power BI storytelling',
    description: 'Multi-store transaction data cleaned in Excel and modeled with DAX in Power BI, with regional breakdowns and category drill-downs for forecasting and inventory planning.',
    category: 'Analytics',
    tech: ['Excel', 'Power BI', 'DAX'],
    metrics: ['30% faster reporting', 'Multi-region views', 'Category KPIs'],
    github: 'https://github.com/Nikhil-Surya/Sales-Performance-Analysis',
    emoji: '💹',
  },
];

export const skillGroups: { name: string; color: string; items: { name: string; level: number }[] }[] = [
  { name: 'Data Engineering', color: '#34d399', items: [
    { name: 'SQL', level: 95 }, { name: 'Python', level: 90 }, { name: 'dbt', level: 82 }, { name: 'Airflow', level: 82 },
    { name: 'ETL / ELT', level: 90 }, { name: 'Data Modeling', level: 86 }, { name: 'Data Quality & Reconciliation', level: 93 },
  ] },
  { name: 'Cloud & Warehousing', color: '#60a5fa', items: [
    { name: 'AWS (S3, Glue, Athena, Redshift)', level: 85 }, { name: 'Snowflake', level: 85 }, { name: 'Kafka / Spark Streaming', level: 72 }, { name: 'Star / Snowflake Schema', level: 85 },
  ] },
  { name: 'Automation & BI', color: '#a78bfa', items: [
    { name: 'Power BI (DAX)', level: 93 }, { name: 'Power Automate (RPA)', level: 88 }, { name: 'Excel (Power Query, Macros)', level: 93 }, { name: 'Tableau', level: 88 }, { name: 'Looker / QuickSight', level: 84 },
  ] },
  { name: 'Finance Data', color: '#fbbf24', items: [
    { name: 'Invoicing & Billing', level: 92 }, { name: 'Accruals', level: 88 }, { name: 'Budget Burndown', level: 88 }, { name: 'Discrepancy Detection', level: 92 },
  ] },
  { name: 'AI / ML', color: '#f472b6', items: [
    { name: 'GenAI / RAG (LangChain, Llama)', level: 85 }, { name: 'scikit-learn', level: 82 }, { name: 'Statistics & A/B Testing', level: 84 }, { name: 'R', level: 78 },
  ] },
];

export const education = [
  { school: 'Rochester Institute of Technology', degree: 'MS in Data Science', period: '2022 - 2025', gpa: '3.77 / 4', logo: 'RIT_logo.jpg' },
  { school: 'Bharati Vidyapeeth College of Engineering', degree: 'B.Eng. in Computer Engineering', period: '2018 - 2022', gpa: '8.54 / 10' },
];

export const funFacts = [
  '☕ Runs on coffee, spicy food and scatter plots',
  '🧮 Happiest when a 4-hour manual check becomes a 15-minute automated one',
  '🧭 India → Rochester → San Francisco',
  '🥾 Weekend hiker, weekday pipeline debugger',
];
