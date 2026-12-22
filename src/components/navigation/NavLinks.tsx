import type { MouseEvent } from 'react';
import type { NavItem, SectionId } from '../../types/portfolio';
import styles from './NavLinks.module.css';

interface NavLinksProps {
  items: NavItem[];
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  variant?: 'desktop' | 'mobile';
  tabIndex?: number;
}

export function NavLinks({
  items,
  activeSection,
  onNavigate,
  variant = 'desktop',
  tabIndex,
}: NavLinksProps) {
  const isMobile = variant === 'mobile';

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <ul className={isMobile ? styles.listMobile : styles.listDesktop}>
      {items.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={isMobile ? styles.linkMobile : styles.linkDesktop}
              aria-current={isActive ? 'location' : undefined}
              tabIndex={tabIndex}
              onClick={(event) => handleClick(event, item.id)}
            >
              <span>{item.label}</span>
              {isMobile ? (
                <span className={styles.mobileIndex}>{item.index}</span>
              ) : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
