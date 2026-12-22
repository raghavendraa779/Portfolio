import { PROFILE } from '../../data/profile';
import { useReveal } from '../../hooks/useReveal';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './About.module.css';

export function About() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="about-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${styles.layout}`}
        data-visible={isVisible}
      >
        <SectionHeader
          index="02"
          label="About"
          title="Background & Approach"
          headingId="about-heading"
          description="Identity, focus, and how this portfolio is kept."
        />

        <div className={styles.body}>
          {PROFILE.aboutPlaceholder.notice ? (
            <p className={styles.notice}>{PROFILE.aboutPlaceholder.notice}</p>
          ) : null}

          {PROFILE.aboutPlaceholder.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}

          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt className={styles.factTerm}>Name</dt>
              <dd className={styles.factValue}>{PROFILE.name}</dd>
            </div>
            <div className={styles.fact}>
              <dt className={styles.factTerm}>Role</dt>
              <dd className={styles.factValue}>{PROFILE.identity}</dd>
            </div>
            <div className={styles.fact}>
              <dt className={styles.factTerm}>GitHub</dt>
              <dd className={styles.factValue}>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.factLink}
                >
                  github.com/{PROFILE.githubHandle}
                </a>
              </dd>
            </div>
            <div className={styles.fact}>
              <dt className={styles.factTerm}>Email</dt>
              <dd className={styles.factValue}>
                <a href={`mailto:${PROFILE.email}`} className={styles.factLink}>
                  {PROFILE.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
