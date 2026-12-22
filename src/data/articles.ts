import type { ComponentType } from 'react';
import type { ArticleMeta } from '../types/portfolio';

export interface ArticleEntry {
  meta: ArticleMeta;
  load: () => Promise<{ default: ComponentType<Record<string, unknown>> }>;
}

/**
 * Automatically discovers optional .mdx articles placed in src/content/articles/.
 * Each article should export a `meta: ArticleMeta` object alongside its default MDX content.
 */
const metaModules = import.meta.glob<{ meta?: ArticleMeta }>(
  '../content/articles/*.mdx',
  { eager: true },
);

const contentLoaders = import.meta.glob<{
  default: ComponentType<Record<string, unknown>>;
}>('../content/articles/*.mdx');

export const ARTICLES: ArticleEntry[] = Object.entries(metaModules)
  .flatMap(([path, mod]) => {
    const loader = contentLoaders[path];
    if (!mod?.meta || !loader) return [];
    return [{ meta: mod.meta, load: loader }];
  })
  .sort((a, b) => b.meta.date.localeCompare(a.meta.date));
