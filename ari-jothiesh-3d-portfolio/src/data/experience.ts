export interface ExperienceRole {
  id: string;
  role: string;
  organisation: string;
  duration: string;
  type: string;
  responsibilities: string[];
}

export type JourneyCategory = 'Project' | 'Achievement' | 'Internship' | 'Education';

export interface JourneyMilestone {
  id: string;
  year: '2026' | '2025' | '2024' | '2023';
  date: string;
  category: JourneyCategory;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const EXPERIENCES: ExperienceRole[] = [
  {
    id: 'future-interns',
    role: 'Data Science & Analytics Intern',
    organisation: 'Future Interns',
    duration: 'December 2025 – January 2026',
    type: 'Internship',
    responsibilities: [
      'Data preprocessing',
      'Feature engineering',
      'Machine learning model training and evaluation',
      'Predictive modelling',
      'Python-based data analysis',
    ],
  },
  {
    id: 'creator-ml',
    role: 'Machine Learning Intern',
    organisation: 'Creator',
    duration: 'June 2025 – July 2025',
    type: 'Internship',
    responsibilities: [
      'Data cleaning',
      'Data interpretation',
      'Dataset analysis',
      'Pattern identification',
      'Analytical visualisation',
      'Data-driven reporting',
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'j-2026-ai-cleaner',
    year: '2026',
    date: 'December 2026',
    category: 'Project',
    title: 'AI Agent for Data Cleaning and Preprocessing',
    subtitle: 'Python · FastAPI · LangGraph · OpenAI · PostgreSQL · Streamlit',
    description:
      'Designed and built an AI-powered data preprocessing application that automates messy dataset cleaning workflows and delivers intelligent cleaning recommendations.',
    highlights: [
      'Multi-source ingestion across CSV/XLSX files, PostgreSQL, and REST APIs',
      'Automated missing-value imputation, duplicate removal, and type conversion',
      'Interactive Streamlit dashboard with processed dataset export',
    ],
  },
  {
    id: 'j-2026-ipl',
    year: '2026',
    date: 'August 2026',
    category: 'Project',
    title: 'IPL Match Analysis',
    subtitle: 'Python · Exploratory Data Analysis · Jupyter Notebook',
    description:
      'Conducted structured exploratory data analysis on historical IPL cricket match records to surface team, venue, and seasonal performance trends.',
    highlights: [
      'Data preprocessing and standardisation across multi-season match records',
      'Statistical pattern discovery documented inside Jupyter Notebook',
    ],
  },
  {
    id: 'j-2026-dashboard',
    year: '2026',
    date: 'February 2026',
    category: 'Project',
    title: 'Data Analysis Dashboard',
    subtitle: 'Power BI Desktop · Power Query · DAX · Superstore Analytics',
    description:
      'Built an executive business analytics dashboard analysing Superstore sales, profitability, order returns, and regional performance.',
    highlights: [
      'KPI metrics for Total Sales, Total Profit, and % Returned Orders',
      'Year-over-Year trends, category profitability, and state-level geo insights',
    ],
  },
  {
    id: 'j-2026-future-interns',
    year: '2026',
    date: 'Dec 2025 – Jan 2026',
    category: 'Internship',
    title: 'Data Science & Analytics Intern · Future Interns',
    subtitle: 'Industry Internship',
    description:
      'Applied end-to-end data science workflows on analytical tasks, transforming raw datasets into structured features and predictive models.',
    highlights: [
      'Data preprocessing and feature engineering in Python',
      'Machine learning model training, evaluation, and predictive modelling',
    ],
  },
  {
    id: 'j-2025-spam-shield',
    year: '2025',
    date: 'November 2025',
    category: 'Project',
    title: 'Email Spam Classifier (Email Spam Shield)',
    subtitle: 'Python · Scikit-learn · NLTK · TF-IDF · Streamlit',
    description:
      'Created an NLP and machine learning application that classifies legitimate and spam email/SMS messages in real time.',
    highlights: [
      'Tokenization, stopword removal, Porter stemming, and TF-IDF vectorization',
      'Multinomial Naive Bayes classifier paired with an interactive Streamlit interface',
    ],
  },
  {
    id: 'j-2025-creator',
    year: '2025',
    date: 'June – July 2025',
    category: 'Internship',
    title: 'Machine Learning Intern · Creator',
    subtitle: 'Industry Internship',
    description:
      'Cleaned and interpreted datasets, uncovered analytical patterns, and communicated findings through visualisations and structured reporting.',
    highlights: [
      'Dataset cleaning, interpretation, and pattern identification',
      'Analytical visualisations and data-driven reporting',
    ],
  },
  {
    id: 'j-2025-ijcrt',
    year: '2025',
    date: 'February 2025',
    category: 'Achievement',
    title: 'Research Publication in IJCRT',
    subtitle: 'A Comprehensive Analysis of Cyber Crimes and Cyber Security Tools',
    description:
      'Published academic research paper in IJCRT examining modern cyber crime patterns alongside defensive cybersecurity tools.',
    highlights: [
      'Peer-documented study on cyber threats and security tooling',
      'Recognised research milestone listed in resume',
    ],
  },
  {
    id: 'j-2024-patent',
    year: '2024',
    date: 'November 2024',
    category: 'Achievement',
    title: 'Smart Dustbin System Patent Achievement',
    subtitle: 'Automated Dust Collection, Management, and IoT',
    description:
      'Developed an IoT-assisted smart waste management system concept integrating automated dust collection and monitoring workflows.',
    highlights: [
      'Automated dust collection & IoT management architecture',
      'Patent achievement listed in resume (grant status not claimed)',
    ],
  },
  {
    id: 'j-2023-be',
    year: '2023',
    date: 'September 2023 – Present',
    category: 'Education',
    title: 'B.E. Computer Science and Engineering',
    subtitle: 'Ponjesly College of Engineering',
    description:
      'Pursuing undergraduate engineering studies in Computer Science and Engineering while building practical AI, Data Science, and software systems.',
    highlights: [
      'CGPA 7.5 / 10 through the sixth semester',
      'Active focus on Artificial Intelligence, Machine Learning & Software Engineering',
    ],
  },
  {
    id: 'j-2023-hsc',
    year: '2023',
    date: 'March 2022 – March 2023',
    category: 'Education',
    title: 'Higher Secondary Computer Science Education',
    subtitle: 'EVANS Matriculation Higher Secondary School',
    description:
      'Completed Higher Secondary education in the Computer Science stream, establishing programming and analytical fundamentals.',
    highlights: [
      'Completed with 67% in Computer Science specialisation',
    ],
  },
];
