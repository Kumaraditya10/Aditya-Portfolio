export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  cgpa: string;
}

export const educationData: EducationEntry[] = [
  {
    id: 'tit-bhopal',
    institution: 'Technocrats Institute of Technology, Bhopal',
    degree: 'B.Tech in Computer Science and Engineering',
    duration: 'October 2022 – June 2026',
    cgpa: '7.78 / 10',
  },
];
