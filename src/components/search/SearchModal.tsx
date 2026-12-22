import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent,
} from 'react';
import { CornerDownLeft, Search, X } from 'lucide-react';
import { groupSearchResults, searchDocuments } from '../../lib/search';
import type { SearchDocument } from '../../types/portfolio';
import styles from './SearchModal.module.css';

interface SearchModalProps {
  isOpen: boolean;
  documents: SearchDocument[];
  onClose: () => void;
  onSelect: (doc: SearchDocument) => void;
}

export function SearchModal({
  isOpen,
  documents,
  onClose,
  onSelect,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const didSelectRef = useRef(false);

  const results = useMemo(
    () => searchDocuments(documents, query),
    [documents, query],
  );

  const groups = useMemo(() => groupSearchResults(results), [results]);

  // Flat ordered list matching the rendered group order for arrow navigation.
  const flatItems = useMemo(
    () => groups.flatMap((group) => group.items),
    [groups],
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    didSelectRef.current = false;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the search input cleanly once mounted.
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      setQuery('');
      setActiveIndex(0);
      if (!didSelectRef.current && previouslyFocusedRef.current?.isConnected) {
        previouslyFocusedRef.current.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const node = optionRefs.current[activeIndex];
    node?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, isOpen]);

  if (!isOpen) return null;

  const activeItem = flatItems[activeIndex];

  const handleSelectItem = (item: SearchDocument) => {
    didSelectRef.current = true;
    onSelect(item);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === 'ArrowDown') {
      if (flatItems.length === 0) return;
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
      return;
    }

    if (event.key === 'ArrowUp') {
      if (flatItems.length === 0) return;
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
      return;
    }

    if (event.key === 'Home' && flatItems.length > 0 && event.target !== inputRef.current) {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }

    if (event.key === 'End' && flatItems.length > 0 && event.target !== inputRef.current) {
      event.preventDefault();
      setActiveIndex(flatItems.length - 1);
      return;
    }

    if (event.key === 'Enter' && activeItem) {
      event.preventDefault();
      handleSelectItem(activeItem);
      return;
    }

    // Minimal focus trap inside the search dialog.
    if (event.key === 'Tab' && dialogRef.current) {
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'input, button:not([disabled]), a[href], [tabindex="0"]',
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
    }
  };

  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  let runningIndex = -1;

  return (
    <div
      className={styles.overlay}
      onClick={handleOverlayClick}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-dialog-title"
      >
        <h2 id="search-dialog-title" className="sr-only">
          Search portfolio
        </h2>

        <div className={styles.inputBar}>
          <Search
            size={17}
            strokeWidth={1.6}
            className={styles.searchIcon}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            className={styles.input}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search knowledge, interests, projects, notes…"
            aria-label="Search portfolio"
            aria-controls="search-results-list"
            aria-activedescendant={
              activeItem ? `search-option-${activeItem.id}` : undefined
            }
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            autoComplete="off"
            spellCheck={false}
          />
          {query ? (
            <button
              type="button"
              className={styles.clearButton}
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
            >
              Clear
            </button>
          ) : null}
          <button
            type="button"
            className={styles.iconAction}
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div id="search-results-list" className={styles.results} role="listbox" aria-label="Search results">
          {groups.length > 0 ? (
            groups.map((group) => (
              <div
                key={group.category}
                className={styles.group}
                role="group"
                aria-labelledby={`search-group-${group.category}`}
              >
                <div
                  id={`search-group-${group.category}`}
                  className={styles.groupLabel}
                >
                  {group.category}
                </div>
                <ul>
                  {group.items.map((item) => {
                    runningIndex += 1;
                    const itemIndex = runningIndex;
                    const isActive = itemIndex === activeIndex;
                    return (
                      <li
                        key={item.id}
                        id={`search-option-${item.id}`}
                        ref={(el) => {
                          optionRefs.current[itemIndex] = el;
                        }}
                        role="option"
                        aria-selected={isActive}
                        className={styles.option}
                        data-active={isActive}
                        onMouseEnter={() => setActiveIndex(itemIndex)}
                        onClick={() => handleSelectItem(item)}
                      >
                        <div className={styles.optionMain}>
                          <span className={styles.optionTitle}>{item.title}</span>
                          <span className={styles.optionSubtitle}>
                            {item.subtitle}
                          </span>
                        </div>
                        <CornerDownLeft
                          size={14}
                          strokeWidth={1.6}
                          className={styles.optionArrow}
                          aria-hidden="true"
                        />
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          ) : (
            <div className={styles.empty}>
              <p className={styles.emptyTitle}>No matches found</p>
              <p className={styles.emptyHint}>
                Nothing matched &ldquo;{query.trim()}&rdquo;. Try searching for a
                subject such as Operating Systems, Networks, or Data Structures.
              </p>
            </div>
          )}
        </div>

        <div className={styles.footer}>
          <div className={styles.hints}>
            <span>
              <kbd className={styles.kbd}>↑↓</kbd>Navigate
            </span>
            <span>
              <kbd className={styles.kbd}>↵</kbd>Open
            </span>
            <span>
              <kbd className={styles.kbd}>Esc</kbd>Close
            </span>
          </div>
          <span>
            {flatItems.length} {flatItems.length === 1 ? 'result' : 'results'}
          </span>
        </div>
      </div>
    </div>
  );
}
