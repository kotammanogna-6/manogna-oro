import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { FormatsSection } from './components/FormatsSection';
import { FieldMapSection } from './components/FieldMapSection';
import { HistorySection } from './components/HistorySection';
import { RecordsSection } from './components/RecordsSection';
import { GlossaryDrawer } from './components/GlossaryDrawer';
import { IMAGES } from './data/cricketData';

const QUICK_FACTS = [
  { value: '22 yds', label: 'Pitch length', detail: '20.12 m between stumps' },
  { value: '11', label: 'Players per side', detail: '10 fielders + 1 bowler' },
  { value: '156 g', label: 'Standard ball weight', detail: 'Leather-clad cork core' },
  { value: '1877', label: 'First Test match', detail: 'Australia vs England, MCG' },
];

export default function App() {
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <Header onOpenGlossary={() => setGlossaryOpen(true)} />

      <main>
        {/* Hero Split */}
        <section className="pt-12 pb-16 md:pt-16 md:pb-20 border-b border-rule">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-center">
                <p className="text-xs font-medium tracking-wider uppercase text-ink-muted mb-4">
                  Almanac &amp; Interactive Guide
                </p>
                <h1
                  className="font-serif font-medium tracking-tight text-ink leading-[1.08] mb-5"
                  style={{ fontSize: 'clamp(2.35rem, 4.1vw, 3.6rem)' }}
                >
                  The art, geometry, and spirit of cricket
                </h1>
                <p className="text-base text-ink-secondary leading-relaxed max-w-[46ch] mb-8">
                  From five-day Test battles across wearing turf to floodlit Twenty20 finishes, explore how cricket’s formats, field placements, history, and records fit together.
                </p>

                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href="#field-map"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-pavilion hover:bg-pavilion-hover transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Explore the Field Map
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#formats"
                    className="text-sm font-medium text-ink border-b border-rule-strong hover:border-pavilion pb-0.5 transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Read the Three Formats
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col">
                <ResilientImage
                  src={IMAGES.heroStadium}
                  alt="Golden hour Test cricket match inside a historic pavilion stadium"
                  aspectClass="aspect-[16/9]"
                  fallbackTitle="Test Cricket at Golden Hour"
                  className="border border-rule lg:h-full"
                />
                <p className="mt-3 font-serif italic text-xs text-ink-muted">
                  Fig. 1 — Test cricket played under warm late-afternoon light before a traditional pavilion stand.
                </p>
              </div>
            </div>

            {/* Full-Width 4-Column Quick Facts Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-14 pt-8 border-t border-rule-strong">
              {QUICK_FACTS.map((fact) => (
                <div key={fact.label}>
                  <p className="font-mono text-2xl md:text-3xl font-medium text-ink tabular-nums">
                    {fact.value}
                  </p>
                  <p className="text-sm font-medium text-ink mt-1">{fact.label}</p>
                  <p className="text-xs text-ink-muted mt-0.5">{fact.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Formats Section */}
        <FormatsSection />

        {/* Interactive Fielding Positions Map */}
        <FieldMapSection />

        {/* History & Iconic Grounds */}
        <HistorySection />

        {/* Statistical Records Table */}
        <RecordsSection />

        {/* Editorial Pull Quote */}
        <section className="py-20 md:py-24 bg-canvas">
          <div className="max-w-3xl mx-auto px-6 md:px-10 text-center">
            <div className="border-t border-b border-rule py-12">
              <blockquote className="font-serif italic text-2xl md:text-3xl text-ink leading-snug">
                “Cricket is not merely a contest of bat and ball; it is a conversation conducted over hours, shadows, and shifting soil.”
              </blockquote>
              <p className="mt-5 text-xs font-medium tracking-wider uppercase text-ink-muted">
                The Crease Editorial Notes
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-serif text-lg font-medium text-ink">The Crease</p>
            <p className="text-xs text-ink-muted mt-1">
              An editorial guide to international cricket formats, tactics, and history.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-ink-secondary">
            <a href="#formats" className="hover:text-ink transition-colors">
              Formats
            </a>
            <a href="#field-map" className="hover:text-ink transition-colors">
              Field Map
            </a>
            <a href="#history" className="hover:text-ink transition-colors">
              History
            </a>
            <a href="#records" className="hover:text-ink transition-colors">
              Records
            </a>
            <button
              type="button"
              onClick={() => setGlossaryOpen(true)}
              className="hover:text-ink transition-colors cursor-pointer"
            >
              Glossary
            </button>
          </div>
        </div>
      </footer>

      <GlossaryDrawer open={glossaryOpen} onClose={() => setGlossaryOpen(false)} />
    </div>
  );
}
