import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  headingId: string;
  description?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  headingId,
  description,
}: SectionHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.meta}>
        <span className={styles.index}>{index}</span>
        <span aria-hidden="true">/</span>
        <span>{label}</span>
      </div>
      <h2 id={headingId} className={styles.title}>
        {title}
      </h2>
      {description ? <p className={styles.description}>{description}</p> : null}
    </header>
  );
}
