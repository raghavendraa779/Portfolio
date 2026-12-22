import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent,
} from 'react';
import { X } from 'lucide-react';
import type { ArticleEntry } from '../../data/articles';
import { useKeyboardShortcut } from '../../hooks/useKeyboardShortcut';
import styles from './ArticleModal.module.css';

interface ArticleModalProps {
  entry: ArticleEntry | null;
  onClose: () => void;
}

export function ArticleModal({ entry, onClose }: ArticleModalProps) {
  const [Content, setContent] = useState<ComponentType<Record<string, unknown>> | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!entry) {
      setContent(null);
      setError(null);
      return;
    }

    let cancelled = false;
    setContent(null);
    setError(null);

    entry
      .load()
      .then((mod) => {
        if (!cancelled) {
          setContent(() => mod.default);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Unable to load this article.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [entry]);

  const handleEscape = useCallback(
    (event: KeyboardEvent) => {
      event.preventDefault();
      onClose();
    },
    [onClose],
  );

  useKeyboardShortcut({
    key: 'Escape',
    enabled: Boolean(entry),
    onTrigger: handleEscape,
  });

  const handleDialogKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab' || !dialogRef.current) return;
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], [tabindex="0"]',
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  useEffect(() => {
    if (!entry) return;

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      if (previouslyFocusedRef.current?.isConnected) {
        previouslyFocusedRef.current.focus({ preventScroll: true });
      }
    };
  }, [entry]);

  if (!entry) return null;

  const metaParts = [
    entry.meta.area,
    entry.meta.date,
    entry.meta.readingTime,
  ].filter((part): part is string => Boolean(part));

  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <article
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="article-dialog-title"
        onKeyDown={handleDialogKeyDown}
      >
        <div className={styles.topBar}>
          <div className={styles.meta}>
            <span>Technical Note</span>
            {metaParts.map((part) => (
              <span key={part}>
                <span className={styles.sep} aria-hidden="true">
                  ·{' '}
                </span>
                {part}
              </span>
            ))}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close article"
          >
            <X size={18} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.scrollArea}>
          <header className={styles.header}>
            <h2 id="article-dialog-title" className={styles.title}>
              {entry.meta.title}
            </h2>
            <p className={styles.summary}>{entry.meta.summary}</p>
          </header>

          {error ? (
            <p className={styles.stateMessage}>{error}</p>
          ) : Content ? (
            <div className="article-prose">
              <Content />
            </div>
          ) : (
            <p className={styles.stateMessage}>Loading note…</p>
          )}
        </div>
      </article>
    </div>
  );
}
