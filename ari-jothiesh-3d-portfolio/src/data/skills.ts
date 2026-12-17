export type SkillOrigin = 'Core Skill' | 'Project Technology' | 'Completed Course';

export interface SkillGroup {
  id: string;
  title: string;
  origin: SkillOrigin;
  accentColor: string;
  summary: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    origin: 'Core Skill',
    accentColor: '#19CFA1',
    summary: 'Primary languages for data pipelines, machine learning workflows, and structured querying.',
    items: ['Python', 'SQL'],
  },
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    origin: 'Core Skill',
    accentColor: '#5D8BFF',
    summary: 'Supervised classification, feature engineering, text processing, and evaluation workflows.',
    items: ['Machine Learning', 'Scikit-learn', 'Natural Language Processing'],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    origin: 'Core Skill',
    accentColor: '#D7B77D',
    summary: 'Applied LLM orchestration, retrieval patterns, vector embeddings, and structured prompting.',
    items: [
      'Large Language Models',
      'Retrieval-Augmented Generation',
      'Embeddings',
      'Prompt Engineering',
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science & Analytics',
    origin: 'Core Skill',
    accentColor: '#19CFA1',
    summary: 'Cleaning, exploratory statistical profiling, visual storytelling, and BI reporting.',
    items: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Power BI',
      'Exploratory Data Analysis',
      'Data Preprocessing',
    ],
  },
  {
    id: 'devtools',
    title: 'Developer Tools',
    origin: 'Core Skill',
    accentColor: '#5D8BFF',
    summary: 'Version control, repository management, and collaborative code workflows.',
    items: ['Git', 'GitHub'],
  },
  {
    id: 'project-tech',
    title: 'Project Technologies',
    origin: 'Project Technology',
    accentColor: '#D7B77D',
    summary: 'Frameworks, APIs, databases, and interactive interfaces used directly in featured builds.',
    items: [
      'LangChain',
      'LangGraph',
      'OpenAI',
      'FastAPI',
      'PostgreSQL',
      'Streamlit',
      'Jupyter Notebook',
    ],
  },
  {
    id: 'course-credentials',
    title: 'Additional Learning Credentials',
    origin: 'Completed Course',
    accentColor: '#8B9CF4',
    summary: 'Full-stack and enterprise backend technologies covered in verified certifications and internships.',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'Node.js',
      'Spring Boot',
      'Spring REST',
      'Spring Data JPA',
    ],
  },
];

export const CONSTELLATION_NODES = [
  'Python',
  'Machine Learning',
  'NLP',
  'Generative AI',
  'RAG',
  'LangGraph',
  'Pandas',
  'SQL',
  'FastAPI',
  'Power BI',
  'Scikit-learn',
  'PostgreSQL',
];
