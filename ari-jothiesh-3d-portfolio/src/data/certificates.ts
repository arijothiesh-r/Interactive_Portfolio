export type CertificateCategory =
  | 'All'
  | 'Data & AI'
  | 'Software & Web'
  | 'Backend & Java'
  | 'Job Simulations';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertificateCategory, 'All'>;
  imageWebp: string;
  imageFallback: string;
  verificationUrl?: string;
  highlights: string[];
  privacyNote?: string;
}

export interface TextCredential {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  note: string;
}

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'All',
  'Data & AI',
  'Software & Web',
  'Backend & Java',
  'Job Simulations',
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'future-interns-ds',
    title: 'Data Science & Analytics Internship Completion',
    issuer: 'Future Interns',
    date: 'Jan 2026 (Issued Feb 2, 2026)',
    category: 'Data & AI',
    imageWebp: '/assets/certificates/cert-future-interns-ds.webp',
    imageFallback: '/assets/certificates/cert-future-interns-ds.jpg',
    highlights: [
      '1-month internship program in Data Science & Analytics',
      'Feature engineering, predictive modelling & evaluation',
    ],
    privacyNote: 'Certificate ID and verification QR code masked for privacy.',
  },
  {
    id: 'tata-genai-analytics',
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata / Forage',
    date: 'December 11, 2026',
    category: 'Data & AI',
    imageWebp: '/assets/certificates/cert-tata-genai-analytics.webp',
    imageFallback: '/assets/certificates/cert-tata-genai-analytics.jpg',
    highlights: [
      'Exploratory data analysis and risk profiling',
      'Predicting delinquency with AI & data storytelling',
      'Implementing an AI-driven collections strategy',
    ],
  },
  {
    id: 'tata-cybersecurity',
    title: 'Cybersecurity Analyst Job Simulation',
    issuer: 'Tata / Forage',
    date: 'December 9, 2026',
    category: 'Job Simulations',
    imageWebp: '/assets/certificates/cert-tata-cybersecurity.webp',
    imageFallback: '/assets/certificates/cert-tata-cybersecurity.jpg',
    highlights: [
      'Identity and access management (IAM) fundamentals',
      'IAM strategy assessment & crafting custom IAM solutions',
      'Platform integration',
    ],
    privacyNote: 'Enrolment verification codes masked for privacy.',
  },
  {
    id: 'ibm-html-css-js',
    title: 'HTML, CSS, and JavaScript for Beginners',
    issuer: 'IBM Skills Network / Tamil Nadu Skill Development Corporation',
    date: 'December 17, 2025',
    category: 'Software & Web',
    imageWebp: '/assets/certificates/cert-ibm-html-css-js.webp',
    imageFallback: '/assets/certificates/cert-ibm-html-css-js.jpg',
    verificationUrl:
      'https://courses.tnsdc.skillsnetwork.site/certificates/97a652c0b8c24e75944c916e296ae000',
    highlights: [
      'Course WD0102EN powered by IBM Developer Skills Network',
      'Foundational semantic HTML, CSS styling & JavaScript',
    ],
    privacyNote: 'QR code masked; verified portal link retained.',
  },
  {
    id: 'srishti-nodejs',
    title: 'Node.js Internship Participation',
    issuer: 'Srishti Campus',
    date: 'December 15 – 26, 2025',
    category: 'Software & Web',
    imageWebp: '/assets/certificates/cert-srishti-nodejs.webp',
    imageFallback: '/assets/certificates/cert-srishti-nodejs.jpg',
    highlights: [
      '2-week internship in Node.js at Srishti Innovative Educational Services',
      'Server-side JavaScript runtime & backend workflows',
    ],
    privacyNote: 'Registration number masked for privacy.',
  },
  {
    id: 'naan-mudhalvan-frontend',
    title: 'Front End Technologies',
    issuer: 'Naan Mudhalvan / Tamil Nadu Skill Development Corporation / IBM',
    date: 'November 19, 2025',
    category: 'Software & Web',
    imageWebp: '/assets/certificates/cert-naan-mudhalvan-frontend.webp',
    imageFallback: '/assets/certificates/cert-naan-mudhalvan-frontend.jpg',
    highlights: [
      'Naan Mudhalvan Scheme Certificate of Achievement',
      'Sponsored by TNSDC and conducted by IBM',
    ],
    privacyNote: 'University registration number and scheme ID masked for privacy.',
  },
  {
    id: 'infosys-spring-boot',
    title: 'Spring 5 Basics with Spring Boot',
    issuer: 'Infosys Springboard',
    date: 'October 1, 2026',
    category: 'Backend & Java',
    imageWebp: '/assets/certificates/cert-infosys-spring-boot.webp',
    imageFallback: '/assets/certificates/cert-infosys-spring-boot.jpg',
    highlights: [
      'Spring 5 core architecture and Spring Boot foundations',
    ],
    privacyNote: 'Verification QR code masked for privacy.',
  },
  {
    id: 'infosys-spring-rest',
    title: 'Spring REST',
    issuer: 'Infosys Springboard',
    date: 'October 16, 2026',
    category: 'Backend & Java',
    imageWebp: '/assets/certificates/cert-infosys-spring-rest.webp',
    imageFallback: '/assets/certificates/cert-infosys-spring-rest.jpg',
    highlights: [
      'Designing and implementing RESTful services with Spring',
    ],
    privacyNote: 'Verification QR code masked for privacy.',
  },
  {
    id: 'infosys-spring-jpa',
    title: 'Spring Data JPA with Boot',
    issuer: 'Infosys Springboard',
    date: 'October 16, 2026',
    category: 'Backend & Java',
    imageWebp: '/assets/certificates/cert-infosys-spring-jpa.webp',
    imageFallback: '/assets/certificates/cert-infosys-spring-jpa.jpg',
    highlights: [
      'Relational persistence and repository abstraction with Spring Data JPA',
    ],
    privacyNote: 'Verification QR code masked for privacy.',
  },
];

export const TEXT_CREDENTIALS: TextCredential[] = [
  {
    id: 'claude-code-101',
    title: 'Claude Code 101',
    issuer: 'Anthropic Claude Academy',
    date: 'November 2026',
    category: 'Generative AI',
    note: 'Listed in resume · Text-based credential (certificate image not yet supplied).',
  },
  {
    id: 'infosys-ai-ml',
    title: 'AI & ML',
    issuer: 'Infosys Springboard',
    date: 'May 2025',
    category: 'Artificial Intelligence',
    note: 'Listed in resume · Text-based credential (certificate image not yet supplied).',
  },
  {
    id: 'guvi-mysql',
    title: 'MySQL',
    issuer: 'GUVI',
    date: 'October 2025',
    category: 'Databases',
    note: 'Listed in resume · Text-based credential (certificate image not yet supplied).',
  },
];
