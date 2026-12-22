import { useCallback, useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useKeyboardShortcut } from '../../hooks/useKeyboardShortcut';
import type { NavItem, SectionId } from '../../types/portfolio';
import { NavLinks } from './NavLinks';
import styles from './MobileMenu.module.css';

interface MobileMenuProps {
  isOpen: boolean;
  items: NavItem[];
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  onClose: () => void;
}

export function MobileMenu({
  isOpen,
  items,
  activeSection,
  onNavigate,
  onClose,
}: MobileMenuProps) {
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const didNavigateRef = useRef(false);

  const handleEscape = useCallback(
    (event: KeyboardEvent) => {
      event.preventDefault();
      onClose();
    },
    [onClose],
  );

  useKeyboardShortcut({
    key: 'Escape',
    enabled: isOpen,
    onTrigger: handleEscape,
  });

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    didNavigateRef.current = false;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (!didNavigateRef.current && previouslyFocusedRef.current?.isConnected) {
        previouslyFocusedRef.current.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab' || !drawerRef.current) return;
    const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], [tabindex="0"]',
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const handleNavigate = (id: SectionId) => {
    didNavigateRef.current = true;
    onClose();
    onNavigate(id);
  };

  return (
    <>
      <div
        className={styles.backdrop}
        data-open={isOpen}
        aria-hidden="true"
        onClick={onClose}
      />
      <aside
        ref={drawerRef}
        id="mobile-navigation"
        className={styles.drawer}
        data-open={isOpen}
        role={isOpen ? 'dialog' : undefined}
        aria-modal={isOpen ? true : undefined}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        onKeyDown={handleKeyDown}
      >
        <div className={styles.top}>
          <span className={styles.label}>Navigation</span>
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close navigation menu"
            tabIndex={isOpen ? 0 : -1}
          >
            <X size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <nav className={styles.nav} aria-label="Sections">
          <NavLinks
            items={items}
            activeSection={activeSection}
            onNavigate={handleNavigate}
            variant="mobile"
            tabIndex={isOpen ? 0 : -1}
          />
        </nav>

        <div className={styles.footer}>
          <span>{PROFILE.name}</span>
          <a
            href={`mailto:${PROFILE.email}`}
            className={styles.footerLink}
            tabIndex={isOpen ? 0 : -1}
          >
            {PROFILE.email}
          </a>
        </div>
      </aside>
    </>
  );
}
