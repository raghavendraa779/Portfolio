import type { Profile } from '../types/portfolio';

export const PROFILE: Profile = {
  name: 'Raghavendra Masanam',
  shortName: 'R. Masanam',
  identity: 'Computer Science Student',
  positioning:
    'A collection of my understanding, experiments and projects in Computer Science.',
  email: 'raghavendraa779@gmail.com',
  githubUrl: 'https://github.com/raghavendraa779',
  githubHandle: 'raghavendraa779',
  copyrightYear: new Date().getFullYear(),
  aboutPlaceholder: {
    notice: 'Biography pending — update src/data/profile.ts with your own words.',
    paragraphs: [
      'This space is reserved for a brief note about how I approach Computer Science, what I am currently studying, and the questions that keep me curious.',
      'I prefer keeping this portfolio direct and grounded in actual work—updating it as my understanding deepens and new experiments take shape.',
    ],
  },
  // Add future verified profiles here as needed (e.g., LinkedIn, personal site).
  additionalLinks: [],
};
