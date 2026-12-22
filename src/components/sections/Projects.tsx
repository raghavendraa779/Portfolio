import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { useReveal } from '../../hooks/useReveal';
import { ProjectItem } from '../projects/ProjectItem';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './Projects.module.css';

interface ProjectsProps {
  expandedId?: string | null;
  onExpandedIdChange?: (id: string | null) => void;
}

export function Projects({ expandedId, onExpandedIdChange }: ProjectsProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const [internalExpandedId, setInternalExpandedId] = useState<string | null>(
    null,
  );

  const activeId = expandedId !== undefined ? expandedId : internalExpandedId;

  const handleToggle = (id: string) => {
    const next = activeId === id ? null : id;
    if (onExpandedIdChange) {
      onExpandedIdChange(next);
    } else {
      setInternalExpandedId(next);
    }
  };

  return (
    <section
      id="projects"
      className={styles.section}
      aria-labelledby="projects-heading"
    >
      <div
        ref={ref}
        className={`container reveal ${styles.layout}`}
        data-visible={isVisible}
      >
        <SectionHeader
          index="04"
          label="Projects"
          title="Selected Work"
          headingId="projects-heading"
          description="Practical implementations, problem breakdowns, and lessons learned."
        />

        {PROJECTS.length > 0 ? (
          <ul className={styles.list}>
            {PROJECTS.map((project, idx) => (
              <ProjectItem
                key={project.id}
                project={project}
                index={idx}
                isExpanded={activeId === project.id}
                onToggle={handleToggle}
              />
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyMeta}>Status · Curating</span>
            <h3 className={styles.emptyTitle}>No projects published here yet.</h3>
            <p className={styles.emptyText}>
              I prefer listing only real, documented implementations rather than
              placeholder entries. Add structured entries in{' '}
              <code className={styles.emptyCode}>src/data/projects.ts</code> as
              projects are completed and ready to share.
            </p>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.emptyLink}
            >
              <span>Browse GitHub profile</span>
              <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
