import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useReveal } from '../../hooks/useReveal';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './Contact.module.css';

export function Contact() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in insecure contexts; mailto link remains available.
    }
  };

  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="contact-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${styles.layout}`}
        data-visible={isVisible}
      >
        <SectionHeader
          index="05"
          label="Contact"
          title="Get in Touch"
          headingId="contact-heading"
          description="Open to conversations about Computer Science, learning, and thoughtful projects."
        />

        <div className={styles.content}>
          <p className={styles.intro}>
            The most direct way to reach me is by email. You can also explore my
            public activity and future repositories on GitHub.
          </p>

          <dl className={styles.list}>
            <div className={styles.row}>
              <dt className={styles.label}>Email</dt>
              <dd className={styles.valueGroup}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className={styles.primaryLink}
                >
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  className={styles.copyButton}
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  {copied ? (
                    <>
                      <Check size={13} strokeWidth={1.6} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? 'Email address copied to clipboard.' : ''}
                </span>
              </dd>
            </div>

            <div className={styles.row}>
              <dt className={styles.label}>GitHub</dt>
              <dd className={styles.valueGroup}>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.primaryLink}
                >
                  <span>github.com/{PROFILE.githubHandle}</span>
                  <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </dd>
            </div>

            {PROFILE.additionalLinks.map((link) => (
              <div key={link.href} className={styles.row}>
                <dt className={styles.label}>{link.label}</dt>
                <dd className={styles.valueGroup}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.primaryLink}
                  >
                    <span>{link.handle ?? link.href}</span>
                    <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            ))}
          </dl>

          {PROFILE.additionalLinks.length === 0 ? (
            <p className={styles.note}>
              Additional profiles can be added later in src/data/profile.ts.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
