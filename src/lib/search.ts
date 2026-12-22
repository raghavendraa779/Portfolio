import { ARTICLES } from '../data/articles';
import { INLINE_INTERESTS, KNOWLEDGE_AREAS } from '../data/knowledge';
import { PROJECTS } from '../data/projects';
import type { SearchDocument } from '../types/portfolio';

export const SEARCH_CATEGORY_ORDER: SearchDocument['category'][] = [
  'Knowledge',
  'Interest',
  'Project',
  'Article',
];

export interface SearchGroup {
  category: SearchDocument['category'];
  items: SearchDocument[];
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

export function buildSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const area of KNOWLEDGE_AREAS) {
    docs.push({
      id: `knowledge-${area.id}`,
      category: 'Knowledge',
      title: area.title,
      subtitle: area.summary,
      keywords: [area.index, ...area.topics],
      targetSection: 'knowledge',
      targetId: `knowledge-${area.id}`,
    });
  }

  for (const interest of INLINE_INTERESTS) {
    const matchedArea = KNOWLEDGE_AREAS.find(
      (area) => normalize(area.title) === normalize(interest),
    );
    docs.push({
      id: `interest-${normalize(interest).replace(/[^a-z0-9]+/g, '-')}`,
      category: 'Interest',
      title: interest,
      subtitle: matchedArea
        ? `Technical interest · ${matchedArea.topics.slice(0, 3).join(', ')}`
        : 'Technical interest',
      keywords: matchedArea ? matchedArea.topics : [],
      targetSection: 'knowledge',
      targetId: matchedArea ? `knowledge-${matchedArea.id}` : 'knowledge',
    });
  }

  for (const project of PROJECTS) {
    docs.push({
      id: `project-${project.id}`,
      category: 'Project',
      title: project.title,
      subtitle: project.summary,
      keywords: [
        project.problem,
        project.approach,
        project.learnings,
        ...project.technologies,
        ...(project.year ? [project.year] : []),
        ...(project.status ? [project.status] : []),
      ],
      targetSection: 'projects',
      targetId: project.id,
    });
  }

  for (const entry of ARTICLES) {
    docs.push({
      id: `article-${entry.meta.slug}`,
      category: 'Article',
      title: entry.meta.title,
      subtitle: entry.meta.summary,
      keywords: [
        entry.meta.date,
        ...(entry.meta.area ? [entry.meta.area] : []),
      ],
      targetSection: 'knowledge',
      articleSlug: entry.meta.slug,
    });
  }

  return docs;
}

function scoreDocument(doc: SearchDocument, tokens: string[], rawQuery: string): number {
  const title = normalize(doc.title);
  const subtitle = normalize(doc.subtitle);
  const category = normalize(doc.category);
  const keywords = doc.keywords.map(normalize).join(' ');

  let score = 0;

  if (title === rawQuery) score += 120;
  else if (title.startsWith(rawQuery)) score += 80;
  else if (title.includes(rawQuery)) score += 50;

  if (subtitle.includes(rawQuery)) score += 20;
  if (keywords.includes(rawQuery)) score += 18;

  for (const token of tokens) {
    let matched = false;
    if (title.includes(token)) {
      score += title.startsWith(token) ? 30 : 20;
      matched = true;
    }
    if (keywords.includes(token)) {
      score += 12;
      matched = true;
    }
    if (subtitle.includes(token)) {
      score += 10;
      matched = true;
    }
    if (category.includes(token)) {
      score += 6;
      matched = true;
    }
    // Require every query token to match at least one field.
    if (!matched) return 0;
  }

  // Prefer core entries over duplicate interest labels when scores tie.
  if (doc.category === 'Project') score += 4;
  if (doc.category === 'Knowledge') score += 3;
  if (doc.category === 'Article') score += 2;

  return score;
}

export function searchDocuments(
  docs: SearchDocument[],
  query: string,
): SearchDocument[] {
  const rawQuery = normalize(query);
  if (!rawQuery) {
    // When empty, show a concise default index omitting duplicate interest names
    // that already appear as Knowledge areas.
    const knowledgeTitles = new Set(
      docs.filter((d) => d.category === 'Knowledge').map((d) => normalize(d.title)),
    );
    return docs.filter(
      (doc) => !(doc.category === 'Interest' && knowledgeTitles.has(normalize(doc.title))),
    );
  }

  const tokens = rawQuery.split(/\s+/).filter(Boolean);

  return docs
    .map((doc) => ({ doc, score: scoreDocument(doc, tokens, rawQuery) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.doc.title.localeCompare(b.doc.title);
    })
    .map((entry) => entry.doc);
}

export function groupSearchResults(results: SearchDocument[]): SearchGroup[] {
  const map = new Map<SearchDocument['category'], SearchDocument[]>();

  for (const item of results) {
    const existing = map.get(item.category);
    if (existing) existing.push(item);
    else map.set(item.category, [item]);
  }

  return SEARCH_CATEGORY_ORDER.flatMap((category) => {
    const items = map.get(category);
    return items && items.length > 0 ? [{ category, items }] : [];
  });
}
