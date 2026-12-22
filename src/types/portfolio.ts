export type Theme = 'light' | 'dark';

export type SectionId = 'home' | 'about' | 'knowledge' | 'projects' | 'contact';

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface Profile {
  name: string;
  shortName: string;
  identity: string;
  positioning: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  copyrightYear: number;
  aboutPlaceholder: {
    notice: string;
    paragraphs: string[];
  };
  additionalLinks: SocialLink[];
}

export interface NavItem {
  id: SectionId;
  label: string;
  index: string;
}

export interface KnowledgeArea {
  id: string;
  index: string;
  title: string;
  summary: string;
  topics: string[];
}

export interface ProjectItemData {
  id: string;
  title: string;
  year?: string;
  status?: 'active' | 'completed' | 'experiment' | 'archived';
  summary: string;
  problem: string;
  approach: string;
  technologies: string[];
  learnings: string;
  repositoryUrl?: string;
  liveUrl?: string;
}

export interface ArticleMeta {
  slug: string;
  title: string;
  summary: string;
  date: string;
  area?: string;
  readingTime?: string;
}

export interface SearchDocument {
  id: string;
  category: 'Knowledge' | 'Interest' | 'Project' | 'Article';
  title: string;
  subtitle: string;
  keywords: string[];
  targetSection: SectionId;
  targetId?: string;
  articleSlug?: string;
}
