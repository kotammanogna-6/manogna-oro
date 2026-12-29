import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { DISMISSAL_MODES, GLOSSARY_TERMS } from '../data/cricketData';

interface GlossaryDrawerProps {
  open: boolean;
  onClose: () => void;
}

type TermCategory = 'All' | 'Batting' | 'Bowling' | 'Dismissal' | 'Tactics';

export function GlossaryDrawer({ open, onClose }: GlossaryDrawerProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<TermCategory>('All');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      const matchText =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q);
      return matchCat && matchText;
    });
  }, [query, category]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-title"
    >
      <div
        className="absolute inset-0 bg-ink/40 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg bg-canvas border-l border-rule h-full flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-rule bg-surface">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-ink-muted">
              Reference Guide
            </p>
            <h2 id="glossary-title" className="font-serif text-2xl font-medium text-ink">
              Glossary &amp; Dismissals
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close glossary"
            className="w-10 h-10 inline-flex items-center justify-center text-ink hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-4 border-b border-rule bg-surface space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms (e.g. Googly, LBW, Yorker)..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-canvas border border-rule text-ink placeholder:text-ink-muted focus:border-pavilion focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {(['All', 'Batting', 'Bowling', 'Dismissal', 'Tactics'] as TermCategory[]).map(
              (cat) => {
                const isActive = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`text-xs pb-1 border-b transition-colors cursor-pointer ${
                      isActive
                        ? 'border-pavilion text-ink font-medium'
                        : 'border-transparent text-ink-muted hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                );
              }
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {/* Terms List */}
          <div>
            {filteredTerms.length === 0 ? (
              <p className="text-sm text-ink-muted py-6">
                No glossary terms match “{query}”. Try clearing the search filter.
              </p>
            ) : (
              <dl className="divide-y divide-rule">
                {filteredTerms.map((item) => (
                  <div key={item.term} className="py-4 first:pt-0">
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <dt className="font-serif text-lg font-medium text-ink">
                        {item.term}
                      </dt>
                      <span className="text-xs text-ink-muted shrink-0">
                        {item.category}
                      </span>
                    </div>
                    <dd className="text-sm text-ink-secondary leading-relaxed">
                      {item.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {/* Primary Ways to Be Out */}
          <div className="pt-6 border-t border-rule-strong">
            <h3 className="font-serif text-xl font-medium text-ink mb-4">
              Six Primary Ways to Be Dismissed
            </h3>
            <dl className="space-y-3">
              {DISMISSAL_MODES.map((mode) => (
                <div key={mode.name} className="border-b border-rule/70 pb-3 last:border-b-0">
                  <dt className="text-sm font-medium text-ink">{mode.name}</dt>
                  <dd className="text-xs text-ink-secondary leading-relaxed mt-0.5">
                    {mode.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
