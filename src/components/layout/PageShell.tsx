import type { ReactNode } from 'react';
import styles from './PageShell.module.css';

interface PageShellProps {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

export function PageShell({ header, footer, children }: PageShellProps) {
  return (
    <div className={styles.shell}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      {header}
      <main id="main-content" className={styles.main} tabIndex={-1}>
        {children}
      </main>
      {footer}
    </div>
  );
}
