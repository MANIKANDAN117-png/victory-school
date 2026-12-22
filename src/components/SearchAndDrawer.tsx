import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, Send, X } from 'lucide-react';
import { NAV_ITEMS, SEARCH_DATABASE } from '../data/schoolData';
import { VictoryCrest } from './BrandAssets';
import { NavIcon } from './Navbar';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
}

function renderHighlighted(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={i} className="bg-sky-500/20 text-[#0062E3] rounded px-0.5">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export function SearchModal({ isOpen, onClose, onSelect }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_DATABASE;
    return SEARCH_DATABASE.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIdx(0);
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter' && results[selectedIdx]) {
      e.preventDefault();
      onSelect(results[selectedIdx].id);
      onClose();
    }
  };

  return (
    <div
      className={`search-modal-overlay ${isOpen ? 'is-open' : ''}`}
      id="searchModalOverlay"
      role="dialog"
      aria-modal="true"
      aria-label="Search Victory School Website"
    >
      <div className="search-modal-backdrop" onClick={onClose} />
      <div className="search-modal-container glass-frosted">
        <div className="search-modal-header">
          <div className="search-input-wrap">
            <Search className="search-icon" size={20} strokeWidth={2.2} />
            <input
              ref={inputRef}
              type="text"
              className="search-input"
              id="searchInput"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search sections, academics, campus facilities..."
              autoComplete="off"
              spellCheck={false}
              aria-label="Search site content"
            />
          </div>
          <button type="button" className="search-close-btn" onClick={onClose} aria-label="Close Search">
            <span>Esc</span>
          </button>
        </div>

        <div className="search-modal-body" role="listbox">
          {results.length === 0 ? (
            <div className="p-6 text-center text-sm text-[#4A5873]">
              No results found matching &ldquo;<b>{query}</b>&rdquo;. Try searching for <i>Academics</i>, <i>Transport</i>, or <i>Admissions</i>.
            </div>
          ) : (
            results.map((item, idx) => (
              <div
                key={`${item.id}-${item.title}`}
                className={`search-result-item ${idx === selectedIdx ? 'is-selected' : ''}`}
                role="option"
                aria-selected={idx === selectedIdx}
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => {
                  onSelect(item.id);
                  onClose();
                }}
              >
                <div className={`search-result-icon ${item.theme}`}>
                  <ArrowRight size={16} strokeWidth={2.2} />
                </div>
                <div className="search-result-info">
                  <div className="search-result-header">
                    <span className="search-result-title">{renderHighlighted(item.title, query)}</span>
                    <span className="search-result-badge">{item.category}</span>
                  </div>
                  <div className="search-result-snippet">{renderHighlighted(item.snippet, query)}</div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="search-modal-footer">
          <span className="search-hint">
            <kbd>↑</kbd> <kbd>↓</kbd> to navigate
          </span>
          <span className="search-hint">
            <kbd>Enter</kbd> to select
          </span>
          <span className="search-hint">
            <kbd>Esc</kbd> to close
          </span>
        </div>
      </div>
    </div>
  );
}

interface QuickNavDrawerProps {
  isOpen: boolean;
  activeIndex: number;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function QuickNavDrawer({ isOpen, activeIndex, onClose, onNavigate }: QuickNavDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => closeBtnRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  return (
    <aside
      className={`quick-nav-drawer ${isOpen ? 'is-open' : ''}`}
      id="quickNavDrawer"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Navigation"
    >
      <div className="quick-nav-backdrop" onClick={onClose} />
      <div className="quick-nav-sheet glass-frosted">
        <div className="quick-nav-header">
          <div className="quick-nav-brand">
            <div className="quick-nav-crest">
              <VictoryCrest className="w-full h-full" alt="Victory Matriculation Blue Crest" />
            </div>
            <div>
              <div className="quick-nav-title">Victory Matriculation</div>
              <div className="quick-nav-subtitle">Higher Secondary School</div>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="quick-nav-close-btn"
            onClick={onClose}
            aria-label="Close Navigation Menu"
          >
            <X size={20} strokeWidth={2.2} />
          </button>
        </div>

        <div className="quick-nav-body">
          <div className="quick-nav-section-label">All Eight Sections</div>
          <div className="quick-nav-links">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`quick-nav-item ${idx === activeIndex ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                  onClose();
                }}
              >
                <div className={`quick-nav-item-icon ${item.theme}`}>
                  <NavIcon id={item.id} />
                </div>
                <div className="quick-nav-item-text">
                  <div className="quick-nav-item-title">{item.label}</div>
                  <div className="quick-nav-item-sub">{item.sub}</div>
                </div>
              </a>
            ))}
          </div>

          <a
            href="#admissions"
            className="btn-quick-enquire"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('admissions');
              onClose();
            }}
          >
            <Send size={16} strokeWidth={2.2} />
            <span>Admission Enquiry</span>
          </a>

          <div className="quick-nav-contact-card surface-crisp">
            <div className="qnc-title">Chinnalapatti Campus</div>
            <div className="qnc-item">Victory Matriculation Higher Secondary School</div>
            <div className="qnc-item">Chinnalapatti, Dindigul District, Tamil Nadu [Pincode Pending Confirmation]</div>
            <div className="qnc-item mt-1.5">
              <span>Phone: [Pending School Confirmation]</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
