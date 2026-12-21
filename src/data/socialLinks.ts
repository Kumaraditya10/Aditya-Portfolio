export interface SocialLink {
  id: 'email' | 'linkedin' | 'github' | 'x' | 'leetcode';
  label: string;
  handle: string;
  /**
   * Add your real profile URLs here (e.g. "https://linkedin.com/in/your-handle").
   */
  url: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    handle: 'aditya10112005@gmail.com',
    url: 'mailto:aditya10112005@gmail.com',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'LinkedIn',
    url: '',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'GitHub',
    url: '',
  },
  {
    id: 'x',
    label: 'X',
    handle: 'X',
    url: '',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'LeetCode',
    url: '',
  },
];
