export interface ProfileData {
  name: string;
  wordmark: string;
  roleLabel: string;
  shortTitle: string;
  location: string;
  email: string;
  /**
   * Optional path or URL to your hosted PDF resume (e.g. "/resume/Aditya-Kumar-Resume.pdf").
   * Leave empty to route the Download Resume action to an email request instead of a broken link.
   */
  resumeUrl: string;
  heroIntro: string;
  aboutHeadline: string;
  aboutParagraphs: string[];
  aboutMetadata: { label: string; value: string }[];
  aboutImage: string;
  aboutImageAlt: string;
  portraitImage: string;
  portraitImageAlt: string;
}

export const profileData: ProfileData = {
  name: 'Aditya Kumar',
  wordmark: 'ADITYA KUMAR',
  roleLabel: 'Java Full Stack Developer · AI Application Builder',
  shortTitle: 'Java Full Stack Developer | Building AI-Powered Applications',
  location: 'Delhi, India',
  email: 'aditya10112005@gmail.com',
  resumeUrl: '',
  heroIntro:
    "Hi, I'm Aditya Kumar — a Computer Science graduate passionate about Java Full Stack Development, modern web applications, scalable backend systems, and AI-powered software solutions.",
  aboutHeadline: 'Building Modern Applications with Full Stack Engineering & AI.',
  aboutParagraphs: [
    "I'm a Computer Science graduate focused on Java Full Stack Development and AI-powered applications.",
    'My technical interests include building modern frontend interfaces, developing scalable backend systems, designing REST APIs, working with databases, implementing microservices, and integrating AI capabilities into applications.',
    'I enjoy solving Data Structures and Algorithms problems, exploring software architecture, and turning technical concepts into practical applications.',
    'I believe good software engineering combines thoughtful frontend experiences, reliable backend architecture, and intelligent problem-solving.',
  ],
  aboutMetadata: [
    { label: 'Location', value: 'Delhi, India' },
    { label: 'Background', value: 'Computer Science Graduate' },
    { label: 'Focus', value: 'Java Full Stack Development' },
    { label: 'Specialization', value: 'AI-Powered Applications' },
  ],
  aboutImage: '/src/assets/images/about_engineering_graphic_1797846321803.jpg',
  aboutImageAlt:
    'Layered dark architectural slabs connected by blue and cyan structural lines symbolizing frontend, backend, database, and AI integration',
  portraitImage: '/assets/aistudio/Aditya_Kumar_16306e7a.jpeg',
  portraitImageAlt: 'Portrait of Aditya Kumar, Java Full Stack Developer and AI Application Builder',
};
