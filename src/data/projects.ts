import type { ProjectItemData } from '../types/portfolio';

/**
 * Add real projects here when ready.
 * No fictional projects or placeholder repository links are included.
 *
 * Example shape:
 * {
 *   id: 'project-slug',
 *   title: 'Project Title',
 *   year: '2026',
 *   status: 'experiment',
 *   summary: 'One-sentence summary of what it does.',
 *   problem: 'The problem being addressed.',
 *   approach: 'How it was designed and implemented.',
 *   technologies: ['TypeScript', 'React'],
 *   learnings: 'Challenges encountered and key takeaways.',
 *   repositoryUrl: 'https://github.com/raghavendraa779/...',
 *   liveUrl: 'https://...',
 * }
 */
export const PROJECTS: ProjectItemData[] = [
  {
    id: 'eleventines-prototype',
    title: 'Eleventines Prototype',
    status: 'experiment',
    summary:
      'A multi-page dark productivity dashboard prototype covering focus tracking, tasks, habits, notes, study, calendar, analytics, Sristi AI UI, and settings.',
    problem:
      'Exploring how separate personal productivity workflows—tasks, habits, notes, study sessions, and scheduling—can live under a single minimal, cohesive interface.',
    approach:
      'Built as a static multi-page frontend using plain HTML, a shared stylesheet, and modular per-page JavaScript files covering nine views: Focus Dashboard, Tasks, Habits, Notes Vault, Study, Calendar, Analytics, Sristi AI, and Settings.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Phosphor Icons'],
    learnings:
      'Structuring consistent navigation, layout, and interactive controls (such as live time updates, popovers, and view-specific scripts) across standalone static pages without a frontend framework or build step.',
    repositoryUrl: 'https://github.com/raghavendraa779/eleventines_prototype',
    liveUrl: 'https://raghavendraa779.github.io/eleventines_prototype/',
  },
];
