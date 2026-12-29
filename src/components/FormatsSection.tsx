import { useState } from 'react';
import { FORMATS, FormatId } from '../data/cricketData';
import { ResilientImage } from './ResilientImage';

export function FormatsSection() {
  const [selectedId, setSelectedId] = useState<FormatId>('test');
  const [showCompare, setShowCompare] = useState(false);

  const activeFormat = FORMATS.find((f) => f.id === selectedId) ?? FORMATS[0];

  return (
    <section id="formats" className="py-20 md:py-28 border-b border-rule scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-rule">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-ink-muted mb-3">
              01. The Three Formats
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-ink">
              One sport played across three distinct clocks
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Cricket formats"
              className="inline-flex items-center p-1 bg-surface-muted border border-rule"
            >
              {FORMATS.map((fmt) => {
                const isActive = fmt.id === selectedId;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(fmt.id)}
                    className={`px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {fmt.shortName}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setShowCompare((prev) => !prev)}
              className="px-4 py-2 text-sm font-medium text-ink border border-rule bg-surface hover:bg-surface-muted transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showCompare ? 'Hide Comparison' : 'Compare All'}
            </button>
          </div>
        </div>

        {/* Active Format Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <ResilientImage
              src={activeFormat.image}
              alt={activeFormat.name}
              aspectClass="aspect-[4/3]"
              fallbackTitle={activeFormat.name}
              className="border border-rule"
            />
            <p className="mt-3 font-serif italic text-xs text-ink-muted">
              {activeFormat.imageCaption}
            </p>

            <div className="mt-auto pt-8 border-t border-rule/80">
              <p className="text-xs font-medium tracking-wider uppercase text-seam mb-1.5">
                Benchmark Contest · {activeFormat.iconicMatch.year}
              </p>
              <h3 className="font-serif text-lg font-medium text-ink">
                {activeFormat.iconicMatch.title}
              </h3>
              <p className="text-xs text-ink-muted mt-0.5 mb-2">
                {activeFormat.iconicMatch.venue}
              </p>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {activeFormat.iconicMatch.note}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-ink-muted mb-3">
                <span>Inaugurated {activeFormat.inauguralYear}</span>
                <span aria-hidden="true">·</span>
                <span>{activeFormat.duration}</span>
                <span aria-hidden="true">·</span>
                <span>{activeFormat.innings}</span>
              </div>

              <h3 className="font-serif text-2xl md:text-3xl font-medium text-ink mb-4">
                {activeFormat.name}
              </h3>

              <p className="text-base text-ink leading-relaxed max-w-[65ch] mb-4">
                {activeFormat.summary}
              </p>
              <p className="text-base text-ink-secondary leading-relaxed max-w-[65ch]">
                {activeFormat.character}
              </p>

              {/* Format Specifications Definition List */}
              <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-rule">
                <div className="border-b border-rule/70 pb-3">
                  <dt className="text-xs text-ink-muted mb-1">Overs per side</dt>
                  <dd className="text-sm font-medium text-ink">{activeFormat.oversPerSide}</dd>
                </div>
                <div className="border-b border-rule/70 pb-3">
                  <dt className="text-xs text-ink-muted mb-1">Match ball</dt>
                  <dd className="text-sm font-medium text-ink">{activeFormat.ballType}</dd>
                </div>
                <div className="border-b border-rule/70 pb-3">
                  <dt className="text-xs text-ink-muted mb-1">Attire</dt>
                  <dd className="text-sm font-medium text-ink">{activeFormat.clothing}</dd>
                </div>
                <div className="border-b border-rule/70 pb-3">
                  <dt className="text-xs text-ink-muted mb-1">Fielding restrictions</dt>
                  <dd className="text-sm font-medium text-ink">{activeFormat.powerplayRules}</dd>
                </div>
              </dl>
            </div>

            {/* Key Format Benchmarks */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-6 border-t border-rule-strong">
              {activeFormat.keyStats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-xs text-ink-muted mb-1">{stat.label}</p>
                  <p className="font-mono text-xl md:text-2xl font-medium text-ink tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs text-ink-secondary mt-1">{stat.context}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Optional Side-by-Side Comparison Table */}
        {showCompare && (
          <div className="mt-14 pt-10 border-t border-rule overflow-x-auto">
            <h3 className="font-serif text-xl font-medium text-ink mb-5">
              Side-by-Side Format Comparison
            </h3>
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-rule-strong text-xs uppercase tracking-wider text-ink-muted">
                  <th className="py-3 pr-4 font-medium">Attribute</th>
                  <th className="py-3 px-4 font-medium">Test Cricket</th>
                  <th className="py-3 px-4 font-medium">One Day International</th>
                  <th className="py-3 pl-4 font-medium">Twenty20 International</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                <tr>
                  <td className="py-3.5 pr-4 text-ink-muted">First played</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums">1877</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums">1971</td>
                  <td className="py-3.5 pl-4 font-mono tabular-nums">2005</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 text-ink-muted">Duration</td>
                  <td className="py-3.5 px-4">Up to 5 days</td>
                  <td className="py-3.5 px-4">Approx. 7–8 hours</td>
                  <td className="py-3.5 pl-4">Approx. 3 hours</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 text-ink-muted">Innings per team</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums">2</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums">1</td>
                  <td className="py-3.5 pl-4 font-mono tabular-nums">1</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 text-ink-muted">Overs per innings</td>
                  <td className="py-3.5 px-4">Unlimited</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums">50</td>
                  <td className="py-3.5 pl-4 font-mono tabular-nums">20</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 text-ink-muted">Ball color</td>
                  <td className="py-3.5 px-4">Red (pink day-night)</td>
                  <td className="py-3.5 px-4">White (2 new balls)</td>
                  <td className="py-3.5 pl-4">White</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 text-ink-muted">Possible outcomes</td>
                  <td className="py-3.5 px-4">Win, Loss, Tie, Draw</td>
                  <td className="py-3.5 px-4">Win, Loss, Tie, No Result</td>
                  <td className="py-3.5 pl-4">Win, Loss, Tie (Super Over)</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
