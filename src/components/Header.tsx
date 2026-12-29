import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenGlossary: () => void;
}

const NAV_ITEMS = [
  { label: 'Formats', href: '#formats' },
  { label: 'Field Map', href: '#field-map' },
  { label: 'History', href: '#history' },
  { label: 'Records', href: '#records' },
];

export function Header({ onOpenGlossary }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-rule">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          The Crease
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-secondary"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-ink transition-colors duration-150 whitespace-nowrap shrink-0 border-b border-transparent hover:border-pavilion py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenGlossary}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-pavilion hover:bg-pavilion-hover transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Glossary
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-ink hover:bg-surface-muted transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden border-t border-rule bg-surface px-6 py-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 text-base font-medium text-ink border-b border-rule/60 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenGlossary();
            }}
            className="mt-3 w-full py-3 px-4 text-sm font-medium text-white bg-pavilion hover:bg-pavilion-hover transition-colors cursor-pointer"
          >
            Glossary
          </button>
        </nav>
      )}
    </header>
  );
}
