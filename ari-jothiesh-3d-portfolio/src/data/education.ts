export interface EducationItem {
  id: string;
  level: string;
  degree: string;
  institution: string;
  specialisation: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'undergraduate',
    level: 'Undergraduate Degree',
    degree: 'Bachelor of Engineering (B.E.)',
    institution: 'Ponjesly College of Engineering',
    specialisation: 'Computer Science and Engineering',
    duration: 'September 2023 – Present',
    scoreLabel: 'CGPA (through 6th semester)',
    scoreValue: '7.5 / 10',
    highlights: [
      'Core focus in Computer Science, Python programming, Databases, and Artificial Intelligence',
      'Active project work across Machine Learning, NLP, Generative AI, and Data Analytics',
      'Completed industry internships and technical certifications alongside coursework',
    ],
  },
  {
    id: 'higher-secondary',
    level: 'Higher Secondary Education',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'EVANS Matriculation Higher Secondary School',
    specialisation: 'Computer Science',
    duration: 'March 2022 – March 2023',
    scoreLabel: 'Percentage',
    scoreValue: '67%',
    highlights: [
      'Computer Science specialisation building foundational algorithmic and programming knowledge',
      'Prepared foundation for undergraduate Computer Science & Engineering degree',
    ],
  },
];
