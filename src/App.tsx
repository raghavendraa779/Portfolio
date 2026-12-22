import { useCallback, useMemo, useState } from 'react';
import { ArticleModal } from './components/articles/ArticleModal';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { PageShell } from './components/layout/PageShell';
import { SearchModal } from './components/search/SearchModal';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Hero } from './components/sections/Hero';
import { Knowledge } from './components/sections/Knowledge';
import { Projects } from './components/sections/Projects';
import { ARTICLES, type ArticleEntry } from './data/articles';
import { NAV_ITEMS } from './data/navigation';
import { useActiveSection } from './hooks/useActiveSection';
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut';
import { buildSearchIndex } from './lib/search';
import type { SearchDocument } from './types/portfolio';

function scrollElementIntoView(elementId: string) {
  const target = document.getElementById(elementId);
  if (!target) return;
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  target.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}

export default function App() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const { activeSection, scrollToSection } = useActiveSection(sectionIds);

  const searchIndex = useMemo(() => buildSearchIndex(), []);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
  const [activeArticle, setActiveArticle] = useState<ArticleEntry | null>(null);

  const handleToggleSearch = useCallback((event: KeyboardEvent) => {
    event.preventDefault();
    setActiveArticle(null);
    setIsSearchOpen((open) => !open);
  }, []);

  useKeyboardShortcut({
    key: 'k',
    mod: true,
    onTrigger: handleToggleSearch,
  });

  const handleSelectSearchResult = useCallback(
    (doc: SearchDocument) => {
      setIsSearchOpen(false);

      if (doc.articleSlug) {
        const entry = ARTICLES.find((item) => item.meta.slug === doc.articleSlug);
        if (entry) {
          setActiveArticle(entry);
        }
        return;
      }

      if (doc.category === 'Project' && doc.targetId) {
        setExpandedProjectId(doc.targetId);
        // Allow SearchModal close cleanup and body scroll restore before scrolling.
        requestAnimationFrame(() => {
          scrollElementIntoView(`project-${doc.targetId}`);
        });
        return;
      }

      if (doc.targetId && doc.targetId !== doc.targetSection) {
        requestAnimationFrame(() => {
          scrollElementIntoView(doc.targetId!);
        });
        return;
      }

      requestAnimationFrame(() => {
        scrollToSection(doc.targetSection);
      });
    },
    [scrollToSection],
  );

  return (
    <>
      <PageShell
        header={
          <Header
            items={NAV_ITEMS}
            activeSection={activeSection}
            onNavigate={scrollToSection}
            onOpenSearch={() => setIsSearchOpen(true)}
          />
        }
        footer={<Footer items={NAV_ITEMS} onNavigate={scrollToSection} />}
      >
        <Hero onNavigate={scrollToSection} />
        <About />
        <Knowledge />
        <Projects
          expandedId={expandedProjectId}
          onExpandedIdChange={setExpandedProjectId}
        />
        <Contact />
      </PageShell>

      <SearchModal
        isOpen={isSearchOpen}
        documents={searchIndex}
        onClose={() => setIsSearchOpen(false)}
        onSelect={handleSelectSearchResult}
      />

      <ArticleModal
        entry={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </>
  );
}
