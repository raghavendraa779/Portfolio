import { useCallback, useEffect, useRef, useState } from 'react';
import type { SectionId } from '../types/portfolio';

const DEFAULT_SECTION: SectionId = 'home';

function parseHash(validIds: readonly SectionId[]): SectionId | null {
  const raw = window.location.hash.replace(/^#/, '').trim();
  return validIds.includes(raw as SectionId) ? (raw as SectionId) : null;
}

function getHeaderOffset(): number {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue('--header-height')
    .trim();
  const parsed = Number.parseFloat(value);
  if (Number.isNaN(parsed)) return 64;
  return value.endsWith('rem') ? parsed * 16 : parsed;
}

export function useActiveSection(sectionIds: readonly SectionId[]) {
  const [activeSection, setActiveSection] = useState<SectionId>(() => {
    if (typeof window === 'undefined') return DEFAULT_SECTION;
    return parseHash(sectionIds) ?? DEFAULT_SECTION;
  });

  // Prevent observer flicker while smoothly scrolling to a clicked nav target.
  const lockRef = useRef<{ target: SectionId; until: number } | null>(null);

  const scrollToSection = useCallback(
    (id: SectionId, options?: { updateHash?: boolean }) => {
      const target = document.getElementById(id);
      if (!target) return;

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      lockRef.current = {
        target: id,
        until: Date.now() + (prefersReducedMotion ? 100 : 850),
      };
      setActiveSection(id);

      const offset = getHeaderOffset();
      const top =
        id === 'home'
          ? 0
          : Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);

      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });

      if (options?.updateHash !== false) {
        const nextHash = `#${id}`;
        if (window.location.hash !== nextHash) {
          window.history.replaceState(null, '', nextHash);
        }
      }
    },
    [],
  );

  // Respect initial URL hash on mount and react to browser hash changes.
  useEffect(() => {
    const initial = parseHash(sectionIds);
    if (initial && initial !== 'home') {
      requestAnimationFrame(() => {
        scrollToSection(initial, { updateHash: false });
      });
    }

    const handleHashChange = () => {
      const next = parseHash(sectionIds);
      if (next) {
        scrollToSection(next, { updateHash: false });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [sectionIds, scrollToSection]);

  // Track visible section with IntersectionObserver and sync hash cleanly.
  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<SectionId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        const lock = lockRef.current;
        if (lock && Date.now() < lock.until) {
          return;
        }
        lockRef.current = null;

        let bestId: SectionId | null = null;
        let bestScore = 0;

        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestScore) {
            bestScore = ratio;
            bestId = id;
          }
        }

        // Near page bottom, favor the last section even if it is shorter than the viewport.
        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40;
        const nextId = nearBottom
          ? (sectionIds[sectionIds.length - 1] ?? DEFAULT_SECTION)
          : bestId;

        if (!nextId) return;

        setActiveSection((prev) => (prev === nextId ? prev : nextId));
      },
      {
        rootMargin: '-18% 0px -48% 0px',
        threshold: [0, 0.1, 0.25, 0.4, 0.6, 0.8, 1],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sectionIds]);

  // Keep URL hash aligned without polluting browser history stack.
  useEffect(() => {
    const lock = lockRef.current;
    if (lock && Date.now() < lock.until && lock.target !== activeSection) {
      return;
    }
    const nextHash = `#${activeSection}`;
    if (window.location.hash !== nextHash) {
      // Avoid writing #home on initial clean page load before user scrolls/navigates.
      if (activeSection === 'home' && window.location.hash === '') return;
      window.history.replaceState(null, '', nextHash);
    }
  }, [activeSection]);

  return { activeSection, scrollToSection };
}
