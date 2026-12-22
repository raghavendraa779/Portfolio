import type { MouseEvent } from 'react';
import { PROFILE } from '../../data/profile';
import type { NavItem, SectionId } from '../../types/portfolio';
import styles from './Footer.module.css';

interface FooterProps {
  items: NavItem[];
  onNavigate: (id: SectionId) => void;
}

export function Footer({ items, onNavigate }: FooterProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.identity}>
          <span className={styles.name}>{PROFILE.name}</span>
          <span className={styles.copyright}>
            © {PROFILE.copyrightYear} {PROFILE.name} · {PROFILE.identity}
          </span>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={styles.link}
              onClick={(event) => handleClick(event, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#home"
          className={styles.topLink}
          onClick={(event) => handleClick(event, 'home')}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
