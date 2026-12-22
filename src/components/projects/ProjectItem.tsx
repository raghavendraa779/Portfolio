import { ArrowUpRight, Plus } from 'lucide-react';
import type { ProjectItemData } from '../../types/portfolio';
import styles from './ProjectItem.module.css';

interface ProjectItemProps {
  project: ProjectItemData;
  index: number;
  isExpanded: boolean;
  onToggle: (id: string) => void;
}

export function ProjectItem({
  project,
  index,
  isExpanded,
  onToggle,
}: ProjectItemProps) {
  const formattedIndex = String(index + 1).padStart(2, '0');
  const panelId = `project-panel-${project.id}`;
  const triggerId = `project-trigger-${project.id}`;

  return (
    <li
      id={`project-${project.id}`}
      className={styles.item}
      data-expanded={isExpanded}
    >
      <h3 className={styles.heading}>
        <button
          id={triggerId}
          type="button"
          className={styles.trigger}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={() => onToggle(project.id)}
        >
          <span className={styles.index}>{formattedIndex}</span>

          <div className={styles.headingGroup}>
            <div className={styles.titleRow}>
              <span className={styles.title}>{project.title}</span>
              {project.year || project.status ? (
                <span className={styles.meta}>
                  {[project.year, project.status].filter(Boolean).join(' · ')}
                </span>
              ) : null}
            </div>
            <p className={styles.summary}>{project.summary}</p>
          </div>

          <span className={styles.chevronWrap} aria-hidden="true">
            <Plus size={16} strokeWidth={1.6} className={styles.chevron} />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={styles.panel}
        aria-hidden={!isExpanded}
      >
        <div className={styles.panelInner}>
          <div className={styles.details}>
            <div className={styles.detailBlock}>
              <h4 className={styles.detailLabel}>Problem</h4>
              <p className={styles.detailText}>{project.problem}</p>
            </div>

            <div className={styles.detailBlock}>
              <h4 className={styles.detailLabel}>Approach</h4>
              <p className={styles.detailText}>{project.approach}</p>
            </div>

            <div className={`${styles.detailBlock} ${styles.detailFull}`}>
              <h4 className={styles.detailLabel}>Challenges & Learnings</h4>
              <p className={styles.detailText}>{project.learnings}</p>
            </div>

            <div className={`${styles.detailBlock} ${styles.detailFull}`}>
              <h4 className={styles.detailLabel}>Technologies</h4>
              <p className={styles.techList}>
                {project.technologies.map((tech, idx) => (
                  <span key={tech}>
                    {idx > 0 ? (
                      <span className={styles.techSep} aria-hidden="true">
                        ·
                      </span>
                    ) : null}
                    {tech}
                  </span>
                ))}
              </p>
            </div>

            {project.repositoryUrl || project.liveUrl ? (
              <div className={`${styles.links} ${styles.detailFull}`}>
                {project.repositoryUrl ? (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.link}
                    tabIndex={isExpanded ? 0 : -1}
                  >
                    <span>Source repository</span>
                    <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                ) : null}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.link}
                    tabIndex={isExpanded ? 0 : -1}
                  >
                    <span>Live demonstration</span>
                    <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </li>
  );
}
