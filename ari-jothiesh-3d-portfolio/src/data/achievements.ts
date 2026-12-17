export interface AchievementItem {
  id: string;
  kind: 'Research Publication' | 'Patent Achievement';
  title: string;
  venueOrContext: string;
  date: string;
  summary: string;
  statusNote: string;
  link?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ijcrt-research',
    kind: 'Research Publication',
    title: 'A Comprehensive Analysis of Cyber Crimes and Cyber Security Tools',
    venueOrContext: 'Published in IJCRT',
    date: 'February 2025',
    summary:
      'Academic paper examining modern cyber crime patterns alongside defensive cybersecurity tools and analytical techniques.',
    statusNote:
      'Details based on resume. Direct publication link will be attached once supplied.',
  },
  {
    id: 'smart-dustbin-patent',
    kind: 'Patent Achievement',
    title: 'Smart Dustbin System with Automated Dust Collection, Management, and IoT',
    venueOrContext: 'Innovation / Patent Achievement Listed in Resume',
    date: 'November 2024',
    summary:
      'IoT-assisted waste management concept integrating automated dust collection and monitoring workflows.',
    statusNote:
      'Presented strictly as a patent achievement listed in the resume; grant or commercial registration status is not claimed without supporting documentation.',
  },
];
