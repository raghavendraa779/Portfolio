import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { INLINE_INTERESTS } from '../../data/knowledge';
import { PROFILE } from '../../data/profile';
import type { SectionId } from '../../types/portfolio';
import styles from './Hero.module.css';

interface HeroProps {
  onNavigate: (id: SectionId) => void;
}

const QUICK_LINKS: Array<{ id: SectionId; label: string }> = [
  { id: 'about', label: 'About' },
  { id: 'knowledge', label: 'Knowledge' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Hero({ onNavigate }: HeroProps) {
  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    id: SectionId,
  ) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <section id="home" className={styles.section} aria-labelledby="hero-title">
      <div className="container">
        <div className={`${styles.metaRow} ${styles.enter}`}>
          <div className={styles.metaGroup}>
            <span>01</span>
            <span className={styles.metaDivider} aria-hidden="true">
              /
            </span>
            <span>{PROFILE.identity}</span>
          </div>
          <div className={styles.metaGroup}>
            <span>Personal Archive</span>
            <span className={styles.metaDivider} aria-hidden="true">
              ·
            </span>
            <span>github.com/{PROFILE.githubHandle}</span>
          </div>
        </div>

        <div className={styles.grid}>
          <div>
            <h1 id="hero-title" className={`${styles.title} ${styles.enter}`}>
              {PROFILE.name}
            </h1>
            <p className={`${styles.positioning} ${styles.enter} ${styles.delay1}`}>
              {PROFILE.positioning}
            </p>
            <p
              className={`${styles.interests} ${styles.enter} ${styles.delay2}`}
              aria-label="Technical interests"
            >
              {INLINE_INTERESTS.map((interest, idx) => (
                <span key={interest}>
                  {idx > 0 ? (
                    <span className={styles.interestSep} aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                  {interest}
                </span>
              ))}
            </p>
          </div>

          <div className={`${styles.rail} ${styles.enter} ${styles.delay3}`}>
            <span className={styles.railLabel}>Sections</span>
            <div className={styles.navList}>
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={styles.navLink}
                  onClick={(event) => handleLinkClick(event, link.id)}
                >
                  <span>{link.label}</span>
                  <ArrowRight
                    size={14}
                    strokeWidth={1.6}
                    className={styles.navArrow}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
