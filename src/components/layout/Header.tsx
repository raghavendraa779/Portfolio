import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import { Menu, Search } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import type { NavItem, SectionId } from '../../types/portfolio';
import { MobileMenu } from '../navigation/MobileMenu';
import { NavLinks } from '../navigation/NavLinks';
import { ThemeToggle } from '../ui/ThemeToggle';
import styles from './Header.module.css';

interface HeaderProps {
  items: NavItem[];
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  onOpenSearch?: () => void;
}

export function Header({
  items,
  activeSection,
  onNavigate,
  onOpenSearch,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const shortcutHint = useMemo(() => {
    if (typeof navigator === 'undefined') return 'Ctrl K';
    return /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
      ? '⌘K'
      : 'Ctrl K';
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onNavigate('home');
  };

  return (
    <>
      <header className={styles.header} data-scrolled={isScrolled}>
        <div className={`container ${styles.inner}`}>
          <a href="#home" className={styles.brand} onClick={handleBrandClick}>
            <span className={styles.brandMark} aria-hidden="true">
              R
            </span>
            <span className={styles.brandText}>{PROFILE.name}</span>
          </a>

          <div className={styles.right}>
            <nav className={styles.desktopNav} aria-label="Primary navigation">
              <NavLinks
                items={items}
                activeSection={activeSection}
                onNavigate={onNavigate}
              />
            </nav>

            <div className={styles.controls}>
              {onOpenSearch ? (
                <button
                  type="button"
                  className={styles.searchButton}
                  onClick={onOpenSearch}
                  aria-label={`Search portfolio (${shortcutHint})`}
                >
                  <Search size={14} strokeWidth={1.6} aria-hidden="true" />
                  <span className={styles.searchHint}>{shortcutHint}</span>
                </button>
              ) : null}

              <ThemeToggle />

              <button
                type="button"
                className={styles.menuButton}
                onClick={() => setIsMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isMobileOpen}
                aria-controls="mobile-navigation"
              >
                <Menu size={18} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileOpen}
        items={items}
        activeSection={activeSection}
        onNavigate={onNavigate}
        onClose={() => setIsMobileOpen(false)}
      />
    </>
  );
}
