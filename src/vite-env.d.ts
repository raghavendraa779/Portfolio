/// <reference types="vite/client" />

declare module '*.mdx' {
  import type { ComponentType } from 'react';
  import type { ArticleMeta } from './types/portfolio';

  export const meta: ArticleMeta;
  const MDXContent: ComponentType<Record<string, unknown>>;
  export default MDXContent;
}
