export type DoorCategoryKey =
  | 'AI Engineering'
  | 'Data Science'
  | 'Software Development'
  | 'Data Analytics';

export interface ProjectDoor {
  key: DoorCategoryKey;
  title: string;
  subtitle: string;
  accentColor: string;
  glowColor: string;
  materialTone: string;
  glyph: string;
}

export interface WorkflowNode {
  id: string;
  label: string;
  detail: string;
  verifiedModule?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  date: string;
  categories: DoorCategoryKey[];
  primaryCategory: DoorCategoryKey;
  accentColor: string;
  thumbnailWebp: string;
  thumbnailFallback: string;
  previewWebp: string;
  description: string;
  problemStatement: string;
  proposedSolution: string;
  technologies: string[];
  features: string[];
  conceptualWorkflow: WorkflowNode[];
  architectureNote: string;
  coverArtNote?: string;
  githubUrl: string;
  demoUrl?: string;
}

export const PROJECT_DOORS: ProjectDoor[] = [
  {
    key: 'AI Engineering',
    title: 'AI Engineering',
    subtitle: 'LLM agents, NLP classifiers & intelligent pipelines',
    accentColor: '#19CFA1',
    glowColor: 'rgba(25, 207, 161, 0.35)',
    materialTone: '#112529',
    glyph: 'AI',
  },
  {
    key: 'Data Science',
    title: 'Data Science',
    subtitle: 'Exploratory analysis, preprocessing & predictive modelling',
    accentColor: '#5D8BFF',
    glowColor: 'rgba(93, 139, 255, 0.35)',
    materialTone: '#131E36',
    glyph: '∑',
  },
  {
    key: 'Software Development',
    title: 'Software Development',
    subtitle: 'FastAPI services, Streamlit interfaces & database workflows',
    accentColor: '#D7B77D',
    glowColor: 'rgba(215, 183, 125, 0.35)',
    materialTone: '#251F16',
    glyph: '{ }',
  },
  {
    key: 'Data Analytics',
    title: 'Data Analytics',
    subtitle: 'Executive KPI dashboards, DAX & visual reporting',
    accentColor: '#F472B6',
    glowColor: 'rgba(244, 114, 182, 0.35)',
    materialTone: '#261527',
    glyph: '↗',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-data-cleaning',
    title: 'AI Agent for Data Cleaning and Preprocessing',
    shortTitle: 'AI Data Cleaning Agent',
    date: 'December 2026',
    categories: ['AI Engineering', 'Data Science', 'Software Development', 'Data Analytics'],
    primaryCategory: 'AI Engineering',
    accentColor: '#19CFA1',
    thumbnailWebp: '/assets/projects/ai-data-cleaning.webp',
    thumbnailFallback: '/assets/projects/ai-data-cleaning.jpg',
    previewWebp: '/assets/projects/previews/ai-data-cleaning.webp',
    description:
      'An AI-powered data preprocessing application that automates dataset cleaning and provides intelligent cleaning recommendations.',
    problemStatement:
      'Raw CSV, Excel, database, and API datasets frequently contain missing values, duplicate records, and inconsistent numeric types that slow down downstream analytics and modelling.',
    proposedSolution:
      'Built a modular Python prototype pairing deterministic Pandas/NumPy cleaning rules behind FastAPI endpoints with optional LangGraph/OpenAI guidance inside an interactive Streamlit dashboard.',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'LangChain',
      'LangGraph',
      'OpenAI',
      'FastAPI',
      'PostgreSQL',
      'Streamlit',
    ],
    features: [
      'Multi-source data ingestion (CSV/XLSX upload, PostgreSQL queries, configured REST APIs)',
      'Numeric missing-value imputation and duplicate removal',
      'Data type conversion',
      'Optional AI-assisted cleaning recommendations from aggregate statistics',
      'Interactive Streamlit dashboard with quality previews',
      'Processed CSV/XLSX dataset export',
    ],
    conceptualWorkflow: [
      {
        id: 'ingest',
        label: 'Data Ingestion',
        detail: 'Upload CSV/XLSX, query PostgreSQL, or fetch configured REST API data.',
        verifiedModule: 'scripts/data_ingestions.py',
      },
      {
        id: 'preprocess',
        label: 'Data Preprocessing',
        detail: 'Apply rule-based Pandas cleaning, duplicate removal, and numeric imputation.',
        verifiedModule: 'scripts/data_cleaning.py · scripts/backend.py (FastAPI)',
      },
      {
        id: 'ai-advice',
        label: 'AI-Assisted Recommendations',
        detail: 'Generate optional LangGraph/OpenAI recommendations from aggregate stats.',
        verifiedModule: 'scripts/ai_agent.py',
      },
      {
        id: 'dashboard',
        label: 'Interactive Dashboard',
        detail: 'Inspect dataset quality previews and cleaning options in Streamlit.',
        verifiedModule: 'app/app.py',
      },
      {
        id: 'export',
        label: 'Processed Dataset Export',
        detail: 'Download cleaned datasets ready for downstream analysis.',
        verifiedModule: 'app/app.py',
      },
    ],
    architectureNote:
      'Distinction: The 5-step pipeline represents the end-to-end conceptual workflow; in the verified GitHub repository (AI_Data_Cleaning), it is implemented as a local prototype where Streamlit communicates with FastAPI endpoints, Pandas executes deterministic cleaning rules, and LangGraph/OpenAI provides optional advisory guidance without mutating records directly.',
    githubUrl: 'https://github.com/arijothiesh-r/AI_Data_Cleaning',
  },
  {
    id: 'ipl-match-analysis',
    title: 'IPL Match Analysis',
    shortTitle: 'IPL Match Analysis',
    date: 'August 2026',
    categories: ['Data Science', 'Data Analytics'],
    primaryCategory: 'Data Science',
    accentColor: '#5D8BFF',
    thumbnailWebp: '/assets/projects/ipl-match-analysis.webp',
    thumbnailFallback: '/assets/projects/ipl-match-analysis.jpg',
    previewWebp: '/assets/projects/previews/ipl-match-analysis.webp',
    description:
      'A Python-based exploratory data analysis project that examines historical IPL match data and identifies sports performance patterns and trends.',
    problemStatement:
      'Multi-season cricket datasets span diverse venues, teams, and match conditions, making raw tabular logs hard to interpret without structured exploratory analysis.',
    proposedSolution:
      'Cleaned historical IPL match records and performed structured exploratory data analysis in Jupyter Notebook to highlight team and match-level patterns.',
    technologies: ['Python', 'Exploratory Data Analysis', 'Data Preprocessing', 'Jupyter Notebook'],
    features: [
      'Historical IPL match data preprocessing and inspection',
      'Exploratory statistical summaries across seasons and teams',
      'Identification of sports performance patterns and trends',
      'Reproducible notebook analysis (Copy_of_IPL_Match (1).ipynb)',
    ],
    conceptualWorkflow: [
      {
        id: 'load',
        label: 'Historical Match Dataset',
        detail: 'Load multi-season IPL match records into Python.',
      },
      {
        id: 'clean',
        label: 'Data Preprocessing',
        detail: 'Handle missing fields, standardise columns, and prepare clean slices.',
      },
      {
        id: 'eda',
        label: 'Exploratory Data Analysis',
        detail: 'Analyse match patterns, team trends, and venue distributions.',
      },
      {
        id: 'insights',
        label: 'Notebook Insights',
        detail: 'Document findings inside Jupyter Notebook.',
        verifiedModule: 'Copy_of_IPL_Match (1).ipynb',
      },
    ],
    architectureNote:
      'Verified repository contents consist of the exploratory Jupyter Notebook (Copy_of_IPL_Match (1).ipynb) focused on Python-based data preprocessing and EDA.',
    coverArtNote:
      'Note: The prediction dashboard graphic is illustrative project cover art only; displayed win probabilities are visual design elements rather than validated model outputs from the repository.',
    githubUrl: 'https://github.com/arijothiesh-r/IPL-Match',
  },
  {
    id: 'email-spam-shield',
    title: 'Email Spam Classifier (Email Spam Shield)',
    shortTitle: 'Email Spam Shield',
    date: 'November 2025',
    categories: ['AI Engineering', 'Data Science', 'Software Development'],
    primaryCategory: 'AI Engineering',
    accentColor: '#D7B77D',
    thumbnailWebp: '/assets/projects/email-spam-shield.webp',
    thumbnailFallback: '/assets/projects/email-spam-shield.jpg',
    previewWebp: '/assets/projects/previews/email-spam-shield.webp',
    description:
      'A machine learning and natural language processing application that classifies legitimate and spam email messages.',
    problemStatement:
      'Unsolicited spam and promotional messages clutter inboxes and require reliable automated text filtering beyond brittle keyword rules.',
    proposedSolution:
      'Implemented an NLP preprocessing and TF-IDF feature extraction pipeline paired with Multinomial Naive Bayes and an interactive Streamlit prediction UI.',
    technologies: [
      'Python',
      'Scikit-learn',
      'NLTK',
      'Pandas',
      'NumPy',
      'TF-IDF',
      'Multinomial Naive Bayes',
      'Streamlit',
    ],
    features: [
      'Text preprocessing: lowercasing, tokenization, non-alphanumeric filtering, stopword removal, Porter stemming',
      'TF-IDF feature extraction (TfidfVectorizer with max_features=3000)',
      'Multinomial Naive Bayes model training (80/20 train-test split)',
      'Serialized model and vectorizer artifacts (model.pkl, vectorizer.pkl)',
      'Interactive Streamlit UI for live Spam / Not Spam (Ham) classification',
    ],
    conceptualWorkflow: [
      {
        id: 'text',
        label: 'Raw Message Input',
        detail: 'Accept email or SMS text from dataset or Streamlit user input.',
      },
      {
        id: 'nlp',
        label: 'NLP Preprocessing',
        detail: 'Tokenize, remove stopwords, and apply Porter stemming via NLTK.',
      },
      {
        id: 'tfidf',
        label: 'TF-IDF Feature Extraction',
        detail: 'Transform cleaned tokens into numerical vectors (max_features=3000).',
      },
      {
        id: 'nb',
        label: 'Multinomial Naive Bayes',
        detail: 'Classify message against trained probabilistic model.',
        verifiedModule: 'train.py · model.pkl · vectorizer.pkl',
      },
      {
        id: 'ui',
        label: 'Streamlit Prediction UI',
        detail: 'Display Spam or Not Spam (Ham) verdict interactively.',
        verifiedModule: 'app.py',
      },
    ],
    architectureNote:
      'Verified repository includes train.py, app.py, Email_Spam_Detection.ipynb, spam.csv, model.pkl, vectorizer.pkl, and Streamlit deployment configuration.',
    githubUrl: 'https://github.com/arijothiesh-r/Email-Spam-Detection',
  },
  {
    id: 'data-analysis-dashboard',
    title: 'Data Analysis Dashboard',
    shortTitle: 'Data Analysis Dashboard',
    date: 'February 2026',
    categories: ['Data Analytics', 'Data Science'],
    primaryCategory: 'Data Analytics',
    accentColor: '#F472B6',
    thumbnailWebp: '/assets/projects/data-analysis-dashboard.webp',
    thumbnailFallback: '/assets/projects/data-analysis-dashboard.jpg',
    previewWebp: '/assets/projects/previews/data-analysis-dashboard.webp',
    description:
      'An executive analytics dashboard project intended to present sales, profit, customer and business performance information through interactive visualisation.',
    problemStatement:
      'Business stakeholders need clear visibility into revenue drivers, profitability across product categories, returned orders, and regional performance over time.',
    proposedSolution:
      'Built a Power BI Desktop analytics report using Power Query data cleaning and DAX measures on the Superstore dataset to track KPIs, YoY comparisons, segments, and state-level profitability.',
    technologies: ['Power BI Desktop', 'Power Query', 'DAX', 'Data Modeling', 'Data Visualisation'],
    features: [
      'KPI tracking for Total Sales, Total Profit, and % Returned Orders',
      'Year-over-Year (YoY) sales comparison over time',
      'Profit analysis by product category and customer segment',
      'Geographic profit breakdown across states',
      'Power BI project file (project 1.pbix) and Superstore source workbook in repository',
    ],
    conceptualWorkflow: [
      {
        id: 'source',
        label: 'Superstore Dataset',
        detail: 'Ingest sales, profit, order, segment, and geographic tables.',
        verifiedModule: 'Superstore.xlm.xls',
      },
      {
        id: 'pq',
        label: 'Power Query & Modeling',
        detail: 'Clean, shape, and relate analytical tables.',
      },
      {
        id: 'dax',
        label: 'DAX KPI Measures',
        detail: 'Define Sales, Profit, Return Rate, and YoY comparison measures.',
      },
      {
        id: 'report',
        label: 'Power BI Visual Report',
        detail: 'Present interactive trend, segment, product, and state views.',
        verifiedModule: 'project 1.pbix',
      },
    ],
    architectureNote:
      'Verified GitHub repository (Data-Analysis-Dashboard) contains project 1.pbix, Superstore.xlm.xls, dashboard screenshots, and documentation created for Future Interns.',
    coverArtNote:
      'Note: The featured thumbnail image is illustrative cover art representing the Superstore analytics concept; actual Power BI report screenshots and .pbix file reside in the linked GitHub repository.',
    githubUrl: 'https://github.com/arijothiesh-r/Data-Analysis-Dashboard',
  },
];
