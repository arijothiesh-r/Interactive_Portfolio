export interface ProfileData {
  fullName: string;
  monogram: string;
  status: string;
  primaryTagline: string;
  secondaryTagline: string;
  heroSummary: string;
  aboutHeading: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  location: string;
  institution: string;
  degree: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  existingPortfolioUrl: string;
  profileImageWebp: string;
  profileImageFallback: string;
  roles: string[];
  heroOrbitLabels: string[];
  careerInterests: string[];
}

export const PROFILE: ProfileData = {
  fullName: 'Ari Jothiesh R',
  monogram: 'AJ.R',
  status: 'B.E. Computer Science and Engineering Student',
  primaryTagline: 'Turning Data Into Intelligence.',
  secondaryTagline: 'Building intelligent solutions through AI, data and software.',
  heroSummary:
    'I build intelligent solutions at the intersection of artificial intelligence, data science and software development.',
  aboutHeading: 'About Me',
  aboutTitle: 'Engineering the Future Through Intelligence.',
  aboutParagraphs: [
    'I am a B.E. Computer Science and Engineering student with hands-on experience in Python, Machine Learning, Natural Language Processing and Generative AI. I am passionate about developing AI-powered applications, exploring meaningful patterns in data and creating practical software solutions.',
    'My interests include intelligent automation, predictive modelling, data analytics and scalable software development. Through academic learning, internships and personal projects, I continue to strengthen my technical knowledge and problem-solving capabilities.',
  ],
  location: 'Tamil Nadu, India',
  institution: 'Ponjesly College of Engineering',
  degree: 'Bachelor of Engineering (B.E.) — Computer Science and Engineering',
  githubUsername: 'arijothiesh-r',
  githubUrl: 'https://github.com/arijothiesh-r',
  linkedinUrl: 'https://www.linkedin.com/in/ari-jothiesh',
  resumeUrl:
    'https://drive.google.com/drive/folders/1KJRKLLB8R7Q9QqC9hM7JENcMPcWiP43T?usp=drive_link',
  existingPortfolioUrl: 'https://arijothieshr.netlify.app',
  profileImageWebp: '/assets/profile/ari-profile.webp',
  profileImageFallback: '/assets/profile/ari-profile.jpg',
  roles: [
    'AI Engineer',
    'Data Scientist',
    'Software Developer',
    'Data Analyst',
    'Machine Learning Engineer',
  ],
  heroOrbitLabels: [
    'Python',
    'AI',
    'Machine Learning',
    'SQL',
    'Data Science',
    'GitHub',
    'NLP',
    'Generative AI',
  ],
  careerInterests: [
    'Intelligent Automation',
    'Predictive Modelling',
    'Data Analytics',
    'Generative AI & RAG',
    'Scalable Software Development',
  ],
};
