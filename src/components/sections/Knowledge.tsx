import { KNOWLEDGE_AREAS } from '../../data/knowledge';
import { useReveal } from '../../hooks/useReveal';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './Knowledge.module.css';

export function Knowledge() {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="knowledge"
      className={styles.section}
      aria-labelledby="knowledge-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${styles.layout}`}
        data-visible={isVisible}
      >
        <SectionHeader
          index="03"
          label="Knowledge"
          title="Areas of Study"
          headingId="knowledge-heading"
          description="Core Computer Science subjects I study, revisit, and build mental models around."
        />

        <ul className={styles.list}>
          {KNOWLEDGE_AREAS.map((area) => (
            <li key={area.id} id={`knowledge-${area.id}`} className={styles.row}>
              <span className={styles.index}>{area.index}</span>
              <div className={styles.content}>
                <h3 className={styles.title}>{area.title}</h3>
                <p className={styles.summary}>{area.summary}</p>
                <p className={styles.topics}>
                  {area.topics.map((topic, idx) => (
                    <span key={topic}>
                      {idx > 0 ? (
                        <span className={styles.topicSep} aria-hidden="true">
                          ·
                        </span>
                      ) : null}
                      {topic}
                    </span>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
