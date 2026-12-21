export interface AchievementItem {
  id: string;
  metricCount: number;
  metricSuffix: string;
  title: string;
  description: string;
  /**
   * Optional profile URL (e.g. your LeetCode profile). Hidden automatically if empty.
   */
  url: string;
}

export interface CertificationItem {
  id: string;
  number: string;
  title: string;
  issuer: string;
  date: string;
  /**
   * Optional certificate verification URL. Hidden automatically if empty.
   */
  url: string;
}

export const primaryAchievement: AchievementItem = {
  id: 'leetcode-350',
  metricCount: 350,
  metricSuffix: '+',
  title: 'Solved 350+ Data Structures and Algorithms problems on LeetCode.',
  description:
    'Built consistent problem-solving discipline across arrays, trees, graphs, dynamic programming, and core algorithmic patterns.',
  url: '',
};

export const certificationsData: CertificationItem[] = [
  {
    id: 'azure-az-900',
    number: '01',
    title: 'Microsoft Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    date: 'August 2025',
    url: '',
  },
  {
    id: 'infosys-dsa-java',
    number: '02',
    title: 'Data Structures and Algorithms using Java',
    issuer: 'Infosys Springboard',
    date: 'February 2026',
    url: '',
  },
];
